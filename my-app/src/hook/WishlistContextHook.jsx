import { useContext, useState, useEffect } from "react";
import UserContext from "../context/UserContext";
import { WishlistContext } from "../context/WishlistContext";
import axios from "axios";



export const WishlistContextHook = () => {
  const { dispatch } = useContext(WishlistContext)
  const { token } = useContext(UserContext)
  const api = axios.create({
    baseURL: "http://localhost:5000",
    headers: { Authorization: `Bearer ${token}` },
  });



    const loadWishlist = async () => {
    try {
      const res = await api.get("/wishlist/myList");
      const ids = res.data.map(item => item.product_id.toString())
      dispatch({ type: "SET_WISHLIST", payload: ids });
    } catch (err) {
      console.log("Error loading wishlist:", err.response?.data);
    }
  };
   const loadWishlistAll = async () => {
    try {
      const res = await api.get("/wishlist/myList/a");
      dispatch({ type: "SET_WISHLIST_ALL", payload: res.data });
    } catch (err) {
      console.log("Error loading wishlist:", err.response?.data);
    }
  };

  const addToWishlist = async (productId) => {
    console.log("Adding product ID:", productId);
    try {
      const res = await api.post(`/wishlist/${productId}`);
      dispatch({ type: "ADD_ITEM", payload: res.data });
    } catch (err) {
      console.log("Error adding to wishlist:", err.response?.data);
    }
  };

  // Remove item
  const removeFromWishlist = async (productId) => {
    try {
      await api.delete(`/wishlist/${productId}`);
      dispatch({ type: "REMOVE_ITEMw", payload: productId }); 
    } catch (err) {
      console.log("Error removing from wishlist:", err.response?.data);
    }
  };

  const removeFromWishlists = async (productId) => {
    try {
      await api.delete(`/wishlist/${productId}`);
      dispatch({ type: "REMOVE_ITEMS", payload: productId }); 
    } catch (err) {
      console.log("Error removing from wishlist:", err.response?.data);
    }
  };






  useEffect(() => {
    loadWishlistAll();
    loadWishlist();
  }, []);


  return { addToWishlist, removeFromWishlist, removeFromWishlists ,loadWishlistAll}

}