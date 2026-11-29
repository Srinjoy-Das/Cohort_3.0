import React from "react";
import { Navigate } from "react-router";

const ProtectedRoutes = ({ children }) => {
  let isAdmin = false;

  if (!isAdmin) {
    alert("Unauthorised");
    return <Navigate to={"/"} />;
  }

  return children;
};

export default ProtectedRoutes;
