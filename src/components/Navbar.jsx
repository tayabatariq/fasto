import React, { useState } from "react";
import { Link } from "react-router-dom";
import { RiMailLine, RiMapPinLine, RiPhoneLine } from "react-icons/ri";
import Logo from "../assets/images/logo.png"; // <-- Add your logo image here

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">

      {/* Top Info Bar */}
      <div className="bg-orange-600 text-white px-4 py-2 text-sm">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center space-y-2 md:space-y-0">
          <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-1 sm:space-y-0 items-start sm:items-center">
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

          <div className="flex mt-2 md:mt-0">
            <input
              type="text"
              placeholder="Enter your Tracking Code"
              className="px-2 py-1 rounded-l text-black"
            />
            <button className="bg-black text-white px-3 py-1 rounded-r hover:bg-gray-800">
              Track
            </button>
          </div>
        </div>
      </div>

      {/* Navbar */}
     {/* Navbar */}
<nav className="bg-black backdrop-blur-md text-white shadow-md">
  <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

    {/* Logo */}
    <div className="flex items-center">
      <Link to="/" className="flex items-center gap-2">
        <img src={Logo} alt="Fasto Logo" className="h-10 w-auto" />
      </Link>
    </div>

    {/* Desktop Links */}
    <div className="hidden md:flex items-center space-x-8">

      {/* Nav Links with underline animation */}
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
          className="relative group font-medium tracking-wide"
        >
          {item.label}

          {/* Underline Effect */}
          <span className="absolute left-0 bottom-0 h-[2px] w-0 bg-orange-600 transition-all duration-300 group-hover:w-full"></span>
        </Link>
      ))}

      {/* Login Button (Outline) */}
      <Link
        to="/login"
        className="px-4 py-1.5 rounded-lg border border-gray-500 hover:border-orange-500 
          hover:text-orange-400 transition-all duration-300"
      >
        Login
      </Link>

      {/* Signup Button (Gradient) */}
      <Link
        to="/signup"
        className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 
          hover:from-orange-600 hover:to-orange-700 text-white shadow-md transition-all duration-300"
      >
        Signup
      </Link>
    </div>

    {/* Mobile Menu Button */}
    <div className="md:hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="text-3xl focus:outline-none"
        aria-label={isOpen ? "Close Menu" : "Open Menu"}
      >
        {isOpen ? "✖" : "☰"}
      </button>
    </div>
  </div>

  {/* Mobile Links */}
  {isOpen && (
    <div className="md:hidden bg-black text-white px-6 py-4 space-y-3">

      {/* animated mobile links */}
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
          className="block py-1 border-b border-gray-700/20 hover:text-orange-400 
            transition-all duration-300"
        >
          {item.label}
        </Link>
      ))}

      <Link
        to="/login"
        className="block font-medium border px-3 py-1 rounded-lg border-gray-600 
          hover:border-orange-500 hover:text-orange-400 transition-all duration-300"
      >
        Login
      </Link>

      <Link
        to="/signup"
        className="block bg-orange-600 px-3 py-1 rounded-lg text-white 
          shadow-md hover:bg-orange-700 transition-all duration-300"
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
