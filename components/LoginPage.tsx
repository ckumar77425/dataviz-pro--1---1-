
import React, { useState } from 'react';
import { ChartBarIcon } from './icons/ChartBarIcon.tsx';
import { GoogleIcon } from './icons/GoogleIcon.tsx';
import { EmailIcon } from './icons/EmailIcon.tsx';
import { LockIcon } from './icons/LockIcon.tsx';
import { EyeIcon } from './icons/EyeIcon.tsx';
import { EyeSlashIcon } from './icons/EyeSlashIcon.tsx';
import { SpinnerIcon } from './icons/SpinnerIcon.tsx';

interface LoginPageProps {
  onLoginSuccess: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!password) {
      setError('Please enter a password.');
      return;
    }

    setIsLoading(true);

    // Simulate an API call
    setTimeout(() => {
      // In a real app, you would handle success/error from the API
      // For this simulation, we will always succeed.
      setIsLoading(false);
      onLoginSuccess();
    }, 1500);
  };

  const handleGoogleLogin = () => {
    alert("Simulating Google Login...");
    onLoginSuccess();
  };
  
  const handleForgotPassword = () => {
    alert("A real app would send a password reset link to your email!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4 py-12">
      <div className="w-full max-w-md p-8 space-y-6 bg-gray-800/70 backdrop-blur-xl border border-gray-700/50 rounded-2xl shadow-2xl">
        <div className="text-center">
          <div className="flex justify-center items-center mb-4">
            <ChartBarIcon className="h-12 w-12 text-indigo-400" />
          </div>
          <h1 className="text-3xl font-extrabold text-white">Sign in to DataViz Pro</h1>
          <p className="mt-2 text-gray-400">Unlock your data's potential</p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleLogin} noValidate>
          <div className="space-y-4">
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <EmailIcon className="h-5 w-5 text-gray-400" />
              </span>
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="appearance-none rounded-md relative block w-full pl-10 pr-3 py-3 border border-gray-600 bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm transition-shadow"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
              />
            </div>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <LockIcon className="h-5 w-5 text-gray-400" />
              </span>
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                required
                className="appearance-none rounded-md relative block w-full pl-10 pr-10 py-3 border border-gray-600 bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm transition-shadow"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 px-3 flex items-center text-gray-400 hover:text-indigo-400 transition-colors"
                aria-label={showPassword ? "Hide password" : "Show password"}
                disabled={isLoading}
              >
                {showPassword ? <EyeSlashIcon className="h-5 w-5"/> : <EyeIcon className="h-5 w-5"/>}
              </button>
            </div>
          </div>
          
          {error && <p className="text-red-400 text-sm text-center font-medium">{error}</p>}

          <div className="flex items-center justify-end">
            <div className="text-sm">
              <button 
                type="button" 
                onClick={handleForgotPassword} 
                className="font-medium text-indigo-400 hover:text-indigo-300 disabled:opacity-50 transition-colors"
                disabled={isLoading}
              >
                Forgot your password?
              </button>
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={isLoading}
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500 disabled:bg-indigo-800 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? (
                <>
                  <SpinnerIcon className="animate-spin h-5 w-5 mr-3" />
                  Signing In...
                </>
              ) : (
                'Sign in'
              )}
            </button>
          </div>
        </form>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-600" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-gray-800 text-gray-400 rounded-full">OR</span>
          </div>
        </div>

        <div>
            <button
              onClick={handleGoogleLogin}
              type="button"
              disabled={isLoading}
              className="w-full inline-flex justify-center py-3 px-4 border border-gray-600 rounded-md shadow-sm bg-gray-700 text-sm font-medium text-white hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500 disabled:opacity-50 transition-colors"
            >
              <GoogleIcon className="w-5 h-5 mr-2 -ml-1" />
              Sign in with Google
            </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
