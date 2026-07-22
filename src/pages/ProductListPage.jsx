import { useState } from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

function ProductListPage({ onAddToCart }) {
  // state to hold whatever the user types in the search box
  const [searchTerm, setSearchTerm] = useState("");

  // filter runs on every render, using the current searchTerm
  // checks both name and category, case-insensitive
  const filteredProducts = products.filter((product) => {
    const term = searchTerm.toLowerCase();
    return (
      product.name.toLowerCase().includes(term) ||
      product.category.toLowerCase().includes(term)
    );
  });

  return (
    <div>
      <div className="listing-header">
        <h1>The Full Catalog</h1>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by name or category..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="product-grid">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p style={{ padding: "0 6% 40px", color: "#6b6b6b" }}>
          No products match "{searchTerm}".
        </p>
      )}
    </div>
  );
}

export default ProductListPage;
