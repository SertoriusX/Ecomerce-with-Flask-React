import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import UseEffectHook from "../../hook/UseEffectHook";
import BaseUrl from "../../api/BaseUrl";
import { WishlistContext } from "../../context/WishlistContext";
import { WishlistContextHook } from "../../hook/WishlistContextHook";
import { CartContext } from "../../context/CartContext";
import UserContext from "../../context/UserContext";
import axios from "axios";

export default function ProductCard({ data }) {
  const [selectCategory, setSelectCategory] = useState("");
  const [selectColor, setSelectColor] = useState("");
  const [selectSize, setSelectSize] = useState("");
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const [category] = UseEffectHook(`${BaseUrl}/category`);
  const [color] = UseEffectHook(`${BaseUrl}/color`);
  const [size] = UseEffectHook(`${BaseUrl}/size`);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 2;

  const { token } = useContext(UserContext);
  const { wishlist, dispatch } = useContext(WishlistContext);
  const { addToWishlist, removeFromWishlist } = WishlistContextHook();
  const { increase } = useContext(CartContext);

  useEffect(() => {
    if (token) {
      axios
        .get(`${BaseUrl}/wishlist/myList`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => {
          const ids = res.data.map((item) => item.product_id.toString());
          dispatch({ type: "SET_WISHLIST", payload: ids });
        })
        .catch((err) => console.error(err));
    }
  }, [token, dispatch]);

  useEffect(() => {
    let products = [...data].filter((p) => p.is_active);

    if (selectCategory)
      products = products.filter((p) => p.category_id.toString() === selectCategory);
    if (selectColor)
      products = products.filter((p) => p.color_id.toString() === selectColor);
    if (selectSize)
      products = products.filter((p) => p.size_id.toString() === selectSize);

    setFiltered(products);
    setCurrentPage(1);
  }, [data, selectCategory, selectColor, selectSize]);

  const searched = filtered.filter((item) =>
    search === "" ? true : item.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(searched.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = searched.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  const isInWishlist = (id) => wishlist.includes(id.toString());

  return (
    <div className="d-flex justify-content-center container my-4 row">
      {/* Filters */}
      <div className="col-12 col-md-2 mb-4">
        <div className="card p-3 shadow-sm rounded">
          <h5 className="card-title mb-3">Filter Products</h5>
          <div className="d-flex flex-column gap-3">
            {/* Search */}
            <input
              type="text"
              className="form-control"
              placeholder="Search products"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {/* Category */}
            <select
              className="form-select"
              value={selectCategory}
              onChange={(e) => setSelectCategory(e.target.value)}
            >
              <option value="">Select category</option>
              {category?.map((cat) => (
                <option key={cat.id} value={cat.id.toString()}>
                  {cat.name}
                </option>
              ))}
            </select>

            {/* Color */}
            <select
              className="form-select"
              value={selectColor}
              onChange={(e) => setSelectColor(e.target.value)}
            >
              <option value="">Select color</option>
              {color?.map((c) => (
                <option key={c.id} value={c.id.toString()}>
                  {c.name}
                </option>
              ))}
            </select>

            {/* Size */}
            <select
              className="form-select"
              value={selectSize}
              onChange={(e) => setSelectSize(e.target.value)}
            >
              <option value="">Select size</option>
              {size?.map((s) => (
                <option key={s.id} value={s.id.toString()}>
                  {s.name}
                </option>
              ))}
            </select>

            {/* Reset Button */}
            <button
              type="button"
              className="btn btn-outline-secondary mt-2"
              onClick={() => {
                setSearch('');
                setSelectCategory('');
                setSelectColor('');
                setSelectSize('');
              }}
            >
              Reset Filters
            </button>
          </div>
        </div>
      </div>

      {/* Product blocks */}
      <div className="col-12 col-md-9">
        <div className="d-flex gap-4">
          {paginatedData.map((d) => (
            <div key={d.id} className="col-12 col-sm-6 col-lg-4">
              <div className="card border-0 shadow-sm h-100 product-card">

                {/* Image */}
                <div className="position-relative overflow-hidden" style={{ height: "300px" }}>
                  <img
                    src={`${BaseUrl}/uploads/${d.img}`}
                    alt={d.name}
                    className="w-100 h-100"
                    style={{ objectFit: "cover", transition: "0.4s" }}
                  />

                  {/* Quick View Button (appears on hover) */}
                  <button
                    className="btn btn-light quick-view-btn"
                    onClick={() => navigate(`/productDetail/${d.id}`)}
                  >
                    Quick View
                  </button>
                </div>

                {/* Content */}
                <div className="card-body d-flex flex-column justify-content-between">

                  <div>
                    <h6
                      className="fw-semibold mb-1"
                      style={{ cursor: "pointer" }}
                      onClick={() => navigate(`/productDetail/${d.id}`)}
                    >
                      {d.name}
                    </h6>

                    <p className="text-muted mb-2">${d.price}</p>
                  </div>

                  <div className="d-flex justify-content-between align-items-center mt-2">

                    {/* Add to Cart */}
                    <button
                      className="btn btn-dark btn-sm"
                      onClick={() => increase(d.id)}
                    >
                      Add to Cart
                    </button>

                    {/* Wishlist */}
                    <button
                      className={`btn btn-sm ${isInWishlist(d.id)
                          ? "btn-danger"
                          : "btn-outline-danger"
                        }`}
                      onClick={() =>
                        isInWishlist(d.id)
                          ? removeFromWishlist(d.id)
                          : addToWishlist(d.id)
                      }
                    >
                      {isInWishlist(d.id) ? "♥" : "♡"}
                    </button>

                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Pagination */}
      <div className="d-flex justify-content-center align-items-center gap-2 my-4 pagination-wrapper">

        {/* Previous */}
        <button
          className="pagination-btn"
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          ‹
        </button>

        {/* Page Numbers */}
        {[...Array(totalPages)].map((_, index) => {
          const page = index + 1;
          return (
            <button
              key={page}
              className={`pagination-btn ${page === currentPage ? "active-page" : ""
                }`}
              onClick={() => handlePageChange(page)}
            >
              {page}
            </button>
          );
        })}

        {/* Next */}
        <button
          className="pagination-btn"
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages || totalPages === 0}
        >
          ›
        </button>

      </div>
    </div>
  );
}