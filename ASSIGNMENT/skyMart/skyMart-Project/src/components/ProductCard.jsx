
import React, { useContext } from "react";
import { toast } from "react-toastify";
import {
  ShoppingCart,
  Heart,
  Star,
  Eye,
  Tag,
} from "lucide-react";
 
import { MainPageDataStore } from "../context/MainLayoutContext";

const ProductCard = ({ product }) => {

   
  const {
    title,
    description,
    category,
    price,
    discountPercentage,
    rating,
    stock,
    brand,
    thumbnail,
    availabilityStatus,
  } = product;

  const {setCartItem}=useContext(MainPageDataStore)

  const discountedPrice = (
    price - (price * discountPercentage) / 100
  ).toFixed(2);

  return (
    <div className="w-full max-w-sm bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group">

      {/* Product Image */}
      <div className="relative h-64 bg-gray-50 flex items-center justify-center p-5">

        <img
          src={thumbnail}
          alt={title}
          className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-300"
        />

        {/* Discount Badge */}
        <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
          -{discountPercentage}%
        </span>

        {/* Wishlist */}
        <button className="absolute top-3 right-3 bg-white p-2 rounded-full shadow hover:bg-red-50">
          <Heart size={18} className="text-gray-600 hover:text-red-500" />
        </button>

        {/* Category */}
        <span className="absolute bottom-3 left-3 bg-white text-gray-600 text-xs px-3 py-1 rounded-full capitalize">
          {category}
        </span>
      </div>

      {/* Product Details */}
      <div className="p-5 space-y-3">

        {/* Brand */}
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
          {brand}
        </p>

        {/* Title */}
        <h2 className="text-lg font-bold text-gray-800 line-clamp-1">
          {title}
        </h2>

        {/* Description */}
        <p className="text-sm text-gray-500 line-clamp-2">
          {description}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <Star size={17} fill="#FBBF24" color="#FBBF24" />
          <span className="text-sm font-semibold">{rating}</span>
          <span className="text-xs text-gray-400">
            ({stock} available)
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold text-gray-900">
            ${discountedPrice}
          </span>

          <span className="text-sm text-gray-400 line-through">
            ${price}
          </span>
        </div>

        {/* Availability */}
        <p className="text-xs text-green-600 font-medium">
          ● {availabilityStatus}
        </p>

        {/* Buttons */}
        <div className="flex gap-2 pt-2">

         {(!product.isCart)?(
          <button
          onClick={()=>{

            setCartItem((prev)=>{
              return [...prev, {...product,isCart:true,quentity:1}]
            })
           toast.success("Product added to cart!");

          }}
          className="flex-1 flex items-center justify-center gap-2 bg-black text-white py-3 rounded-xl text-sm font-semibold hover:bg-gray-800 transition">
          
            Add to Cart
          </button>
         ):(<button
          className="flex-1 flex items-center justify-center gap-2 bg-[#caff00] text-black py-3 rounded-xl text-sm font-semibold transition">
            <ShoppingCart size={17} />
            Added to Cart
          </button>)}

          <button className="px-4 border border-gray-200 rounded-xl hover:bg-gray-100 transition">
            <Eye size={18} />
          </button>

        </div>
      </div>
    </div>
  );
};

export default ProductCard;
