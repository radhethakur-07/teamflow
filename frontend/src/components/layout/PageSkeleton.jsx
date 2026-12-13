import React from 'react';
import { BrandEmblem } from '../common/BrandEmblem.jsx';

export const PageSkeleton = () => {
  return (
    <div className="w-full min-h-[60vh] flex flex-col items-center justify-center p-8 bg-bone">
      <div className="bg-stone-100 border border-stone-300 rounded-[12px] shadow-xs p-7 flex flex-col items-center space-y-4 w-64">
        <BrandEmblem size={44} className="animate-pulse" />
        <div className="space-y-2 w-full">
          <div className="h-2.5 w-3/4 bg-stone-300 rounded-[6px] mx-auto animate-pulse" />
          <div className="h-2 w-full bg-stone-200 rounded-[6px] mx-auto animate-pulse" />
        </div>
      </div>
    </div>
  );
};

export default PageSkeleton;
