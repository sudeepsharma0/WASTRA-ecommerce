import { Link } from "react-router-dom";
import "./ProductCard.css";
// Shown if a product image fails to load. Built in, so it works offline.
const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="750">' +
      '<rect width="100%" height="100%" fill="#efe6da"/>' +
      '<text x="50%" y="50%" text-anchor="middle" fill="#7a6e63" ' +
      'font-family="sans-serif" font-size="28">Image unavailable</text></svg>'
  );

function ProductCard({ product, isWishlisted, onToggleWishlist }) {
  return (
    <article className="product-card">
      <div className="product-image-wrapper">
               <img
          src={product.image}
          alt={product.name}
          className="product-image"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = FALLBACK_IMAGE;
          }}
        />

        {product.badge && (
          <span className="product-badge">{product.badge}</span>
        )}

                <button
          type="button"
          className={`wishlist-button ${isWishlisted ? "active" : ""}`}
          onClick={() => onToggleWishlist(product.id)}
          aria-pressed={isWishlisted}
          aria-label={
            isWishlisted ? "Remove from wishlist" : "Add to wishlist"
          }
        >
          <svg
            viewBox="0 0 24 24"
            className="wishlist-icon"
            aria-hidden="true"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </div>

      <div className="product-details">
        <p className="product-category">{product.category}</p>
        <h3>
          <Link to={`/products/${product.id}`}>{product.name}</Link>
        </h3>

        <div className="product-price">
          <span>Rs. {product.discountPrice}</span>
          <del>Rs. {product.price}</del>
        </div>

                <p className="product-rating">{"\u2605"} {product.rating}</p>
        <Link to={`/products/${product.id}`} className="product-view-details">
          View Details
        </Link>
      </div>
    </article>
  );
}

export default ProductCard;