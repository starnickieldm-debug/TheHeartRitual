import React from 'react';

export default function LoadingSkeleton({ type = 'card', count = 3, className = '' }) {
  const items = Array.from({ length: count });

  if (type === 'hero') {
    return (
      <div className="w-full max-w-4xl mx-auto flex flex-col items-center space-y-4">
        <div className="h-6 w-32 skeleton-shimmer rounded-full" />
        <div className="h-14 w-3/4 skeleton-shimmer rounded-2xl" />
        <div className="h-7 w-1/2 skeleton-shimmer rounded-xl" />
        <div className="h-4 w-5/6 skeleton-shimmer rounded-md" />
        <div className="flex gap-4 pt-4">
          <div className="h-12 w-44 skeleton-shimmer rounded-full" />
          <div className="h-12 w-44 skeleton-shimmer rounded-full" />
        </div>
      </div>
    );
  }

  if (type === 'horizontal-card') {
    return (
      <div className={`space-y-6 ${className}`} aria-busy="true" aria-label="Loading">
        {items.map((_, i) => (
          <div
            key={i}
            className="bg-offwhite-pure rounded-3xl p-6 border border-beige-200 flex flex-col lg:flex-row gap-6"
          >
            <div className="lg:w-2/5 h-60 skeleton-shimmer rounded-2xl" />
            <div className="lg:w-3/5 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="h-4 w-28 skeleton-shimmer rounded-full" />
                <div className="h-8 w-3/4 skeleton-shimmer rounded-xl" />
                <div className="h-4 w-1/2 skeleton-shimmer rounded-md" />
                <div className="h-16 w-full skeleton-shimmer rounded-xl mt-2" />
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-beige-200">
                <div className="h-3 w-32 skeleton-shimmer rounded" />
                <div className="h-10 w-36 skeleton-shimmer rounded-full" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 ${className}`}
      aria-busy="true"
      aria-label="Loading"
    >
      {items.map((_, i) => (
        <div
          key={i}
          className="bg-offwhite-pure rounded-3xl overflow-hidden border border-beige-200 shadow-soft flex flex-col"
        >
          <div className="h-56 skeleton-shimmer w-full" />
          <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
            <div className="space-y-2.5">
              <div className="h-4 w-24 skeleton-shimmer rounded-full" />
              <div className="h-7 w-4/5 skeleton-shimmer rounded-lg" />
              <div className="h-3 w-1/2 skeleton-shimmer rounded" />
              <div className="h-12 w-full skeleton-shimmer rounded-lg mt-2" />
            </div>
            <div className="pt-4 border-t border-beige-200 flex justify-between items-center">
              <div className="h-3 w-20 skeleton-shimmer rounded" />
              <div className="h-9 w-28 skeleton-shimmer rounded-full" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
