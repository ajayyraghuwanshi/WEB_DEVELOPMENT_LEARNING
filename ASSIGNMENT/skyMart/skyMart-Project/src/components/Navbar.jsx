 
import React, { useContext } from "react";
import { Zap, ShoppingCart, LogOut } from "lucide-react";
import { NavLink, useNavigate } from "react-router";
import CartDesign from "./CartDesign";
import { MainPageDataStore } from "../context/MainLayoutContext";

const Navbar = () => {
  const navigate = useNavigate();

  const{setShowCart}=useContext(MainPageDataStore)

  return (
    <nav className="w-full px-38  h-[60px] bg-[#0d0d0d] border-b border-white/20  flex items-center justify-between text-white">

      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="size-8 rounded-xl bg-[#caff00] flex items-center justify-center">
          <Zap size={15} className="text-black fill-black" />
        </div>

        <h1 className="text-xl ">
          Sky<span className="text-[#caff00]">Mart</span>
        </h1>
      </div>

      {/* Navigation Links */}
      <div className="flex items-center   gap-6">
        <NavLink
          to="/main/home"
          className={({ isActive }) =>
            `font-semibold text-sm transition-all ${
              isActive
                ? "text-[#caff00]"
                : "text-gray-400 hover:text-white"
            }`
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/main/shop"
          className={({ isActive }) =>
            `font-semibold text-sm transition-all ${
              isActive
                ? "text-[#caff00]"
                : "text-gray-400 hover:text-white"
            }`
          }
        >
          Shop
        </NavLink>

        <NavLink
          to="/main/about"
          className={({ isActive }) =>
            `font-semibold text-sm transition-all ${
              isActive
                ? "text-[#caff00]"
                : "text-gray-400 hover:text-white"
            }`
          }
        >
          About
        </NavLink>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-3">

        {/* User Profile */}
        <div className="flex items-center gap-2 px-3 py-2 rounded-2xl border border-white/10 bg-[#151515]">
          <div className="size-6 rounded-xl bg-[#caff00] text-black flex items-center justify-center font-bold">
            A
          </div>

          <span className="text-xs text-gray-300 font-medium max-w-[115px] truncate">
            Ajay Raghuwashi
          </span>
        </div>

        {/* Cart */}
        <button
          onClick={() => setShowCart((prev)=>!prev)}
          className=" rounded-xl border p-2 border-white/10 flex items-center justify-center hover:bg-white/10 transition-all"
        >
          <ShoppingCart size={18} />
        </button>

        {/* Logout */}
        <button
          onClick={() => <CartDesign/>}
          className=" rounded-xl border p-2 border-white/10 flex items-center justify-center hover:bg-white/10 transition-all"
        >
          <LogOut size={18} />
        </button>

      </div>
    </nav>
  );
};

export default Navbar;
