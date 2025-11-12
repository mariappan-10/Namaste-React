import RestaurantCard from "./RestaurantCard";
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

  //useEffect to set restaurant list when resList changes
  useEffect(() => {
    if (resList) {
      setListOfRestaurants(resList);
      setFilteredRestaurants(resList);
    }
  }, [resList]);

  if (!isOnline) {
    return <h1>🔴 You are offline. Please check your internet connection.</h1>;
  }

  if (listOfRestaurants.length === 0) {
    return <Shimmer />;
  }

  return (
    <div className="body">
      <div className="search m-4 p-4">
        <input
          type="text"
          className="border border-black "
          value={searchText}
          onChange={(e) => {
            setSearchText(e.target.value);
          }}
        ></input>
        <button
          className="px-4 py-2 bg-green-500 m-4 text-white rounded-lg hover:shadow-lg hover:cursor-pointer"
          onClick={() => {
            const filteredSearchList = listOfRestaurants.filter((restaurant) =>
              restaurant.info.name
                .toLowerCase()
                .includes(searchText.toLowerCase())
            );
            setFilteredRestaurants(filteredSearchList);
          }}
        >
          Search
        </button>
        <button
          className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:shadow-lg hover:cursor-pointer"
          onClick={() => {
            const filteredTopRestaurant = listOfRestaurants.filter(
              (restaurant) => restaurant.info.avgRating >= 4.5
            );
            setFilteredRestaurants(filteredTopRestaurant);
          }}
        >
          Top Rated
        </button>
      </div>

      <div className="flex flex-wrap justify-left">
        {filteredRestaurants.map((restaurant) => (
          <Link
            key={restaurant.info.id}
            to={"/restaurant/" + restaurant.info.id}
          >
            <RestaurantCard restaurant={restaurant} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Body;
