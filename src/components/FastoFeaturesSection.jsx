import React from "react";
// import { RiUser3Line, RiBriefcaseLine, RiTruckLine, RiDashboardLine } from "react-icons/ri";
import { RiTruckLine, RiTimerLine, RiDashboardLine } from "react-icons/ri";

// import FeatureImage from "../assets/images/featuresection.jpg"; // <-- apni Fasto image path
import fastoboyman from '../assets/images/fastoboyman.png'


const FastoFeaturesSection = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-10">

        {/* Left Sidebar Features */}
        <div className="flex flex-col space-y-6 md:w-1/3">
          <div className="flex items-center space-x-4 bg-white border border-gray-200 p-4 rounded-lg shadow-sm hover:shadow-md transition duration-300">
            <div className="bg-orange-100 text-orange-500 p-3 rounded-full text-2xl">
              <RiTruckLine />
            </div>
            <div>
              <h4 className="font-semibold text-lg">Free Shipping</h4>
              <p className="text-gray-600 text-sm">On all orders, Fasto ensures your products reach you without extra costs.</p>
            </div>
          </div>

          <div className="flex items-center space-x-4 bg-white border border-gray-200 p-4 rounded-lg shadow-sm hover:shadow-md transition duration-300">
            <div className="bg-orange-100 text-orange-500 p-3 rounded-full text-2xl">
              <RiTimerLine />
            </div>
            <div>
              <h4 className="font-semibold text-lg">Fast Delivery</h4>
              <p className="text-gray-600 text-sm">Get your orders delivered quickly and reliably with Fasto.</p>
            </div>
          </div>

          <div className="flex items-center space-x-4 bg-white border border-gray-200 p-4 rounded-lg shadow-sm hover:shadow-md transition duration-300">
            <div className="bg-orange-100 text-orange-500 p-3 rounded-full text-2xl">
              <RiDashboardLine />
            </div>
            <div>
              <h4 className="font-semibold text-lg">Easy Order Management</h4>
              <p className="text-gray-600 text-sm">Track, manage, and organize all your orders from one dashboard.</p>
            </div>
          </div>
        </div>

        {/* Middle Image */}
        <div className="md:w-1/3 flex justify-center">
          <img
            src={fastoboyman}
            alt="Fasto Delivery"
            className="rounded-lg shadow-lg max-w-full"
          />
        </div>

        {/* Right Content */}
        <div className="md:w-1/3 flex flex-col justify-center space-y-4 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold text-orange-500">Fasto<br />Delivery & Orders</h1>
          <h4 className="text-lg font-semibold text-gray-700">Quick, Reliable, & Secure</h4>
          <p className="text-gray-600">
            Fasto helps you manage your online orders seamlessly. Connect your store, create orders, choose couriers, and track deliveries—all from one dashboard.
          </p>
          <a href="/about" className="inline-block bg-orange-600 text-white px-6 py-3 rounded hover:bg-orange-600 transition duration-300">
            ABOUT FASTO
          </a>
        </div>

      </div>
    </section>
  );
};

export default FastoFeaturesSection;
