
import React from 'react';
import { ChartBarIcon } from './icons/ChartBarIcon.tsx';
import { LogoutIcon } from './icons/LogoutIcon.tsx';
import { UserCircleIcon } from './icons/UserCircleIcon.tsx';

interface HeaderProps {
  onLogout: () => void;
  onGoToProfile: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLogout, onGoToProfile }) => {
  return (
    <header className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <ChartBarIcon className="h-8 w-8 text-indigo-400" />
            <span className="ml-3 text-2xl font-bold text-white tracking-tight">DataViz Pro</span>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={onGoToProfile}
              className="flex items-center p-2 border border-transparent text-sm font-medium rounded-full text-gray-300 hover:bg-gray-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500 transition-colors"
              aria-label="View Profile"
            >
              <UserCircleIcon className="h-6 w-6" />
            </button>
            <button
              onClick={onLogout}
              className="flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-gray-300 hover:bg-gray-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500 transition-colors"
            >
              <LogoutIcon className="h-5 w-5 mr-2" />
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;