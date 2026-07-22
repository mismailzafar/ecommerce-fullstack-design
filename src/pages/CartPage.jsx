import { Link } from "react-router-dom";

// props all come from App, which owns the actual cart state
function CartPage({ cartItems, onRemove }) {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  if (cartItems.length === 0) {
    return (
      <div className="cart-wrap">
        <h1>Your Cart</h1>
        <p className="empty-cart">
          Your cart is empty. <Link to="/products">Browse products →</Link>
        </p>
      </div>
    );
  }

  return (
    <div className="cart-wrap">
      <h1>Your Cart</h1>

      {cartItems.map((item, index) => (
        // using index in the key because the same product can appear
        // more than once if added multiple times
        <div className="cart-item" key={`${item.id}-${index}`}>
          <div className="cart-item-left">
            <img className="cart-item-img" src={item.image} alt={item.name} />
            <div>
              <div className="cart-item-name">{item.name}</div>
              <div className="cart-item-category">{item.category}</div>
            </div>
          </div>

          <div className="cart-item-right">
            <span className="price">${item.price}</span>
            <button className="remove-btn" onClick={() => onRemove(index)}>
              Remove
            </button>
          </div>
        </div>
      ))}

      <div className="cart-summary">
        <div className="total-row">
          <span>Total</span>
          <span>${total}</span>
        </div>
        <button className="checkout-btn">Checkout</button>
      </div>
    </div>
  );
}

export default CartPage;
