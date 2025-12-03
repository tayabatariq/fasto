import React from "react";
import { RiTruckLine, RiTimerLine, RiDashboardLine } from "react-icons/ri";

const FeaturesSection = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">

        {/* Card 1 - Free Shipping */}
        <div className="bg-white border border-gray-200 p-8 rounded-lg shadow-sm hover:shadow-lg transform hover:scale-105 transition duration-300 flex flex-col items-center text-center">
          <div className="bg-gradient-to-r from-orange-400 to-orange-600 text-white p-5 rounded-full text-5xl mb-5 flex justify-center items-center">
            <RiTruckLine />
          </div>
          <h3 className="text-2xl font-semibold mb-3">Free Shipping</h3>
          <p className="text-gray-700">
            Enjoy free shipping on all orders, no matter the size or value. Fasto makes sure your products reach you without extra costs.
          </p>
        </div>

        {/* Card 2 - Fast Delivery */}
        <div className="bg-white border border-gray-200 p-8 rounded-lg shadow-sm hover:shadow-lg transform hover:scale-105 transition duration-300 flex flex-col items-center text-center">
          <div className="bg-gradient-to-r from-orange-400 to-orange-600 text-white p-5 rounded-full text-5xl mb-5 flex justify-center items-center">
            <RiTimerLine />
          </div>
          <h3 className="text-2xl font-semibold mb-3">Fast Delivery</h3>
          <p className="text-gray-700">
            Get your orders delivered quickly and reliably. Our platform helps you choose the fastest courier for your parcel.
          </p>
        </div>

        {/* Card 3 - Easy Order Management */}
        <div className="bg-white border border-gray-200 p-8 rounded-lg shadow-sm hover:shadow-lg transform hover:scale-105 transition duration-300 flex flex-col items-center text-center">
          <div className="bg-gradient-to-r from-orange-400 to-orange-600 text-white p-5 rounded-full text-5xl mb-5 flex justify-center items-center">
            <RiDashboardLine />
          </div>
          <h3 className="text-2xl font-semibold mb-3">Easy Order Management</h3>
          <p className="text-gray-700">
            Create, track, and manage all your orders from one simple dashboard. Fasto keeps everything organized and stress-free.
          </p>
        </div>

      </div>
    </section>
  );
};

export default FeaturesSection;
