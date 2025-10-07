import React from 'react'

import TodaysDeals from '../components/TodaysDeals';
import Categories from '../components/Categories';
import ProductsGrid from '../components/Products';
import banner from "../assets/Frame600.png";
import { useNavigate } from 'react-router-dom';
import Hero from '../components/Hero';
const Home = () => {
  const navigate = useNavigate();

  const handleViewAll = () => {
    navigate("/products");
  };
  return (
    <div className="flex flex-col items-center text-center px-8">
    <Hero/>
    <TodaysDeals/>
    <Categories/>
    {/* Banner below categories */}
     <div className="mt-12">
  <img
    src={banner}
    alt="Promotional Banner"
    className="w-full h-200 object-contain rounded-lg "
  />
</div>

    <ProductsGrid/>
    <div className="flex justify-center mt-10 mb-10">
        <button
          onClick={handleViewAll}
          className="px-14 py-4 bg-[#F54A00] text-xl text-white rounded-md font-semibold hover:bg-[#d83d00] transition"
        >
          View All Products
        </button>
      </div>
    </div>
  )
}

export default Home