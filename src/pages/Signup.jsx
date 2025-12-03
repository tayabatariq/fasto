import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import logo from "../assets/images/logo.png";
import Navbar from "../components/Navbar";

export default function Signup() {
  return (
  <>
  <Navbar/>
    <div className="min-h-screen flex justify-center items-center bg-black text-white">

      {/* LEFT SIDE - BRAND PANEL */}

        {/* Gradient Blob */}
        <div className="absolute w-[500px] h-[500px] bg-orange-600/40 blur-3xl rounded-full -top-24 -left-24 animate-pulse"></div>


      {/* RIGHT SIDE - FORM PANEL */}
      <div className="flex items-center justify-center px-6 ">
        
        <div className="w-full  bg-black/40 p-10 rounded-2xl border border-white/10 shadow-2xl animate-slideUp">

          <h2 className="text-3xl font-bold mb-8 text-center tracking-wide">
            Create Your Account
          </h2>

          {/* FLOATING INPUT FIELDS */}
          <form className="space-y-6">

            {/* Full Name */}
            <div className="relative">
              <input type="text" required
                className="peer w-full bg-transparent border-b-2 border-gray-600 
                         focus:border-orange-500 outline-none py-2 transition"
              />
              <label className="absolute left-0 top-2 text-gray-400 peer-focus:text-orange-400 
                               peer-focus:-top-4 peer-focus:text-sm transition-all duration-300">
                Full Name
              </label>
            </div>

            {/* Email */}
            <div className="relative">
              <input type="email" required
                className="peer w-full bg-transparent border-b-2 border-gray-600 
                         focus:border-orange-500 outline-none py-2 transition"
              />
              <label className="absolute left-0 top-2 text-gray-400 peer-focus:text-orange-400 
                               peer-focus:-top-4 peer-focus:text-sm transition-all duration-300">
                Email Address
              </label>
            </div>

            {/* Password */}
            <div className="relative">
              <input type="password" required
                className="peer w-full bg-transparent border-b-2 border-gray-600 
                         focus:border-orange-500 outline-none py-2 transition"
              />
              <label className="absolute left-0 top-2 text-gray-400 peer-focus:text-orange-400 
                               peer-focus:-top-4 peer-focus:text-sm transition-all duration-300">
                Password
              </label>
            </div>

            {/* Confirm Password */}
            <div className="relative">
              <input type="password" required
                className="peer w-full bg-transparent border-b-2 border-gray-600 
                         focus:border-orange-500 outline-none py-2 transition"
              />
              <label className="absolute left-0 top-2 text-gray-400 peer-focus:text-orange-400 
                               peer-focus:-top-4 peer-focus:text-sm transition-all duration-300">
                Confirm Password
              </label>
            </div>

            {/* BUTTON */}
            <button
              className="w-full bg-gradient-to-r from-orange-500 to-orange-600 py-3 
                       rounded-xl font-semibold text-black shadow-lg hover:scale-105
                       hover:shadow-orange-500/40 transition-all duration-300">
              Create Account
            </button>
          </form>

          {/* LOGIN LINK */}
          <p className="text-gray-400 text-center text-sm mt-5">
            Already registered?{" "}
            <Link to="/login" className="relative group text-orange-400 font-medium">
              Login
              <span className="absolute left-0 bottom-0 h-[2px] w-0 bg-orange-600 
                               transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </p>


        </div>
      </div>
    </div>
  </>
  );
}
