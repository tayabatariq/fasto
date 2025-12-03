import React, { useState, useEffect } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const carouselData = [
  { img: "https://plus.unsplash.com/premium_photo-1661457663455-db954f1f8534?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8UGFyY2VsJTIwb3IlMjBzaGlwcGluZ3xlbnwwfHwwfHx8MA%3D%3D", heading: "Shopify Integration", text: "Seamlessly connect your Shopify store and import all orders automatically.", btn: "Connect Now" },
  { img: "https://plus.unsplash.com/premium_photo-1661457663455-db954f1f8534?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8UGFyY2VsJTIwb3IlMjBzaGlwcGluZ3xlbnwwfHwwfHx8MA%3D%3D", heading: "Courier Selection", text: "Choose your preferred courier for each order easily.", btn: "Choose Courier" },
  { img: "https://plus.unsplash.com/premium_photo-1661457663455-db954f1f8534?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8UGFyY2VsJTIwb3IlMjBzaGlwcGluZ3xlbnwwfHwwfHx8MA%3D%3D", heading: "Real-Time Tracking", text: "Track all your shipments from Fasto dashboard in real-time.", btn: "Track Now" },
  { img: "https://plus.unsplash.com/premium_photo-1661457663455-db954f1f8534?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8UGFyY2VsJTIwb3IlMjBzaGlwcGluZ3xlbnwwfHwwfHx8MA%3D%3D", heading: "Secure Payments", text: "Your data and transactions are protected with industry-standard security.", btn: "Learn More" },
  { img: "https://plus.unsplash.com/premium_photo-1661457663455-db954f1f8534?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8UGFyY2VsJTIwb3IlMjBzaGlwcGluZ3xlbnwwfHwwfHx8MA%3D%3D", heading: "Fast Processing", text: "Create and ship orders faster with automated features.", btn: "Start Shipping" },
  { img: "https://plus.unsplash.com/premium_photo-1661457663455-db954f1f8534?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8UGFyY2VsJTIwb3IlMjBzaGlwcGluZ3xlbnwwfHwwfHx8MA%3D%3D", heading: "Dashboard Analytics", text: "Get insights of your order and shipping stats at a glance.", btn: "View Dashboard" },
  
];

const FASTOCarouselSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);

  // Responsive items per view
  const getItemsPerView = () => {
    if (window.innerWidth >= 1024) return 3; // desktop
    if (window.innerWidth >= 640) return 2;  // tablet
    return 1;                                // mobile
  };

  useEffect(() => {
    const handleResize = () => setItemsPerView(getItemsPerView());
    handleResize(); // initial
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? carouselData.length - itemsPerView : prev - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev === carouselData.length - itemsPerView ? 0 : prev + 1
    );
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Our Features
        </h2>

        <div className="relative">
          {/* Carousel Wrapper */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${(100 / itemsPerView) * currentIndex}%)`,
                width: `${(100 / itemsPerView) * carouselData.length}%`,
              }}
            >
              {carouselData.map((item, idx) => (
                <div
                  key={idx}
                  className="flex-shrink-0 p-4"
                  style={{ width: `${100 / carouselData.length}%` }}
                >
                  <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
                    <img
                      src={item.img}
                      alt={item.heading}
                      className="w-full h-40 object-cover"
                    />
                    <h3 className="text-xl font-semibold text-gray-900 mt-4 px-4">
                      {item.heading}
                    </h3>
                    <p className="text-gray-600 text-sm mt-2 px-4 mb-4">
                      {item.text}
                    </p>
                    <button className="bg-orange-600 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-lg m-4 transition">
                      {item.btn}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Arrows */}
          <button
            onClick={prevSlide}
            className="absolute top-1/2 left-2 -translate-y-1/2 bg-white text-gray-800 shadow-md p-3 rounded-full hover:bg-orange-600 hover:text-white transition z-10"
          >
            <FaArrowLeft />
          </button>
          <button
            onClick={nextSlide}
            className="absolute top-1/2 right-2 -translate-y-1/2 bg-white text-gray-800 shadow-md p-3 rounded-full hover:bg-orange-600 hover:text-white transition z-10"
          >
            <FaArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
};

export default FASTOCarouselSection;
