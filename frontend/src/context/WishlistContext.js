import { createContext } from "react";

// The shared box. The provider fills it, useWishlist() reads it.
export const WishlistContext = createContext(null);