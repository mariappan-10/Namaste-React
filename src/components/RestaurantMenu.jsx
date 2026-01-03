import useRestaurantMenu from "../utils/useRestaurantMenu";
import { useParams } from "react-router";
import { useState } from "react";
import { MenuShimmer } from "./Shimmer";
import RestauarntCategory from "./RestauarntCategory";

const RestaurantMenu = () => {
  const { resId } = useParams();

  const resInfo = useRestaurantMenu(resId);
  const [showIndex, setShowIndex] = useState(null);

  if (resInfo === null) {
    return <MenuShimmer />;
  }

  const {
    name = "",
    cuisines = [],
    costForTwoMessage = "",
    avgRating = "",
    totalRatingsString = "",
    areaName = "",
  } = resInfo?.cards?.[2]?.card?.card?.info || {};

  const { itemCards } =
    resInfo?.cards?.[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards?.[1]?.card
      ?.card || {};

  const categories =
    resInfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards.filter(
      (card) =>
        card.card?.card?.["@type"] ===
        "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
    );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Restaurant Header */}
      <div className="bg-gradient-to-b from-gray-800 to-gray-700 text-white py-8">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-3xl font-bold mb-2">{name}</h1>
          <p className="text-gray-300 mb-3">{cuisines.join(", ")}</p>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <span className="text-green-400 font-semibold">
                ★ {avgRating}
              </span>
              <span className="text-gray-300">({totalRatingsString})</span>
            </div>
            <span className="text-gray-400">•</span>
            <span className="text-gray-300">{costForTwoMessage}</span>
            {areaName && (
              <>
                <span className="text-gray-400">•</span>
                <span className="text-gray-300">{areaName}</span>
              </>
            )}
          </div>
        </div>
      </div>
      <div>
        {categories?.map((category, idx) => (
          <RestauarntCategory
            key={
              category?.card?.card?.title ||
              category?.card?.card?.["@type"] ||
              idx
            }
            data={category?.card?.card}
            showItem={idx === showIndex ? true : false}
            setShowIndex={() => setShowIndex(idx)}
          />
        ))}
      </div>
    </div>
  );
};
export default RestaurantMenu;
