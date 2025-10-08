import { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  FaHeart,
  FaShoppingCart,
  FaUser,
  FaHome,
  FaSearch,
} from "react-icons/fa";
import CartContext from "../context/CartContext";
import WishlistContext from "../context/WishListContext"; // Make sure this is the correct path

const Navbar = () => {
  const { cart } = useContext(CartContext);
  const { wishlist } = useContext(WishlistContext);

  return (
    <nav className="bg-white shadow-md px-6 py-6 flex items-center justify-between sticky top-0 z-50">
      {/* Left: Logo */}
      <Link to="/" className="text-4xl font-bold text-[#F54A00]">
        QuickShop
      </Link>

      {/* Middle: Search Bar */}
      <div className="flex-1 mx-6 hidden md:flex justify-center">
        <div className="flex items-center border border-gray-300 rounded-full overflow-hidden w-full max-w-lg">
          <span className="pl-3 text-gray-500">
            <FaSearch />
          </span>
          <input
            type="text"
            placeholder="Search Item"
            className="flex-1 px-4 py-2 text-sm focus:outline-none"
          />
          <button className="bg-black text-white px-4 py-2 text-sm font-medium hover:bg-gray-800 transition">
            Search
          </button>
        </div>
      </div>

      {/* Right: Icons */}
      <div className="flex items-center space-x-3">
        {/* Home */}
        <NavLink
          to="/"
          className={({ isActive }) =>
            `w-12 h-12 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-100 ${
              isActive ? "text-[#F54A00]" : "text-gray-700"
            }`
          }
        >
          <FaHome size={25} />
        </NavLink>

        {/* Wishlist */}
        <NavLink
          to="/wishlist"
          className={({ isActive }) =>
            `w-12 h-12 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-100 relative ${
              isActive ? "text-[#F54A00]" : "text-gray-700"
            }`
          }
        >
          <FaHeart size={22} />
          {wishlist.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-[#F54A00] text-white text-[10px] px-1 rounded-full">
              {wishlist.length}
            </span>
          )}
        </NavLink>

        {/* Cart */}
        <NavLink
          to="/cart"
          className={({ isActive }) =>
            `w-12 h-12 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-100 relative ${
              isActive ? "text-[#F54A00]" : "text-gray-700"
            }`
          }
        >
          <FaShoppingCart size={22} />
          {cart.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-[#F54A00] text-white text-[10px] px-1 rounded-full">
              {cart.length}
            </span>
          )}
        </NavLink>

        {/* Account */}
        <NavLink
          to="/account"
          className={({ isActive }) =>
            `w-12 h-12 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-100 ${
              isActive ? "text-[#F54A00]" : "text-gray-700"
            }`
          }
        >
          <FaUser size={22} />
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
