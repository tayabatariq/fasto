import React from "react";
import fastodeliverboy from '../assets/images/fastodeliverboy.png'

import FeatureImage from "../assets/images/featuresection.jpg"; // <-- apni Fasto image path


const FASTOSection = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Titles */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Fasto  Your Smart Order & Courier Management Hub
          </h1>
          <p className="text-orange-500 text-lg font-semibold mb-4">
            Create, manage, and ship orders in minutes  all from one powerful dashboard.
          </p>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Fasto helps you connect your Shopify store, manage your orders, and choose your preferred courier service with just one click. Fast, reliable, and simple for every online seller.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">

          {/* Cards Grid (Left) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">

            {/* Card 1 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
              <img
                src="https://plus.unsplash.com/premium_photo-1661481141693-4fd207c863e5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8UGFyY2VsJTIwb3IlMjBzaGlwcGluZ3xlbnwwfHwwfHx8MA%3D%3D"
                alt="Free Shipping"
                className="w-full h-52 object-cover"
              />
              <h3 className="text-xl font-semibold text-gray-900 px-5 mt-4">
                Free Shipping
              </h3>
              <p className="text-gray-600 text-sm px-5 mt-2 mb-4">
                Enjoy free shipping on all orders, no matter the size or value. Fasto makes sure your products reach you without extra costs.
              </p>
              <a href="#" className="text-orange-500 font-semibold px-5 pb-5 inline-block">
                MORE INFO
              </a>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
              <img
                src={fastodeliverboy}
                alt="Fast Delivery"
                className="w-full h-52 object-cover"
              />
              <h3 className="text-xl font-semibold text-gray-900 px-5 mt-4">
                Fast Delivery
              </h3>
              <p className="text-gray-600 text-sm px-5 mt-2 mb-4">
                Get your orders delivered quickly and reliably. Our platform helps you choose the fastest courier for your parcel.
              </p>
              <a href="#" className="text-orange-500 font-semibold px-5 pb-5 inline-block">
                MORE INFO
              </a>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
              <img
                src="https://images.unsplash.com/photo-1642440724438-3c77b976255e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fERlbGl2ZXJ5JTIwdmFuJTIwb3IlMjBjb3VyaWVyJTIwYmlrZXxlbnwwfHwwfHx8MA%3D%3D"
                alt="Easy Order Management"
                className="w-full h-52 object-cover"
              />
              <h3 className="text-xl font-semibold text-gray-900 px-5 mt-4">
                Easy Order Management
              </h3>
              <p className="text-gray-600 text-sm px-5 mt-2 mb-4">
                Create, track, and manage all your orders from one simple dashboard. Fasto keeps everything organized and stress-free.
              </p>
              <a href="#" className="text-orange-500 font-semibold px-5 pb-5 inline-block">
                MORE INFO
              </a>
            </div>
            {/* Example: New Card */}
  <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
    <img
      src={FeatureImage}

      alt="Reliable Shipping"
      className="w-full h-52 object-cover"
    />
    <h3 className="text-xl font-semibold text-gray-900 px-5 mt-4">
      Reliable Shipping
    </h3>
    <p className="text-gray-600 text-sm px-5 mt-2 mb-4">
      Choose from multiple courier services and ensure every order reaches your customer safely and on time.
    </p>
    <a href="#" className="text-orange-500 font-semibold px-5 pb-5 inline-block">
      MORE INFO
    </a>
  </div>

          </div>

          {/* Sidebar Info (Right) */}
          <aside className="bg-white shadow-md rounded-xl p-8 min-w-[260px]">
            <ul className="space-y-4">
              {[
                "Shopify Integration",
                "Courier Selection",
                "Real-Time Tracking",
                "Reliable & Secure",
                "Effortless Operations",
                "Smart Shipping Choices"
              ].map((item, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-800 font-medium hover:text-orange-500 transition">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </aside>

        </div>

      </div>
    </section>
  );
};

export default FASTOSection;
