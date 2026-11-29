import React from "react";
import { NavLink } from "react-router";

const Navbar = () => {
  return (
    <div className="flex justify-between items-center bg-black rounded-lg p-3 text-white mb-2">
      <div className="flex justify-center items-center gap-6">
        <img
          className="h-12 w-12 rounded-full object-cover"
          src="https://images.unsplash.com/photo-1602934445884-da0fa1c9d3b3?q=80&w=958&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
          alt="Logo"
        />
        <h1 className="text-2xl">
          Das Store
        </h1>
      </div>
      <div className="flex items-center gap-4">
        <p className="cursor-pointer border-b-2 border-transparent hover:-translate-y-1 hover:border-white duration-150">
          <NavLink to={"/"}>Home</NavLink>
        </p>
        <p className="cursor-pointer border-b-2 border-transparent hover:-translate-y-1 hover:border-white duration-150">
          <NavLink to={"/about"}>About</NavLink>
        </p>
        <p className="cursor-pointer border-b-2 border-transparent hover:-translate-y-1 hover:border-white duration-150">
          <NavLink to={"/product"}>Product</NavLink>
        </p>
        <button className="bg-blue-600 p-2 rounded-lg ml-5 cursor-pointer hover:bg-blue-400">
          Log In
        </button>
      </div>
    </div>
  );
};

export default Navbar;
