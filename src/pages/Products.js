import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";


const dummyProducts = [
  // --- MEN CATEGORY ---
  { id: 1, name: "Men Premium Jacket", category: "Men", price: 2000, rating: 4, inCart: true, inWishlist: true, image: "https://picsum.photos/250/300?random=1" },
  { id: 2, name: "Men Casual Shirt", category: "Men", price: 1000, rating: 3, inCart: false, inWishlist: false, image: "https://picsum.photos/250/300?random=2" },
  { id: 3, name: "Men Denim Jeans", category: "Men", price: 1800, rating: 5, inCart: false, inWishlist: true, image: "https://picsum.photos/250/300?random=3" },
  { id: 4, name: "Men Formal Trousers", category: "Men", price: 1500, rating: 4, inCart: false, inWishlist: false, image: "https://picsum.photos/250/300?random=4" },
  { id: 5, name: "Men Sports Sneakers", category: "Men", price: 2500, rating: 5, inCart: false, inWishlist: false, image: "https://picsum.photos/250/300?random=5" },
  { id: 6, name: "Men Leather Wallet", category: "Men", price: 800, rating: 4, inCart: false, inWishlist: false, image: "https://picsum.photos/250/300?random=6" },
  { id: 7, name: "Men Graphic T-Shirt", category: "Men", price: 600, rating: 3, inCart: false, inWishlist: false, image: "https://picsum.photos/250/300?random=7" },
  { id: 8, name: "Men Winter Sweater", category: "Men", price: 2200, rating: 4, inCart: false, inWishlist: true, image: "https://picsum.photos/250/300?random=8" },

  // --- WOMEN CATEGORY ---
  { id: 9, name: "Women Floral Dress", category: "Women", price: 1500, rating: 5, inCart: true, inWishlist: false, image: "https://picsum.photos/250/300?random=9" },
  { id: 10, name: "Women Leather Handbag", category: "Women", price: 3500, rating: 4, inCart: false, inWishlist: true, image: "https://picsum.photos/250/300?random=10" },
  { id: 11, name: "Women High Heels", category: "Women", price: 2800, rating: 3, inCart: false, inWishlist: false, image: "https://picsum.photos/250/300?random=11" },
  { id: 12, name: "Women Skinny Jeans", category: "Women", price: 1600, rating: 4, inCart: false, inWishlist: false, image: "https://picsum.photos/250/300?random=12" },
  { id: 13, name: "Women Silk Saree", category: "Women", price: 4500, rating: 5, inCart: false, inWishlist: true, image: "https://picsum.photos/250/300?random=13" },
  { id: 14, name: "Women Summer Top", category: "Women", price: 700, rating: 4, inCart: false, inWishlist: false, image: "https://picsum.photos/250/300?random=14" },
  { id: 15, name: "Women Denim Jacket", category: "Women", price: 2100, rating: 5, inCart: false, inWishlist: false, image: "https://picsum.photos/250/300?random=15" },
  { id: 16, name: "Women Sunglasses", category: "Women", price: 1200, rating: 4, inCart: false, inWishlist: true, image: "https://picsum.photos/250/300?random=16" },

  // --- KIDS CATEGORY ---
  { id: 17, name: "Kids Cotton T-Shirt", category: "Kids", price: 400, rating: 4, inCart: true, inWishlist: false, image: "https://picsum.photos/250/300?random=17" },
  { id: 18, name: "Kids Denim Shorts", category: "Kids", price: 600, rating: 3, inCart: false, inWishlist: false, image: "https://picsum.photos/250/300?random=18" },
  { id: 19, name: "Kids School Bag", category: "Kids", price: 1100, rating: 5, inCart: false, inWishlist: false, image: "https://picsum.photos/250/300?random=19" },
  { id: 20, name: "Kids Winter Hooded Jacket", category: "Kids", price: 1800, rating: 4, inCart: false, inWishlist: true, image: "https://picsum.photos/250/300?random=20" },
  { id: 21, name: "Kids Party Dress", category: "Kids", price: 1500, rating: 5, inCart: false, inWishlist: false, image: "https://picsum.photos/250/300?random=21" },
  { id: 22, name: "Kids Sports Shoes", category: "Kids", price: 1300, rating: 4, inCart: false, inWishlist: false, image: "https://picsum.photos/250/300?random=22" },
  { id: 23, name: "Kids Pajama Set", category: "Kids", price: 800, rating: 4, inCart: false, inWishlist: false, image: "https://picsum.photos/250/300?random=23" },
  { id: 24, name: "Kids Woolen Cap", category: "Kids", price: 300, rating: 3, inCart: false, inWishlist: false, image: "https://picsum.photos/250/300?random=24" },

  // --- ELECTRONICS CATEGORY ---
  { id: 25, name: "Wireless Headphones", category: "Electronics", price: 3000, rating: 5, inCart: true, inWishlist: true, image: "https://picsum.photos/250/300?random=25" },
  { id: 26, name: "Smart Watch", category: "Electronics", price: 4000, rating: 4, inCart: false, inWishlist: false, image: "https://picsum.photos/250/300?random=26" },
  { id: 27, name: "Bluetooth Speaker", category: "Electronics", price: 1500, rating: 4, inCart: false, inWishlist: false, image: "https://picsum.photos/250/300?random=27" },
  { id: 28, name: "4K Action Camera", category: "Electronics", price: 6500, rating: 5, inCart: false, inWishlist: true, image: "https://picsum.photos/250/300?random=28" },
  { id: 29, name: "Laptop Cooling Pad", category: "Electronics", price: 900, rating: 3, inCart: false, inWishlist: false, image: "https://picsum.photos/250/300?random=29" },
  { id: 30, name: "Mechanical Keyboard", category: "Electronics", price: 2800, rating: 5, inCart: false, inWishlist: false, image: "https://picsum.photos/250/300?random=30" },
  { id: 31, name: "Wireless Ergonomic Mouse", category: "Electronics", price: 1200, rating: 4, inCart: false, inWishlist: false, image: "https://picsum.photos/250/300?random=31" },
  { id: 32, name: "Fast Charging Power Bank", category: "Electronics", price: 1800, rating: 4, inCart: false, inWishlist: false, image: "https://picsum.photos/250/300?random=32" },

  // --- HOME CATEGORY ---
  { id: 33, name: "Cotton Double Bedsheet", category: "Home", price: 1200, rating: 4, inCart: true, inWishlist: false, image: "https://picsum.photos/250/300?random=33" },
  { id: 34, name: "Ceramic Coffee Mug Set", category: "Home", price: 600, rating: 5, inCart: false, inWishlist: false, image: "https://picsum.photos/250/300?random=34" },
  { id: 35, name: "Wooden Wall Clock", category: "Home", price: 1500, rating: 4, inCart: false, inWishlist: true, image: "https://picsum.photos/250/300?random=35" },
  { id: 36, name: "Velvet Cushion Covers", category: "Home", price: 800, rating: 4, inCart: false, inWishlist: false, image: "https://picsum.photos/250/300?random=36" },
  { id: 37, name: "Modern Table Lamp", category: "Home", price: 1800, rating: 5, inCart: false, inWishlist: false, image: "https://picsum.photos/250/300?random=37" },
  { id: 38, name: "Artificial Potted Plant", category: "Home", price: 400, rating: 3, inCart: false, inWishlist: false, image: "https://picsum.photos/250/300?random=38" },
  { id: 39, name: "Non-stick Cookware Set", category: "Home", price: 3200, rating: 5, inCart: false, inWishlist: true, image: "https://picsum.photos/250/300?random=39" },
  { id: 40, name: "Luxury Bath Towel Set", category: "Home", price: 1400, rating: 4, inCart: false, inWishlist: false, image: "https://picsum.photos/250/300?random=40" },
];

function Products() {
  const [params] = useSearchParams();
  const categoryParam = params.get("category");
  const [priceRange, setPriceRange] = useState(150);

  // FILTER LOGIC
  const displayedProducts = categoryParam 
    ? dummyProducts.filter((product) => product.category === categoryParam)
    : dummyProducts; // If no category in URL, show all products

  return (
    <div className="container-fluid py-4 px-4">
      <div className="row">
        {/* SIDEBAR FILTERS */}
        <div className="col-md-3 pe-4">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h5 className="fw-bold mb-0">Filters</h5>
            <button className="btn btn-link text-dark text-decoration-underline p-0">
              Clear
            </button>
          </div>

          {/* Price Slider */}
          <div className="mb-4">
            <h6 className="fw-bold mb-3">Price</h6>
            <div className="d-flex justify-content-between text-muted small mb-2">
              <span>50</span>
              <span>150</span>
              <span>4000</span>
            </div>
            <input
              type="range"
              className="form-range"
              min="50"
              max="4000"
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
            />
          </div>

          {/* Categories */}
          <div className="mb-4">
            <h6 className="fw-bold mb-3">Category</h6>
            {["Men", "Women", "Kids", "Electronics", "Home"].map((cat) => (
              <div className="form-check mb-2" key={cat}>
                <input 
                  className="form-check-input" 
                  type="checkbox" 
                  id={cat} 
                  checked={categoryParam === cat}
                  readOnly
                />
                <label className="form-check-label text-muted" htmlFor={cat}>
                  {cat}
                </label>
              </div>
            ))}
          </div>

          {/* Ratings */}
          <div className="mb-4">
            <h6 className="fw-bold mb-3">Rating</h6>
            {[4, 3, 2, 1].map((star) => (
              <div className="form-check mb-2" key={star}>
                <input
                  className="form-check-input"
                  type="radio"
                  name="rating"
                  id={`rating${star}`}
                />
                <label className="form-check-label text-muted" htmlFor={`rating${star}`}>
                  {star} Stars & above
                </label>
              </div>
            ))}
          </div>

          {/* Sort By Price */}
          <div className="mb-4">
            <h6 className="fw-bold mb-3">Sort by</h6>
            <div className="form-check mb-2">
              <input className="form-check-input" type="radio" name="sort" id="sortLow" />
              <label className="form-check-label text-muted" htmlFor="sortLow">
                Price - Low to High
              </label>
            </div>
            <div className="form-check mb-2">
              <input className="form-check-input" type="radio" name="sort" id="sortHigh" />
              <label className="form-check-label text-muted" htmlFor="sortHigh">
                Price - High to Low
              </label>
            </div>
          </div>
        </div>

        {/* MAIN PRODUCT GRID */}
        <div className="col-md-9">
          <div className="mb-4">
            <span className="fw-bold fs-5">Showing Products</span>
            <span className="text-muted ms-2 small">
              (Showing {displayedProducts.length} products)
              {categoryParam && ` in ${categoryParam}`}
            </span>
          </div>

          <div className="row g-4">
            {/* Mapping over the FILTERED products instead of all dummyProducts */}
            {displayedProducts.length > 0 ? (
              displayedProducts.map((product) => (
                <div className="col-md-4 col-lg-3" key={product.id}>
                  <div className="card h-100 border-0 bg-light shadow-sm position-relative rounded-0">
                    <button 
                      className="btn btn-light rounded-circle position-absolute top-0 end-0 m-2 d-flex justify-content-center align-items-center shadow-sm"
                      style={{ width: "35px", height: "35px", zIndex: 10 }}
                    >
                      <span className={product.inWishlist ? "text-danger" : "text-secondary"}>
                        {product.inWishlist ? "♥" : "♡"}
                      </span>
                    </button>
                    <img
                      src={product.image}
                      className="card-img-top rounded-0"
                      alt={product.name}
                      style={{ objectFit: "cover", height: "250px" }}
                    />
                    <div className="card-body text-center bg-white p-3">
                      <h6 className="card-title text-truncate mb-1">{product.name}</h6>
                      <p className="card-text fw-bold fs-5 mb-3">₹{product.price}</p>
                      <button 
                        className={`btn w-100 rounded-0 fw-bold ${product.inCart ? 'btn-primary' : 'btn-secondary text-white'}`}
                        style={{ backgroundColor: product.inCart ? '#3b82f6' : '#9ca3af', border: 'none' }}
                      >
                        {product.inCart ? 'Go to Cart' : 'Add to Cart'}
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-12 text-center py-5">
                <h5 className="text-muted">No products found in this category.</h5>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Products;