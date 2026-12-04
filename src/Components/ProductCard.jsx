import React from "react";

function ProductCard(props) {
  return (
    <>
      <div className="col-lg-3 col-md-6 mb-4">
        <div className="card border-0 shadow-sm h-100 rounded-0">
          <img
            src={props.image}
            className="card-img-top rounded-0"
            alt={props.name}
            style={{ height: "280px", objectFit: "cover" }}
          />

          <div className="card-body text-center">
            <p className="text-secondary small">{props.category}</p>

            <h5 className="fw-bold">{props.name}</h5>

            <p className="text-secondary small">{props.description}</p>

            <h5 style={{ color: "#743b4b" }}>
              ₹{props.price.toLocaleString("en-IN")}
            </h5>

            <button
              className="btn text-white rounded-0 px-4"
              style={{ backgroundColor: "#743b4b" }}
            >
              BUY NOW
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProductCard;
