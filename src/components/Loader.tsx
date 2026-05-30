import React from 'react';

export const Loader: React.FC = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-[#0052FE] border-t-transparent rounded-full animate-spin"></div>
        <p className="text-[#334155]">Loading your holdings...</p>
      </div>
    </div>
  );
};
