// Restaurant Card Shimmer for Home Page
export const RestaurantCardShimmer = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-2 py-8">
        <div className="flex flex-wrap justify-start">
          {Array(12).fill("").map((_, index) => (
            <div key={index} className="m-4 w-60 animate-pulse">
              <div className="relative">
                <div className="w-full h-40 bg-gray-300 rounded-2xl"></div>
              </div>
              <div className="pt-3">
                <div className="h-5 bg-gray-300 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-300 rounded w-1/2 mb-2"></div>
                <div className="h-3 bg-gray-300 rounded w-2/3 mb-2"></div>
                <div className="h-3 bg-gray-300 rounded w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Menu Shimmer for Restaurant Menu Page
export const MenuShimmer = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Shimmer */}
      <div className="bg-gradient-to-b from-gray-800 to-gray-700 py-8 animate-pulse">
        <div className="max-w-4xl mx-auto px-6">
          <div className="h-8 bg-gray-600 rounded w-1/3 mb-3"></div>
          <div className="h-4 bg-gray-600 rounded w-1/2 mb-4"></div>
          <div className="flex items-center gap-4">
            <div className="h-4 bg-gray-600 rounded w-20"></div>
            <div className="h-4 bg-gray-600 rounded w-24"></div>
            <div className="h-4 bg-gray-600 rounded w-28"></div>
          </div>
        </div>
      </div>

      {/* Menu Items Shimmer */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="h-6 bg-gray-300 rounded w-32 mb-6 animate-pulse"></div>
        <div className="space-y-4">
          {Array(8).fill("").map((_, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-5 shadow-sm border border-gray-200 flex justify-between items-start animate-pulse"
            >
              <div className="flex-1">
                <div className="h-5 bg-gray-300 rounded w-2/3 mb-2"></div>
                <div className="h-3 bg-gray-300 rounded w-full mb-2"></div>
                <div className="h-3 bg-gray-300 rounded w-4/5 mb-3"></div>
                <div className="h-4 bg-gray-300 rounded w-20"></div>
              </div>
              <div className="ml-4">
                <div className="w-28 h-28 bg-gray-300 rounded-lg"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Grocery Shimmer for Grocery Page
export const GroceryShimmer = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Shimmer */}
        <div className="text-center mb-12 animate-pulse">
          <div className="w-16 h-16 bg-gray-300 rounded-full mx-auto mb-4"></div>
          <div className="h-8 bg-gray-300 rounded w-1/3 mx-auto mb-4"></div>
          <div className="h-4 bg-gray-300 rounded w-1/2 mx-auto"></div>
        </div>

        {/* Category Cards Shimmer */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {Array(6).fill("").map((_, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 text-center animate-pulse"
            >
              <div className="w-16 h-16 bg-gray-300 rounded-full mx-auto mb-4"></div>
              <div className="h-5 bg-gray-300 rounded w-3/4 mx-auto mb-2"></div>
              <div className="h-3 bg-gray-300 rounded w-full mx-auto"></div>
            </div>
          ))}
        </div>

        {/* Banner Shimmer */}
        <div className="bg-gray-300 rounded-2xl p-8 animate-pulse">
          <div className="h-8 bg-gray-400 rounded w-1/2 mx-auto mb-4"></div>
          <div className="h-6 bg-gray-400 rounded w-2/3 mx-auto mb-6"></div>
          <div className="h-12 bg-gray-400 rounded w-32 mx-auto"></div>
        </div>
      </div>
    </div>
  );
};

// Default export for backward compatibility
const Shimmer = RestaurantCardShimmer;
export default Shimmer;
