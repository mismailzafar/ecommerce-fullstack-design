import { Link } from "react-router-dom";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

// props: onAddToCart -> passed all the way down from App, so any page can add items
function HomePage({ onAddToCart }) {
  // only show the first 4 products as "featured" on the home page
  const featured = products.slice(0, 4);

  return (
    <div>
      <section className="hero">
        <div className="hero-text">
          <span className="eyebrow">The Weekly Edit</span>
          <h1>Goods worth keeping, chosen with care.</h1>
          <p>
            A small, considered catalog of everyday essentials — built to
            last longer than the trend that sold them.
          </p>
          <Link to="/products">
            <button className="shop-btn">Browse the Shop</button>
          </Link>
        </div>
        <div className="hero-image">
          <img
            src="https://loremflickr.com/700/600/flatlay,goods?lock=100"
            alt="Featured collection of everyday goods"
          />
        </div>
      </section>

      <div className="section-heading">
        <h2>This Week's Picks</h2>
        <Link to="/products">View all →</Link>
      </div>

      <div className="product-grid">
        {featured.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </div>
  );
}

export default HomePage;
