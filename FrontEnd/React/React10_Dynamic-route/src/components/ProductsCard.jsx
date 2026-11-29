import React from "react";
import { useNavigate } from "react-router";

const ProductsCard = ({ product }) => {
  let navigate = useNavigate();
  return (
    <div className=" flex flex-col bg-white border border-gray-400 overflow-hidden shadow-sm rounded-lg p-2 h-full transition-all hover:-translate-y-1 hover:shadow-xl duration-300">
      <div
        onClick={() => navigate(`/details/${product.id}`)}
        className="relative flex h-60 items-center justify-center bg-gray-50 p-6"
      >
        <span className="absolute left-3 top-3 rounded-full bg-gray-200 px-3 py-1 text-xs font-medium capitalize text-blue-400 shadow-sm">
          {product.category}
        </span>
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h1 className="mb-2 line-clamp-2 min-h-12 text-base font-semibold text-gray-800">
          {product.title}
        </h1>
        <p className="mb-4 line-clamp-3 flex-1 text-sm leading-relaxed text-gray-500">
          {product.description}
        </p>
        <div className="mb-4 flex items-center gap-2">
          <span className="text-yellow-500">★</span>

          <span className="text-sm font-semibold text-gray-700">
            {product.rating?.rate?.toFixed(1) ?? "N/A"}
          </span>

          <span className="text-xs text-gray-400">
            ({product.rating?.count ?? 0} reviews)
          </span>
        </div>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-gray-300 pt-4">
          <h3 className="text-xl font-bold text-gray-900">
            ₹{product.price.toFixed(2)}
          </h3>

          <button
            type="button"
            className="rounded-lg bg-black px-4 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-gray-700 active:scale-95"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductsCard;
