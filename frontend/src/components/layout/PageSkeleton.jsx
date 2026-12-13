import React from 'react';

export const PageSkeleton = () => {
  return (
    <div className="w-full min-h-[60vh] flex flex-col items-center justify-center p-8">
      <div className="bg-white border border-paper-200 rounded-2xl shadow-xs p-6 flex flex-col items-center space-y-3.5 w-60">
        <div className="w-9 h-9 bg-signal/15 text-signal rounded-xl flex items-center justify-center font-heading font-bold text-sm animate-pulse">
          TF
        </div>
        <div className="space-y-2 w-full">
          <div className="h-2.5 w-3/4 bg-paper-200 rounded-full mx-auto animate-pulse" />
          <div className="h-2 w-full bg-paper-100 rounded-full mx-auto animate-pulse" />
        </div>
      </div>
    </div>
  );
};

export default PageSkeleton;
