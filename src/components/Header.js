import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Header = () => {
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);
  return (
    <header className="header">
      <h2>🌿 GreenLeaf Store</h2>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart">🛒 Cart ({totalQuantity})</Link>
      </nav>
    </header>
  );
};

export default Header;
