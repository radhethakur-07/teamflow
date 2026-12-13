import React from 'react';
import { BrandMark } from '../common/BotanicalMotifs.jsx';

export const PageSkeleton = () => {
  return (
    <div className="w-full min-h-[60vh] flex flex-col items-center justify-center p-8 mat-washi">
      <div className="bg-cream-50 border-[1.5px] border-forest-900 rounded-none p-7 flex flex-col items-center space-y-4 w-64">
        <BrandMark size={38} variant="forest" className="animate-pulse" />
        <div className="space-y-2 w-full">
          <div className="h-2.5 w-3/4 bg-forest-100 rounded-none mx-auto animate-pulse" />
          <div className="h-2 w-full bg-cream-200 rounded-none mx-auto animate-pulse" />
        </div>
      </div>
    </div>
  );
};

export default PageSkeleton;
