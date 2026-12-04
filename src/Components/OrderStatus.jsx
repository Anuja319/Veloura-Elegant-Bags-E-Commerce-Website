import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function OrderStatus() {
  const location = useLocation();
  const navigate = useNavigate();

  const order = location.state?.order;

  if (!order) {
    return (
      <div className="container text-center py-5">
        <h3>No order details found!</h3>

        <button
          className="btn text-white mt-3"
          style={{ backgroundColor: "#743b4b" }}
          onClick={() => navigate("/products")}
        >
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div
      className="container-fluid py-5"
      style={{ backgroundColor: "#f5eee8", minHeight: "100vh" }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-7">
            <div className="card shadow border-0 text-center p-5">
              <div className="mb-3">
                <span
                  className="rounded-circle d-inline-flex align-items-center justify-content-center"
                  style={{
                    width: "80px",
                    height: "80px",
                    backgroundColor: "#e5f4e8",
                    color: "#198754",
                    fontSize: "45px",
                  }}
                >
                  ✓
                </span>
              </div>

              <h2 className="fw-bold" style={{ color: "#432b30" }}>
                Your Order Has Been Placed Successfully!
              </h2>

              <p className="text-secondary mt-2">
                Thank you for shopping with Veloura.
              </p>

              <hr />

              <h4 className="fw-bold mb-4">Order Summary</h4>

              <div className="text-start">
                <p>
                  <strong>Product Name:</strong> {order.product.name}
                </p>

                <p>
                  <strong>Quantity:</strong> {order.quantity}
                </p>

                <p>
                  <strong>Total Price:</strong> ₹{order.totalPrice}
                </p>

                <p>
                  <strong>Order Status:</strong>{" "}
                  <span className="text-success fw-bold">{order.status}</span>
                </p>
              </div>

              <button
                className="btn text-white mt-4"
                style={{ backgroundColor: "#743b4b" }}
                onClick={() => navigate("/products")}
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderStatus;
