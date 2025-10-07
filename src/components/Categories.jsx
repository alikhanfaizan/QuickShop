import { useState } from "react";
import {
  FaMobileAlt,
  FaShoePrints,
  FaTshirt,
  FaCamera,
  FaHeadphones,
  FaCouch,
  FaArrowLeft,
  FaArrowRight,
  FaHeart,
  FaRegHeart,
  FaEye,
  FaStar,
} from "react-icons/fa";

import headphone from "../assets/headphone.png";
import watch from "../assets/watch.png";
import mouse from "../assets/mouse.png";
import shirt from "../assets/shirt.png";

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
    category: "Electronics",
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
    category: "Electronics",
  },
  {
    id: 4,
    name: "Formal Cotton Shirt",
    price: 150,
    oldPrice: 200,
    discount: "-25%",
    image: shirt,
    rating: 4,
    reviews: 120,
    category: "Clothing",
  },
];

const Categories = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [wishlist, setWishlist] = useState([]);

  const categories = [
    { id: 1, name: "Electronics", icon: <FaMobileAlt className="text-3xl" /> },
    { id: 2, name: "Footwear", icon: <FaShoePrints className="text-3xl" /> },
    { id: 3, name: "Clothing", icon: <FaTshirt className="text-3xl" /> },
    { id: 4, name: "Camera", icon: <FaCamera className="text-3xl" /> },
    { id: 5, name: "Headphones", icon: <FaHeadphones className="text-3xl" /> },
    { id: 6, name: "Home Decor", icon: <FaCouch className="text-3xl" /> },
  ];

  const filteredProducts = selectedCategory
    ? products.filter((p) => p.category === selectedCategory)
    : [];

  const handleCategoryClick = (name) => {
    setSelectedCategory((prev) => (prev === name ? null : name));
  };

  const toggleWishlist = (product) => {
    setWishlist((prev) =>
      prev.includes(product.id)
        ? prev.filter((id) => id !== product.id)
        : [...prev, product.id]
    );
  };

  const handleViewDetails = (product) => {
    alert(`Viewing details for ${product.name}`);
  };

  const addToCart = (product) => {
    alert(`${product.name} added to cart`);
  };

  return (
    <section className="py-12 container mx-auto px-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-[#F54A00] font-semibold flex items-center gap-2">
            <span className="w-3 h-6 bg-[#F54A00] rounded-sm"></span> Categories
          </p>
          <h2 className="text-3xl font-bold mt-2">Browse By Category</h2>
        </div>

        <div className="flex items-center gap-3">
          <button className="w-10 h-10 flex items-center justify-center rounded-full border hover:bg-gray-100 transition">
            <FaArrowLeft />
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-full border hover:bg-gray-100 transition">
            <FaArrowRight />
          </button>
        </div>
      </div>

      {/* Category Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
        {categories.map((cat) => (
          <div
            key={cat.id}
            onClick={() => handleCategoryClick(cat.name)}
            className={`flex flex-col items-center justify-center border rounded-lg p-12 cursor-pointer transition group ${
              selectedCategory === cat.name
                ? "bg-orange-50 border-[#F54A00]"
                : "hover:bg-orange-50 hover:border-[#d04e17]"
            }`}
          >
            <div
              className={`text-gray-700 transition ${
                selectedCategory === cat.name
                  ? "text-[#F54A00]"
                  : "group-hover:text-[#F54A00]"
              }`}
            >
              {cat.icon}
            </div>
            <p
              className={`font-medium text-gray-700 text-center mt-3 transition ${
                selectedCategory === cat.name
                  ? "text-[#F54A00]"
                  : "group-hover:text-[#F54A00]"
              }`}
            >
              {cat.name}
            </p>
          </div>
        ))}
      </div>

      {/* Product Grid */}
      {selectedCategory && (
        <div className="mt-16">

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
              {filteredProducts.map((product) => {
                const inWishlist = wishlist.includes(product.id);
                return (
                  <div
                    key={product.id}
                    className="bg-white rounded-xl shadow-md overflow-hidden"
                  >
                    {/* Upper Div */}
                    <div className="relative bg-gray-50 p-10 h-100 flex items-center justify-center group">
                      {/* Discount */}
                      <span className="absolute top-4 left-4 bg-red-500 text-white text-sm font-semibold px-3 py-1 rounded">
                        {product.discount}
                      </span>

                      {/* Wishlist + View */}
                      <div className="absolute top-4 right-4 flex flex-col gap-3">
                        <button
                          onClick={() => toggleWishlist(product)}
                          className="w-9 h-9 flex items-center justify-center rounded-full bg-white shadow hover:bg-gray-100"
                        >
                          {inWishlist ? (
                            <FaHeart className="text-red-500" />
                          ) : (
                            <FaRegHeart />
                          )}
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
                        className="max-h-44 object-contain"
                      />

                      {/* Add to Cart */}
                      <button
                        onClick={() => addToCart(product)}
                        className="absolute bottom-0 left-0 w-full py-3 bg-black text-white text-sm font-medium opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all rounded-b-md duration-300"
                      >
                        Add to Cart
                      </button>
                    </div>

                    {/* Lower Div */}
                    <div className="p-6">
                      <h3 className="font-semibold text-gray-800 text-base mb-2 line-clamp-1">
                        {product.name}
                      </h3>

                      {/* Price */}
                      <div className="flex items-center gap-2">
                        <p className="text-[#F54A00] font-bold text-lg">
                          ${product.price}
                        </p>
                        <p className="text-gray-400 line-through text-sm">
                          ${product.oldPrice}
                        </p>
                      </div>

                      {/* Rating */}
                      <div className="flex items-center mt-3 gap-1 text-yellow-500 text-sm">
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
          ) : (
            <p className="text-gray-500">No products found in this category.</p>
          )}
        </div>
      )}
    </section>
  );
};

export default Categories;
