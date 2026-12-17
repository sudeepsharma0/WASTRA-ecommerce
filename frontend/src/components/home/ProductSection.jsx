import ProductCard from "../ProductCard";
import "./ProductSection.css";

function ProductSection({
  id,
  title,
  subtitle,
  products,
  wishlistIds,
  onToggleWishlist,
}) {
  if (products.length === 0) {
    return null;
  }

  return (
    <section id={id} className="product-section">
      <div className="container">
        <div className="product-section-header">
          <h2>{title}</h2>
          {subtitle && <p>{subtitle}</p>}
        </div>

        <div className="product-section-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlistIds.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProductSection;