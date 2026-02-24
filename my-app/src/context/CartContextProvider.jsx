import { createContext, useReducer, useEffect } from "react";
import {
  getCart,
  addToCart,
  updateQuantity,
  deleteFromCart,
} from "./cart";

import { CartContext } from "./CartContext";

const initialState = {
  items: [],
  loading: true,
  error: null,
};

function cartReducer(state, action) {
  switch (action.type) {
    case "LOAD_CART":
      return { ...state, items: action.payload, loading: false, error: null };

    case "SET_LOADING":
      return { ...state, loading: true, error: null };

    case "ERROR":
      return { ...state, error: action.payload, loading: false };

    default:
      return state;
  }
}

export default function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const loadCart = async () => {
    dispatch({ type: "SET_LOADING" });
    try {
      const res = await getCart();
      dispatch({ type: "LOAD_CART", payload: res.data });
    } catch (error) {
      dispatch({ type: "ERROR", payload: "Failed to load cart" });
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

const increase = async (productId) => {
  console.log("Adding product to cart:", productId);
  try {
    await addToCart(productId);
    await loadCart();
  } catch (error) {
    dispatch({ type: "ERROR", payload: "Failed to add item to cart" });
    console.error(error.response?.data || error.message);
  }
};
  const reduce = async (productId, currentQty) => {
    try {
      if (currentQty <= 1) {
        await deleteFromCart(productId);
      } else {
        await updateQuantity(productId, currentQty - 1);
      }
      await loadCart();
    } catch (error) {
      dispatch({ type: "ERROR", payload: "Failed to update cart quantity" });
    }
  };

  const setQty = async (productId, qty) => {
    try {
      await updateQuantity(productId, qty);
      await loadCart();
    } catch (error) {
      dispatch({ type: "ERROR", payload: "Failed to set cart quantity" });
    }
  };

  const remove = async (productId) => {
    try {
      await deleteFromCart(productId);
      await loadCart();
    } catch (error) {
      dispatch({ type: "ERROR", payload: "Failed to remove item from cart" });
    }
  };

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        loading: state.loading,
        error: state.error,
        increase,
        reduce,
        remove,
        setQty,
        reload: loadCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
