import "./CategorySection.css";

function CategorySection({ categories }) {
  return (
    <section className="category-section">
      <div className="container">
        <div className="category-header">
          <h2>Shop by Category</h2>
          <button type="button" className="category-view-all">
            {"View All \u2192"}
          </button>
        </div>

        <div className="category-list">
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              className="category-tile"
            >
              <span className="category-icon" aria-hidden="true">
                {category.icon ? (
                  <img src={category.icon} alt="" />
                ) : (
                  category.name.charAt(0)
                )}
              </span>
              <span className="category-name">{category.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CategorySection;