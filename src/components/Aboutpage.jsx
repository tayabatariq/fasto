import React from "react";
import { FaShippingFast, FaShieldAlt, FaChartLine, FaUsers, FaClock } from "react-icons/fa";
import AboutImg from "../assets/images/about.png"; // About image

const AboutPage = () => {
  return (
    <div className="font-sans">

      {/* HERO SECTION */}
      <section className="relative bg-white py-24">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2 space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900">
              About <span className="text-orange-500">Fasto</span>
            </h2>
            <p className="text-gray-700 text-lg">
              Fasto is your trusted delivery partner. We provide fast, reliable, and secure shipping solutions for businesses of all sizes.
            </p>
            <p className="text-gray-600">
              Manage orders, choose couriers, and track shipments all in one platform. Our mission is to simplify shipping and make it fully transparent.
            </p>
          </div>
          <div className="md:w-1/2 relative">
            <img src={AboutImg} alt="About Fasto" className="w-full rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-500" />
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12">Why Choose Fasto?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:scale-105 transition-transform duration-300">
              <FaShippingFast className="text-orange-500 text-5xl mb-4 mx-auto" />
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-gray-600 text-center">Quick and reliable delivery with automated order processing and real-time tracking.</p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:scale-105 transition-transform duration-300">
              <FaShieldAlt className="text-orange-500 text-5xl mb-4 mx-auto" />
              <h3 className="text-xl font-semibold mb-2">Secure & Reliable</h3>
              <p className="text-gray-600 text-center">Data protection and secure payments are top priority for every shipment.</p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:scale-105 transition-transform duration-300">
              <FaChartLine className="text-orange-500 text-5xl mb-4 mx-auto" />
              <h3 className="text-xl font-semibold mb-2">Analytics Dashboard</h3>
              <p className="text-gray-600 text-center">Monitor shipments, order stats, and performance insights in one place.</p>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION SECTION */}
      <section className="py-24 bg-black text-white text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Mission</h2>
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-300 mb-8">
          Fasto’s mission is to simplify shipping for businesses and customers alike. We provide fast, reliable, and fully transparent delivery services.
        </p>
        <button className="bg-orange-500 hover:bg-orange-600 text-black font-semibold px-8 py-3 rounded-xl transition-all">
          Get Started
        </button>
      </section>

      {/* TEAM / HOW WE WORK SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12">How We Work</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center bg-gray-50 rounded-2xl p-6 shadow-lg hover:scale-105 transition-transform duration-300">
              <FaUsers className="text-orange-500 text-4xl mb-4" />
              <h3 className="text-xl font-semibold mb-2">Team Collaboration</h3>
              <p className="text-gray-600 text-center text-sm">Our expert team coordinates for smooth operations and customer satisfaction.</p>
            </div>
            <div className="flex flex-col items-center bg-gray-50 rounded-2xl p-6 shadow-lg hover:scale-105 transition-transform duration-300">
              <FaClock className="text-orange-500 text-4xl mb-4" />
              <h3 className="text-xl font-semibold mb-2">Real-Time Tracking</h3>
              <p className="text-gray-600 text-center text-sm">Monitor every order with transparency and automated tracking updates.</p>
            </div>
            <div className="flex flex-col items-center bg-gray-50 rounded-2xl p-6 shadow-lg hover:scale-105 transition-transform duration-300">
              <FaShippingFast className="text-orange-500 text-4xl mb-4" />
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-gray-600 text-center text-sm">Automated processing and smart courier selection ensures speed and reliability.</p>
            </div>
            <div className="flex flex-col items-center bg-gray-50 rounded-2xl p-6 shadow-lg hover:scale-105 transition-transform duration-300">
              <FaShieldAlt className="text-orange-500 text-4xl mb-4" />
              <h3 className="text-xl font-semibold mb-2">Secure & Reliable</h3>
              <p className="text-gray-600 text-center text-sm">All shipments and payments are fully protected with latest security standards.</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default AboutPage;
