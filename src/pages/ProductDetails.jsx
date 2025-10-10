import React, { useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { FaStar, FaHeart } from "react-icons/fa";
import ProductsGrid from "../components/Products";
import { useCart } from "../context/UseCart";

const ProductDetails = () => {
  const { id } = useParams();
  const location = useLocation();
  const product = location.state;

  // States
  const [selectedColor, setSelectedColor] = useState("blue");
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  if (!product) {
    return (
      <div className="container mx-auto py-10">
        <h2 className="text-xl font-semibold text-red-500">
          No product found with ID: {id}
        </h2>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-10 px-4">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500 mb-8">
        <Link to="/" className="hover:underline text-gray-400">
          Home
        </Link>
        <span>/</span>
        <Link
          to={`/category/${product.category || "default"}`}
          className="hover:underline text-gray-400"
        >
          {product.category || "Category"}
        </Link>
        <span>/</span>
        <span className="font-medium text-black text-sm sm:text-base">
          {product.name}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Left: Images */}
        <div className="flex gap-6">
          {/* Thumbnails */}
          <div className="flex flex-col gap-4">
            {[product.image, product.image, product.image, product.image].map(
              (img, index) => (
                <img
                  key={index}
                  src={img}
                  alt="thumb"
                  className={`w-16 sm:w-20 h-16 sm:h-20 object-cover border rounded-md cursor-pointer ${
                    index === 0 ? "border-[#F54A00]" : "border-gray-200"
                  }`}
                />
              )
            )}
          </div>

          {/* Main Image */}
          <div className="flex-1 flex items-center justify-center bg-gray-50 rounded-lg p-4 sm:p-6">
            <img
              src={product.image}
              alt={product.name}
              className="w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] object-contain"
            />
          </div>
        </div>

        {/* Right: Product Info */}
        <div>
          {/* Title */}
          <h1 className="text-2xl sm:text-3xl font-bold mb-3">
            {product.name}
          </h1>

          {/* Rating + Stock */}
          <div className="flex items-center gap-2 mb-2 text-xs sm:text-sm">
            <div className="flex items-center text-yellow-500">
              {Array.from({ length: 5 }).map((_, i) => (
                <FaStar
                  key={i}
                  className={
                    i < Math.round(product.rating)
                      ? "text-yellow-500"
                      : "text-gray-300"
                  }
                />
              ))}
            </div>
            <p className="text-gray-600">({product.reviews})</p>
            <span className="text-green-600 font-medium">| In stock</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-3 mb-4 text-lg sm:text-2xl">
            <p className="font-bold text-[#F54A00]">${product.price}</p>
            <p className="text-gray-400 line-through text-base sm:text-lg">
              ${product.oldPrice}
            </p>
          </div>

          {/* Description */}
          <p className="text-gray-600 mb-6 text-sm sm:text-base">
            Comfortable everyday sneakers with breathable fabric and durable
            sole.
          </p>

          <hr className="mb-6" />

          {/* Colors */}
          <div className="mb-4">
            <p className="font-medium mb-2 text-sm sm:text-base">Colors:</p>
            <div className="flex gap-3">
              <button
                onClick={() => setSelectedColor("blue")}
                className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 ${
                  selectedColor === "blue"
                    ? "border-[#F54A00]"
                    : "border-gray-200"
                }`}
                style={{ backgroundColor: "skyblue" }}
              ></button>
              <button
                onClick={() => setSelectedColor("red")}
                className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 ${
                  selectedColor === "red"
                    ? "border-[#F54A00]"
                    : "border-gray-200"
                }`}
                style={{ backgroundColor: "lightcoral" }}
              ></button>
            </div>
          </div>

          {/* Sizes */}
          <div className="mb-6">
            <p className="font-medium mb-2 text-sm sm:text-base">Size:</p>
            <div className="flex gap-2 sm:gap-3">
              {[7, 8, 9, 10, 11].map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-8 h-8 sm:w-10 sm:h-10 border rounded-md flex items-center justify-center text-sm sm:text-base ${
                    selectedSize === size
                      ? "bg-[#F54A00] text-white border-[#F54A00]"
                      : "border-gray-300 hover:bg-gray-100"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity & Buttons */}
          <div className="flex items-center gap-3 sm:gap-4 mb-8">
            <div className="flex items-center border rounded-md">
              <button
                onClick={() => setQuantity(quantity > 1 ? quantity - 1 : 1)}
                className="px-2 sm:px-3 py-1 sm:py-2 text-lg sm:text-xl"
              >
                -
              </button>
              <span className="px-4 text-base sm:text-lg">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-2 sm:px-3 py-1 sm:py-2 text-lg sm:text-xl"
              >
                +
              </button>
            </div>
            <button
              onClick={() => {
                addToCart({ ...product, quantity });
                navigate("/cart");
              }}
              className="flex-1 py-3 text-sm sm:text-base bg-[#F54A00] text-white font-semibold rounded-md hover:bg-[#d83d00] transition"
            >
              Buy Now
            </button>

            <button className="w-10 h-10 sm:w-12 sm:h-12 border rounded-md flex items-center justify-center hover:bg-gray-100">
              <FaHeart className="text-[#F54A00]" />
            </button>
          </div>

          {/* Delivery Info */}
          <div className="space-y-4 text-sm sm:text-base">
            <div className="flex items-center gap-3 border p-3 sm:p-4 rounded-md">
              <span className="text-xl sm:text-2xl">🚚</span>
              <div>
                <p className="font-medium">Free Delivery</p>
                <p className="text-gray-500">
                  Enter your postal code for Delivery Availability
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 border p-3 sm:p-4 rounded-md">
              <span className="text-xl sm:text-2xl">↩️</span>
              <div>
                <p className="font-medium">Return Delivery</p>
                <p className="text-gray-500">
                  Free 30 Days Delivery Returns.{" "}
                  <span className="underline cursor-pointer">Details</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ProductsGrid />
    </div>
  );
};

export default ProductDetails;
