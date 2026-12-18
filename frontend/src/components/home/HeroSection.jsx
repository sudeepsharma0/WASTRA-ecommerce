import { Link } from "react-router-dom";
import "./HeroSection.css";

function HeroSection() {
  return (
    <section className="home-hero">
      <div className="container home-hero-inner">
        <div className="home-hero-content">
          <p className="home-hero-eyebrow">New Season Collection</p>
          <h1>Style that fits your everyday life</h1>
          <p className="home-hero-text">
            Discover clothing, accessories and footwear from trusted sellers
            across Nepal.
          </p>
          <Link to="/products" className="home-hero-button">
            Shop Now
          </Link>
        </div>

        <div className="home-hero-image-wrapper">
          <img
            src="https://placehold.co/600x700?text=WASTRA+Collection"
            alt="WASTRA new season collection"
            className="home-hero-image"
          />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;