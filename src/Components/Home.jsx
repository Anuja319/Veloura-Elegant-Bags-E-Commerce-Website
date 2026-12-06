import React from "react";
import { NavLink } from "react-router-dom";

function Home() {
  const categories = [
    {
      name: "Handbags",
      desc: "Everyday elegance.",
      img: "https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?auto=format&fit=crop&w=700&q=85",
    },
    {
      name: "Tote Bags",
      desc: "Simple yet sophisticated.",
      img: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Backpacks",
      desc: "Made for everyday adventures.",
      img: "https://images.unsplash.com/photo-1622560480654-d96214fdc887?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Travel Bags",
      desc: "Adventure starts here.",
      img: "https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?auto=format&fit=crop&w=600&q=80",
    },
  ];

  const products = [
    {
      name: "Classic Shoulder Bag",
      category: "WOMEN'S COLLECTION",
      price: "₹1,499",
      img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=85",
    },
    {
      name: "Urban Travel Backpack",
      category: "EVERYDAY COLLECTION",
      price: "₹1,199",
      img: "https://images.unsplash.com/photo-1794843620084-978d1c21e5a8?q=80&w=687&auto=format&fit=crop",
    },
    {
      name: "Elegant Mini Purse",
      category: "WOMEN'S COLLECTION",
      price: "₹899",
      img: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=700&q=85",
    },
    {
      name: "Classic College Bag",
      category: "COLLEGE COLLECTION",
      price: "₹1,299",
      img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80",
    },
  ];

  const features = [
    {
      icon: "✧",
      title: "Elegant Designs",
      desc: "Beautiful collections that complement your personality.",
    },
    {
      icon: "♡",
      title: "Made For You",
      desc: "Styles for college, work, travel, and special occasions.",
    },
    {
      icon: "✦",
      title: "Versatile Choices",
      desc: "Explore a variety of bags for different lifestyles.",
    },
    {
      icon: "❀",
      title: "Everyday Style",
      desc: "Bring a touch of elegance to your everyday moments.",
    },
  ];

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
                className="text-uppercase fw-semibold"
                style={{ color: "#963f51", letterSpacing: "3px" }}
              >
                Discover Your Signature Style
              </p>

              <h1 className="display-1 fw-bold" style={{ color: "#432b30" }}>
                Carry Your{" "}
                <span className="fst-italic fw-normal">Elegance.</span>
              </h1>

              <p className="fs-5 text-secondary mt-4">
                A beautiful collection of bags designed for your everyday
                moments, special occasions, and unforgettable journeys.
              </p>

              <p className="text-secondary">
                Discover your perfect companion with Veloura.
              </p>

              <button
                className="btn btn-lg text-white rounded-0 px-5 py-3"
                style={{ backgroundColor: "#743b4b" }}
              >
                <NavLink className="nav-link" to="/products">
                  Explore Collection
                </NavLink>
              </button>

              <div className="d-flex gap-4 mt-5">
                <div>
                  <h3 className="fw-bold mb-0" style={{ color: "#743b4b" }}>
                    Style
                  </h3>
                  <small>For Every Day</small>
                </div>
                <div className="border-start"></div>
                <div>
                  <h3 className="fw-bold mb-0" style={{ color: "#743b4b" }}>
                    Comfort
                  </h3>
                  <small>For Every Journey</small>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <img
                src="https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=1200&q=85"
                className="img-fluid shadow"
                alt="Luxury handbag"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Brand Highlights */}
      <section className="container py-4">
        <div className="row text-center g-4">
          {["Elegant Designs", "Everyday Essentials", "Travel In Style"].map(
            (item, index) => (
              <div className="col-md-4" key={item}>
                <div className="p-3">
                  <h5 className="fw-bold" style={{ color: "#743b4b" }}>
                    ✦ {item}
                  </h5>
                  <p className="text-secondary">
                    {
                      [
                        "Beautiful styles for every personality.",
                        "Practical companions for your daily life.",
                        "Find the perfect bag for every adventure.",
                      ][index]
                    }
                  </p>
                </div>
              </div>
            ),
          )}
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
              style={{ color: "#963f51" }}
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
            {categories.map((item) => (
              <div className="col-lg-3 col-md-6" key={item.name}>
                <div className="card border-0 rounded-0 h-100">
                  <img
                    src={item.img}
                    className="card-img-top rounded-0"
                    alt={item.name}
                  />
                  <div className="card-body text-center py-4">
                    <h5 className="fw-bold">{item.name}</h5>
                    <p className="text-secondary small">{item.desc}</p>
                    <button className="btn btn-outline-dark rounded-0 px-4">
                      EXPLORE
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Collection */}
      <section className="container py-5">
        <div className="mb-5">
          <p
            className="text-uppercase fw-semibold"
            style={{ color: "#963f51" }}
          >
            Handpicked For You
          </p>
          <h2 className="display-5 fw-bold" style={{ color: "#432b30" }}>
            Featured Collection
          </h2>
          <p className="text-secondary">
            Discover styles worth carrying everywhere.
          </p>
        </div>

        <div className="row g-4">
          {products.map((item) => (
            <div className="col-lg-3 col-md-6" key={item.name}>
              <div className="card border-0 h-100">
                <img src={item.img} className="card-img-top" alt={item.name} />
                <div className="card-body px-0">
                  <small className="text-secondary">{item.category}</small>
                  <h5 className="fw-bold mt-2">{item.name}</h5>
                  <p className="fw-semibold" style={{ color: "#743b4b" }}>
                    {item.price}
                  </p>
                  <button className="btn btn-dark rounded-0 w-100">
                    ADD TO CART
                  </button>
                </div>
              </div>
            </div>
          ))}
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
              <p className="text-uppercase text-white-50">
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
                className="img-fluid"
                alt="Fashion accessories"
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
              style={{ color: "#963f51" }}
            >
              The Veloura Experience
            </p>
            <h2 className="display-5 fw-bold" style={{ color: "#432b30" }}>
              Why Choose Veloura?
            </h2>
          </div>

          <div className="row g-4 text-center">
            {features.map((item) => (
              <div className="col-md-3" key={item.title}>
                <div className="p-4 h-100">
                  <h1 style={{ color: "#963f51" }}>{item.icon}</h1>
                  <h5 className="fw-bold">{item.title}</h5>
                  <p className="text-secondary">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Banner */}
      <section
        className="container-fluid text-center text-white py-5"
        style={{ backgroundColor: "#432b30" }}
      >
        <div className="container py-5">
          <p className="text-uppercase text-white-50">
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
