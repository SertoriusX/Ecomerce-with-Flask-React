import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";

import Home from "./pages/Home.jsx";
import UserContextProvider from "./context/UserContextProvider.jsx";
import Register from "./pages/Register.jsx";
import Login from "./pages/Login.jsx";
import { GoogleOAuthProvider } from "@react-oauth/google";
import CustomerCreateProduct from "./pages/CustomerCreateProduct.jsx";
import Profile from "./pages/Profile.jsx";
import AdminSeeUser from "./pages/AdminSeeUser.jsx";
import EditProduct from "./components/customer/EditProduct.jsx";
import ProductList from "./pages/ProductList.jsx";
import ProductDetail from "./components/customer/ProductDetail.jsx";
import Women from "./pages/Women.jsx";
import Men from "./pages/Men.jsx";
import Kids from "./pages/Kids.jsx";
import WishlistProvider from "./context/WishlistContext.jsx";
import SeeWhishList from "./pages/SeeWhishList.jsx";
import CartProvider from "./context/CartContextProvider.jsx";
import SeeAddToCart from "./pages/SeeAddToCart.jsx";
import CheckoutPage from "./pages/CheckoutPage.jsx";
import { Elements } from "@stripe/react-stripe-js";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { stripePromise } from "./stripe.js";
import { PaymentProvider } from "./context/PaymentContext.jsx";
import 'material-design-iconic-font/dist/css/material-design-iconic-font.min.css';
const GOOGLE_CLIENT_ID =
  "523156746392-7uj411co447enaikhc1lp82o762oa6cb.apps.googleusercontent.com";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route path="home" element={<Home />} />
      <Route path="productDetail/:id" element={<ProductDetail />} />
      <Route path="see" element={<SeeWhishList />} />
      <Route path="seeCart" element={<SeeAddToCart />} />
      <Route
        path="checkout"
        element={
          <Elements stripe={stripePromise}>
            <CheckoutPage />
          </Elements>
        }
      />
      <Route path="women" element={<Women />} />
      <Route path="men" element={<Men />} />
      <Route path="kid" element={<Kids />} />
      <Route path="register" element={<Register />} />
      <Route path="login" element={<Login />} />
      <Route path="CustomerCreateProduct" element={<CustomerCreateProduct />} />
      <Route path="profile" element={<Profile />} />
      <Route path="editProduct/:id" element={<EditProduct />} />
      <Route path="productList" element={<ProductList />} />
      <Route path="adminSeeUser" element={<AdminSeeUser />} />
    </Route>
  )
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <CartProvider>
        <WishlistProvider>
          <UserContextProvider>
            <PaymentProvider>

              <RouterProvider router={router} />
            </PaymentProvider>

          </UserContextProvider>
        </WishlistProvider>
      </CartProvider>
    </GoogleOAuthProvider>
  </StrictMode>
);
