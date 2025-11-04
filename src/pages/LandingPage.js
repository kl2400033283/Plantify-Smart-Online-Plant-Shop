import React from "react";
import { Link } from "react-router-dom";

const LandingPage = () => (
  <div className="landing">
    <h1>Welcome to GreenLeaf Houseplants Store</h1>
    <p>Your one-stop shop for fresh, air-purifying plants for your home and office.</p>
    <Link to="/products">
      <button className="btn">Get Started</button>
    </Link>
  </div>
);

export default LandingPage;
