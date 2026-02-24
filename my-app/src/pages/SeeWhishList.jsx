import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { WishlistContext } from "../context/WishlistContext";
import { WishlistContextHook } from "../hook/WishlistContextHook";
import BaseUrl from "../api/BaseUrl";

export default function SeeWhishList() {
  const { wish } = useContext(WishlistContext);
  const { removeFromWishlist } = WishlistContextHook();
  const navigate = useNavigate();

  return (
    <div className="container my-5">
      <h3 className="mb-4 fw-bold">Your Wishlist</h3>

      {wish.length === 0 && (
        <div className="text-center py-5">
          <h5 className="text-muted">Your wishlist is empty</h5>
        </div>
      )}

      <div className="row g-4">
        {wish.map((item) => (
          <div key={item.product_id} className="col-12 col-sm-6 col-lg-4 col-xl-3">
            <div className="card border-0 shadow-sm h-100 product-card">

              {/* Image */}
              <div
                className="position-relative overflow-hidden"
                style={{ height: "280px" }}
              >
                <img
                  src={`${BaseUrl}/uploads/${item.img}`}
                  alt={item.name}
                  className="w-100 h-100"
                  style={{ objectFit: "cover", transition: "0.4s" }}
                />

                {/* Quick View */}
                <button
                  className="btn btn-light position-absolute start-50 translate-middle-x product-btn"
                  style={{ bottom: "20px" }}
                  onClick={() => navigate(`/productDetail/${item.product_id}`)}
                >
                  Quick View
                </button>

                {/* Remove Wishlist (floating heart) */}
                <button
                  className="btn btn-danger btn-sm position-absolute top-0 end-0 m-2"
                  onClick={() => removeFromWishlist(item.product_id)}
                >
                  ♥
                </button>
              </div>

              {/* Content */}
              <div className="card-body d-flex flex-column justify-content-between">
                <div>
                  <h6
                    className="fw-semibold mb-1"
                    style={{ cursor: "pointer" }}
                    onClick={() => navigate(`/productDetail/${item.product_id}`)}
                  >
                    {item.name}
                  </h6>

                  <p className="text-muted mb-2">${item.price}</p>
                </div>

                <button
                  className="btn btn-dark btn-sm w-100"
                  onClick={() => navigate(`/productDetail/${item.product_id}`)}
                >
                  View Product
                </button>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}