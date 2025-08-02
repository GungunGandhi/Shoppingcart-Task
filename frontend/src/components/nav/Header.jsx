import React, { useEffect, useState } from "react";
import { HiShoppingCart, HiUserCircle } from "react-icons/hi";
import { NavLink, useNavigate } from "react-router-dom";
import UserMenu from "./UserMenu";
import { useAppStore } from "../../../store/appStore";
import API from "../../../utils/axios";

const Header = () => {
  const { user, totalCart } = useAppStore();
  const [showMenu, setShowMenu] = useState(false);
  const navigate = useNavigate();

  const getCartNumber = async () => {
    try {
      const { data } = await API("/api/user/get-user-cart-number");
      useAppStore.setState({ totalCart: data });
    } catch (error) {
      console.log(error?.response?.data?.message);
    }
  };

  useEffect(() => {
    if (user) getCartNumber();
  }, [user]);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between">
        {/* Logo/Title */}
        <h1
          onClick={() => navigate("/")}
          className="text-2xl font-bold text-gray-800 cursor-pointer hover:text-black transition duration-200"
        >
          🛒 ShopEase
        </h1>

        {/* Nav links */}
        <nav className="hidden sm:flex items-center space-x-6 text-[16px] font-medium">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "text-blue-600 font-semibold" : "text-gray-700 hover:text-black"
            }
          >
            Home
          </NavLink>
          {!user && (
            <NavLink
              to="/login"
              className={({ isActive }) =>
                isActive ? "text-blue-600 font-semibold" : "text-gray-700 hover:text-black"
              }
            >
              Login
            </NavLink>
          )}
        </nav>

        {/* Cart and User */}
        <div className="flex items-center gap-4 relative">
          <NavLink to="/cart" className="relative">
            <HiShoppingCart size={28} className="text-gray-800 hover:text-black transition" />
            {user && (
              <span className="absolute -top-2 -right-2 text-xs w-5 h-5 bg-blue-600 text-white rounded-full flex items-center justify-center">
                {totalCart}
              </span>
            )}
          </NavLink>

          {/* User Icon or Login Link */}
          {user ? (
            <HiUserCircle
              size={28}
              className="text-gray-800 hover:text-black cursor-pointer"
              onClick={() => setShowMenu((prev) => !prev)}
            />
          ) : (
            <NavLink
              to="/login"
              className={({ isActive }) =>
                isActive ? "text-blue-600" : "text-gray-800 hover:text-black"
              }
            >
              <HiUserCircle size={28} />
            </NavLink>
          )}

          {/* Dropdown Menu */}
          {showMenu && <UserMenu setShowMenu={setShowMenu} />}
        </div>
      </div>
    </header>
  );
};

export default Header;

