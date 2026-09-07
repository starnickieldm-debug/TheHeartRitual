import React from 'react';

export default function LoadingSkeleton({ type = 'card', count = 3, className = '' }) {
  const items = Array.from({ length: count });

  if (type === 'hero') {
    return (
      <div className="w-full max-w-4xl mx-auto animate-pulse flex flex-col items-center space-y-4">
        <div className="h-6 w-32 bg-offwhite/30 rounded-full" />
        <div className="h-16 w-3/4 bg-offwhite/40 rounded-2xl" />
        <div className="h-8 w-1/2 bg-offwhite/30 rounded-xl" />
        <div className="h-4 w-5/6 bg-offwhite/20 rounded-md" />
        <div className="flex gap-4 pt-4">
          <div className="h-12 w-44 bg-offwhite/40 rounded-full" />
          <div className="h-12 w-44 bg-offwhite/30 rounded-full" />
        </div>
      </div>
    );
  }

  if (type === 'horizontal-card') {
    return (
      <div className={`space-y-6 ${className}`}>
        {items.map((_, i) => (
          <div
            key={i}
            className="bg-offwhite rounded-3xl p-6 border border-beige-200 animate-pulse flex flex-col lg:flex-row gap-6"
          >
            <div className="lg:w-2/5 h-60 bg-beige-200 rounded-2xl" />
            <div className="lg:w-3/5 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="h-4 w-28 bg-beige-200 rounded-full" />
                <div className="h-8 w-3/4 bg-beige-300 rounded-xl" />
                <div className="h-4 w-1/2 bg-beige-200 rounded-md" />
                <div className="h-16 w-full bg-beige-100 rounded-xl mt-4" />
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-beige-200">
                <div className="h-3 w-32 bg-beige-200 rounded" />
                <div className="h-10 w-36 bg-beige-300 rounded-full" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Default Grid Cards Skeleton
  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ${className}`}>
      {items.map((_, i) => (
        <div
          key={i}
          className="bg-offwhite rounded-3xl overflow-hidden border border-beige-200 shadow-soft animate-pulse flex flex-col"
        >
          <div className="h-56 bg-beige-200 w-full" />
          <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="h-4 w-24 bg-beige-200 rounded-full" />
              <div className="h-7 w-4/5 bg-beige-300 rounded-lg" />
              <div className="h-3 w-1/2 bg-beige-200 rounded" />
              <div className="h-12 w-full bg-beige-100 rounded-lg mt-2" />
            </div>
            <div className="pt-4 border-t border-beige-200 flex justify-between items-center">
              <div className="h-3 w-20 bg-beige-200 rounded" />
              <div className="h-8 w-24 bg-beige-300 rounded-full" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
