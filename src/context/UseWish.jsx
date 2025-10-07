// src/context/useWishlist.js (or same folder as your WishlistContext)

import { useContext } from "react";
import WishlistContext from "./WishListContext";
  // ✅ import the actual context, not provider

export const useWishlist = () => useContext(WishlistContext);
