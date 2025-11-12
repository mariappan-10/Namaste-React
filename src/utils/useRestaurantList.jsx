import { useEffect, useState } from "react";
import { RESTAURANT_LIST_API } from "../utils/constants";

const useRestaurantList = () => {
  const [restaurantList, setRestaurantList] = useState([]);
  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    try {
      const resList = await fetch(RESTAURANT_LIST_API);
      const json = await resList.json();

      console.log(json);
      setRestaurantList(
        json.data.data.cards[1].card.card.gridElements.infoWithStyle.restaurants
      );
    } catch (err) {
      console.error("Fetch restaurants error:", err);
    }
  };

  return restaurantList;
};

export default useRestaurantList;
