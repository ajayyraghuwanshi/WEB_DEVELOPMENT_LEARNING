import React from "react";
import { useContext } from "react";
import { MainPageDataStore } from "../context/MainLayoutContext";

const CartProuctCard = ({ item }) => {
  const { increaseQuentity, decreaseQuentity, cartItem, setCartItem } =
    useContext(MainPageDataStore);
  return (
    <div>
      <div class="border border-white/80 rounded-[20px] p-4 flex gap-5 items-start">
        <div class="w-[70px] h-[70px] shrink-0 rounded-2xl bg-white flex items-center justify-center p-2">
          <img src={item.thumbnail} alt="" />
        </div>

        {/* <!-- Product Details --> */}
        <div class="flex-1 min-w-0">
          <h2 class="text-sm  text-gray-300 leading-tight">{item.title}</h2>

          <p class="text-[#c5ff00] font-bold text-base mt-1">{ (item.price*item.quentity).toFixed(2)}</p>

          <p class="text-gray-500 text-sm">$ {item.price}</p>

          {/* <!-- Quantity Controls --> */}
          <div class="flex items-center gap-3 mt-2">
            <button
              onClick={() => {
                if (item.quentity === 1) {
                  if (confirm("you want to remove the item from cart")) {
                    let newCartData = cartItem.filter((ele) => {
                      return ele.id !== item.id;
                    });

                    console.log(newCartData);

                    setCartItem(newCartData);
                    return;
                  }
                }
                decreaseQuentity(item.id);
              }}
              class="w-8 h-8 border border-white/10 rounded-xl flex items-center justify-center hover:bg-white/10"
              aria-label="Decrease quantity"
            >
              -
            </button>

            <span class="font-bold text-base w-3 text-center">
              {item.quentity}
            </span>

            <button
              onClick={() => {
                increaseQuentity(item.id);
              }}
              class="w-8 h-8 border border-white/10 rounded-xl flex items-center justify-center hover:bg-white/10"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
        </div>

        {/* <!-- Delete Button --> */}
        <button
          onClick={() => {
            if (confirm("you want to remove the item from cart")) {
              let newCartData = cartItem.filter((ele) => {
                return ele.id !== item.id;
              });

              console.log(newCartData);

              setCartItem(newCartData);
              return;
            }
          }}
          class="text-[#bd5962] hover:text-red-400 mt-[72px]"
          aria-label="Remove product"
        >
          🗑
        </button>
      </div>
    </div>
  );
};

export default CartProuctCard;
