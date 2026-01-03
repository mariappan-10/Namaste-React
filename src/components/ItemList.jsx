import { useDispatch } from "react-redux";
import { addItem } from "../utils/cartSlice";
import { cloudinaryBaseUrl } from "../utils/constants";

const ItemList = ({items}) => {
  console.log("ItemList Props:", items);
  const dispatch = useDispatch();
  const handleAddItem = (item) => {
    dispatch(addItem(item));
  };
  return (
    <div>
      {items.map((itms) => (
        <div
          className="p-2 m-2 border-b-2 border-gray-200 text-left"
          key={itms.card.info.id}
        >
          <div className="absolute">
            <button
              className="px-3 py-1 bg-swiggy-orange hover:bg-swiggy-dark-orange text-white rounded-lg font-semibold transition-colors shadow-sm hover:shadow-md hover:cursor-pointer"
              onClick={() => handleAddItem(itms)}
            >
              Add +
            </button>
          </div>
          <img
            src={cloudinaryBaseUrl + itms.card.info.imageId}
            alt="item"
            className="w-25 h-25 rounded-lg"
          />
          <div className="py-2">
            <span>{itms.card.info.name}</span>
            <span>
              {" "}
              {" - ₹"}
              {itms.card.info.price / 100}
            </span>
          </div>
          <p className="text-xs">{itms.card.info.description}</p>
        </div>
      ))}
    </div>
  );
};

export default ItemList;
