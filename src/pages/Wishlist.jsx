import React, { useState, useEffect } from "react";
import { FaEye, FaHeart, FaRegHeart, FaStar } from "react-icons/fa";
import { useWishlist } from "../context/UseWish";
import { useCart } from "../context/UseCart";
import { useNavigate } from "react-router-dom";
import ProductsGrid from "../components/Products"; // Bottom section reuse

const WishlistPage = () => {
  const { wishlist, toggleWishlist, isInWishlist } = useWishlist();
  const { addToCart, cart } = useCart();
  const navigate = useNavigate();

  const [addedToCart, setAddedToCart] = useState([]);

  // Sync local addedToCart state with actual cart
  useEffect(() => {
    setAddedToCart(cart.map((item) => item.id));
  }, [cart]);

  const handleViewDetails = (product) => {
    navigate(`/product/${product.id}`, { state: product });
  };

  return (
    <div className="py-12 container mx-auto px-6">
      {/* Section Heading */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-[#F54A00] font-semibold flex items-center gap-2">
            <span className="w-3 h-6 bg-[#F54A00] rounded-sm"></span> Wishlist
          </p>
        </div>
      </div>

      {wishlist.length === 0 ? (
        <p className="text-gray-600">Your wishlist is empty.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {wishlist.map((product) => {
            const inWishlist = isInWishlist(product.id);

            return (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow-md overflow-hidden"
              >
                {/* Product Image Section */}
                <div className="relative bg-gray-50 p-10 h-100 flex items-center justify-center group">
                  {/* Discount Badge */}
                  <span className="absolute top-4 left-4 bg-red-500 text-white font-semibold px-3 py-1 rounded text-sm sm:text-base">
                    {product.discount}
                  </span>

                  {/* Wishlist & View Buttons */}
                  <div className="absolute top-4 right-4 flex flex-col gap-3">
                    <button
                      onClick={() => toggleWishlist(product)}
                      aria-label={
                        inWishlist ? "Remove from wishlist" : "Add to wishlist"
                      }
                      className={`w-9 h-9 flex items-center justify-center rounded-full bg-white shadow hover:bg-gray-100 ${
                        inWishlist ? "text-red-500" : "text-gray-400"
                      }`}
                    >
                      {inWishlist ? <FaHeart /> : <FaRegHeart />}
                    </button>
                    <button
                      onClick={() => handleViewDetails(product)}
                      aria-label="View product details"
                      className="w-9 h-9 flex items-center justify-center rounded-full bg-white shadow hover:bg-gray-100"
                    >
                      <FaEye className="text-gray-600" />
                    </button>
                  </div>

                  {/* Product Image */}
                  <img
                    src={product.image}
                    alt={`Image of ${product.name}`}
                    className="max-h-36 sm:max-h-44 object-contain"
                  />

                  {/* Add to Cart Button */}
                  <button
                    onClick={() => {
                      if (addedToCart.includes(product.id)) {
                        navigate("/cart");
                      } else {
                        addToCart({ ...product, quantity: 1 });
                      }
                    }}
                    className={`absolute bottom-0 left-0 w-full py-3 text-white text-sm font-medium opacity-0 group-hover:opacity-100 focus:opacity-100 translate-y-3 group-hover:translate-y-0 focus:translate-y-0 transition-all rounded-b-md duration-300 ${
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

                {/* Product Info */}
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
      )}

      {/* Extra Products Section */}
      <ProductsGrid />
    </div>
  );
};

export default WishlistPage;
