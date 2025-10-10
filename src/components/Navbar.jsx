import { useContext, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  FaHeart,
  FaShoppingCart,
  FaUser,
  FaHome,
  FaSearch,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import CartContext from "../context/CartContext";
import WishlistContext from "../context/WishListContext";

const Navbar = () => {
  const { cart } = useContext(CartContext);
  const { wishlist } = useContext(WishlistContext);
  const [showSearch, setShowSearch] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false); // NEW

  return (
    <>
      <nav className="bg-white shadow-md px-4 md:px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        {/* Logo */}
        <Link to="/" className="text-3xl md:text-4xl font-bold text-[#F54A00]">
          QuickShop
        </Link>

        {/* Desktop Search */}
        <div className="flex-1 mx-4 hidden md:flex justify-center">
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

        {/* Right Icons */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Mobile: Hamburger */}
          <button
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-100 text-gray-700"
            onClick={() => setDrawerOpen(true)}
          >
            <FaBars />
          </button>

          {/* Mobile: Toggleable Search */}
          <button
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-100 text-gray-700"
            onClick={() => setShowSearch(!showSearch)}
          >
            <FaSearch />
          </button>

          {/* Desktop Icons */}
          <div className="hidden md:flex items-center space-x-3">
            <NavIcon to="/" icon={<FaHome size={22} />} isActiveColor />
            <NavIcon
              to="/wishlist"
              icon={<FaHeart size={22} />}
              badge={wishlist.length}
            />
            <NavIcon
              to="/cart"
              icon={<FaShoppingCart size={22} />}
              badge={cart.length}
            />
            <NavIcon to="/account" icon={<FaUser size={22} />} />
          </div>
        </div>
      </nav>

      {/* Mobile Search Bar */}
      {showSearch && (
        <div className="absolute top-full left-0 w-full bg-white border-t border-gray-200 px-4 py-3 flex md:hidden z-40">
          <input
            type="text"
            placeholder="Search Item"
            className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-l-full focus:outline-none"
          />
          <button className="bg-black text-white px-4 py-2 text-sm rounded-r-full hover:bg-gray-800 transition">
            Search
          </button>
        </div>
      )}

      {/* Mobile Drawer */}
      {drawerOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => setDrawerOpen(false)}
          />

          {/* Drawer Panel */}
          <div className="fixed top-0 left-0 w-64 h-full bg-white shadow-lg z-50 flex flex-col p-5 space-y-6 transition-transform duration-300">
            {/* Close Button */}
            <button
              className="self-end text-gray-600 hover:text-black"
              onClick={() => setDrawerOpen(false)}
            >
              <FaTimes size={20} />
            </button>

            {/* Links */}
            <MobileNavLink to="/" icon={<FaHome />} label="Home" />
            <MobileNavLink
              to="/wishlist"
              icon={<FaHeart />}
              label="Wishlist"
              badge={wishlist.length}
            />
            <MobileNavLink
              to="/cart"
              icon={<FaShoppingCart />}
              label="Cart"
              badge={cart.length}
            />
            <MobileNavLink to="/account" icon={<FaUser />} label="Account" />
          </div>
        </>
      )}
    </>
  );
};

// Reusable NavIcon for Desktop
const NavIcon = ({ to, icon, badge }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `w-12 h-12 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-100 relative ${
        isActive ? "text-[#F54A00]" : "text-gray-700"
      }`
    }
  >
    {icon}
    {badge > 0 && (
      <span className="absolute -top-1 -right-1 bg-[#F54A00] text-white text-[10px] px-1 rounded-full">
        {badge}
      </span>
    )}
  </NavLink>
);

// Mobile Nav Link for Drawer
const MobileNavLink = ({ to, icon, label, badge }) => (
  <NavLink
    to={to}
    onClick={() => window.scrollTo(0, 0)} // optional scroll reset
    className={({ isActive }) =>
      `flex items-center space-x-3 px-3 py-2 rounded-md text-base font-medium ${
        isActive ? "text-[#F54A00] bg-gray-100" : "text-gray-700 hover:bg-gray-100"
      }`
    }
  >
    <span>{icon}</span>
    <span>{label}</span>
    {badge > 0 && (
      <span className="ml-auto bg-[#F54A00] text-white text-[10px] px-1 rounded-full">
        {badge}
      </span>
    )}
  </NavLink>
);

export default Navbar;
