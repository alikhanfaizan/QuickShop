import React, { useState } from "react";
import { FaHeart, FaEye, FaStar, FaRegHeart } from "react-icons/fa";
import headphone from "../assets/headphone.png";
import watch from "../assets/watch.png";
import mouse from "../assets/mouse.png";
import shirt from "../assets/shirt.png";
import shoes from "../assets/shoes.png";
import controller from "../assets/controller.png";
import { useNavigate } from "react-router-dom";
import { useWishlist } from "../context/UseWish";
import { useCart } from "../context/UseCart";

const products = [
  {
    id: 1,
    name: "HAVIT HV-G92 Headphone",
    price: 120,
    oldPrice: 160,
    discount: "-40%",
    image: headphone,
    rating: 4.5,
    reviews: 88,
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
  },
  {
    id: 3,
    name: "S-Series Comfort Mouse",
    price: 375,
    oldPrice: 400,
    discount: "-25%",
    image: mouse,
    rating: 4.7,
    reviews: 99,
  },
  {
    id: 4,
    name: "Shirt",
    price: 150,
    oldPrice: 200,
    discount: "-25%",
    image: shirt,
    rating: 4.2,
    reviews: 120,
  },
  {
    id: 5,
    name: "Shoes",
    price: 150,
    oldPrice: 200,
    discount: "-25%",
    image: shoes,
    rating: 4.2,
    reviews: 120,
  },
  {
    id: 6,
    name: "Controller",
    price: 150,
    oldPrice: 200,
    discount: "-25%",
    image: controller,
    rating: 4.2,
    reviews: 120,
  },
];

const ProductsGrid = () => {
  const navigate = useNavigate();

  const handleViewDetails = (product) => {
    navigate(`/product/${product.id}`, { state: product });
  };

  const { addToCart } = useCart();

  const { toggleWishlist, isInWishlist } = useWishlist();
  const [addedToCart, setAddedToCart] = useState([]);

  // const inWishlist = isInWishlist(products.id);
  return (
    <section className="py-10 container mx-auto px-2">
      {/* Header Row */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
        {/* Left Side: Heading */}
        <div className="w-full md:w-auto text-left">
          <p className="text-[#F54A00] font-semibold flex items-center gap-2 text-sm sm:text-base">
            <span className="w-3 h-6 bg-[#F54A00] rounded-sm"></span> Our
            Products
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2 md:mt-4">
            Explore Our Products
          </h2>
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
              {/* Upper Div */}
              <div className="relative bg-gray-50 p-5 h-80 flex items-center justify-center group">
                {/* Discount Badge */}
                <span className="absolute top-4 left-4 bg-red-500 text-white text-xs sm:text-sm font-semibold px-3 py-1 rounded">
                  {product.discount}
                </span>

                {/* Wishlist & View */}
                <div className="absolute top-4 right-4 flex flex-col gap-3">
                  <button
                    onClick={() => toggleWishlist(product)}
                    className={`w-9 h-9 flex items-center justify-center rounded-full bg-white shadow hover:bg-gray-100 ${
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

                {/* Product Image */}
                <img
                  src={product.image}
                  alt={product.name}
                  className="max-h-36 sm:max-h-40 object-contain"
                />

                {/* Add to Cart */}
                <button
                  onClick={() => {
                    if (addedToCart.includes(product.id)) {
                      navigate("/cart");
                    } else {
                      addToCart(product);
                      setAddedToCart((prev) => [...prev, product.id]);
                    }
                  }}
                  className={`absolute bottom-0 left-0 w-full py-3 text-white text-xs sm:text-sm font-medium opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all rounded-b-md duration-300 ${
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

              {/* Lower Div */}
              <div className="p-6">
                <h3 className="font-semibold text-gray-800 text-sm sm:text-base mb-2 line-clamp-1">
                  {product.name}
                </h3>

                {/* Price */}
                <div className="flex items-center gap-2">
                  <p className="text-[#F54A00] font-bold text-base sm:text-lg">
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
                  <span className="text-gray-500 text-xs ml-2">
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

export default ProductsGrid;
