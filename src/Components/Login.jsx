import React from "react";

const Login = () => {
  return (
    <div
      className="container-fluid min-vh-100 d-flex align-items-center justify-content-center py-5"
      style={{ backgroundColor: "#f8f3ef" }}
    >
      <div
        className="row shadow-lg overflow-hidden rounded-4 bg-white"
        style={{ maxWidth: "950px", width: "100%" }}
      >
        {/* Left Side - Image */}
        <div className="col-md-6 p-0 d-none d-md-block">
          <img
            src="https://images.unsplash.com/photo-1584917865442-de89df76afd3"
            alt="Elegant handbag"
            className="img-fluid h-100 w-100"
            style={{ objectFit: "cover", minHeight: "550px" }}
          />
        </div>

        {/* Right Side - Login Form */}
        <div className="col-md-6 p-4 p-lg-5 d-flex flex-column justify-content-center">
          <div className="text-center mb-4">
            <h2
              className="fw-bold mb-2"
              style={{ color: "#743b4b", letterSpacing: "2px" }}
            >
              VELOURA
            </h2>

            <p className="text-muted">Elegance in Every Carry.</p>

            <h3 className="fw-semibold mt-4" style={{ color: "#432b30" }}>
              Welcome Back!
            </h3>

            <p className="text-secondary">
              Login to explore your favourite collections.
            </p>
          </div>

          <form>
            {/* Email */}
            <div className="mb-4">
              <label className="form-label fw-semibold">Email Address</label>

              <input
                type="email"
                className="form-control form-control-lg"
                placeholder="Enter your email"
              />
            </div>

            {/* Password */}
            <div className="mb-4">
              <label className="form-label fw-semibold">Password</label>

              <input
                type="password"
                className="form-control form-control-lg"
                placeholder="Enter your password"
              />
            </div>

            {/* Login Button */}
            <button
              type="button"
              className="btn btn-lg w-100 text-white fw-semibold mt-2"
              style={{ backgroundColor: "#743b4b" }}
            >
              Login
            </button>
          </form>

          <div className="text-center mt-4">
            <p className="text-muted mb-0">
              Don't have an account?
              <a
                href="#"
                className="text-decoration-none fw-semibold ms-1"
                style={{ color: "#743b4b" }}
              >
                Sign Up
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
