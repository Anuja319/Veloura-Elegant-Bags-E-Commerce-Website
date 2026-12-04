import React from "react";
import { useNavigate } from "react-router-dom";

function ProductCard(props) {
  const navigate = useNavigate();

  const handleBuyNow = () => {
    navigate("/order-details", {
      state: {
        product: props,
      },
    });
  };

  return (
    <div className="col-lg-4 col-md-6 mb-4">
      <div className="card h-100 shadow-sm border-0">
        <img
          src={props.image}
          className="card-img-top"
          alt={props.name}
          style={{ height: "280px", objectFit: "cover" }}
        />

        <div className="card-body text-center">
          <p className="small fw-semibold text-uppercase text-secondary">
            {props.category}
          </p>

          <h5 className="card-title">{props.name}</h5>

          <p className="text-secondary">{props.description}</p>

          <h5 style={{ color: "#963f51" }}>₹{props.price}</h5>

          <button
            className="btn text-white mt-2"
            style={{ backgroundColor: "#743b4b" }}
            onClick={handleBuyNow}
          >
            BUY NOW
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
