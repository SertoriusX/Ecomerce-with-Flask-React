import { StrictMode } from "react";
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
const GOOGLE_CLIENT_ID =
  "523156746392-7uj411co447enaikhc1lp82o762oa6cb.apps.googleusercontent.com";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route path="home" element={<Home />} />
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
      <UserContextProvider>
        <RouterProvider router={router} />
      </UserContextProvider>
    </GoogleOAuthProvider>
  </StrictMode>
);
