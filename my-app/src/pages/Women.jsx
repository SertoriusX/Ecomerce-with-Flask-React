import ProductHook from "../hook/ProductHook";
import BaseUrl from "../api/BaseUrl";
import { useContext, useEffect, useState } from "react";
import UseEffectHook from "../hook/UseEffectHook";
import { WishlistContext } from "../context/WishlistContext";
import { WishlistContextHook } from "../hook/WishlistContextHook";
import { useNavigate } from "react-router-dom";

export default function Women() {
  const [data] = ProductHook(`${BaseUrl}/product/women`);
  const navigate = useNavigate();

  const [category] = UseEffectHook(`${BaseUrl}/category`);
  const [color] = UseEffectHook(`${BaseUrl}/color`);
  const [size] = UseEffectHook(`${BaseUrl}/size`);

  const [selectCategory, setSelectCategory] = useState("");
  const [selectColor, setSelectColor] = useState("");
  const [selectSize, setSelectSize] = useState("");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 6;

  const { wishlist } = useContext(WishlistContext);
  const { addToWishlist, removeFromWishlist } = WishlistContextHook();

  const isInWishlist = (id) => wishlist.includes(id);

  // Filter logic
  const filteredProducts = data?.product
    ?.filter((item) => item.is_active === true)
    ?.filter((item) =>
      selectCategory ? item.category_id == selectCategory : true
    )
    ?.filter((item) =>
      selectColor ? item.color_id == selectColor : true
    )
    ?.filter((item) =>
      selectSize ? item.size_id == selectSize : true
    )
    ?.filter((item) =>
      search === ""
        ? true
        : item.name.toLowerCase().includes(search.toLowerCase())
    );

  useEffect(() => {
    setCurrentPage(1);
  }, [selectCategory, selectColor, selectSize, search]);

  const totalPages = filteredProducts
    ? Math.ceil(filteredProducts.length / productsPerPage)
    : 1;

  const startIndex = (currentPage - 1) * productsPerPage;
  const currentProducts = filteredProducts?.slice(
    startIndex,
    startIndex + productsPerPage
  );

  const handlePageChange = (pageNum) => {
    if (pageNum < 1 || pageNum > totalPages) return;
    setCurrentPage(pageNum);
  };

  return (
    <div className="container my-4">

      {/* Filters */}
      <div className="row g-3 mb-4">

        <div className="col-md-3">
          <select
            className="form-select"
            value={selectCategory}
            onChange={(e) => setSelectCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            {category?.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-3">
          <select
            className="form-select"
            value={selectColor}
            onChange={(e) => setSelectColor(e.target.value)}
          >
            <option value="">All Colors</option>
            {color?.map((col) => (
              <option key={col.id} value={col.id}>
                {col.name}
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-3">
          <select
            className="form-select"
            value={selectSize}
            onChange={(e) => setSelectSize(e.target.value)}
          >
            <option value="">All Sizes</option>
            {size?.map((sz) => (
              <option key={sz.id} value={sz.id}>
                {sz.name}
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-3">
          <input
            type="text"
            className="form-control"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Products */}
      <div className="row g-4">
        {currentProducts?.map((women) => (
          <div
            key={women.id}
            className="col-12 col-sm-6 col-lg-4 col-xl-3"
          >
            <div className="card border-0 shadow-sm h-100">

              <div
                className="position-relative overflow-hidden"
                style={{ height: "300px" }}
              >
                <img
                  src={`${BaseUrl}/uploads/${women.img}`}
                  alt={women.name}
                  className="w-100 h-100"
                  style={{ objectFit: "cover" }}
                />

                <button
                  className={`btn btn-sm position-absolute top-0 end-0 m-2 ${isInWishlist(women.id)
                    ? "btn-danger"
                    : "btn-outline-danger"
                    }`}
                  onClick={() =>
                    isInWishlist(women.id)
                      ? removeFromWishlist(women.id)
                      : addToWishlist(women.id)
                  }
                >
                  {isInWishlist(women.id) ? "♥" : "♡"}
                </button>
                <button
                  className="btn btn-light position-absolute start-50 translate-middle-x"
                  style={{
                    bottom: "20px",
                    opacity: 0,
                    transition: "opacity 0.3s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = 1)}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = 0)}
                  onClick={() => navigate(`/productDetail/${women.id}`)} // <-- use navigate
                >
                  Quick View
                </button>
              </div>

              <div className="card-body d-flex flex-column justify-content-between">
                <div>
                  <h6 className="fw-semibold mb-1">{women.name}</h6>
                  <p className="text-muted mb-2">${women.price}</p>
                </div>


              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="d-flex justify-content-center align-items-center gap-2 my-4">

        <button
          className="pagination-btn"
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          ‹
        </button>

        {[...Array(totalPages)].map((_, idx) => {
          const pageNum = idx + 1;
          return (
            <button
              key={pageNum}
              className={`pagination-btn ${currentPage === pageNum ? "active-page" : ""
                }`}
              onClick={() => handlePageChange(pageNum)}
            >
              {pageNum}
            </button>
          );
        })}

        <button
          className="pagination-btn"
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          ›
        </button>
      </div>

    </div>
  );
}