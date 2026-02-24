import ProductHook from "../hook/ProductHook";
import BaseUrl from "../api/BaseUrl";
import { useContext, useEffect, useState } from "react";
import UseEffectHook from "../hook/UseEffectHook";
import { WishlistContext } from "../context/WishlistContext";
import { WishlistContextHook } from "../hook/WishlistContextHook";
import { useNavigate } from "react-router-dom";

export default function Men() {
  const [selectCategory, setSelectCategory] = useState("");
  const [selectColor, setSelectColor] = useState("");
  const [selectSize, setSelectSize] = useState("");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 6;

  const [data] = ProductHook(`${BaseUrl}/product/men`);
  const [filtered, setFiltered] = useState([]);

  const [category] = UseEffectHook(`${BaseUrl}/category`);
  const [color] = UseEffectHook(`${BaseUrl}/color`);
  const [size] = UseEffectHook(`${BaseUrl}/size`);

  const { wishlist } = useContext(WishlistContext);
  const { addToWishlist, removeFromWishlist } = WishlistContextHook();

  const isInWishlist = (id) => wishlist.includes(id);
  const navigate=useNavigate()
  useEffect(() => {
    let products = [...(data?.product || [])];
    products = products.filter((prod) => prod.is_active === true);

    if (selectCategory)
      products = products.filter((p) => p.category_id == selectCategory);

    if (selectColor)
      products = products.filter((p) => p.color_id == selectColor);

    if (selectSize)
      products = products.filter((p) => p.size_id == selectSize);

    setFiltered(products);
    setCurrentPage(1);
  }, [selectCategory, selectColor, selectSize, data]);

  const searchedProducts = filtered.filter((item) =>
    search === ""
      ? true
      : item.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(
    searchedProducts.length / productsPerPage
  );

  const startIndex = (currentPage - 1) * productsPerPage;
  const currentProducts = searchedProducts.slice(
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
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
      </div>

<div className="row g-4">
  {currentProducts.map((men) => (
    <div key={men.id} className="col-12 col-sm-6 col-lg-4 col-xl-3">
      <div className="card border-0 shadow-sm h-100 position-relative overflow-hidden">

        {/* Product Image */}
        <div className="position-relative">
          <img
            src={`${BaseUrl}/uploads/${men.img}`}
            alt={men.name}
            className="w-100"
            style={{ objectFit: "cover", height: "300px" }} 
          />

          <button
            className="btn btn-light quick-view-btn"
            onClick={() => navigate(`/productDetail/${men.id}`)}
          >
            Quick View
          </button>

          {/* Wishlist Button */}
          <button
            className={`btn btn-sm position-absolute top-0 end-0 m-2 ${
              isInWishlist(men.id) ? "btn-danger" : "btn-outline-danger"
            }`}
            onClick={() =>
              isInWishlist(men.id)
                ? removeFromWishlist(men.id)
                : addToWishlist(men.id)
            }
          >
            {isInWishlist(men.id) ? "♥" : "♡"}
          </button>
        </div>

        <div className="card-body">
          <h6 className="fw-semibold mb-1">{men.name}</h6>
          <p className="text-muted mb-2">${men.price}</p>
        </div>

      </div>
    </div>
  ))}
</div>

<style>
{`
`}
</style>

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
              className={`pagination-btn ${
                currentPage === pageNum ? "active-page" : ""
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