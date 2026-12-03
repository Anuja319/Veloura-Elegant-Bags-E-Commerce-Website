import React from "react";

function Home() {
  return (
    <>
      {/* Hero Section */}
      <section
        className="container-fluid py-5"
        style={{ backgroundColor: "#f5eee8" }}
      >
        <div className="container py-lg-5">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <p
                className="text-uppercase fw-semibold mb-3"
                style={{ color: "#963f51", letterSpacing: "3px" }}
              >
                Discover Your Signature Style
              </p>

              <h1 className="display-1 fw-bold" style={{ color: "#432b30" }}>
                Carry Your
                <br />
                <span className="fst-italic fw-normal">Elegance.</span>
              </h1>

              <p className="fs-5 text-secondary mt-4">
                A beautiful collection of bags designed for your everyday
                moments, special occasions, and unforgettable journeys.
              </p>

              <p className="text-secondary">
                Discover your perfect companion with Veloura.
              </p>

              <div className="mt-4">
                <button
                  className="btn btn-lg rounded-0 text-white px-5 py-3"
                  style={{ backgroundColor: "#743b4b" }}
                >
                  EXPLORE COLLECTION
                </button>
              </div>

              <div className="d-flex gap-4 mt-5">
                <div>
                  <h3 className="fw-bold mb-0" style={{ color: "#743b4b" }}>
                    Style
                  </h3>
                  <small className="text-secondary">For Every Day</small>
                </div>

                <div className="border-start"></div>

                <div>
                  <h3 className="fw-bold mb-0" style={{ color: "#743b4b" }}>
                    Comfort
                  </h3>
                  <small className="text-secondary">For Every Journey</small>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <img
                src="https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=1200&q=85"
                alt="Luxury fashion handbag"
                className="img-fluid shadow"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Brand Highlights */}
      <section className="container py-4">
        <div className="row text-center g-4">
          <div className="col-md-4">
            <div className="p-3">
              <h5 className="fw-bold" style={{ color: "#743b4b" }}>
                ✦ Elegant Designs
              </h5>
              <p className="text-secondary mb-0">
                Beautiful styles for every personality.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="p-3 border-start border-end">
              <h5 className="fw-bold" style={{ color: "#743b4b" }}>
                ✦ Everyday Essentials
              </h5>
              <p className="text-secondary mb-0">
                Practical companions for your daily life.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="p-3">
              <h5 className="fw-bold" style={{ color: "#743b4b" }}>
                ✦ Travel In Style
              </h5>
              <p className="text-secondary mb-0">
                Find the perfect bag for every adventure.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Shop By Category */}
      <section
        className="container-fluid py-5"
        style={{ backgroundColor: "#fbf8f5" }}
      >
        <div className="container py-4">
          <div className="text-center mb-5">
            <p
              className="text-uppercase fw-semibold"
              style={{ color: "#963f51", letterSpacing: "3px" }}
            >
              Find Your Perfect Match
            </p>

            <h2 className="display-4 fw-bold" style={{ color: "#432b30" }}>
              Shop By Category
            </h2>

            <p className="text-secondary">
              Explore collections made for every mood and moment.
            </p>
          </div>

          <div className="row g-4">
            {/* Handbags */}
            <div className="col-lg-3 col-md-6">
              <div className="card border-0 rounded-0 h-100">
                <img
                  src="https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?auto=format&fit=crop&w=700&q=85"
                  className="card-img-top rounded-0"
                  alt="Elegant handbags"
                />

                <div className="card-body text-center py-4">
                  <h5 className="fw-bold">Handbags</h5>
                  <p className="text-secondary small">Everyday elegance.</p>
                  <button className="btn btn-outline-dark rounded-0 px-4">
                    EXPLORE
                  </button>
                </div>
              </div>
            </div>

            {/* Tote Bags */}
            <div className="col-lg-3 col-md-6">
              <div className="card border-0 rounded-0 h-100">
                <img
                  src="https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=600&q=80"
                  className="card-img-top"
                  alt="Tote bags"
                />

                <div className="card-body text-center py-4">
                  <h5 className="fw-bold">Tote Bags</h5>
                  <p className="text-secondary small">
                    Simple yet sophisticated.
                  </p>
                  <button className="btn btn-outline-dark rounded-0 px-4">
                    EXPLORE
                  </button>
                </div>
              </div>
            </div>

            {/* Backpacks */}
            <div className="col-lg-3 col-md-6">
              <div className="card border-0 rounded-0 h-100">
                <img
                  src="https://images.unsplash.com/photo-1622560480654-d96214fdc887?auto=format&fit=crop&w=600&q=80"
                  className="card-img-top"
                  alt="School bags"
                />
                <div className="card-body text-center py-4">
                  <h5 className="fw-bold">Backpacks</h5>
                  <p className="text-secondary small">
                    Made for everyday adventures.
                  </p>
                  <button className="btn btn-outline-dark rounded-0 px-4">
                    EXPLORE
                  </button>
                </div>
              </div>
            </div>

            {/* Travel Bags */}
            <div className="col-lg-3 col-md-6">
              <div className="card border-0 rounded-0 h-100">
                <img
                  src="https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?auto=format&fit=crop&w=600&q=80"
                  className="card-img-top"
                  alt="Luggage bags"
                />

                <div className="card-body text-center py-4">
                  <h5 className="fw-bold">Travel Bags</h5>
                  <p className="text-secondary small">Adventure starts here.</p>
                  <button className="btn btn-outline-dark rounded-0 px-4">
                    EXPLORE
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collection */}
      <section className="container py-5">
        <div className="d-flex flex-wrap justify-content-between align-items-end mb-5">
          <div>
            <p
              className="text-uppercase fw-semibold"
              style={{ color: "#963f51", letterSpacing: "3px" }}
            >
              Handpicked For You
            </p>

            <h2 className="display-5 fw-bold" style={{ color: "#432b30" }}>
              Featured Collection
            </h2>

            <p className="text-secondary mb-0">
              Discover styles worth carrying everywhere.
            </p>
          </div>

          <button className="btn btn-outline-dark rounded-0 mt-3">
            VIEW ALL PRODUCTS →
          </button>
        </div>

        <div className="row g-4">
          {/* Product 1 */}
          <div className="col-lg-3 col-md-6">
            <div className="card border-0 h-100">
              <img
                src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=85"
                className="card-img-top"
                alt="Classic designer handbag"
              />

              <div className="card-body px-0">
                <p className="small text-secondary mb-1">WOMEN'S COLLECTION</p>

                <h5 className="fw-bold">Classic Shoulder Bag</h5>

                <p className="fw-semibold" style={{ color: "#743b4b" }}>
                  ₹1,499
                </p>

                <button className="btn btn-dark rounded-0 w-100">
                  ADD TO CART
                </button>
              </div>
            </div>
          </div>

          {/* Product 2 */}
          <div className="col-lg-3 col-md-6">
            <div className="card border-0 h-100">
              <img
                src="https://images.unsplash.com/photo-1794843620084-978d1c21e5a8?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
                className="card-img-top"
                alt="Travel bags"
              />

              <div className="card-body px-0">
                <p className="small text-secondary mb-1">EVERYDAY COLLECTION</p>

                <h5 className="fw-bold">Urban Travel Backpack</h5>

                <p className="fw-semibold" style={{ color: "#743b4b" }}>
                  ₹1,199
                </p>

                <button className="btn btn-dark rounded-0 w-100">
                  ADD TO CART
                </button>
              </div>
            </div>
          </div>

          {/* Product 3 */}
          <div className="col-lg-3 col-md-6">
            <div className="card border-0 h-100">
              <img
                src="https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=700&q=85"
                className="card-img-top"
                alt="Luxury fashion purse"
              />

              <div className="card-body px-0">
                <p className="small text-secondary mb-1">WOMEN'S COLLECTION</p>

                <h5 className="fw-bold">Elegant Mini Purse</h5>

                <p className="fw-semibold" style={{ color: "#743b4b" }}>
                  ₹899
                </p>

                <button className="btn btn-dark rounded-0 w-100">
                  ADD TO CART
                </button>
              </div>
            </div>
          </div>

          {/* Product 4 */}
          <div className="col-lg-3 col-md-6">
            <div className="card border-0 h-100">
              <img
                src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80"
                className="card-img-top"
                alt="College bags"
              />

              <div className="card-body px-0">
                <p className="small text-secondary mb-1">COLLEGE COLLECTION</p>

                <h5 className="fw-bold">Classic College Bag</h5>

                <p className="fw-semibold" style={{ color: "#743b4b" }}>
                  ₹1,299
                </p>

                <button className="btn btn-dark rounded-0 w-100">
                  ADD TO CART
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Promotional Banner */}
      <section
        className="container-fluid py-5"
        style={{ backgroundColor: "#743b4b" }}
      >
        <div className="container py-lg-5">
          <div className="row align-items-center g-5">
            <div className="col-lg-6 text-white">
              <p className="text-uppercase fw-semibold text-white-50">
                A Little Something Special
              </p>

              <h2 className="display-3 fw-bold">
                Your Style Deserves Something Beautiful.
              </h2>

              <p className="fs-5 text-white-50 mt-4">
                Find the perfect bag that speaks your style. Explore our latest
                collection and make every moment a little more elegant.
              </p>

              <button className="btn btn-light rounded-0 px-5 py-3 mt-3">
                SHOP THE COLLECTION
              </button>
            </div>

            <div className="col-lg-6">
              <img
                src="https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&w=1000&q=85"
                alt="Luxury fashion accessories"
                className="img-fluid"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Veloura */}
      <section
        className="container-fluid py-5"
        style={{ backgroundColor: "#fbf8f5" }}
      >
        <div className="container py-4">
          <div className="text-center mb-5">
            <p
              className="text-uppercase fw-semibold"
              style={{ color: "#963f51", letterSpacing: "3px" }}
            >
              The Veloura Experience
            </p>

            <h2 className="display-5 fw-bold" style={{ color: "#432b30" }}>
              Why Choose Veloura?
            </h2>
          </div>

          <div className="row g-4 text-center">
            <div className="col-md-3">
              <div className="p-4 h-100">
                <h1 style={{ color: "#963f51" }}>✧</h1>
                <h5 className="fw-bold">Elegant Designs</h5>
                <p className="text-secondary">
                  Beautiful collections that complement your personality.
                </p>
              </div>
            </div>

            <div className="col-md-3">
              <div className="p-4 h-100">
                <h1 style={{ color: "#963f51" }}>♡</h1>
                <h5 className="fw-bold">Made For You</h5>
                <p className="text-secondary">
                  Styles for college, work, travel, and special occasions.
                </p>
              </div>
            </div>

            <div className="col-md-3">
              <div className="p-4 h-100">
                <h1 style={{ color: "#963f51" }}>✦</h1>
                <h5 className="fw-bold">Versatile Choices</h5>
                <p className="text-secondary">
                  Explore a variety of bags for different lifestyles.
                </p>
              </div>
            </div>

            <div className="col-md-3">
              <div className="p-4 h-100">
                <h1 style={{ color: "#963f51" }}>❀</h1>
                <h5 className="fw-bold">Everyday Style</h5>
                <p className="text-secondary">
                  Bring a touch of elegance to your everyday moments.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Brand Banner */}
      <section
        className="container-fluid text-center text-white py-5"
        style={{ backgroundColor: "#432b30" }}
      >
        <div className="container py-5">
          <p
            className="text-uppercase fw-semibold text-white-50"
            style={{ letterSpacing: "4px" }}
          >
            Discover The Art Of Carrying
          </p>

          <h2 className="display-2 fw-bold">Elegance in Every Carry.</h2>

          <p className="lead text-white-50 mt-3">
            Your bag. Your style. Your story.
          </p>
        </div>
      </section>
    </>
  );
}

export default Home;
