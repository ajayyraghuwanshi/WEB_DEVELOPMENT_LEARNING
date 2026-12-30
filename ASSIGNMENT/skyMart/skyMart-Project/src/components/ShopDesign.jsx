import React from "react";
import { Search } from "lucide-react";
const ShopDesign = ({ setSearch }) => {
  return (
    <div className="w-full  flex justify-between gap-20 bg-[#0d0d0d] px-6 py-3 text-white">
      {/* Heading */}
      <div>
        <h1 className="text-4xl font-bold">All Products</h1>

        <p className="text-[#707070] mt-3 text-base">50 products found</p>
      </div>

      {/* Search and Filter Section */}
      <div className=" mt-10  w-[50%] p-5 flex items-center gap-4">
        {/* Search Input */}
        <div className="flex-1 h-[40px] flex items-center gap-3 px-4 bg-[#1d1d1d] border border-white/10 rounded-[20px]">
          <Search size={20} className="text-[#707070]" />

          <input
            onChange={(val) => {
              console.log(val.target.value);
              setSearch({ search: val.target.value });
            }}
            type="text"
            placeholder="Search products..."
            className="w-full h-full bg-transparent outline-none text-white placeholder:text-[#707070]"
          />
        </div>

        {/* Category Dropdown */}
        {/* Category Dropdown */}
        <div className="w-[125px] h-[30px] text-[0.7rem] flex items-center justify-between px-5 bg-[#1d1d1d] border border-white/10 rounded-[20px]">
          <select
            onClick={(e) => {
              setSearch({ categories: e.target.value });
            }}
            defaultValue="all"
            className="w-full bg-transparent   text-white cursor-pointer"
          >
            <option value="all" className="bg-[#1d1d1d]">
              All Categories
            </option>
            <option value="fragrances" className="bg-[#1d1d1d]">
              Fragrances
            </option>
            <option value="furniture" className="bg-[#1d1d1d]">
              Furniture
            </option>
            <option value="groceries" className="bg-[#1d1d1d]">
              Groceries
            </option>
            <option value="beauty" className="bg-[#1d1d1d]">
              Beauty
            </option>
          </select>
        </div>

        {/* Sorting Dropdown */}
        <div className="w-[100px] h-[30px] text-[0.7rem] flex items-center justify-between px-5 bg-[#1d1d1d] border border-white/10 rounded-[20px]">
          <select
            defaultValue="featured"
            className="w-full bg-transparent  text-white cursor-pointer"
          >
            <option value="featured" disabled className="bg-[#1d1d1d]">
              Featured
            </option>
            <option value="low-to-high" className="bg-[#1d1d1d]">
              Price: Low to High
            </option>
            <option value="high-to-low" className="bg-[#1d1d1d]">
              Price: High to Low
            </option>
            <option value="newest" className="bg-[#1d1d1d]">
              Newest
            </option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default ShopDesign;
