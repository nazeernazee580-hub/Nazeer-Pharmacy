import React from 'react';

export function Skeleton({ className = 'h-4 w-full rounded-lg' }) {
  return <div className={`skeleton-shimmer ${className}`} aria-hidden="true" />;
}

export function MedicineCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col gap-3">
      <Skeleton className="h-40 w-full rounded-xl" />
      <Skeleton className="h-4 w-3/4 rounded-md" />
      <Skeleton className="h-3 w-1/2 rounded-md" />
      <div className="flex justify-between items-center pt-2">
        <Skeleton className="h-6 w-20 rounded-md" />
        <Skeleton className="h-9 w-24 rounded-xl" />
      </div>
    </div>
  );
}

export default Skeleton;
