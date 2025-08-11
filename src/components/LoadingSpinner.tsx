import React from 'react';

interface LoadingSpinnerProps {
  isVisible: boolean;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ isVisible }) => {
  if (!isVisible) return null;

  return (
    <div className="loading-overlay fixed inset-0 z-50 flex items-center justify-center">
      <div className="text-center">
        <div className="futuristic-spinner relative mb-6"></div>
        <p className="text-primary font-medium text-lg">Generating amazing content...</p>
        <div className="w-24 h-1 bg-gradient-to-r from-primary/50 via-primary to-primary/50 mx-auto mt-4 rounded-full animate-pulse"></div>
      </div>
    </div>
  );
};

export default LoadingSpinner;