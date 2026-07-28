import axios from "../axios";
import { useState, useEffect, createContext } from "react";

const AppContext = createContext({
  data: [],
  isError: "",
  cart: [],
  addToCart: (product) => {},
  removeFromCart: (productId) => {},
  refreshData: () => {},
  clearCart: () => {},
});

export const AppProvider = ({ children }) => {
  const [data, setData] = useState([]);
  const [isError, setIsError] = useState("");
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart")) || []
  );
  const baseUrl = import.meta.env.VITE_BASE_URL;

  const addToCart = (product) => {
    const existingIdx = cart.findIndex((item) => item.id === product.id);
    if (existingIdx !== -1) {
      const updated = cart.map((item, i) =>
        i === existingIdx ? { ...item, quantity: item.quantity + 1 } : item
      );
      setCart(updated);
      localStorage.setItem("cart", JSON.stringify(updated));
    } else {
      const { imageData, ...rest } = product;
      const updated = [...cart, { ...rest, quantity: 1 }];
      setCart(updated);
      localStorage.setItem("cart", JSON.stringify(updated));
    }
  };

  const removeFromCart = (productId) => {
    const updated = cart.filter((item) => item.id !== productId);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem("cart");
  };

  const refreshData = async () => {
    try {
      const response = await axios.get(`/api/products`);
      setData(response.data);
    } catch (error) {
      setIsError(error.message);
    }
  };

  useEffect(() => {
    refreshData();
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  return (
    <AppContext.Provider
      value={{ data, isError, cart, addToCart, removeFromCart, refreshData, clearCart }}
    >
      {children}
    </AppContext.Provider>
  );
};

export default AppContext;
