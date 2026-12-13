import React from 'react';
import { cn } from '../../utils/cn.js';

export const Skeleton = ({ className = '', ...props }) => {
  return (
    <div
      className={cn('animate-pulse bg-paper-200 border border-ink/15 rounded-xl', className)}
      {...props}
    />
  );
};

export const CardSkeleton = () => {
  return (
    <div className="bg-white border-2 border-ink rounded-2xl p-5 space-y-4 shadow-clay-sm">
      <div className="flex items-center justify-between">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-5 w-16" />
      </div>
      <Skeleton className="h-3 w-full" />
      <Skeleton className="h-3 w-4/5" />
      <div className="pt-3 border-t-2 border-ink flex items-center justify-between">
        <div className="flex -space-x-1.5">
          <Skeleton className="w-6 h-6" />
          <Skeleton className="w-6 h-6" />
        </div>
        <Skeleton className="h-3 w-16" />
      </div>
    </div>
  );
};

export const TableSkeleton = ({ rows = 5 }) => {
  return (
    <div className="bg-white border-2 border-ink rounded-2xl p-4 divide-y-2 divide-ink shadow-clay-sm">
      <div className="flex items-center justify-between pb-3">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-4 w-24" />
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Skeleton className="w-8 h-8" />
            <div className="space-y-1.5">
              <Skeleton className="h-3 w-28" />
              <Skeleton className="h-2.5 w-40" />
            </div>
          </div>
          <Skeleton className="h-5 w-20" />
        </div>
      ))}
    </div>
  );
};

export default Skeleton;
