import React, { useState, useEffect } from "react";
import ProductCard from "./ProductCard";
import { AllProducts } from "../Products";

function Products() {
  const [apiProducts, setApiProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // GET API - Fetch products from JSON Server
  useEffect(() => {
    fetch("http://localhost:3000/products")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }
        return response.json();
      })
      .then((data) => {
        setApiProducts(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Unable to load new products.");
        setLoading(false);
      });
  }, []);

  // Combine static products and API products
  const allProducts = [
    ...AllProducts,
    ...apiProducts.filter(
      (apiProduct) =>
        !AllProducts.some(
          (staticProduct) => staticProduct.name === apiProduct.name,
        ),
    ),
  ];

  // Filter products by category
  const displayProducts =
    selectedCategory === "All"
      ? allProducts
      : allProducts.filter(
          (item) =>
            item.category ===
            (selectedCategory === "Women"
              ? "WOMEN'S COLLECTION"
              : selectedCategory === "Everyday"
                ? "EVERYDAY COLLECTION"
                : selectedCategory === "College"
                  ? "COLLEGE COLLECTION"
                  : "TRAVEL COLLECTION"),
        );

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
          {loading ? (
            <p className="text-center">Loading products...</p>
          ) : error ? (
            <p className="text-danger text-center">{error}</p>
          ) : displayProducts.length === 0 ? (
            <p className="text-center">
              No products available in this category.
            </p>
          ) : (
            displayProducts.map((val, index) => (
              <ProductCard
                key={`${val.category}-${val.id || index}`}
                id={val.id}
                category={val.category}
                name={val.name}
                price={val.price}
                description={val.description}
                image={val.image}
              />
            ))
          )}
        </div>
      </div>
    </>
  );
}

export default Products;
