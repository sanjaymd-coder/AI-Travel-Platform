import React from 'react';

const SkeletonCard = () => (
    <div className="rounded-lg shadow-md overflow-hidden animate-pulse">
        <div className="aspect-[16/10] bg-gray-300 dark:bg-gray-700"></div>
        <div className="absolute inset-0"></div>
    </div>
);

const SkeletonInfoPanel = () => (
    <div className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-[var(--card-color)] shadow-sm animate-pulse">
        <div className="h-12 border-b border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-800"></div>
        <div className="p-6 space-y-4">
            <div className="h-6 rounded bg-gray-300 dark:bg-gray-700 w-3/4"></div>
            <div className="h-4 rounded bg-gray-300 dark:bg-gray-700 w-1/2"></div>
            <div className="h-4 rounded bg-gray-300 dark:bg-gray-700 w-5/6"></div>
            <div className="pt-6 mt-6 border-t border-gray-200 dark:border-gray-700">
                 <div className="h-40 rounded-lg bg-gray-300 dark:bg-gray-700"></div>
            </div>
        </div>
    </div>
);


const SkeletonLoader = () => {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column Skeletons */}
            <div className="lg:col-span-7 space-y-8">
                <div className="aspect-video w-full rounded-lg bg-gray-300 dark:bg-gray-700 animate-pulse"></div>
                <div>
                    <div className="h-7 mb-4 rounded bg-gray-300 dark:bg-gray-700 w-1/3"></div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <SkeletonCard />
                        <SkeletonCard />
                        <SkeletonCard />
                        <SkeletonCard />
                    </div>
                </div>
            </div>
            {/* Right Column Skeleton */}
            <div className="lg:col-span-5">
                <div className="sticky top-24">
                   <SkeletonInfoPanel />
                </div>
            </div>
        </div>
    );
};

export default SkeletonLoader;