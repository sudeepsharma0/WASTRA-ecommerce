import { useEffect, useState } from "react";
import { WishlistContext } from "./WishlistContext";
import "./WishlistToast.css";

const STORAGE_KEY = "wastra_wishlist";
const TOAST_MS = 2000;

// Read saved ids from the browser. Never crash if storage is missing or broken.
function loadWishlist() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function WishlistProvider({ children }) {
  const [wishlistIds, setWishlistIds] = useState(loadWishlist);
  const [toast, setToast] = useState(null);

  // Save to the browser every time the list changes.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Storage unavailable (private mode or blocked). The wishlist still
      // works for this visit, it just will not survive a refresh.
    }
  }, [wishlistIds]);

  // Hide the message after a short time.
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), TOAST_MS);
    return () => clearTimeout(timer);
  }, [toast]);

  function showToast(text) {
    setToast({ text, id: Date.now() });
  }

  function toggleWishlist(productId) {
    const isSaved = wishlistIds.includes(productId);

    setWishlistIds((current) =>
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId]
    );

    showToast(isSaved ? "Removed from wishlist" : "Added to wishlist");
  }

  function removeFromWishlist(productId) {
    setWishlistIds((current) => current.filter((id) => id !== productId));
    showToast("Removed from wishlist");
  }

  const value = {
    wishlistIds,
    wishlistCount: wishlistIds.length,
    isInWishlist: (productId) => wishlistIds.includes(productId),
    toggleWishlist,
    removeFromWishlist,
  };

  return (
    <WishlistContext.Provider value={value}>
      {children}

      {toast && (
        <div className="wishlist-toast" role="status">
          {toast.text}
        </div>
      )}
    </WishlistContext.Provider>
  );
}