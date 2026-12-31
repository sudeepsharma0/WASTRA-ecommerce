
import {
  Shirt,
  ShoppingBag,
  Footprints,
  Gem,
  Watch,
} from "lucide-react";
import dressIcon from "../../assets/icons/dress (1).svg";
import trousersIcon from "../../assets/icons/trousers.svg";

import "./CategorySection.css";

// Custom outline illustrations for clothing categories










function CategorySection({ categories }) {
  const icons = {
  tops: Shirt,
  kurtas: Shirt,
  outerwear: Shirt,
  bags: ShoppingBag,
  footwear: Footprints,
  accessories: Gem,
};

  return (
    <section className="category-section">
      <div className="container">
        <div className="category-header">
          <h2>Shop by Category</h2>
          <button type="button" className="category-view-all">
            View All →
          </button>
        </div>

        <div className="category-list">
          {categories.map((category) => {
            const Icon = icons[category.id] || Watch;

            return (
              <button
                key={category.id}
                type="button"
                className="category-tile"
              >
                <span className="category-icon" aria-hidden="true">
  {category.id === "dresses" ? (
    <img src={dressIcon} alt="" />
  ) : category.id === "bottoms" ? (
    <img src={trousersIcon} alt="" />
  ) : (
    <Icon size={38} strokeWidth={1.5} />
  )}
</span>

                <span className="category-name">
                  {category.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default CategorySection;
