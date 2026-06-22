import React from 'react';

/**
 * LoadingSpinner — Full-screen loading state with animated spinner.
 */
const LoadingSpinner = () => (
  <div
    id="loading-screen"
    className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-white"
  >
    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-500 mb-4" />
    <h2 className="text-xl font-semibold animate-pulse">
      Loading amazing shows...
    </h2>
  </div>
);

export default LoadingSpinner;
