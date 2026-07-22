import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import products from "../data/products";

function ProductDetailsPage({ onAddToCart }) {
  // useParams reads the ":id" part of the URL, e.g. /products/3 -> id = "3"
  const { id } = useParams();

  // URL params are always strings, so convert to number before comparing
  const product = products.find((p) => p.id === Number(id));

  // local state just for the quantity selector on this page
  const [quantity, setQuantity] = useState(1);

  // guard against a bad/missing id in the URL
  if (!product) {
    return (
      <div style={{ padding: "60px 6%" }}>
        <p>Product not found.</p>
        <Link to="/products">← Back to shop</Link>
      </div>
    );
  }

  const handleAdd = () => {
    // call onAddToCart once per quantity selected
    for (let i = 0; i < quantity; i++) {
      onAddToCart(product);
    }
  };

  return (
    <div className="details-wrap">
      <div className="details-image">
        <img
          src={product.image}
          alt={product.name}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = `https://picsum.photos/seed/${product.id}/700/700`;
          }}
        />
      </div>

      <div className="details-info">
        <div className="category">{product.category}</div>
        <h1>{product.name}</h1>
        <div className="price">${product.price}</div>
        <p className="description">{product.description}</p>
        <p className="stock-note">{product.stock} in stock</p>

        <div className="qty-row">
          <button onClick={() => setQuantity((q) => Math.max(1, q - 1))}>
            −
          </button>
          <span>{quantity}</span>
          <button onClick={() => setQuantity((q) => q + 1)}>+</button>
        </div>

        <button className="add-cart-btn" onClick={handleAdd}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductDetailsPage;
