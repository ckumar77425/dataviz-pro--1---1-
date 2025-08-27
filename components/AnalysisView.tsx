
import React, { useState, useMemo, useCallback, createRef, useEffect, useRef } from 'react';
import { AnalysisData, ChartConfig, ChartType, AISummaryData } from '../types.ts';
import ChartControls from './ChartControls.tsx';
import ChartView from './ChartView.tsx';
import AISummary from './AISummary.tsx';
import { getAInsights } from '../services/geminiService.ts';
import { BackIcon } from './icons/BackIcon.tsx';
import { ChevronDownIcon } from './icons/ChevronDownIcon.tsx';
import { PngIcon } from './icons/PngIcon.tsx';
import { PdfIcon } from './icons/PdfIcon.tsx';

interface AnalysisViewProps {
  analysisData: AnalysisData;
  onBack: () => void;
}

const AnalysisView: React.FC<AnalysisViewProps> = ({ analysisData, onBack }) => {
  const [chartConfig, setChartConfig] = useState<ChartConfig>({
    chartType: ChartType.BAR,
    xAxis: analysisData.headers[0] || '',
    yAxis: analysisData.headers.length > 1 ? analysisData.headers[1] : '',
    zAxis: analysisData.headers.length > 2 ? analysisData.headers[2] : '',
  });

  const [aiSummary, setAISummary] = useState<AISummaryData | null>(null);
  const [isAISummaryLoading, setIsAISummaryLoading] = useState(false);
  const [aiError, setAIError] = useState<string | null>(null);
  const [downloadingFormat, setDownloadingFormat] = useState<'png' | 'pdf' | null>(null);
  const [isDownloadOpen, setIsDownloadOpen] = useState(false);
  
  const chartRef = createRef<HTMLDivElement>();
  const downloadButtonRef = useRef<HTMLDivElement>(null);

  const handleGenerateSummary = useCallback(async () => {
    setIsAISummaryLoading(true);
    setAIError(null);
    try {
      const summary = await getAInsights(analysisData);
      setAISummary(summary);
    } catch (error) {
      setAIError(error instanceof Error ? error.message : "An unknown error occurred.");
    } finally {
      setIsAISummaryLoading(false);
    }
  }, [analysisData]);

  const downloadChart = useCallback(async (format: 'png' | 'pdf') => {
    if (!chartRef.current) {
        alert('Chart element not found.');
        return;
    }

    setDownloadingFormat(format);
    setIsDownloadOpen(false);

    try {
        const canvas = await (window as any).html2canvas(chartRef.current, {
            backgroundColor: '#111827', // bg-gray-900 for the chart background itself
            scale: 2, // Higher resolution
            useCORS: true,
        });

        const fileName = `${analysisData.fileName.split('.')[0]}_${chartConfig.chartType}`;

        if (format === 'png') {
            const link = document.createElement('a');
            link.download = `${fileName}.png`;
            link.href = canvas.toDataURL('image/png');
            link.click();
        } else if (format === 'pdf') {
            const { jsPDF } = (window as any).jspdf;
            const pdf = new jsPDF({
                orientation: 'p',
                unit: 'mm',
                format: 'a4'
            });

            const imgData = canvas.toDataURL('image/png');
            const imgProps = pdf.getImageProperties(imgData);
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
            
            let finalPdfHeight = pdfHeight;
            let finalPdfWidth = pdfWidth;
            
            // If the calculated height is greater than the page height, scale down
            if (pdfHeight > pdf.internal.pageSize.getHeight() - 20) { // -20 for margins
                finalPdfHeight = pdf.internal.pageSize.getHeight() - 20;
                finalPdfWidth = (imgProps.width * finalPdfHeight) / imgProps.height;
            }

            const x = (pdf.internal.pageSize.getWidth() - finalPdfWidth) / 2;
            const y = 10; // Top margin

            pdf.addImage(imgData, 'PNG', x, y, finalPdfWidth, finalPdfHeight);
            pdf.save(`${fileName}.pdf`);
        }
    } catch (err) {
        console.error('Error generating chart export:', err);
        alert(`Could not download chart as ${format.toUpperCase()}.`);
    } finally {
        setDownloadingFormat(null);
    }
  }, [chartRef, analysisData.fileName, chartConfig.chartType]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
        if (downloadButtonRef.current && !downloadButtonRef.current.contains(event.target as Node)) {
            setIsDownloadOpen(false);
        }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const chartData = useMemo(() => {
    return analysisData.data.map(row => {
      const newRow: Record<string, any> = { name: row[chartConfig.xAxis] };
      newRow[chartConfig.yAxis] = parseFloat(row[chartConfig.yAxis]) || 0;
      if (chartConfig.zAxis && chartConfig.chartType === ChartType.SCATTER_3D) {
        newRow[chartConfig.zAxis] = parseFloat(row[chartConfig.zAxis]) || 0;
      }
      return newRow;
    });
  }, [analysisData.data, chartConfig]);
  
  const isDownloading = downloadingFormat !== null;
  const downloadButtonText = downloadingFormat === 'png' ? 'Downloading PNG...' : downloadingFormat === 'pdf' ? 'Downloading PDF...' : 'Download Chart';

  return (
    <div className="max-w-screen-2xl mx-auto">
        <div className="flex justify-between items-center mb-6">
            <div>
                 <button onClick={onBack} className="flex items-center text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors">
                    <BackIcon className="h-5 w-5 mr-2"/>
                    Back to Dashboard
                </button>
                <h1 className="text-3xl font-bold text-white mt-1">{analysisData.fileName}</h1>
                <p className="text-gray-400">{analysisData.data.length} rows of data</p>
            </div>
            <div className="relative" ref={downloadButtonRef}>
                <button
                    onClick={() => setIsDownloadOpen(prev => !prev)}
                    disabled={isDownloading}
                    className="bg-green-600 hover:bg-green-500 disabled:bg-green-800 disabled:cursor-not-allowed text-white font-bold py-2 px-4 rounded-lg transition-colors duration-200 flex items-center"
                >
                    {downloadButtonText}
                    <ChevronDownIcon className={`h-5 w-5 ml-2 transition-transform ${isDownloadOpen ? 'rotate-180' : ''}`} />
                </button>
                {isDownloadOpen && (
                    <div className="absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-gray-700 ring-1 ring-black ring-opacity-5 z-10">
                        <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
                            <button onClick={() => downloadChart('png')} className="w-full flex items-center px-4 py-2 text-sm text-gray-200 hover:bg-gray-600" role="menuitem">
                                <PngIcon className="h-5 w-5 mr-3" />
                                Download as PNG
                            </button>
                            <button onClick={() => downloadChart('pdf')} className="w-full flex items-center px-4 py-2 text-sm text-gray-200 hover:bg-gray-600" role="menuitem">
                                <PdfIcon className="h-5 w-5 mr-3" />
                                Download as PDF
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
      
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-3">
                <ChartControls 
                    headers={analysisData.headers}
                    config={chartConfig}
                    setConfig={setChartConfig}
                />
            </div>
            <div className="lg:col-span-9">
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                    <div className="xl:col-span-2 bg-gray-800 p-4 rounded-lg shadow-lg min-h-[500px]">
                        <ChartView
                            ref={chartRef}
                            data={chartData}
                            config={chartConfig}
                        />
                    </div>
                    <div className="xl:col-span-1 bg-gray-800 p-6 rounded-lg shadow-lg">
                        <AISummary 
                            summaryData={aiSummary}
                            isLoading={isAISummaryLoading}
                            error={aiError}
                            onGenerate={handleGenerateSummary}
                        />
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};

export default AnalysisView;