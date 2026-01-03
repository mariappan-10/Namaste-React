import RestaurantCard, { withPromotedLabel } from "./RestaurantCard";
import { useState, useEffect } from "react";
import Shimmer from "./Shimmer";
import { Link } from "react-router";
import useRestaurantList from "../utils/useRestaurantList";
import useOnlineStatus from "../utils/useOnlineStatus";

const Body = () => {
  //State Variables
  const [listOfRestaurants, setListOfRestaurants] = useState([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);
  const [searchText, setSearchText] = useState("");

  //Custom Hook
  const resList = useRestaurantList();
  const isOnline = useOnlineStatus();
  const PromotedRestaurantCard = withPromotedLabel(RestaurantCard);

  //useEffect to set restaurant list when resList changes
  useEffect(() => {
    if (resList) {
      setListOfRestaurants(resList);
      setFilteredRestaurants(resList);
    }
  }, [resList]);

  if (!isOnline) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="text-6xl mb-4">🔴</div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            You're Offline
          </h1>
          <p className="text-gray-600">
            Please check your internet connection.
          </p>
        </div>
      </div>
    );
  }

  if (listOfRestaurants.length === 0) {
    return <Shimmer />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Search and Filter Section */}
      <div className="bg-white shadow-sm border-b border-gray-200 sticky top-16 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex flex-wrap items-center gap-4">
            {/* Search Bar */}
            <div className="flex-1 min-w-[300px] relative">
              <input
                type="text"
                placeholder="Search for restaurants..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                value={searchText}
                onChange={(e) => {
                  setSearchText(e.target.value);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    const filteredSearchList = listOfRestaurants.filter(
                      (restaurant) =>
                        restaurant.info.name
                          .toLowerCase()
                          .includes(searchText.toLowerCase())
                    );
                    setFilteredRestaurants(filteredSearchList);
                  }
                }}
              />
              <button
                className="absolute right-2 top-1/2 transform -translate-y-1/2 px-6 py-2 bg-swiggy-orange hover:bg-swiggy-dark-orange text-white rounded-lg font-semibold transition-colors"
                onClick={() => {
                  const filteredSearchList = listOfRestaurants.filter(
                    (restaurant) =>
                      restaurant.info.name
                        .toLowerCase()
                        .includes(searchText.toLowerCase())
                  );
                  setFilteredRestaurants(filteredSearchList);
                }}
              >
                Search
              </button>
            </div>

            {/* Filter Buttons */}
            <div className="flex gap-3">
              <button
                className="px-5 py-3 bg-white border-2 border-gray-300 text-gray-700 rounded-lg hover:border-swiggy-orange hover:text-swiggy-orange font-semibold transition-all"
                onClick={() => {
                  const filteredTopRestaurant = listOfRestaurants.filter(
                    (restaurant) => restaurant.info.avgRating >= 4.5
                  );
                  setFilteredRestaurants(filteredTopRestaurant);
                }}
              >
                ★ Top Rated
              </button>
              <button
                className="px-5 py-3 bg-white border-2 border-gray-300 text-gray-700 rounded-lg hover:border-swiggy-orange hover:text-swiggy-orange font-semibold transition-all"
                onClick={() => {
                  setFilteredRestaurants(listOfRestaurants);
                  setSearchText("");
                }}
              >
                Clear Filters
              </button>
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-3 text-sm text-gray-600">
            Showing {filteredRestaurants.length} of {listOfRestaurants.length}{" "}
            restaurants
          </div>
        </div>
      </div>

      {/* Restaurant Grid */}
      <div className="max-w-7xl mx-auto px-2 py-8">
        <div className="flex flex-wrap justify-start">
          {filteredRestaurants.map((restaurant) => (
            <Link
              key={restaurant.info.id}
              to={"/restaurant/" + restaurant.info.id}
            >
              {restaurant.info.veg ? (
                <PromotedRestaurantCard restaurant={restaurant} />
              ) : (
                <RestaurantCard restaurant={restaurant} />
              )}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Body;
