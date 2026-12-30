import React, { useState, useEffect, useContext } from "react";
import { LoaderCircle } from "lucide-react";

import ShopDesign from "../components/ShopDesign";
import ProductCard from "../components/ProductCard";

import NoSearchResult from "../components/NoSearchResult";
import { MainPageDataStore } from "../context/MainLayoutContext";
import { axiosInstance } from "../config/axiosInstance";

const Shop = () => {
  const { productData, setProductData, homeSearch, cartItem } =
    useContext(MainPageDataStore);
  const [isLoading, setIsLoading] = useState(true);
  setTimeout(() => {
    setIsLoading(false);
  }, 200);

  const [search, setSearch] = useState(null);
  const [isFilter, setIsFilter] = useState(productData);

  useEffect(() => {
    if (homeSearch.categories) {
      setSearch(homeSearch);
    }
  }, [homeSearch]);

  const filterData = () => {
    const showFilterData = productData.filter((product) => {
      if (search.categories && search.categories !== "all") {
        return product.category
          .toLowerCase()
          .includes(search.categories.toLowerCase());
      } else if (search.search) {
        return product.title
          .toLowerCase()
          .includes(search.search.toLowerCase());
      } else {
        return product;
      }
    });
    setIsFilter(showFilterData);
  };

  useEffect(() => {
    if (!search) {
      setIsFilter(productData);

      return;
    }

    let searchTime = setTimeout(() => {
      filterData();
    }, 700);
    return () => clearTimeout(searchTime);
  }, [search]);

  return (
    <div className=" h-full w-full">
      <ShopDesign setSearch={setSearch} />

      {isLoading ? (
        <div className="w-full min-h-[60vh] flex flex-col items-center justify-center gap-4">
          <LoaderCircle size={45} className="text-[#caff00] animate-spin" />

          <h2 className="text-lg font-semibold text-gray-700">Loading...</h2>

          <p className="text-sm text-gray-400">
            Please wait while we load the data.
          </p>
        </div>
      ) : (
        <div>
          {isFilter.length !== 0 ? (
            <div className="flex gap-5  flex-wrap">
              {isFilter.map((product) => {
                console.log("print");

                const isCartItem = cartItem.find((ele) => {
                  return ele.id === product.id;
                });

                const data = isCartItem || product;

                return <ProductCard key={product.id} product={data} />;
              })}
            </div>
          ) : (
            <div className="flex items-center justify-center">
              <NoSearchResult setSearch={setSearch} />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Shop;
