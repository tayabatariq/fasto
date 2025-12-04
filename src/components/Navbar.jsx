import React, { useState } from "react";
import { Link } from "react-router-dom";
import { RiMailLine, RiMapPinLine, RiPhoneLine } from "react-icons/ri";
import Logo from "../assets/images/logo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">

      {/* 🔶 Top Info Bar (Desktop Only) */}
      <div className="hidden md:block bg-orange-600 text-white px-4 py-2 text-sm">
        <div className="flex justify-between items-center">

          {/* Left Info */}
          <div className="flex items-center space-x-6">
            <span className="flex items-center space-x-1">
              <RiMailLine /> <span>info@fasto.com</span>
            </span>

            <span className="flex items-center space-x-1">
              <RiMapPinLine /> <span>Lahore, Pakistan</span>
            </span>

            <span className="flex items-center space-x-1">
              <RiPhoneLine /> <span>+92 XXX XXX XXXX</span>
            </span>
          </div>

          {/* Right Tracking */}
          <div className="flex">
            <input
              type="text"
              placeholder="Enter your Tracking Code"
              className="px-3 py-1 rounded-l text-black"
            />
            <button className="bg-black text-white px-4 py-1 rounded-r hover:bg-gray-800">
              Track
            </button>
          </div>

        </div>
      </div>

      {/* 🔳 Main Navbar */}
      <nav className="bg-black text-white shadow-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img src={Logo} alt="Fasto Logo" className="h-10 w-auto" />
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            {[
              { label: "Home", to: "/" },
              { label: "About", to: "/about" },
              { label: "Services", to: "/services" },
              { label: "Dashboard", to: "/dashboard" },
              { label: "Contact", to: "/contact" },
            ].map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="relative group font-medium"
              >
                {item.label}
                <span className="absolute left-0 bottom-0 h-[2px] w-0 bg-orange-600 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}

            <Link
              to="/login"
              className="px-4 py-1.5 rounded-lg border border-gray-500 hover:border-orange-500 hover:text-orange-400 transition"
            >
              Login
            </Link>

            <Link
              to="/signup"
              className="px-4 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-700 transition"
            >
              Signup
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-3xl"
          >
            {isOpen ? "✖" : "☰"}
          </button>
        </div>

        {/* 📱 Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-black text-white px-6 py-4 space-y-4">

            {/* 🔶 Mobile Info Section */}
            <div className="space-y-2 pb-3 border-b border-gray-700/40 text-sm">

              <div className="flex items-center space-x-2">
                <RiMailLine /> <span>info@fasto.com</span>
              </div>

              <div className="flex items-center space-x-2">
                <RiMapPinLine /> <span>Lahore, Pakistan</span>
              </div>

              <div className="flex items-center space-x-2">
                <RiPhoneLine /> <span>+92 XXX XXX XXXX</span>
              </div>

              <div className="flex pt-2">
                <input
                  type="text"
                  placeholder="Enter your Tracking Code"
                  className="flex-1 px-3 py-1 rounded-l text-black"
                />
                <button className="bg-orange-600 px-4 py-1 rounded-r">
                  Track
                </button>
              </div>
            </div>

            {/* Mobile Nav Links */}
            {[
              { label: "Home", to: "/" },
              { label: "About", to: "/about" },
              { label: "Services", to: "/services" },
              { label: "Dashboard", to: "/dashboard" },
              { label: "Contact", to: "/contact" },
            ].map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="block py-1 border-b border-gray-700/20 hover:text-orange-400 transition"
              >
                {item.label}
              </Link>
            ))}

            <Link
              to="/login"
              className="block border px-3 py-1 rounded-lg border-gray-600 hover:border-orange-500 hover:text-orange-400 transition"
            >
              Login
            </Link>

            <Link
              to="/signup"
              className="block bg-orange-600 px-3 py-1 rounded-lg text-white hover:bg-orange-700 transition"
            >
              Signup
            </Link>

          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
