
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisData } from '../types.ts';

// IMPORTANT: This line assumes that the API key is set in the environment variables.
// Do not add any UI or code to handle the API key directly in the app.
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.error("Gemini API key not found. Please set the API_KEY environment variable.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        summary: {
            type: Type.STRING,
            description: "A brief, insightful summary of the provided data sample."
        },
        trends: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "A list of 2-3 potential trends or interesting patterns observed in the data."
        },
        outliers: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "A list of any potential outliers or anomalies worth noting."
        },
        chartSuggestion: {
            type: Type.STRING,
            description: "A recommendation for the best chart type to visualize the relationship between the main columns."
        }
    },
    required: ["summary", "trends", "outliers", "chartSuggestion"]
};


const dataToText = (data: Record<string, any>[]): string => {
  if (data.length === 0) return "No data provided.";
  const headers = Object.keys(data[0]);
  const headerRow = headers.join(', ');
  const rows = data.map(row => headers.map(header => row[header]).join(', '));
  return [headerRow, ...rows].join('\n');
};

export const getAInsights = async (analysisData: AnalysisData) => {
  if (!API_KEY) {
    throw new Error("API Key for Gemini is not configured.");
  }

  const dataSample = analysisData.data.slice(0, 20); // Use a sample of the data
  const dataAsText = dataToText(dataSample);

  const prompt = `
    You are a professional data analyst. Analyze the following data sample from a user's uploaded file.
    The data headers are: ${analysisData.headers.join(', ')}.
    The data sample (in CSV format) is:
    ---
    ${dataAsText}
    ---
    Based on this data, provide a concise analysis.
    Generate a response in the specified JSON format.
    `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        thinkingConfig: { thinkingBudget: 0 } // For faster response
      },
    });

    const jsonText = response.text.trim();
    // Validate that the response is not empty before parsing
    if (!jsonText) {
        throw new Error("Received an empty response from the AI.");
    }
    return JSON.parse(jsonText);
  } catch (error) {
    console.error("Error fetching AI insights:", error);
    if (error instanceof Error) {
        if (error.message.includes('API key not valid')) {
            throw new Error("The configured Gemini API key is invalid. Please check your environment configuration.");
        }
    }
    throw new Error("Failed to get insights from AI. The model may have returned an invalid format or an error occurred.");
  }
};