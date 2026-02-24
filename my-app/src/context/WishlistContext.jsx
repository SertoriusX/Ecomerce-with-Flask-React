import React, { useReducer } from 'react'
import { WishlistContext } from './WishlistContext';
export default function wishlistReducer({children}) {
const initialState = {
  items: [],
  itemss: [],

};

const wishlistReducer = (state, action) => {
  switch (action.type) {
    case "SET_WISHLIST":
      return { ...state, items: action.payload };
    case "SET_WISHLIST_ALL":
      return { ...state, itemss: action.payload };

   case "ADD_ITEM":
  return { ...state, items: [...state.items, action.payload.product_id] };

   case "REMOVE_ITEM":
  return {
    ...state,
    items: state.items.filter((item) => item !== action.payload),
  };
   case "REMOVE_ITEMw":
  return {
    ...state,
    items: state.itemss.filter((item) => item !== action.payload),
  };
case "REMOVE_ITEMS":
  return {
    ...state,
    items: state.items.filter(item => item.product_id !== action.payload),
  };
    default:
      return state;
  }
};
  const [state, dispatch] = useReducer(wishlistReducer, initialState);

  return (
    <div><WishlistContext.Provider value={{wishlist: state.items,wish:state.itemss,dispatch}}>{children}</WishlistContext.Provider></div>
  )
}
