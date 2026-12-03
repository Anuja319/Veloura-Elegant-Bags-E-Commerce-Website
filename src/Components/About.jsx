import React from "react";

function About() {
  return (
    <>
      {/* Hero Section */}
      <section
        className="container-fluid py-5"
        style={{ backgroundColor: "#f3eee7" }}
      >
        <div className="container py-lg-5">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <p className="text-uppercase fw-semibold text-secondary">
                The World of Veloura
              </p>

              <h1 className="display-1 fw-bold" style={{ color: "#49372b" }}>
                Style That
                <br />
                <span className="fst-italic fw-normal">Moves With You.</span>
              </h1>

              <p className="fs-5 mt-4 text-secondary">
                More than accessories, we create companions for your everyday
                moments, your adventures, and everything in between.
              </p>

              <p className="text-secondary">
                Discover a world where timeless style meets the beauty of
                everyday living.
              </p>

              <button className="btn btn-dark rounded-0 px-4 py-3 mt-3">
                EXPLORE OUR STORY
              </button>
            </div>

            <div className="col-lg-6">
              <img
                src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=80"
                alt="Fashion model in an elegant outfit"
                className="img-fluid shadow"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Brand Introduction */}
      <section className="container py-5">
        <div className="row justify-content-center text-center py-lg-5">
          <div className="col-lg-9">
            <p className="text-uppercase text-secondary fw-semibold">
              A Little About Us
            </p>

            <h2 className="display-4 fw-bold mb-4" style={{ color: "#49372b" }}>
              Every Bag Has A Story.
              <br />
              <span className="fst-italic fw-normal">
                Every Journey Has A Style.
              </span>
            </h2>

            <p className="fs-5 text-secondary">
              Veloura is inspired by the beauty of individuality. We believe the
              perfect bag is more than something you carry—it becomes a part of
              your identity, your lifestyle, and your unforgettable moments.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section
        className="container-fluid py-5"
        style={{ backgroundColor: "#e8dfd3" }}
      >
        <div className="container py-lg-4">
          <div className="row align-items-center g-5">
            <div className="col-lg-7">
              <img
                src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1200&q=80"
                alt="Elegant leather bag"
                className="img-fluid"
              />
            </div>

            <div className="col-lg-5">
              <p className="text-uppercase fw-semibold text-secondary">
                Our Story
              </p>

              <h2 className="display-4 fw-bold" style={{ color: "#49372b" }}>
                Crafted Around Your Lifestyle.
              </h2>

              <p className="mt-4 text-secondary">
                Veloura was born from a love for fashion that feels effortless.
                We wanted to bring together beautiful designs and everyday
                practicality—creating collections that fit seamlessly into
                modern lifestyles.
              </p>

              <p className="text-secondary">
                From morning classes and busy workdays to spontaneous adventures
                and special occasions, we believe there's a perfect bag for
                every moment.
              </p>

              <p
                className="fw-semibold fst-italic mt-4"
                style={{ color: "#49372b" }}
              >
                "Carry confidence. Carry elegance. Carry your story."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section
        className="container-fluid py-5 text-white"
        style={{ backgroundColor: "#68705b" }}
      >
        <div className="container py-5">
          <div className="row align-items-center g-5">
            <div className="col-lg-5">
              <p className="text-uppercase text-white-50 fw-semibold">
                Our Purpose
              </p>

              <h2 className="display-3 fw-bold">Designed For Life.</h2>

              <p className="fs-5 mt-4">
                We believe style should be part of every day, not reserved for
                special occasions.
              </p>
            </div>

            <div className="col-lg-7">
              <div className="border-start border-white ps-4 ps-lg-5">
                <h3 className="fw-bold mb-3">Our Mission</h3>

                <p className="text-white-50 fs-5">
                  To bring stylish, versatile, and functional bags to every
                  lifestyle—helping people express themselves through
                  thoughtfully selected designs.
                </p>

                <hr className="border-white my-4" />

                <h3 className="fw-bold mb-3">Our Vision</h3>

                <p className="text-white-50 fs-5">
                  To become a destination for people who appreciate timeless
                  fashion, everyday comfort, and accessories that make every
                  journey special.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Collections */}
      <section className="container py-5">
        <div className="row align-items-end mb-5">
          <div className="col-lg-8">
            <p className="text-uppercase fw-semibold text-secondary">
              Explore Our Universe
            </p>

            <h2 className="display-4 fw-bold" style={{ color: "#49372b" }}>
              Made For Every Kind Of Journey.
            </h2>
          </div>

          <div className="col-lg-4">
            <p className="text-secondary">
              From everyday essentials to unforgettable adventures, discover
              collections made to fit your world.
            </p>
          </div>
        </div>

        <div className="row g-4">
          {/* Fashion Collection */}
          <div className="col-lg-6">
            <div className="card border-0 h-100">
              <img
                src="https://images.unsplash.com/photo-1590874103328-eac38a1b9c4a?auto=format&fit=crop&w=1000&q=80"
                className="card-img-top"
                alt="Fashion handbag collection"
              />

              <div className="card-body px-0">
                <h3 className="fw-bold">The Fashion Edit</h3>

                <p className="text-secondary">
                  Handbags, totes, purses, and statement accessories for those
                  who love to express their style.
                </p>

                <p className="small fw-semibold text-uppercase">
                  Handbags · Tote Bags · Trending Bags
                </p>
              </div>
            </div>
          </div>

          {/* Campus Collection */}
          <div className="col-lg-6">
            <div className="card border-0 h-100">
              <img
                src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1000&q=80"
                className="card-img-top"
                alt="Casual lifestyle fashion"
              />

              <div className="card-body px-0">
                <h3 className="fw-bold">The Everyday Edit</h3>

                <p className="text-secondary">
                  Practical, comfortable, and stylish companions for your
                  college days, school, and everyday life.
                </p>

                <p className="small fw-semibold text-uppercase">
                  Backpacks · School Bags · College Bags
                </p>
              </div>
            </div>
          </div>

          {/* Travel Collection */}
          <div className="col-lg-6">
            <div className="card border-0 h-100">
              <img
                src="https://images.unsplash.com/photo-1553531384-411a247ccd73?auto=format&fit=crop&w=1000&q=80"
                className="card-img-top"
                alt="Travel luggage and travel essentials"
              />

              <div className="card-body px-0">
                <h3 className="fw-bold">The Travel Edit</h3>

                <p className="text-secondary">
                  Discover travel companions designed for weekend getaways,
                  holidays, and journeys beyond borders.
                </p>

                <p className="small fw-semibold text-uppercase">
                  Luggage · Travel Bags · Weekender Bags
                </p>
              </div>
            </div>
          </div>

          {/* Accessories Collection */}
          <div className="col-lg-6">
            <div className="card border-0 h-100">
              <img
                src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=80"
                className="card-img-top"
                alt="Fashion accessories and lifestyle"
              />

              <div className="card-body px-0">
                <h3 className="fw-bold">The Little Details</h3>

                <p className="text-secondary">
                  Discover those finishing touches that bring personality,
                  charm, and elegance to your look.
                </p>

                <p className="small fw-semibold text-uppercase">
                  Accessories · Essentials · Everyday Style
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section
        className="container-fluid py-5"
        style={{ backgroundColor: "#f3eee7" }}
      >
        <div className="container py-4">
          <div className="text-center mb-5">
            <p className="text-uppercase fw-semibold text-secondary">
              The Heart Of Veloura
            </p>

            <h2 className="display-4 fw-bold" style={{ color: "#49372b" }}>
              Our Values.
            </h2>
          </div>

          <div className="row g-4">
            <div className="col-md-3">
              <div className="p-4 border-0 h-100">
                <h1 className="display-3 fw-light">01</h1>

                <h4 className="fw-bold">Elegance</h4>

                <p className="text-secondary">
                  Beautiful designs inspired by timeless fashion and effortless
                  sophistication.
                </p>
              </div>
            </div>

            <div className="col-md-3">
              <div className="p-4 border-0 h-100">
                <h1 className="display-3 fw-light">02</h1>

                <h4 className="fw-bold">Versatility</h4>

                <p className="text-secondary">
                  Collections that complement different occasions, lifestyles,
                  and personalities.
                </p>
              </div>
            </div>

            <div className="col-md-3">
              <div className="p-4 border-0 h-100">
                <h1 className="display-3 fw-light">03</h1>

                <h4 className="fw-bold">Comfort</h4>

                <p className="text-secondary">
                  Thoughtful everyday choices that balance practicality with
                  fashion.
                </p>
              </div>
            </div>

            <div className="col-md-3">
              <div className="p-4 border-0 h-100">
                <h1 className="display-3 fw-light">04</h1>

                <h4 className="fw-bold">Individuality</h4>

                <p className="text-secondary">
                  Celebrating every person, every style, and every unique
                  journey.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lifestyle Image Banner */}
      <section className="container-fluid py-5">
        <div className="container">
          <div className="row align-items-center g-0">
            <div className="col-lg-6">
              <img
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80"
                alt="Fashion and lifestyle"
                className="img-fluid"
              />
            </div>

            <div
              className="col-lg-6 text-center p-4 p-lg-5"
              style={{ backgroundColor: "#d6c5b2" }}
            >
              <p className="text-uppercase fw-semibold">
                Your Journey. Your Style.
              </p>

              <h2 className="display-4 fw-bold" style={{ color: "#49372b" }}>
                Make Every Moment Beautiful.
              </h2>

              <p className="text-secondary mt-3">
                Wherever you're going and whatever you're doing, make Veloura a
                part of your story.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final Section */}
      <section
        className="container-fluid text-center py-5"
        style={{ backgroundColor: "#49372b" }}
      >
        <div className="container py-5">
          <p className="text-uppercase text-white-50 fw-semibold">
            Welcome To Veloura
          </p>

          <h2 className="display-2 fw-bold text-white">
            Elegance in Every Carry.
          </h2>

          <p className="lead text-white-50 mt-3">
            Carry your style. Embrace your journey.
          </p>
        </div>
      </section>
    </>
  );
}

export default About;
