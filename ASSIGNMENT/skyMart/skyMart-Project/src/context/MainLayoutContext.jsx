import { createContext, useEffect, useState } from "react";
import { axiosInstance } from "../config/axiosInstance";

export const MainPageDataStore = createContext();

export const MainPageDataProvider = ({ children }) => {
  // product
  const [homeSearch, setHomeSearch] = useState({});
  const [productData, setProductData] = useState([]);
  const [itemCategory, setItemCategory] = useState({});

  //for cart to show
  const [showCart, setShowCart] = useState(false);

  //for cart
  const [cartItem, setCartItem] = useState([]);

  //cart detail
  const [cartDetail, setCartDetail] = useState({});

  //for shop
  const getProductData = async () => {
    try {
      const response = await axiosInstance.get("/products");
      const data = response.data.products;

      setProductData(data);
    } catch (error) {
      console.log("api call error ", error);
    }
  };
  useEffect(() => {
    getProductData();
  }, []);

  useEffect(() => {
    productData.forEach((product) => {
      setItemCategory((prevProductCategory) => {
        return {
          ...prevProductCategory,
          [product.category]: (prevProductCategory[product.category] || 0) + 1,
        };
      });
    });
  }, [productData]);

  //cart  detail

  const cartDetailFunction = () => {
    const size = cartItem.length;
    const cartValue = cartItem.reduce((acc, val) => {
      return acc + (val.price*val.quentity);
    }, 0);

    cartValue.toFixed(2);

    setCartDetail({
      size: size,
      cartValue: cartValue,
    });
  };

  useEffect(() => {
    cartDetailFunction();
  }, [cartItem]);


  //increase quentity of cart item 
  const increaseQuentity=(itemId)=>{
    const newCartItem=cartItem.map((item)=>{
      return (item.id==itemId)?({...item,quentity:((item.quentity||0))+1}):(item)
    })
    setCartItem(newCartItem)

  }
  //increase quentity of cart item 
  const decreaseQuentity=(itemId)=>{
    const newCartItem=cartItem.map((item)=>{
      return (item.id==itemId)?({...item,quentity:((item.quentity||0))-1}):(item)
    })
    setCartItem(newCartItem)

  }


  return (
    <MainPageDataStore.Provider
      value={{
        productData,
        setProductData,
        itemCategory,
        homeSearch,
        setHomeSearch,
        setShowCart,
        showCart,
        setCartItem,
        cartItem,
        cartDetail,
        decreaseQuentity,
        increaseQuentity
      }}
    >
      {children}
    </MainPageDataStore.Provider>
  );
};
