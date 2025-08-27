
import React, { useState, useCallback } from 'react';
import { UploadedFile, AnalysisData, AppState } from './types.ts';
import Dashboard from './components/Dashboard.tsx';
import AnalysisView from './components/AnalysisView.tsx';
import Header from './components/Header.tsx';
import LoginPage from './components/LoginPage.tsx';
import ProfilePage from './components/ProfilePage.tsx';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.LOGIN);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [currentAnalysis, setCurrentAnalysis] = useState<AnalysisData | null>(null);

  const handleLoginSuccess = useCallback(() => {
    setAppState(AppState.DASHBOARD);
  }, []);

  const handleLogout = useCallback(() => {
    setUploadedFiles([]);
    setCurrentAnalysis(null);
    setAppState(AppState.LOGIN);
  }, []);

  const handleGoToProfile = useCallback(() => {
    setAppState(AppState.PROFILE);
  }, []);

  const handleFileProcessed = useCallback((fileData: AnalysisData) => {
    const newFile: UploadedFile = {
      id: Date.now().toString(),
      name: fileData.fileName,
      uploadDate: new Date().toISOString(),
      rowCount: fileData.data.length,
      columnCount: fileData.headers.length,
    };
    setUploadedFiles(prev => [newFile, ...prev]);
    setCurrentAnalysis(fileData);
    setAppState(AppState.ANALYSIS);
  }, []);

  const handleSelectFileForAnalysis = (fileId: string) => {
    if (currentAnalysis && uploadedFiles.find(f => f.id === fileId)) {
        setAppState(AppState.ANALYSIS);
    } else {
        alert("File data not available. Please re-upload to analyze.");
    }
  };
  
  const handleBackToDashboard = () => {
    setAppState(AppState.DASHBOARD);
  };

  const renderContent = () => {
    switch (appState) {
      case AppState.LOGIN:
        return <LoginPage onLoginSuccess={handleLoginSuccess} />;
      case AppState.DASHBOARD:
        return (
          <Dashboard
            files={uploadedFiles}
            onFileProcessed={handleFileProcessed}
            onSelectFile={handleSelectFileForAnalysis}
          />
        );
      case AppState.ANALYSIS:
        return currentAnalysis ? (
          <AnalysisView
            analysisData={currentAnalysis}
            onBack={handleBackToDashboard}
          />
        ) : null; // Should not happen if logic is correct
      case AppState.PROFILE:
        return <ProfilePage onBack={handleBackToDashboard} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      {appState !== AppState.LOGIN && <Header onLogout={handleLogout} onGoToProfile={handleGoToProfile} />}
      <main className="p-4 sm:p-6 lg:p-8">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;