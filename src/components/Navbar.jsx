import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

// props: cartCount -> number shown on the cart button, passed down from App
function Navbar({ cartCount }) {
  const location = useLocation(); // tells us which page we're currently on
  const [menuOpen, setMenuOpen] = useState(false); // controls the mobile menu

  const isActive = (path) => (location.pathname === path ? "active" : "");

  // close the mobile menu whenever a link is tapped
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <Link to="/" className="logo" onClick={closeMenu}>
        Meridi<span>a</span>n
      </Link>

      <ul className="nav-links">
        <li>
          <Link to="/" className={isActive("/")}>
            Home
          </Link>
        </li>
        <li>
          <Link to="/products" className={isActive("/products")}>
            Shop
          </Link>
        </li>
      </ul>

      <div className="nav-icons">
        <Link to="/cart">
          <button className="cart-btn">Cart ({cartCount})</button>
        </Link>

        {/* hamburger button — only visible on smaller screens via CSS */}
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* mobile dropdown menu, toggled by the hamburger button above */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <Link to="/" onClick={closeMenu}>
          Home
        </Link>
        <Link to="/products" onClick={closeMenu}>
          Shop
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
