import React from 'react';
import { BrandMark } from '../common/BotanicalMotifs.jsx';

export const PageSkeleton = () => {
  return (
    <div className="w-full min-h-[60vh] flex flex-col items-center justify-center p-8 bg-washi-grain">
      <div className="bg-cream-50 border-2 border-forest-900 rounded-3xl shadow-postal-sm p-6 flex flex-col items-center space-y-3.5 w-64">
        <BrandMark size={38} variant="forest" className="animate-pulse" />
        <div className="space-y-2 w-full">
          <div className="h-2.5 w-3/4 bg-forest-100 rounded-full mx-auto animate-pulse" />
          <div className="h-2 w-full bg-ivory rounded-full mx-auto animate-pulse" />
        </div>
      </div>
    </div>
  );
};

export default PageSkeleton;
