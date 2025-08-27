
import React, { useState, useRef } from 'react';
import { BackIcon } from './icons/BackIcon.tsx';
import { CameraIcon } from './icons/CameraIcon.tsx';

interface ProfilePageProps {
  onBack: () => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ onBack }) => {
  const [userName, setUserName] = useState('Alex Doe');
  const [isEditing, setIsEditing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSave = () => {
    setIsEditing(false);
    setShowSuccess(true);
    // In a real app, you'd make an API call here.
    setTimeout(() => setShowSuccess(false), 2000);
  };
  
  const handlePictureChange = () => {
    fileInputRef.current?.click();
  };

  const handleFileSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      // In a real app, you would upload this file.
      // For now, we just show an alert.
      alert(`Simulating upload of ${e.target.files[0].name}`);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <div>
          <button onClick={onBack} className="flex items-center text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors">
            <BackIcon className="h-5 w-5 mr-2"/>
            Back to Dashboard
          </button>
          <h1 className="text-3xl font-bold text-white mt-1">My Profile</h1>
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg shadow-lg p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div className="flex flex-col items-center md:col-span-1">
            <div className="relative">
              <img
                className="h-32 w-32 rounded-full object-cover ring-4 ring-indigo-500"
                src="https://i.pravatar.cc/150?u=a042581f4e29026704d"
                alt="User avatar"
              />
              <button
                onClick={handlePictureChange}
                className="absolute bottom-0 right-0 bg-gray-700 hover:bg-gray-600 text-white rounded-full p-2 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500 transition-colors"
                aria-label="Change profile picture"
              >
                <CameraIcon className="h-5 w-5" />
              </button>
              <input type="file" ref={fileInputRef} onChange={handleFileSelected} className="hidden" accept="image/png, image/jpeg" />
            </div>
          </div>

          <div className="md:col-span-2 space-y-6">
            <div>
              <label htmlFor="userName" className="block text-sm font-medium text-gray-400">Name</label>
              <div className="mt-1 flex rounded-md shadow-sm">
                <input
                  type="text"
                  name="userName"
                  id="userName"
                  className="flex-1 block w-full min-w-0 rounded-none rounded-l-md bg-gray-700 border-gray-600 text-white focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm px-3 py-2"
                  value={userName}
                  onChange={(e) => {
                    setUserName(e.target.value);
                    if (!isEditing) setIsEditing(true);
                  }}
                />
                <button
                  onClick={handleSave}
                  disabled={!isEditing}
                  className="inline-flex items-center px-4 py-2 border border-l-0 border-indigo-600 rounded-r-md bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-500 disabled:bg-indigo-800 disabled:cursor-not-allowed disabled:text-gray-400 transition-colors"
                >
                  Save
                </button>
              </div>
               {showSuccess && <p className="mt-2 text-sm text-green-400">Profile saved successfully!</p>}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-400">Email Address</label>
              <div className="mt-1">
                <p id="email" className="text-gray-300 sm:text-sm">alex.doe@example.com</p>
                <p className="text-xs text-gray-500 mt-1">Email cannot be changed.</p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400">Member Since</label>
              <div className="mt-1">
                <p className="text-gray-300 sm:text-sm">{new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
