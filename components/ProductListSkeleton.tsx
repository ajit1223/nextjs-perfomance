export default function ProductListSkeleton() {
  // This just shows 3 grey boxes to mimic our product cards
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-2xl">
      <div className="border rounded-lg p-4 shadow-lg animate-pulse">
        <div className="w-full h-48 bg-gray-200 rounded-md mb-4"></div>
        <div className="h-6 bg-gray-200 rounded-md w-3/4 mb-2"></div>
        <div className="h-5 bg-gray-200 rounded-md w-1/2"></div>
      </div>
      <div className="border rounded-lg p-4 shadow-lg animate-pulse">
        <div className="w-full h-48 bg-gray-200 rounded-md mb-4"></div>
        <div className="h-6 bg-gray-200 rounded-md w-3/4 mb-2"></div>
        <div className="h-5 bg-gray-200 rounded-md w-1/2"></div>
      </div>
      <div className="border rounded-lg p-4 shadow-lg animate-pulse">
        <div className="w-full h-48 bg-gray-200 rounded-md mb-4"></div>
        <div className="h-6 bg-gray-200 rounded-md w-3/4 mb-2"></div>
        <div className="h-5 bg-gray-200 rounded-md w-1/2"></div>
      </div>
    </div>
  );
}
