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
    <div className="m-4 p-4 w-60 bg-gray-100 hover:shadow-lg rounded-lg">
      <img
        className="size-45 rounded-2xl w-full h-36 object-cover"
        src={imageUrl}
        alt="Restaurant Logo"
      />
      <h2 className="font-bold py-2 text-lg">{name}</h2>
      <h3>{cuisines.join(", ")}</h3>
      <h4>{costForTwo}</h4>
      <h4>{avgRating} stars</h4>
      <h4>{deliveryTime} minutes</h4>
      <h4>{areaName}</h4>
    </div>
  );
};

export default RestaurantCard;
