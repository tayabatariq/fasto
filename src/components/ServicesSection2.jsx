import React from "react";
import ServiceImg from "../assets/images/aboutem.png"; // add your service image
import { Link } from "react-router-dom";

const ServicesSection2 = () => {
  return (
    <section className="bg-gray-50 py-24">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12">

        {/* Left Image */}
        <div className="md:w-1/2">
          <img
            src={ServiceImg}
            alt="Our Services"
            className="w-full rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Right Content */}
        <div className="md:w-1/2 space-y-6">
          <h2 className="text-4xl font-bold text-gray-900">
            Our <span className="text-orange-500">Services</span>
          </h2>
          <p className="text-gray-700 text-lg">
            Fasto offers a wide range of services to make your order management and delivery seamless and reliable. Explore our features below and see how we can help your business grow.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4">
            <Link
              to="/shopify-integration"
              className="bg-orange-500 text-white px-6 py-3 rounded-xl hover:bg-orange-600 transition-all font-semibold"
            >
              Shopify Integration
            </Link>
            <Link
              to="/courier-selection"
              className="bg-white text-gray-900 px-6 py-3 rounded-xl border border-gray-300 hover:bg-gray-100 transition-all font-semibold"
            >
              Courier Selection
            </Link>
            <Link
              to="/real-time-tracking"
              className="bg-white text-gray-900 px-6 py-3 rounded-xl border border-gray-300 hover:bg-gray-100 transition-all font-semibold"
            >
              Real-Time Tracking
            </Link>
            <Link
              to="/dashboard-analytics"
              className="bg-white text-gray-900 px-6 py-3 rounded-xl border border-gray-300 hover:bg-gray-100 transition-all font-semibold"
            >
              Dashboard Analytics
            </Link>
          </div>

          {/* Optional Extra Links */}
          <div className="text-gray-500 text-sm mt-4 space-x-4">
            <Link to="/pricing" className="hover:text-orange-500 transition-colors">Pricing</Link>
            <Link to="/faq" className="hover:text-orange-500 transition-colors">FAQ</Link>
            <Link to="/contact" className="hover:text-orange-500 transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection2;
