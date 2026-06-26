import "../Home.css";

function Home() {
  const categories = ["Men", "Women", "Kids", "Electronics", "Home"];

  return (
    <div className="container">
      {/* NAVBAR */}

      <nav className="navbar navbar-light bg-light px-4">
        <h5>MyShoppingSite</h5>

        <input type="text" placeholder="Search" className="form-control w-25" />

        <div>
          <button className="btn btn-secondary">Login</button>

          <span className="mx-3">♡</span>

          <span>🛒 Cart</span>
        </div>
      </nav>

      {/* CATEGORY */}

      <div className="row mt-4">
        {categories.map((item, index) => (
          <div className="col" key={index}>
            <div className="category-card">
              <img src="https://picsum.photos/300/120" alt="" />

              <p>{item}</p>
            </div>
          </div>
        ))}
      </div>

      {/* HERO */}

      <div className="hero mt-4"></div>

      {/* PROMOTIONS */}

      <div className="row mt-4">
        <div className="col-md-6">
          <div className="promo">
            <div className="box"></div>

            <div>
              small NEW ARRIVALS
              <h3>Summer Collection</h3>
              <p>Check out our best winter collection</p>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="promo">
            <div className="box"></div>

            <div>
              small NEW ARRIVALS
              <h3>Summer Collection</h3>
              <p>Check out our best winter collection</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
