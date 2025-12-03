import React from "react";

const FASTOHeroSection = () => {
  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-6">

        {/* Hero Titles */}
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900">
            Fasto  Simplifying Your Order & Courier Workflow
          </h1>
          <p className="text-orange-500 text-lg mt-3 font-semibold">
            One Platform to Create, Ship & Monitor Orders Effortlessly
          </p>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Fasto empowers online sellers to manage their orders seamlessly. Integrate your store, select couriers, and track shipments all in one place. Focus on growing your business, we handle the logistics.
          </p>

          {/* CTA Buttons */}
          <div className="mt-6 flex justify-center gap-4 flex-wrap">
            <button className="bg-orange-600 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-lg transition">
              Start Shipping
            </button>
            <button className="bg-white border border-orange-500 hover:bg-orange-50 text-orange-500 font-semibold py-3 px-6 rounded-lg transition">
              Sync Your Store
            </button>
          </div>
        </div>

        {/* Top 3 Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {/* Card 1 */}
          <div className="bg-white shadow-lg rounded-xl p-6 text-center hover:shadow-xl transition">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Zero Shipping Fees</h3>
            <p className="text-gray-600 text-sm">
              Save on delivery costs. Fasto ensures your orders reach customers with no hidden charges.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white shadow-lg rounded-xl p-6 text-center hover:shadow-xl transition">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Rapid Delivery</h3>
            <p className="text-gray-600 text-sm">
              Choose the fastest courier and get orders delivered reliably, every time.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white shadow-lg rounded-xl p-6 text-center hover:shadow-xl transition">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Organized Dashboard</h3>
            <p className="text-gray-600 text-sm">
              Keep track of all orders in one intuitive dashboard. Fasto makes order management simple and stress-free.
            </p>
          </div>
        </div>

        {/* Quick Highlights Section */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 text-center mb-16">
          {[
            "Ship Fast. Track Easy.",
            "Reliable & Simple.",
            "Orders Under Control.",
            "Save Precious Time.",
            "Click. Pack. Ship."
          ].map((highlight, idx) => (
            <div key={idx} className="bg-orange-50 text-orange-500 font-semibold rounded-lg py-3 px-4 shadow-sm hover:shadow-md transition">
              {highlight}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FASTOHeroSection;
