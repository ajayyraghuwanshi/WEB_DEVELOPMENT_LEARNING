import React, { useContext, useState } from "react";
import { ShoppingBag, X, Plus, Minus, Trash2, ArrowRight } from "lucide-react";
import CartProuctCard from "./CartProuctCard";
import { MainPageDataStore } from "../context/MainLayoutContext";

export default function CartDesign() {
  const { setShowCart, cartItem, cartDetail } = useContext(MainPageDataStore);

  const [quantity, setQuantity] = useState(1);
  const price = 99.99;
  const [showItem, setShowItem] = useState(true);

  const handleCheckout = () => {
    alert(`Proceeding to checkout: $${total.toFixed(2)}`);
  };

  return (
    <div className=" h-[92%] w-full bg-black flex justify-center">
      <div className="w-full max-w-full h-full bg-[#111111] text-white flex flex-col justify-between">
        <div>
          {/* Header */}
          <header className="  p-2  flex items-center justify-between border-b border-white/70">
            <div className="flex items-center gap-4">
              <ShoppingBag
                size={16}
                className="text-[#c5ff00]"
                strokeWidth={2.5}
              />
              <h1 className="text-[1.2rem] font-bold ">Cart</h1>
              <span className="bg-[#293000] text-[#c5ff00] rounded-full px-3 py-1 text-sm font-semibold">
               {cartDetail.size}
              </span>
            </div>

            <button
              onClick={() => setShowCart((prev) => !prev)}
              className="text-gray-400 hover:text-white transition"
              aria-label="Close cart"
            >
              <X size={18} />
            </button>
          </header>

          {/* Cart Items */}
          <div className="flex flex-col h-110  px-8 overflow-auto gap-3 p-2    [&::-webkit-scrollbar]:hidden   ">
            {cartItem.map((item) => {
              return <CartProuctCard key={item.id} item={item} />;
            })}
          </div>
        </div>

        {/* Bottom Checkout Section */}
        <footer className="border-t border-white/50 p-4   ">
          {/* Total */}
          <div className="flex justify-between items-center mb-6">
            <span className="text-gray-400 text-base">Total</span>
            <span className="text-base font-bold">${cartDetail.cartValue}</span>
          </div>

          {/* Checkout Button */}
          <button
            onClick={handleCheckout}
            disabled={!showItem}
            className="w-full  rounded-xl p-2 bg-[#c5ff00] text-black   text-xl flex items-center justify-center gap-3 hover:bg-[#b6ed00] active:scale-[0.98] transition-all disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Checkout
            <ArrowRight size={21} />
          </button>

          {/* Clear Cart */}
          <button
            onClick={() =>{
               setShowItem(false)
                if (confirm("you want to remove all the item from the cart")) {
                  cartItem.length=0
                }
            }}
            disabled={!showItem}
            className="w-full text-gray-600 text-sm  mt-2 hover:text-white transition disabled:opacity-30"
          >
            Clear cart
          </button>
        </footer>
      </div>
    </div>
  );
}
