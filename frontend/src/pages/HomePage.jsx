import { products } from "../data/products";
import { categories } from "../data/categories";
import { useWishlist } from "../context/useWishlist";

import HeroSection from "../components/home/HeroSection";
import CategorySection from "../components/home/CategorySection";
import ProductSection from "../components/home/ProductSection";
import PromoSection from "../components/home/PromoSection";

import { promotions } from "../data/promotions";

function HomePage() {
  const { wishlistIds, toggleWishlist } = useWishlist();

  const featuredProducts = products.filter((p) => p.isFeatured);
  const newProducts = products.filter((p) => p.isNew);
  const trendingProducts = products.filter((p) => p.isTrending);
  const bestSellerProducts = products.filter((p) => p.isBestSeller);

  return (
    <>
      <HeroSection />

      <CategorySection categories={categories} />

      <ProductSection
        id="trending-products"
        title="Trending Now"
        products={trendingProducts}
        wishlistIds={wishlistIds}
        onToggleWishlist={toggleWishlist}
      />

      <ProductSection
        id="best-sellers"
        title="Best Sellers"
        products={bestSellerProducts}
        wishlistIds={wishlistIds}
        onToggleWishlist={toggleWishlist}
      />

      <PromoSection promotions={promotions} />

      <ProductSection
        id="new-arrivals"
        title="New Arrivals"
        subtitle="Fresh styles just added"
        products={newProducts}
        wishlistIds={wishlistIds}
        onToggleWishlist={toggleWishlist}
      />

      <ProductSection
        id="featured-products"
        title="Featured Products"
        subtitle="Hand-picked styles from our sellers"
        products={featuredProducts}
        wishlistIds={wishlistIds}
        onToggleWishlist={toggleWishlist}
      />
    </>
  );
}

export default HomePage;