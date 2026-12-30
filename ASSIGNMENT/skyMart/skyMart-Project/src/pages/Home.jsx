import React, { useContext } from "react";
import {
  Zap,
  Shield,
  ArrowRight,
  Package,
  TrendingUp,
  Star,
  Tag,
} from "lucide-react";

import { useNavigate } from "react-router";
import { MainPageDataStore } from "../context/MainLayoutContext";
import CartDesign from "../components/CartDesign";

const Home = () => {
  const navigate = useNavigate();

  const { itemCategory, setHomeSearch, showCart,cartDetail } =
    useContext(MainPageDataStore);

  return (
    <div className="min-h-screen w-full  w-full bg-[#0d0d0d] text-white     ">
      <div className="max-w-[1520px] mx-auto">
        {/* cart */}

        {showCart && (
         <div className="fixed top-15 left-0 w-full h-full z-100 bg-black/10 backdrop-blur-sm">

  <div className="absolute right-0 z-110 top-0 h-full w-[450px] bg-[#0d0d0d]">
    <CartDesign />
  </div>

</div>
        )}

        {/* Hero Section */}
        <section className="relative w-full mt-10   h-[360px] border border-white/70 rounded-[30px] px-8 sm:px-12 py-12 flex items-center justify-between overflow-hidden">
          {/* Background Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#caff00]/[0.03] via-transparent to-transparent pointer-events-none" />

          {/* Hero Content */}
          <div className="relative z-10 max-w-[600px]">
            <p className="text-[#caff00] text-xs font-semibold tracking-[2px] mb-5">
              GOOD MORNING 👋
            </p>

            <h1 className="text-3xl sm:text-5xl lg:text-4xl font-bold leading-tight">
              Welcome back,
              <br />
              <span className="text-[#caff00]">Ajay!</span>
            </h1>

            <p className="text-gray-400 text-base sm:text-lg mt-2 leading-relaxed max-w-[550px]">
              Discover today's picks — hand-curated products across electronics,
              fashion, and more.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-4 mt-8">
              <button
                onClick={() => navigate("/main/shop")}
                className=" py-3 px-6 rounded-2xl bg-[#caff00] text-sm text-black font-semibold flex items-center gap-3 hover:bg-[#b5e600] transition-all"
              >
                Shop Now
                <ArrowRight size={16} />
              </button>

              <button
                onClick={() => navigate("/main/shop")}
                className=" py-3 px-6 text-sm rounded-2xl border border-white/20 text-gray-300 font-medium hover:bg-white/5 transition-all"
              >
                View All Products
              </button>
            </div>
          </div>

          {/* Hero Right Stats */}
          <div className="relative z-10 hidden md:flex flex-col gap-4 mr-3">
            <div className="w-38 h-22 rounded-[22px] border border-[#caff00]/30 bg-[#caff00]/10 flex flex-col items-center justify-center">
              <h2 className="text-3xl font-bold text-[#caff00]">20+</h2>
              <p className="text-gray-400 text-xs mt-1">Products Available</p>
            </div>

            <div className="w-38 h-22 rounded-[22px] border border-white/80 flex flex-col items-center justify-center">
              <h2 className="text-3xl font-bold">Free</h2>
              <p className="text-gray-400 text-xs mt-2">Delivery on ₹999+</p>
            </div>
          </div>
        </section>

        {/* Dashboard Statistics */}
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mt-12">
          {/* Cart Items */}
          <div className="min-h-[150px] border border-white/70 rounded-[28px] p-7 flex items-center gap-5 hover:border-[#caff00]/50 transition-all">
            <div className="size-[62px] shrink-0 rounded-2xl bg-[#caff00]/10 flex items-center justify-center">
              <Package size={27} className="text-[#caff00]" />
            </div>

            <div>
              <h2 className="text-3xl font-bold">{cartDetail.size}</h2>
              <p className="text-gray-400 text-base mt-1">Cart Items</p>
              <p className="text-gray-600 text-sm mt-1">In your bag</p>
            </div>
          </div>

          {/* Cart Value */}
          <div className="min-h-[150px] border border-white/70 rounded-[28px] p-7 flex items-center gap-5 hover:border-blue-500/50 transition-all">
            <div className="size-[62px] shrink-0 rounded-2xl bg-blue-500/10 flex items-center justify-center">
              <TrendingUp size={27} className="text-blue-400" />
            </div>

            <div>
              <h2 className="text-3xl font-bold">₹{cartDetail.cartValue}</h2>
              <p className="text-gray-400 text-base mt-1">Cart Value</p>
              <p className="text-gray-600 text-sm mt-1">Ready to checkout</p>
            </div>
          </div>

          {/* Top Products */}
          <div className="min-h-[150px] border border-white/70 rounded-[28px] p-7 flex items-center gap-5 hover:border-yellow-500/50 transition-all">
            <div className="size-[62px] shrink-0 rounded-2xl bg-yellow-500/10 flex items-center justify-center">
              <Star size={27} className="text-yellow-400" />
            </div>

            <div>
              <h2 className="text-3xl font-bold">5</h2>
              <p className="text-gray-400 text-base mt-1">Top Products</p>
              <p className="text-gray-600 text-sm mt-1">Highly rated</p>
            </div>
          </div>

          {/* Categories */}
          <div className="min-h-[150px] border border-white/70 rounded-[28px] p-7 flex items-center gap-5 hover:border-purple-500/50 transition-all">
            <div className="size-[62px] shrink-0 rounded-2xl bg-purple-500/10 flex items-center justify-center">
              <Tag size={27} className="text-purple-400" />
            </div>

            <div>
              <h2 className="text-3xl font-bold">6</h2>
              <p className="text-gray-400 text-base mt-1">Categories</p>
              <p className="text-gray-600 text-sm mt-1">To explore</p>
            </div>
          </div>
        </section>

        {/* Shop by Category */}
        <section className="mt-12 w-full">
          {/* Heading */}
          <div className="flex items-center justify-between mb-7">
            <h2 className="text-2xl font-bold text-white">Shop by Category</h2>

            <button
              onClick={() => {
                navigate("/main/shop");
              }}
              className="text-[#caff00] flex items-center gap-2 text-sm font-medium hover:gap-3 transition-all"
            >
              View All
              <ArrowRight size={17} />
            </button>
          </div>

          {/* Category Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Electronics */}
            <div
              onClick={() => {
                navigate("/main/shop");
                setHomeSearch({ categories: "Beauty" });
              }}
              className="h-[162px] bg-[#1d1d1d] rounded-[20px] flex flex-col items-center justify-center gap-2 cursor-pointer hover:-translate-y-1 transition-all"
            >
              <span className="text-4xl">💄</span>
              <h3 className="text-base font-semibold text-white">Beauty</h3>
              <p className="text-sm text-gray-500">
                {itemCategory.beauty} items
              </p>
            </div>

            {/* Clothing */}
            <div
              onClick={() => {
                navigate("/main/shop");
                setHomeSearch({ categories: "Fragrances" });
              }}
              className="h-[162px] bg-[#1d1d1d] rounded-[20px] flex flex-col items-center justify-center gap-2 cursor-pointer hover:-translate-y-1 transition-all"
            >
              <span className="text-4xl">🧴</span>
              <h3 className="text-base font-semibold text-white">Fragrances</h3>
              <p className="text-sm text-gray-500">
                {" "}
                {itemCategory.fragrances} items
              </p>
            </div>

            {/* Furniture */}
            <div
              onClick={() => {
                navigate("/main/shop");
                setHomeSearch({ categories: "Furniture" });
              }}
              className="h-[162px] bg-[#1d1d1d] rounded-[20px] flex flex-col items-center justify-center gap-2 cursor-pointer hover:-translate-y-1 transition-all"
            >
              <span className="text-4xl">🛋️</span>
              <h3 className="text-base font-semibold text-white">Furniture</h3>
              <p className="text-sm text-gray-500">
                {itemCategory.furniture} items
              </p>
            </div>

            {/* Home */}
            <div
              onClick={() => {
                navigate("/main/shop");
                setHomeSearch({ categories: "Groceries" });
              }}
              className="h-[162px] bg-[#1d1d1d] rounded-[20px] flex flex-col items-center justify-center gap-2 cursor-pointer hover:-translate-y-1 transition-all"
            >
              <span className="text-4xl">🛒</span>
              <h3 className="text-base font-semibold text-white">Groceries</h3>
              <p className="text-sm text-gray-500">
                {" "}
                {itemCategory.groceries} items
              </p>
            </div>

            {/* Sports */}
            <div
              onClick={() => {
                navigate("/main/shop");
                setHomeSearch({ categories: "Sports" });
              }}
              className="h-[162px] bg-[#1d1d1d] rounded-[20px] flex flex-col items-center justify-center gap-2 cursor-pointer hover:-translate-y-1 transition-all"
            >
              <span className="text-4xl">📦</span>
              <h3 className="text-base font-semibold text-white">Sports</h3>
              <p className="text-sm text-gray-500">0 items</p>
            </div>

            {/* Accessories */}
            <div
              onClick={() => {
                navigate("/main/shop");
                setHomeSearch({ categories: "Accessories" });
              }}
              className="h-[162px] bg-[#1d1d1d] rounded-[20px] flex flex-col items-center justify-center gap-2 cursor-pointer hover:-translate-y-1 transition-all"
            >
              <span className="text-4xl">📦</span>
              <h3 className="text-base font-semibold text-white">
                Accessories
              </h3>
              <p className="text-sm text-gray-500">0 items</p>
            </div>
          </div>
        </section>

        {/* Shopping Benefits Section */}
        <section className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-5 border-t-1 border-white/50 pt-25">
          {/* Fast Delivery */}
          <div className="h-[98px] border border-white/70 rounded-[20px] px-7 flex items-center gap-5">
            <Zap size={30} className="text-[#caff00] shrink-0" />

            <div>
              <h3 className="text-base font-semibold text-gray-200">
                Fast Delivery
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                Same-day on select items
              </p>
            </div>
          </div>

          {/* Secure Payments */}
          <div className="h-[98px] border border-white/70 rounded-[20px] px-7 flex items-center gap-5">
            <Shield size={30} className="text-blue-400 shrink-0" />

            <div>
              <h3 className="text-base font-semibold text-gray-200">
                Secure Payments
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                100% encrypted checkout
              </p>
            </div>
          </div>

          {/* Best Prices */}
          <div className="h-[98px] border border-white/70 rounded-[20px] px-7 flex items-center gap-5">
            <Tag size={30} className="text-emerald-400 shrink-0" />

            <div>
              <h3 className="text-base font-semibold text-gray-200">
                Best Prices
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                Price-match guarantee
              </p>
            </div>
          </div>
        </section>

        {/* Footer Section */}
        <footer className="w-screen  relative left-1/2 -translate-x-1/2 mt-36 border-t border-white/50 bg-[#0d0d0d]">
          <div className="py-10 flex flex-col items-center justify-center gap-2">
            <h2 className="text-2xl font-semibold text-[#caff00]">SkyMart</h2>

            <p className="text-sm text-gray-600 text-center">
              © 2025 SkyMart • Built with React + Redux + TanStack Query
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Home;
