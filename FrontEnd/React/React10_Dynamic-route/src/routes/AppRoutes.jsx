import React from "react";
import Products from "../pages/Products";
import Home from "../pages/Home";
import About from "../pages/About";
import { Route, Routes } from "react-router";
import ProductDetails from "../pages/ProductDetails";
import ProtectedRoutes from "./ProtectedRoutes";

const AppRoutes = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/about"
          element={
            <ProtectedRoutes>
              <About />
            </ProtectedRoutes>
          }
        />
        <Route path="/products" element={<Products />} />
        <Route path="/details/:id" element={<ProductDetails />} />
      </Routes>
    </div>
  );
};

export default AppRoutes;
