
import React, { useState, useCallback } from 'react';
import { UploadedFile, AnalysisData } from '../types.ts';
import { UploadIcon } from './icons/UploadIcon.tsx';
import { TableIcon } from './icons/TableIcon.tsx';
import { DocumentIcon } from './icons/DocumentIcon.tsx';

interface DashboardProps {
  files: UploadedFile[];
  onFileProcessed: (data: AnalysisData) => void;
  onSelectFile: (id: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ files, onFileProcessed, onSelectFile }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const processFile = useCallback((file: File) => {
    if (!file) {
      setError("No file selected.");
      return;
    }
    
    if (!file.name.endsWith('.xlsx') && !file.name.endsWith('.xls')) {
        setError("Invalid file type. Please upload an .xls or .xlsx file.");
        return;
    }

    setIsLoading(true);
    setError(null);
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = e.target?.result;
        const workbook = (window as any).XLSX.read(data, { type: 'binary' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = (window as any).XLSX.utils.sheet_to_json(worksheet);

        if (jsonData.length === 0) {
            throw new Error("The Excel file is empty or could not be read.");
        }
        
        const headers = Object.keys(jsonData[0]);
        const processedData: AnalysisData = {
          fileName: file.name,
          headers: headers,
          data: jsonData,
        };
        onFileProcessed(processedData);
      } catch (err) {
        setError("Failed to parse the Excel file. It might be corrupted or in an unsupported format.");
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    reader.onerror = () => {
        setError("Failed to read the file.");
        setIsLoading(false);
    };
    reader.readAsBinaryString(file);
  }, [onFileProcessed]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      processFile(e.target.files[0]);
    }
  };

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFile(e.dataTransfer.files[0]);
      e.dataTransfer.clearData();
    }
  }, [processFile]);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };
  
  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };
  
  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-white mb-6">Dashboard</h1>
      
      <div 
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        className={`relative bg-gray-800 border-2 border-dashed rounded-lg p-8 text-center transition-colors duration-300 ${isDragging ? 'border-indigo-400 bg-gray-700' : 'border-gray-600'}`}
      >
        <input 
            type="file" 
            id="file-upload"
            className="hidden"
            accept=".xlsx, .xls"
            onChange={handleFileChange}
            disabled={isLoading}
        />
        <label htmlFor="file-upload" className="cursor-pointer">
            <div className="flex flex-col items-center">
                <UploadIcon className="h-12 w-12 text-gray-400 mb-4" />
                <p className="text-lg font-semibold text-white">
                    {isLoading ? "Processing File..." : "Drag & drop your Excel file here"}
                </p>
                <p className="text-gray-400 mt-1">or click to browse</p>
                <p className="text-xs text-gray-500 mt-2">Supports .xls and .xlsx files</p>
            </div>
        </label>
        {isLoading && (
            <div className="absolute inset-0 bg-gray-800 bg-opacity-75 flex items-center justify-center rounded-lg">
                <div className="w-8 h-8 border-4 border-indigo-400 border-t-transparent rounded-full animate-spin"></div>
            </div>
        )}
      </div>

      {error && <div className="mt-4 text-center text-red-400 bg-red-900/50 p-3 rounded-lg">{error}</div>}

      <div className="mt-12">
        <h2 className="text-2xl font-semibold text-white mb-4">Upload History</h2>
        {files.length > 0 ? (
          <div className="bg-gray-800 rounded-lg shadow overflow-hidden">
            <ul className="divide-y divide-gray-700">
              {files.map(file => (
                <li key={file.id} className="p-4 hover:bg-gray-700/50 transition-colors duration-200 flex items-center justify-between">
                    <div className="flex items-center">
                        <DocumentIcon className="h-8 w-8 text-indigo-400 mr-4"/>
                        <div>
                            <p className="font-semibold text-white truncate">{file.name}</p>
                            <p className="text-sm text-gray-400">
                                Uploaded: {new Date(file.uploadDate).toLocaleString()} | {file.rowCount} rows, {file.columnCount} columns
                            </p>
                        </div>
                    </div>
                    <button 
                        onClick={() => onSelectFile(file.id)}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-200 flex items-center"
                    >
                        <TableIcon className="h-5 w-5 mr-2" />
                        Analyze
                    </button>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="text-center py-12 bg-gray-800 rounded-lg">
            <p className="text-gray-400">No files uploaded yet.</p>
            <p className="text-gray-500">Your analysis history will appear here.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;