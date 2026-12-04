import React, { useState } from "react";
import ProductCard from "./ProductCard";

import {
  AllProducts,
  WomenProducts,
  EverydayProducts,
  CollegeProducts,
  TravelProducts,
} from "../Products";

function Products() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  let displayProducts =
    selectedCategory === "All"
      ? AllProducts
      : selectedCategory === "Women"
        ? WomenProducts
        : selectedCategory === "Everyday"
          ? EverydayProducts
          : selectedCategory === "College"
            ? CollegeProducts
            : selectedCategory === "Travel"
              ? TravelProducts
              : AllProducts;

  return (
    <>
      {/* Products Header */}
      <section
        className="container-fluid py-5 text-center"
        style={{ backgroundColor: "#f5eee8" }}
      >
        <div className="container py-4">
          <p
            className="text-uppercase fw-semibold"
            style={{ color: "#963f51", letterSpacing: "3px" }}
          >
            Discover Your Favourite
          </p>

          <h1 className="display-4 fw-bold" style={{ color: "#432b30" }}>
            Our Collection
          </h1>

          <p className="text-secondary">
            Explore beautiful bags designed for every style and occasion.
          </p>
        </div>
      </section>

      {/* Category Buttons */}
      <div className="container mt-5">
        <div className="d-flex flex-wrap gap-2 mb-4">
          <button
            className="btn text-white"
            style={{ backgroundColor: "#743b4b" }}
            onClick={() => setSelectedCategory("All")}
          >
            All Products
          </button>

          <button
            className="btn btn-outline-dark"
            onClick={() => setSelectedCategory("Women")}
          >
            Women's Collection
          </button>

          <button
            className="btn btn-outline-dark"
            onClick={() => setSelectedCategory("Everyday")}
          >
            Everyday Collection
          </button>

          <button
            className="btn btn-outline-dark"
            onClick={() => setSelectedCategory("College")}
          >
            College Collection
          </button>
          <button
            className="btn btn-outline-dark"
            onClick={() => setSelectedCategory("Travel")}
          >
            Travel Collection
          </button>
        </div>

        {/* Product Details */}
        <div className="row">
          {displayProducts.map((val) => {
            return (
              <ProductCard
                key={val.id}
                id={val.id}
                category={val.category}
                name={val.name}
                price={val.price}
                description={val.description}
                image={val.image}
              />
            );
          })}
        </div>
      </div>
    </>
  );
}

export default Products;
