import React from "react";
import { useNavigate } from "react-router-dom";
import { useAppStore } from "../../store/appStore";

const ProductCard = ({ item }) => {
  const { addCart } = useAppStore();
  const navigate = useNavigate();

  const productName = (name) =>
    name.length > 40 ? name.substring(0, 40) + "..." : name;

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col justify-between relative transition-transform duration-200 hover:scale-[1.015]">
      {/* Product Image */}
      <div
        className="h-48 sm:h-56 w-full cursor-pointer overflow-hidden"
        onClick={() => navigate(`/product/${item.id}`)}
      >
        <img
          src={item.image}
          alt={item.title}
          className="h-full w-full object-contain p-4 transition-transform duration-300 hover:scale-105"
        />
      </div>

      {/* Product Info */}
      <div className="px-4 py-3 flex flex-col gap-2">
        <h2
          className="text-[15px] font-medium text-gray-800 cursor-pointer hover:underline"
          onClick={() => navigate(`/product/${item.id}`)}
        >
          {productName(item.title)}
        </h2>

        <div className="text-[17px] font-semibold text-gray-900">
          ₹ <span className="text-red-500">{Math.ceil(item.price * 81)}</span>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={() => addCart(item, navigate)}
          className="w-full mt-2 bg-black text-white text-sm font-semibold py-2 rounded-md hover:bg-gray-800 transition"
        >
          Add to Cart
        </button>
      </div>

      {/* Rating Count */}
      <div className="absolute top-3 left-3 bg-yellow-400 text-black text-xs font-bold px-2 py-1 rounded-full shadow-sm">
        {item.rating.count} sold
      </div>
    </div>
  );
};

export default ProductCard;
