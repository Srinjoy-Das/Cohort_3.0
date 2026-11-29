
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [singleProductData, setSingleProductData] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  const getSingleProductData = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        `https://fakestoreapi.com/products/${id}`
      );

      setSingleProductData(res.data);
    } catch (error) {
      console.log("Error in API", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getSingleProductData();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <h1 className="text-xl font-semibold">Loading product...</h1>
      </div>
    );
  }

  if (!singleProductData) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <h1 className="text-xl font-semibold">Product not found!</h1>
      </div>
    );
  }

  const product = singleProductData;

  return (
    <div className="mx-auto max-w-7xl px-5 py-10">

      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="mb-8 text-sm font-medium text-gray-500 hover:text-black"
      >
        ← Back to Products
      </button>

      {/* Product Details */}
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2">

        {/* Product Image */}
        <div className="flex items-center justify-center rounded-2xl bg-gray-100 p-10">
          <img
            src={product.image}
            alt={product.title}
            className="h-96 w-full object-contain"
          />
        </div>

        {/* Product Information */}
        <div className="flex flex-col justify-center">

          {/* Category */}
          <span className="mb-4 w-fit rounded-full bg-gray-100 px-4 py-2 text-sm capitalize text-gray-600">
            {product.category}
          </span>

          {/* Title */}
          <h1 className="mb-4 text-3xl font-bold text-gray-900">
            {product.title}
          </h1>

          {/* Rating */}
          <div className="mb-6 flex items-center gap-2">
            <span className="text-xl text-yellow-500">★</span>

            <span className="font-semibold">
              {product.rating?.rate?.toFixed(1) ?? "N/A"}
            </span>

            <span className="text-sm text-gray-400">
              ({product.rating?.count ?? 0} reviews)
            </span>
          </div>

          {/* Price */}
          <h2 className="mb-6 text-3xl font-bold text-gray-900">
            ${product.price?.toFixed(2)}
          </h2>

          {/* Description */}
          <div className="mb-8">
            <h3 className="mb-2 text-lg font-semibold">
              Description
            </h3>

            <p className="text-sm leading-7 text-gray-500">
              {product.description}
            </p>
          </div>

          {/* Quantity Selector */}
          <div className="mb-8 flex items-center gap-5">
            <h3 className="font-semibold">Quantity:</h3>

            <div className="flex items-center gap-4 rounded-lg border border-gray-300 px-4 py-2">
              <button
                onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                className="text-xl font-semibold"
              >
                -
              </button>

              <span className="font-semibold">{quantity}</span>

              <button
                onClick={() => setQuantity((prev) => prev + 1)}
                className="text-xl font-semibold"
              >
                +
              </button>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4">
            <button
              className="flex-1 rounded-xl bg-black px-6 py-4 font-semibold text-white transition hover:bg-gray-700"
            >
              Add to Cart
            </button>

            <button
              className="flex-1 rounded-xl border border-black px-6 py-4 font-semibold text-black transition hover:bg-gray-100"
            >
              Buy Now
            </button>
          </div>

          {/* Additional Information */}
          <div className="mt-8 border-t border-gray-200 pt-6">
            <p className="text-sm text-gray-500">
              ✓ Quality Product
            </p>

            <p className="mt-2 text-sm text-gray-500">
              ✓ Secure Shopping Experience
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
