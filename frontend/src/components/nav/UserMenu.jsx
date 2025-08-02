import React, { useRef } from "react";
import { useAppStore } from "../../../store/appStore";
import { useNavigate } from "react-router-dom";
import useOuterClick from "../../hook/useOuterClick";
import { HiOutlineLogout } from "react-icons/hi";

const UserMenu = ({ setShowMenu }) => {
  const userRef = useRef(null);
  useOuterClick(userRef, setShowMenu);
  const navigate = useNavigate();
  const { logout, user } = useAppStore();

  return (
    <div
      ref={userRef}
      className="absolute top-12 right-0 w-52 bg-white border border-gray-200 shadow-lg rounded-xl p-4 flex flex-col gap-3 z-50"
    >
      {/* User name */}
      <div className="text-gray-700 font-medium text-sm border-b pb-2">
        Hello, <span className="font-semibold">{user?.name}</span>
      </div>

      {/* Logout */}
      <button
        onClick={() => logout(navigate, setShowMenu)}
        className="flex items-center gap-2 text-red-600 hover:text-red-700 text-sm font-semibold transition"
      >
        <HiOutlineLogout size={18} />
        Logout
      </button>
    </div>
  );
};

export default UserMenu;

