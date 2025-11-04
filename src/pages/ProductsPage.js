import React from "react";
import plantsData from "../plantsData";
import ProductCard from "../components/ProductCard";
import Header from "../components/Header";

const ProductsPage = () => (
  <>
    <Header />
    <h2 className="title">Our Plants</h2>
    <div className="products">
      {plantsData.map((plant) => (
        <ProductCard key={plant.id} plant={plant} />
      ))}
    </div>
  </>
);

export default ProductsPage;
