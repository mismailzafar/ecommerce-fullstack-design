import { Link } from "react-router-dom";

// props: product (the object), onAddToCart (function passed down from parent)
function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">
      <Link to={`/products/${product.id}`}>
        <div className="product-img">
          {/* the swing-tag: this is the site's signature visual motif,
              a small clipped tag styled like a real price/category tag */}
          <span className="swing-tag">{product.category}</span>
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = `https://picsum.photos/seed/${product.id}/500/500`;
            }}
          />
        </div>
      </Link>
      <div className="product-info">
        <Link to={`/products/${product.id}`}>
          <h3>{product.name}</h3>
        </Link>
        <div className="price-row">
          <span className="price">${product.price}</span>
          <button
            className="add-btn"
            onClick={() => onAddToCart(product)}
            aria-label={`Add ${product.name} to cart`}
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
