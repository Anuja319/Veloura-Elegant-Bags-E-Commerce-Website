import React, { useState, useEffect } from "react";

function ProductManagement() {
  const [products, setProducts] = useState([]);
  const [editId, setEditId] = useState(null);

  // Form State
  const [product, setProduct] = useState({
    id: "",
    name: "",
    category: "",
    description: "",
    price: "",
    image: "",
  });

  // GET API - Fetch all products
  const fetchProducts = async () => {
    try {
      const response = await fetch("http://localhost:3000/products");

      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }

      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.log("Error fetching products:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle Input Changes
  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  // Edit Product
  const handleEdit = (selectedProduct) => {
    setProduct({
      id: selectedProduct.id,
      name: selectedProduct.name,
      description: selectedProduct.description,
      price: selectedProduct.price,
      image: selectedProduct.image,
      category: selectedProduct.category || "",
    });

    setEditId(selectedProduct.id);
  };

  // POST and PUT API
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const existingProduct = products.find(
        (item) => String(item.id) === String(editId),
      );

      const nextId =
        Math.max(
          0,
          ...products.map(
            (item, index) =>
              Number(item.productNumber) ||
              (/^\d+$/.test(String(item.id)) ? Number(item.id) : index + 1),
          ),
        ) + 1;

      const { id, ...formData } = product;

      const productData = {
        ...formData,
        productNumber: editId
          ? existingProduct?.productNumber ||
            (/^\d+$/.test(String(existingProduct?.id))
              ? Number(existingProduct.id)
              : nextId)
          : nextId,
        price: Number(product.price),
      };

      // Preserve the original internal ID when updating
      if (editId) {
        productData.id = editId;
      }

      const url = editId
        ? `http://localhost:3000/products/${editId}`
        : "http://localhost:3000/products";

      const response = await fetch(url, {
        method: editId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(productData),
      });

      if (!response.ok) {
        throw new Error("Failed to save product");
      }

      const savedProduct = await response.json();

      if (editId) {
        // Update existing product in React state
        setProducts((previousProducts) =>
          previousProducts.map((item) =>
            String(item.id) === String(editId) ? savedProduct : item,
          ),
        );

        alert("Product Updated Successfully!");
      } else {
        // Add new product to React state
        setProducts((previousProducts) => [...previousProducts, savedProduct]);

        alert("Product Added Successfully!");
      }

      // Reset form
      setProduct({
        id: "",
        name: "",
        description: "",
        price: "",
        image: "",
        category: "",
      });

      setEditId(null);

      // Fetch updated products from API
      await fetchProducts();
    } catch (error) {
      console.log("Error saving product:", error);
      alert("Unable to save product!");
    }
  };

  // Cancel Edit
  const handleCancel = () => {
    setProduct({
      id: "",
      name: "",
      description: "",
      price: "",
      image: "",
      category: "",
    });

    setEditId(null);
  };

  // DELETE API - Delete Product
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?",
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const response = await fetch(`http://localhost:3000/products/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete product");
      }

      alert("Product Deleted Successfully!");

      await fetchProducts();

      // Reset form if the deleted product is being edited
      if (String(editId) === String(id)) {
        handleCancel();
      }
    } catch (error) {
      console.log("Error deleting product:", error);
      alert("Unable to delete product!");
    }
  };

  return (
    <div
      className="container-fluid py-5"
      style={{
        backgroundColor: "#f5eee8",
        minHeight: "100vh",
      }}
    >
      <div className="container">
        {/* Page Heading */}
        <h2 className="text-center fw-bold mb-5" style={{ color: "#432b30" }}>
          Product Management
        </h2>

        {/* Add / Update Product Form */}
        <div className="card shadow border-0 p-4 mb-5">
          <h4 className="fw-bold mb-4">
            {editId ? "Update Product" : "Add New Product"}
          </h4>

          <form onSubmit={handleSubmit}>
            <div className="row">
              {/* Product ID */}
              <div className="col-md-6 mb-3">
                <label className="form-label">Product ID</label>

                <input
                  type="text"
                  className="form-control"
                  value={editId || "Auto Generated"}
                  readOnly
                />
              </div>
              {/* Product Name */}
              <div className="col-md-6 mb-3">
                <label className="form-label">Product Name</label>

                <input
                  type="text"
                  name="name"
                  className="form-control"
                  placeholder="Enter product name"
                  value={product.name}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Product Category */}
              <div className="col-md-6 mb-3">
                <label className="form-label">Product Category</label>

                <select
                  name="category"
                  className="form-select"
                  value={product.category}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Category</option>
                  <option value="WOMEN'S COLLECTION">Women's Collection</option>
                  <option value="EVERYDAY COLLECTION">
                    Everyday Collection
                  </option>
                  <option value="COLLEGE COLLECTION">College Collection</option>
                  <option value="TRAVEL COLLECTION">Travel Collection</option>
                </select>
              </div>

              {/* Product Price */}
              <div className="col-md-6 mb-3">
                <label className="form-label">Product Price</label>

                <input
                  type="number"
                  name="price"
                  className="form-control"
                  placeholder="Enter price"
                  min="1"
                  value={product.price}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Product Description */}
              <div className="col-12 mb-3">
                <label className="form-label">Description</label>

                <textarea
                  name="description"
                  className="form-control"
                  placeholder="Enter product description"
                  rows="3"
                  value={product.description}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Product Image */}
              <div className="col-12 mb-3">
                <label className="form-label">Image URL</label>

                <input
                  type="url"
                  name="image"
                  className="form-control"
                  placeholder="Paste image URL"
                  value={product.image}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="btn text-white me-2"
              style={{ backgroundColor: "#743b4b" }}
            >
              {editId ? "Update Product" : "Add Product"}
            </button>

            {/* Cancel Button */}
            {editId && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleCancel}
              >
                Cancel
              </button>
            )}
          </form>
        </div>

        {/* Available Products */}
        <h4 className="fw-bold mb-3">Available Products</h4>

        <div className="table-responsive">
          <table className="table table-bordered table-hover bg-white text-center align-middle">
            <thead
              style={{
                backgroundColor: "#743b4b",
                color: "white",
              }}
            >
              <tr>
                <th>Product ID</th>
                <th>Image</th>
                <th>Product Name</th>
                <th>Category</th>
                <th>Description</th>
                <th>Price</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {products.map((item, index) => (
                <tr key={item.id}>
                  <td>{item.productNumber || item.id}</td>
                  <td>
                    <img
                      src={item.image}
                      alt={item.name}
                      width="80"
                      height="80"
                      style={{ objectFit: "cover" }}
                    />
                  </td>

                  <td>{item.name}</td>

                  <td>{item.category}</td>

                  <td>{item.description}</td>

                  <td>₹{item.price}</td>

                  <td>
                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => handleEdit(item)}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(item.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ProductManagement;
