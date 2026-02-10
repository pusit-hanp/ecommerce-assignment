export const SkeletonLoader = () => (
  <div className="flex flex-col rounded-lg border border-gray-200 p-4 shadow-sm animate-pulse">
    <div className="h-48 w-full bg-gray-200 rounded-md mb-4"></div>
    <div className="h-4 w-3/4 bg-gray-200 rounded mb-2"></div>
    <div className="h-4 w-1/2 bg-gray-200 rounded mb-4"></div>
    <div className="mt-auto flex justify-between items-center">
      <div className="h-6 w-16 bg-gray-200 rounded"></div>
      <div className="h-8 w-20 bg-gray-200 rounded-full"></div>
    </div>
  </div>
);
