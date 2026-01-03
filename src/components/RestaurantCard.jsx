import { cloudinaryBaseUrl } from "../utils/constants";

const RestaurantCard = (props) => {
  const {
    name,
    cuisines,
    cloudinaryImageId,
    costForTwo,
    avgRating,
    areaName,
    sla: { deliveryTime },
  } = props.restaurant.info;
  const imageUrl = cloudinaryBaseUrl + cloudinaryImageId;
  return (
    <div className="m-4 w-60 hover:scale-95 transition-transform duration-200 cursor-pointer">
      <div className="relative">
        <img
          className="rounded-2xl w-full h-40 object-cover"
          src={imageUrl}
          alt="Restaurant Logo"
        />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent rounded-b-2xl p-2">
          <p className="text-white text-sm font-bold">{costForTwo}</p>
        </div>
      </div>
      <div className="pt-3">
        <h2 className="font-bold text-lg text-gray-800 truncate">{name}</h2>
        <div className="flex items-center gap-1 my-1">
          <span
            className={`text-sm font-semibold ${
              avgRating >= 4 ? "text-green-600" : "text-orange-600"
            }`}
          >
            ★ {avgRating}
          </span>
          <span className="text-gray-600 text-sm">• {deliveryTime} mins</span>
        </div>
        <p className="text-gray-600 text-sm truncate">{cuisines.join(", ")}</p>
        <p className="text-gray-600 text-sm truncate">{areaName}</p>
      </div>
    </div>
  );
};

export const withPromotedLabel = (RestaurantCard) => {
  return (props) => {
    return (
      <div>
        <label className="absolute bg-black text-white m-2 p-2 rounded-lg">
          Promoted
        </label>
        <RestaurantCard {...props} />
      </div>
    );
  };
};

export default RestaurantCard;
