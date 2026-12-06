import React from 'react';
import { LuxurySkeleton } from '@/components/ui/EmptyState';

export default function GlobalLoading() {
  return (
    <div className="min-h-screen bg-[#101010] px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <LuxurySkeleton className="h-14 w-64" />
        <LuxurySkeleton className="h-72 w-full rounded-royal" />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <LuxurySkeleton className="h-36 w-full" />
          <LuxurySkeleton className="h-36 w-full" />
          <LuxurySkeleton className="h-36 w-full" />
          <LuxurySkeleton className="h-36 w-full" />
        </div>
      </div>
    </div>
  );
}
