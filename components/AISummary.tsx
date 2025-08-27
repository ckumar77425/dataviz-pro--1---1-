
import React from 'react';
import { AISummaryData } from '../types.ts';
import { SparklesIcon } from './icons/SparklesIcon.tsx';
import { LightBulbIcon } from './icons/LightBulbIcon.tsx';
import { ChartPieIcon } from './icons/ChartPieIcon.tsx';

interface AISummaryProps {
  summaryData: AISummaryData | null;
  isLoading: boolean;
  error: string | null;
  onGenerate: () => void;
}

const AISummary: React.FC<AISummaryProps> = ({ summaryData, isLoading, error, onGenerate }) => {
  return (
    <div className="flex flex-col h-full">
      <h2 className="text-xl font-bold text-white flex items-center">
        <SparklesIcon className="h-6 w-6 mr-2 text-indigo-400"/>
        AI-Powered Insights
      </h2>
      
      {!summaryData && !isLoading && !error && (
        <div className="flex-grow flex flex-col items-center justify-center text-center">
            <p className="text-gray-400 mb-4">Click the button below to generate an AI summary of your data.</p>
        </div>
      )}

      {isLoading && (
        <div className="flex-grow flex items-center justify-center">
          <div className="flex flex-col items-center">
            <div className="w-8 h-8 border-4 border-indigo-400 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-gray-300">Analyzing data...</p>
          </div>
        </div>
      )}

      {error && (
        <div className="flex-grow flex items-center justify-center bg-red-900/50 text-red-300 p-4 rounded-lg my-4 text-center">
          <div>
            <p className="font-bold">Analysis Failed</p>
            <p className="text-sm">{error}</p>
          </div>
        </div>
      )}

      {summaryData && !isLoading && (
        <div className="mt-4 space-y-6 overflow-y-auto flex-grow pr-2">
            <div>
                <h3 className="font-semibold text-indigo-400">Summary</h3>
                <p className="text-gray-300 text-sm mt-1">{summaryData.summary}</p>
            </div>
            <div>
                <h3 className="font-semibold text-indigo-400 flex items-center"><LightBulbIcon className="h-4 w-4 mr-1.5"/>Trends & Patterns</h3>
                <ul className="list-disc list-inside space-y-1 mt-1 text-gray-300 text-sm">
                    {summaryData.trends.map((trend, i) => <li key={i}>{trend}</li>)}
                </ul>
            </div>
            <div>
                <h3 className="font-semibold text-indigo-400">Outliers</h3>
                 <ul className="list-disc list-inside space-y-1 mt-1 text-gray-300 text-sm">
                    {summaryData.outliers.length > 0 ? summaryData.outliers.map((outlier, i) => <li key={i}>{outlier}</li>) : <li>No significant outliers identified.</li>}
                </ul>
            </div>
            <div>
                <h3 className="font-semibold text-indigo-400 flex items-center"><ChartPieIcon className="h-4 w-4 mr-1.5"/>Chart Suggestion</h3>
                <p className="text-gray-300 text-sm mt-1">{summaryData.chartSuggestion}</p>
            </div>
        </div>
      )}

      <div className="mt-6">
        <button
          onClick={onGenerate}
          disabled={isLoading}
          className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 disabled:cursor-not-allowed text-white font-bold py-2.5 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center"
        >
          {isLoading ? (
            'Generating...'
          ) : (
            <>
              <SparklesIcon className="h-5 w-5 mr-2" />
              {summaryData ? 'Regenerate Insights' : 'Generate Insights'}
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default AISummary;