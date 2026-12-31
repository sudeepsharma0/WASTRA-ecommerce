import { useNavigate } from "react-router-dom";
import { products } from "../data/products";
import { useWishlist } from "../context/useWishlist";
import ProductCard from "../components/ProductCard";
import "./WishlistPage.css";

function WishlistPage() {
  const navigate = useNavigate();
  const { wishlistIds, toggleWishlist, removeFromWishlist } = useWishlist();

  // Keep the order the user saved them in, and skip ids that no longer exist.
  const savedProducts = wishlistIds
    .map((id) => products.find((product) => product.id === id))
    .filter(Boolean);

  if (savedProducts.length === 0) {
    return (
      <section className="wishlist-page">
        <div className="container wishlist-empty">
          <h1>Your wishlist is empty</h1>
          <p>Tap the heart on any product to save it here for later.</p>
          <button
            type="button"
            className="wishlist-empty-button"
            onClick={() => navigate("/")}
          >
            Continue Shopping
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="wishlist-page">
      <div className="container">
        <div className="wishlist-header">
          <h1>My Wishlist</h1>
          <p>
            {savedProducts.length}{" "}
            {savedProducts.length === 1 ? "item" : "items"} saved
          </p>
        </div>

        <div className="wishlist-grid">
          {savedProducts.map((product) => (
            <div key={product.id} className="wishlist-item">
              <ProductCard
                product={product}
                isWishlisted={true}
                onToggleWishlist={toggleWishlist}
              />
              <button
                type="button"
                className="wishlist-remove"
                onClick={() => removeFromWishlist(product.id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WishlistPage;