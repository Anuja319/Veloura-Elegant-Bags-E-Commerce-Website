import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function OrderDetails() {
  const location = useLocation();
  const navigate = useNavigate();
  const product = location.state?.product;

  const [quantity, setQuantity] = useState(1);
  const [confirmed, setConfirmed] = useState(false);

  if (!product) {
    return (
      <div className="container text-center py-5">
        <h3>No product selected!</h3>
      </div>
    );
  }

  const totalPrice = product.price * quantity;

  return (
    <div
      className="container-fluid py-5"
      style={{ backgroundColor: "#f5eee8", minHeight: "100vh" }}
    >
      <div className="container">
        <h2 className="text-center fw-bold mb-5" style={{ color: "#432b30" }}>
          Order Details
        </h2>

        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card shadow border-0 p-4">
              <div className="row align-items-center">
                {/* Product Image */}
                <div className="col-md-5">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="img-fluid rounded"
                  />
                </div>

                {/* Product Information */}
                <div className="col-md-7">
                  <p className="text-secondary text-uppercase">
                    {product.category}
                  </p>

                  <h3 className="fw-bold">{product.name}</h3>

                  <p>{product.description}</p>

                  <h5 style={{ color: "#963f51" }}>
                    Individual Price: ₹{product.price}
                  </h5>

                  {/* Quantity */}
                  <div className="mt-4">
                    <label className="form-label fw-semibold">
                      Select Quantity:
                    </label>

                    <input
                      type="number"
                      className="form-control"
                      min="1"
                      value={quantity}
                      onChange={(e) =>
                        setQuantity(Math.max(1, Number(e.target.value)))
                      }
                      style={{ maxWidth: "120px" }}
                    />
                  </div>

                  {/* Total Price */}
                  <div className="mt-4">
                    <h4 style={{ color: "#743b4b" }}>
                      Total Price: ₹{totalPrice}
                    </h4>
                  </div>

                  <button
                    className="btn text-white mt-3"
                    style={{ backgroundColor: "#743b4b" }}
                    onClick={() =>
                      navigate("/order-status", {
                        state: {
                          order: {
                            product: product,
                            quantity: quantity,
                            totalPrice: totalPrice,
                            status: "Successfully Placed",
                          },
                        },
                      })
                    }
                  >
                    Confirm Order
                  </button>

                  {confirmed && (
                    <p className="text-success fw-semibold mt-3">
                      Order confirmed successfully!
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderDetails;
