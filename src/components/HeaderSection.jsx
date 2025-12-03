import React from "react";
import { Link } from "react-router-dom";
import HeroBg from "../assets/images/home_delivery_boy.png"; // <-- apni image assets folder se import

const HeaderSection = () => {
  return (
    <section 
      className="relative h-screen bg-gray-100"
      style={{
     backgroundImage: `url(${HeroBg})`,
    backgroundSize: "cover",       // cover ki jagah contain
    backgroundRepeat: "no-repeat",   // image repeat na ho
    backgroundPosition: "center",    // center me rahe
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black" style={{ 
        background: "linear-gradient(to right, rgba(0,0,0,0.7), rgba(0,0,0,0.2))"
      }}></div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center h-full">
        {/* Left Side Text */}
        <div className="md:w-1/2 text-white">
          <h3 className="text-orange-600 font-semibold text-lg mb-2">
            Fasto Fast & Secure Orders
          </h3>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Manage Orders Speedy, Trusted <span className="text-orange-600">& Easy</span>
          </h1>
          <p className="text-gray-200 mb-6">
            Fasto allows you to connect your Shopify store, create and manage orders, 
            and choose your preferred courier service    all from one simple dashboard.
          </p>
          <div className="flex space-x-4">
            <Link to="/dashboard" className="bg-orange-700 text-white px-6 py-3 rounded hover:bg-orange-600">
              Create Order
            </Link>
            <Link to="/signup" className="border border-orange-600 text-orange-600 px-6 py-3 rounded hover:bg-orange-100">
              Connect Shopify
            </Link>
          </div>
        </div>

        {/* Right Side is empty */}
        {/* <div className="md:w-1/2"></div> */}
      </div>
    </section>
  );
};

export default HeaderSection;
