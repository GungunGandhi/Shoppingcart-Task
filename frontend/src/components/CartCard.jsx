import React from "react";
import { useNavigate } from "react-router-dom";
import { HiPlus, HiMinus } from "react-icons/hi";
import { useAppStore } from "../../store/appStore";

const CartCard = ({ item }) => {
  const { removeCart, addCartQty, removeCartQty } = useAppStore();
  const navigate = useNavigate();

  const productName = (name) =>
    name.length > 40 ? name.substring(0, 40) + "..." : name;

  const price = Math.ceil(item.product.price * 81);

  return (
    <div className="w-full bg-white border border-gray-200 rounded-lg p-4 mb-4 shadow-sm flex flex-col sm:flex-row items-center justify-between">
      {/* Image */}
      <div
        className="w-24 h-24 flex-shrink-0 cursor-pointer"
        onClick={() => navigate(`/product/${item.product.id}`)}
      >
        <img
          src={item.product.image}
          alt={item.product.title}
          className="w-full h-full object-contain"
        />
      </div>

      {/* Product Info */}
      <div className="flex-1 sm:px-6 w-full sm:w-auto mt-3 sm:mt-0">
        <h2
          onClick={() => navigate(`/product/${item.product.id}`)}
          className="text-gray-800 text-[16px] font-medium cursor-pointer hover:underline"
        >
          {productName(item.product.title)}
        </h2>

        {/* Price */}
        <div className="text-sm mt-1 text-gray-600">
          Price: <span className="font-semibold text-red-600">₹{price}</span>
        </div>

        {/* Remove Button */}
        <button
          onClick={() => removeCart(item.product.id)}
          className="mt-2 text-sm text-red-500 hover:text-red-600"
        >
          Remove
        </button>
      </div>

      {/* Quantity Control */}
      <div className="flex items-center mt-3 sm:mt-0 gap-2 border rounded-full px-3 py-1">
        <button
          onClick={() =>
            item.quantity === 1
              ? removeCart(item.product.id)
              : removeCartQty(item.product.id)
          }
          className="w-6 h-6 flex items-center justify-center text-gray-600 hover:text-black"
        >
          <HiMinus size={16} />
        </button>
        <span className="font-semibold text-gray-800">{item.quantity}</span>
        <button
          onClick={() => addCartQty(item.product.id)}
          className="w-6 h-6 flex items-center justify-center text-gray-600 hover:text-black"
        >
          <HiPlus size={16} />
        </button>
      </div>
    </div>
  );
};

export default CartCard;
