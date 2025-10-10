import React, { useEffect, useState } from "react";
import {
  FaHeart,
  FaEye,
  FaStar,
  FaArrowRight,
  FaArrowLeft,
  FaRegHeart,
} from "react-icons/fa";
import { Link, Navigate, useNavigate } from "react-router-dom";
import headphone from "../assets/headphone.png";
import watch from "../assets/watch.png";
import mouse from "../assets/mouse.png";
import shirt from "../assets/shirt.png";
import { useCart } from "../context/UseCart";
import { useWishlist } from "../context/UseWish";

const TodaysDeals = () => {
  const products = [
    {
      id: 1,
      name: "HAVIT HV-G92 Headphone",
      price: 120,
      oldPrice: 160,
      discount: "-40%",
      image: headphone,
      rating: 4,
      reviews: 88,
      category: "Headphones",
    },
    {
      id: 2,
      name: "AK-900 Smart Watch",
      price: 960,
      oldPrice: 1160,
      discount: "-35%",
      image: watch,
      rating: 4,
      reviews: 75,
      category: "Watches",
    },
    {
      id: 3,
      name: "S-Series Comfort Mouse",
      price: 375,
      oldPrice: 400,
      discount: "-25%",
      image: mouse,
      rating: 5,
      reviews: 99,
      category: "Accessories",
    },
    {
      id: 4,
      name: "Shirt",
      price: 150,
      oldPrice: 200,
      discount: "-25%",
      image: shirt,
      rating: 4,
      reviews: 120,
      category: "Clothing",
    },
  ];
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  useEffect(() => {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 2);

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      if (distance <= 0) {
        clearInterval(interval);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((distance / (1000 * 60)) % 60),
          seconds: Math.floor((distance / 1000) % 60),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);
  const handleViewDetails = (product) => {
    navigate(`/product/${product.id}`, { state: product });
  };
  const { addToCart } = useCart();

  const { toggleWishlist, isInWishlist } = useWishlist();
  const navigate = useNavigate();
  const [addedToCart, setAddedToCart] = useState([]);
  return (
    <section className="py-15 container mx-auto px-2">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between mb-8 gap-4">
        {/* Heading Section */}
        <div>
          <p className="text-[#F54A00] font-medium text-sm sm:text-base flex items-center gap-2">
            <span className="w-3 h-6 bg-[#F54A00] rounded-sm"></span> Today’s
          </p>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold leading-tight mt-1">
            Flash Sales
          </h2>
        </div>

        {/* Countdown and Arrows Section */}
        <div className="flex flex-wrap items-center gap-4 md:gap-6">
          {/* Countdown Timer */}
          <div className="flex items-center gap-3 font-semibold text-sm sm:text-base md:text-lg">
            {["Days", "Hours", "Minutes", "Seconds"].map((label, idx) => (
              <React.Fragment key={label}>
                <div className="text-center">
                  <p className="text-xs sm:text-sm text-gray-600">{label}</p>
                  <p className="text-lg sm:text-xl md:text-2xl">
                    {timeLeft[label.toLowerCase()].toString().padStart(2, "0")}
                  </p>
                </div>
                {idx < 3 && (
                  <span className="text-[#F54A00] text-xl sm:text-2xl">:</span>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Arrow Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => scroll("left")}
              className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full border hover:bg-gray-100"
            >
              <FaArrowLeft />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full border hover:bg-gray-100"
            >
              <FaArrowRight />
            </button>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {products.map((product) => {
          const inWishlist = isInWishlist(product.id);
          return (
            <div
              key={product.id}
              className="bg-white rounded-xl overflow-hidden"
            >
              {/* Product Card Top */}
              <div className="relative bg-gray-50 p-5 h-80 flex items-center justify-center group rounded-b-lg">
                {/* Discount Badge */}
                <span className="absolute top-4 left-4 bg-red-500 text-white text-xs sm:text-sm font-semibold px-2 sm:px-3 py-1 rounded">
                  {product.discount}
                </span>

                {/* Wishlist & View */}
                <div className="absolute top-4 right-4 flex flex-col gap-3">
                  <button
                    onClick={() => toggleWishlist(product)}
                    className={`w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full bg-white shadow hover:bg-gray-100 ${
                      inWishlist ? "text-red-500" : "text-gray-400"
                    }`}
                  >
                    {inWishlist ? <FaHeart /> : <FaRegHeart />}
                  </button>
                  <button
                    onClick={() => handleViewDetails(product)}
                    className="w-9 h-9 flex items-center justify-center rounded-full bg-white shadow hover:bg-gray-100"
                  >
                    <FaEye className="text-gray-600" />
                  </button>
                </div>

                {/* Image */}
                <img
                  src={product.image}
                  alt={product.name}
                  className="max-h-36 sm:max-h-40 object-contain"
                />

                {/* Add to Cart Button */}
                <button
                  onClick={() => {
                    if (addedToCart.includes(product.id)) {
                      navigate("/cart");
                    } else {
                      addToCart(product);
                      setAddedToCart((prev) => [...prev, product.id]);
                    }
                  }}
                  className={`absolute bottom-0 left-0 w-full py-2 sm:py-3 text-white text-xs sm:text-sm font-medium opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all rounded-b-md duration-300 ${
                    addedToCart.includes(product.id)
                      ? "bg-green-600 hover:bg-green-700"
                      : "bg-black"
                  }`}
                >
                  {addedToCart.includes(product.id)
                    ? "Go to Cart"
                    : "Add to Cart"}
                </button>
              </div>

              {/* Product Card Bottom */}
              <div className="p-4 sm:p-6">
                <h3 className="font-medium sm:font-semibold text-sm sm:text-base text-gray-800 mb-2 line-clamp-1">
                  {product.name}
                </h3>

                {/* Price */}
                <div className="flex items-center gap-2">
                  <p className="text-[#F54A00] font-semibold sm:font-bold text-base sm:text-lg">
                    ${product.price}
                  </p>
                  <p className="text-gray-400 line-through text-xs sm:text-sm">
                    ${product.oldPrice}
                  </p>
                </div>

                {/* Rating */}
                <div className="flex items-center mt-3 gap-1 text-yellow-500 text-xs sm:text-sm">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FaStar
                      key={i}
                      className={
                        i < Math.floor(product.rating)
                          ? "text-yellow-500"
                          : "text-gray-300"
                      }
                    />
                  ))}
                  <span className="text-gray-500 text-[10px] sm:text-xs ml-2">
                    ({product.reviews})
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default TodaysDeals;
