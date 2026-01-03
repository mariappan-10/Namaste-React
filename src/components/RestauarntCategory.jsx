import ItemList from "./ItemList";
import { useState } from "react";

const RestauarntCategory = ({ data, showItem, setShowIndex }) => {
  const toggleItemVisibility = () => {
    setShowIndex();
  };
  return (
    <div>
      <div className="w-6/12 mx-auto my-4 bg-gray-100 shadow-lg p-4">
        <div
          className="flex justify-between hover:cursor-pointer"
          onClick={toggleItemVisibility}
        >
          <span className="font-bold text-lg">
            {data.title} ({data.itemCards.length})
          </span>
          {showItem && <ItemList items={data.itemCards} />}
          <span> ⬇️ </span>
        </div>
      </div>
    </div>
  );
};

export default RestauarntCategory;
