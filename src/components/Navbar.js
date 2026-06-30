import React from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  // To get the current location/path
  const location = useLocation();

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom px-4 py-3 shadow-sm">
      <div className="container-fluid d-flex justify-content-between align-items-center">
        
        {/* LOGO */}
        <Link to="/" className="navbar-brand fw-bold text-secondary m-0">
          MyShoppingSite
        </Link>

        {/* SEARCH BAR  */}
        <div className="d-flex justify-content-center flex-grow-1 mx-4">
          <div className="input-group" style={{ maxWidth: "450px" }}>
            <span className="input-group-text bg-white text-muted border-end-0">
               🔍 
            </span>
            <input 
              type="text" 
              className="form-control border-start-0 ps-0 shadow-none" 
              placeholder="Search" 
            />
          </div>
        </div>

        {/* ICONS */}
        <div className="d-flex align-items-center">
          
          {/* LOGIN BUTTON */}
          {location.pathname === "/" && (
            <Link to="/login" className="btn btn-secondary me-3 px-4">
              Login
            </Link>
          )}

          {/* Wishlist */}
          <Link to="/wishlist" className="text-dark text-decoration-none mx-3 position-relative">
            <span className="fs-4">♡</span>
            {/* Red Badge */}
            <span 
              className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" 
              style={{ fontSize: "0.6rem", padding: "0.25em 0.4em" }}
            >
              1
            </span>
          </Link>

          {/* Cart */}
          <Link to="/cart" className="text-dark text-decoration-none ms-3 d-flex align-items-center position-relative">
            <div className="position-relative">
              <span className="fs-4">🛒</span>
              {/* Red Badge */}
              <span 
                className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                style={{ fontSize: "0.6rem", padding: "0.25em 0.4em" }}
              >
                1
              </span>
            </div>
            <span className="ms-2 fw-semibold text-muted">Cart</span>
          </Link>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;