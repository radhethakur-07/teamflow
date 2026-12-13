import React from 'react';

export const PageSkeleton = () => {
  return (
    <div className="w-full min-h-[60vh] flex flex-col items-center justify-center p-8">
      <div className="bg-white border-2 border-ink rounded-3xl shadow-clay-lg p-6 flex flex-col items-center space-y-4 w-64">
        <div className="w-12 h-12 bg-ochre-400 border-2 border-ink rounded-2xl shadow-clay-sm -rotate-3 flex items-center justify-center font-display text-base text-ink animate-pulse">
          TF
        </div>
        <div className="space-y-2 w-full">
          <div className="h-3 w-3/4 bg-paper-200 rounded-lg mx-auto animate-pulse" />
          <div className="h-2.5 w-full bg-paper-100 rounded-lg mx-auto animate-pulse" />
        </div>
      </div>
    </div>
  );
};

export default PageSkeleton;
