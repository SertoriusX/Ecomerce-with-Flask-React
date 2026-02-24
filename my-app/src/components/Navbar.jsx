import React, { useContext, useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import UserContext from "../context/UserContext";
import BaseUrl from "../api/BaseUrl";
import axios from "axios";
import { WishlistContext } from "../context/WishlistContext";
import { CartContext } from "../context/CartContext";

export default function Navbar() {
  const { token, role, logout } = useContext(UserContext);
  const navigate = useNavigate();
  const [count, setCount] = useState(0);
  const { wishlist } = useContext(WishlistContext)
  const { items } = useContext(CartContext);
  const cardCount = items.length

  const wishCount = wishlist.length
  const logOut = () => {
    logout();
    navigate("/login");
  };
  useEffect(() => {
    axios.get(`${BaseUrl}/wishlist/count`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        setCount(res.data.count);
      })
      .catch((err) => {
        console.error(err);
      });
  }, [token]);
  return (
    <nav className="limiter-menu-desktop container d-flex align-items-center justify-content-between py-2">
      <NavLink to="/home" className="logo me-4">
        <img width={'75px'} src="https://th.bing.com/th/id/OIP.mpPEdYwrXfEMHaGJOj6E1wHaHa?w=181&h=181&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" alt="IMG-LOGO" />
      </NavLink>

      <ul className="nav main-menu flex-grow-1">





        {token && role === "admin" && (
          <li className="nav-item">
            <NavLink className="nav-link" to="/adminSeeUser">See user</NavLink>
          </li>
        )}

        {token && role === "customer" && (
          <li className="nav-item dropdown">
            <NavLink className="nav-link dropdown-toggle" to="#" data-bs-toggle="dropdown">
              Customer
            </NavLink>
            <ul className="dropdown-menu">
              <li>
                <NavLink className="dropdown-item" to="/CustomerCreateProduct">Create Product</NavLink>
              </li>
              <li>
                <NavLink className="dropdown-item" to="/productList">See All</NavLink>
              </li>
            </ul>
          </li>
        )}
<li><NavLink className="nav-link" to="/productList">Shop</NavLink></li>

          <li className="nav-item">
            <NavLink className="nav-link" to="/women">Women</NavLink>          </li>
          <li className="nav-item">
            <li><NavLink className="nav-link" to="/men">Men</NavLink></li>
          </li>
                      <li><NavLink className="nav-link" to="/kid">Kids</NavLink></li>
          
        {token && role !== "admin" && role !== "customer" && (<>
          <li><NavLink className="nav-link" to="/productList">Shop</NavLink></li>

          <li className="nav-item">
            <NavLink className="nav-link" to="/women">Women</NavLink>          </li>
          <li className="nav-item">
            <li><NavLink className="nav-link" to="/men">Men</NavLink></li>
          </li>
                      <li><NavLink className="nav-link" to="/kid">Kids</NavLink></li>
          



        </>

        )}
      </ul>

      <div className="d-flex align-items-center gap-3">
        <NavLink
          to="/see"
          className="btn btn-outline-dark position-relative"
          style={{ display: "inline-flex", alignItems: "center", justifyContent: "center" }}
        >
          <i className="zmdi zmdi-favorite-outline" style={{ fontSize: "1.2rem" }}></i>
          <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
            {wishCount}
          </span>
        </NavLink>
        {token && (<>
      
          <div className="dropdown">
            <button
              className="btn btn-outline-dark position-relative"
              type="button"
              data-bs-toggle="dropdown"
            >
              <i className="zmdi zmdi-shopping-cart"></i>
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                {cardCount}
              </span>
            </button>
            <ul className="dropdown-menu dropdown-menu-end p-3" style={{ minWidth: "200px" }}>

              <li><NavLink to="/seeCart" className="dropdown-item">Go to Cart</NavLink></li>
            </ul>
          </div>
        </>)}


        {token && (
          <div className="dropdown">
            <button
              className="btn btn-outline-dark"
              type="button"
              data-bs-toggle="dropdown"
            >
              <i className="zmdi zmdi-account"></i>
            </button>
            <ul className="dropdown-menu dropdown-menu-end">
              <li>
                <NavLink className="dropdown-item" to="/profile">Profile</NavLink>
              </li>
              <li>
                <button className="dropdown-item" onClick={logOut}>
                  Logout
                </button>
              </li>
            </ul>
          </div>
        )}

        {!token && (
          <>
            <NavLink className="btn btn-dark" to="/login">Login</NavLink>
            <NavLink className="btn btn-outline-dark" to="/register">Register</NavLink>
          </>
        )}
      </div>
    </nav>
  );
}