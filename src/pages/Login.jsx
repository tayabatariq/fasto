import React from "react";
import bg from "../assets/images/signupbackground.jpg"; // <-- apni logo image assets folder se import
import logo from "../assets/images//logo.png"; // <-- apni logo image assets folder se import
import { useNavigate } from "react-router-dom";
export default function MerchantLogin() {
   const navigate = useNavigate();
  return (
    // <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 bg-black text-white">
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-[1.3fr_0.7fr] bg-black text-white">

      {/* Left Section */}
      <div         className="hidden md:flex flex-col justify-center pl-16 bg-cover bg-center"
        style={{
          backgroundImage: `url(${bg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="flex justify-center items-center gap-4">
          {/* Image + White Line Box */}
          <div className="flex justify-center items-center gap-3">

            {/* Logo Box (smaller & balanced) */}
            <div className="bg-white p-2 rounded-lg flex items-center justify-center">
              <img
                src={logo}
                alt="Fasto Logo"
                className="w-28"
              />
            </div>

            {/* Orange Line (center aligned, smaller height) */}
            <div className="h-8 w-[2px] bg-orange-600"></div>

            {/* Text */}
            <h1 className="text-3xl font-bold tracking-wide text-white uppercase">
              Courier Panel
            </h1>

          </div>

        </div>

      </div>

      {/* Right Section */}
      <div className="flex flex-col justify-center px-10 md:px-20 bg-black">
        <div className="flex justify-center mb-6">
          <img src={logo} alt="Run Courier" className="w-32" />
        </div>

        <h2 className="text-3xl font-medium mb-2">Sign In</h2>
        <p className="text-gray-400 mb-6">with your Fasto Courier Account</p>

        <div className="flex flex-col gap-4">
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

        </div>

        <p className="text-orange-400 text-sm mt-2 cursor-pointer">Forgot Password?</p>

        <button className="mt-6 w-full bg-orange-600 hover:bg-orange-600 text-black font-semibold py-3 rounded-lg transition-all">
          SIGN IN NOW
        </button>

          <p className="text-gray-400 text-sm mt-4">
      Don’t have an account?{" "}
      <span
        className="text-orange-400 cursor-pointer"
        onClick={() => navigate("/signup")}
      >
        Sign up here
      </span>
    </p>

       {/* Social Icons */}
<div className="flex justify-start gap-6 text-xl mt-8 text-gray-300">
  <div className="w-12 h-12 flex items-center justify-center border border-gray-600 rounded-full 
    hover:scale-110 transition-all duration-300 cursor-pointer">
    <i className="fab fa-facebook"></i>
  </div>

  <div className="w-12 h-12 flex items-center justify-center border border-gray-600 rounded-full 
    hover:scale-110 transition-all duration-300 cursor-pointer">
    <i className="fab fa-instagram"></i>
  </div>

  <div className="w-12 h-12 flex items-center justify-center border border-gray-600 rounded-full 
    hover:scale-110 transition-all duration-300 cursor-pointer">
    <i className="fab fa-youtube"></i>
  </div>
</div>

{/* Footer Bottom Line */}
<p className="text-left text-gray-500 mt-10 text-sm">
  © 2025 Fasto  Fast Delivery Solutions. All Rights Reserved.
</p>

      </div>
    </div>
  );
}
