import React, { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import UserContext from "../context/UserContext";
export default function Navbar() {
  const { token, role, logout } = useContext(UserContext);
  const navigate = useNavigate();
  const logOut = () => {
    logout();
    navigate("/login");
  };
  return (
    <div>
      <ul>
        {token ? (
          <>
            {role === "admin" ? (
              <>
                <li>
                  <NavLink to="adminSeeUser">See user</NavLink>
                </li>
              </>
            ) : (
              <>
                {role === "customer" ? (
                  <>
                    {" "}
                    <li>
                      <NavLink to="CustomerCreateProduct">
                        Create Product
                      </NavLink>
                      <NavLink to="productList">See all</NavLink>
                    </li>
                  </>
                ) : (
                  <>
                    {" "}
                    <li>
                      <NavLink to="productList">Product</NavLink>

                      <NavLink to="home">Home</NavLink>
                    </li>
                  </>
                )}
              </>
            )}
            <li>
              <button onClick={logOut}>Log out</button>
            </li>
            <li>
              <NavLink to="profile">Profile</NavLink>
            </li>
          </>
        ) : (
          <>
            <li>
              <NavLink to="register">Register</NavLink>
            </li>
            <li>
              <NavLink to="login">Login</NavLink>
            </li>
          </>
        )}
      </ul>
    </div>
  );
}
