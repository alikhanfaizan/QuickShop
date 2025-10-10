import React from "react";

import TodaysDeals from "../components/TodaysDeals";
import Categories from "../components/Categories";
import ProductsGrid from "../components/Products";
import banner from "../assets/Frame600.png";
import { useNavigate } from "react-router-dom";
import Hero from "../components/Hero";
const Home = () => {
  const navigate = useNavigate();

  const handleViewAll = () => {
    navigate("/products");
  };
  return (
    <div className="flex flex-col items-center text-center px-6 sm:px-8 md:px-12">
  <Hero />
  <TodaysDeals />
  <Categories />
  <div className="md:mt-12">
    <img
      src={banner}
      alt="Promotional Banner"
      className="w-screen object-contain rounded-lg"
    />
  </div>

  <ProductsGrid />

  <div className="flex justify-center mt-10 mb-10">
    <button
      onClick={handleViewAll}
      className="px-10 sm:px-14 py-3 sm:py-4 bg-[#F54A00] text-lg sm:text-xl font-semibold text-white rounded-md hover:bg-[#d83d00] transition"
    >
      View All Products
    </button>
  </div>
</div>

  );
};

export default Home;
