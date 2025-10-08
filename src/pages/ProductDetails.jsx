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
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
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
        <span className="font-medium text-black">{product.name}</span>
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
                  className={`w-20 h-20 object-cover border rounded-md cursor-pointer ${
                    index === 0 ? "border-[#F54A00]" : "border-gray-200"
                  }`}
                />
              )
            )}
          </div>

          {/* Main Image */}
          <div className="flex-1 flex items-center justify-center bg-gray-50 rounded-lg p-6">
            <img
              src={product.image}
              alt={product.name}
              className="w-[400px] h-[400px] object-contain"
            />
          </div>
        </div>

        {/* Right: Product Info */}
        <div>
          {/* Title */}
          <h1 className="text-3xl font-bold mb-3">{product.name}</h1>

          {/* Rating + Stock */}
          <div className="flex items-center gap-2 mb-2">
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
            <p className="text-gray-600 text-sm">({product.reviews})</p>
            <span className="text-green-600 text-sm font-medium">
              | In stock
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-3 mb-4">
            <p className="text-2xl font-bold text-[#F54A00]">
              ${product.price}
            </p>
            <p className="text-gray-400 line-through">${product.oldPrice}</p>
          </div>

          {/* Description */}
          <p className="text-gray-600 mb-6">
            Comfortable everyday sneakers with breathable fabric and durable
            sole.
          </p>

          <hr className="mb-6" />

          {/* Colors */}
          <div className="mb-4">
            <p className="font-medium mb-2">Colors:</p>
            <div className="flex gap-3">
              <button
                onClick={() => setSelectedColor("blue")}
                className={`w-8 h-8 rounded-full border-2 ${
                  selectedColor === "blue"
                    ? "border-[#F54A00]"
                    : "border-gray-200"
                }`}
                style={{ backgroundColor: "skyblue" }}
              ></button>
              <button
                onClick={() => setSelectedColor("red")}
                className={`w-8 h-8 rounded-full border-2 ${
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
            <p className="font-medium mb-2">Size:</p>
            <div className="flex gap-3">
              {[7, 8, 9, 10, 11].map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-10 h-10 border rounded-md flex items-center justify-center ${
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
          <div className="flex items-center gap-4 mb-8">
            <div className="flex items-center border rounded-md">
              <button
                onClick={() => setQuantity(quantity > 1 ? quantity - 1 : 1)}
                className="px-3 py-2 text-lg"
              >
                -
              </button>
              <span className="px-4">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-3 py-2 text-lg"
              >
                +
              </button>
            </div>
            <button
              onClick={() => {
                addToCart({ ...product, quantity }); // Add product with selected quantity
                navigate("/cart"); // Navigate to cart
              }}
              className="flex-1 py-3 bg-[#F54A00] text-white font-semibold rounded-md hover:bg-[#d83d00] transition"
            >
              Buy Now
            </button>

            <button className="w-12 h-12 border rounded-md flex items-center justify-center hover:bg-gray-100">
              <FaHeart className="text-[#F54A00]" />
            </button>
          </div>

          {/* Delivery Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 border p-4 rounded-md">
              <span className="text-2xl">🚚</span>
              <div>
                <p className="font-medium">Free Delivery</p>
                <p className="text-gray-500 text-sm">
                  Enter your postal code for Delivery Availability
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 border p-4 rounded-md">
              <span className="text-2xl">↩️</span>
              <div>
                <p className="font-medium">Return Delivery</p>
                <p className="text-gray-500 text-sm">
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
