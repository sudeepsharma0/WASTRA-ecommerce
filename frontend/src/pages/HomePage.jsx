import { useState } from "react";
import { products } from "../data/products";
import { categories } from "../data/categories";
import { departments } from "../data/departments";
import { useWishlist } from "../context/useWishlist";
import HeroSection from "../components/home/HeroSection";
import CategorySection from "../components/home/CategorySection";
import DepartmentTabs from "../components/home/DepartmentTabs";
import ProductSection from "../components/home/ProductSection";
import { promotions } from "../data/promotions";
import PromoSection from "../components/home/PromoSection";

function HomePage() {
  const { wishlistIds, toggleWishlist } = useWishlist();
  const [activeDepartment, setActiveDepartment] = useState("All");

  const visibleProducts =
    activeDepartment === "All"
      ? products
      : products.filter((product) => product.department === activeDepartment);

  const featuredProducts = visibleProducts.filter((p) => p.isFeatured);
  const newProducts = visibleProducts.filter((p) => p.isNew);
  const trendingProducts = visibleProducts.filter((p) => p.isTrending);

  const hasProducts =
    featuredProducts.length + newProducts.length + trendingProducts.length > 0;

  return (
    <>
      <HeroSection />

      <CategorySection categories={categories} />

      <DepartmentTabs
        departments={departments}
        activeDepartment={activeDepartment}
        onChange={setActiveDepartment}
      />

      {!hasProducts && (
        <p className="home-empty-message">
          No {activeDepartment} products yet. Please check back soon.
        </p>
      )}

      <ProductSection
        id="featured-products"
        title="Featured Products"
        subtitle="Hand-picked styles from our sellers"
        products={featuredProducts}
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
        id="trending-products"
        title="Trending Now"
        subtitle="What shoppers are loving"
        products={trendingProducts}
        wishlistIds={wishlistIds}
        onToggleWishlist={toggleWishlist}
      />
    </>
  );
}

export default HomePage;