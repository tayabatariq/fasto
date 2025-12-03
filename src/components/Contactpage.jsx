import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function Contactpage() {
  return (
    <div className="min-h-screen bg-gray-50 py-16 px-6 md:px-20">
      <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
        Contact Us
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

        {/* CONTACT INFO */}
        <div className="space-y-8">
          <h2 className="text-2xl font-semibold text-gray-700">Get in Touch</h2>
          <p className="text-gray-500 leading-relaxed">
            Have questions or want to work with us? Reach out through any of the
            following channels. We’re here to help!
          </p>

          <div className="space-y-4">
            <div className="flex items-center gap-4 text-gray-600">
              <FaPhoneAlt className="text-orange-500 w-6 h-6" />
              <span>+92 300 1234567</span>
            </div>
            <div className="flex items-center gap-4 text-gray-600">
              <FaEnvelope className="text-orange-500 w-6 h-6" />
              <span>support@fasto.com</span>
            </div>
            <div className="flex items-center gap-4 text-gray-600">
              <FaMapMarkerAlt className="text-orange-500 w-6 h-6" />
              <span>123 Fasto Street, Lahore, Pakistan</span>
            </div>
          </div>
        </div>

        {/* CONTACT FORM */}
        <div>
          <form className="bg-white shadow-md rounded-lg p-8 space-y-6">
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Name
              </label>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500 transition"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Email
              </label>
              <input
                type="email"
                placeholder="Your Email"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500 transition"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Message
              </label>
              <textarea
                placeholder="Your Message"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 h-32 focus:outline-none focus:ring-2 focus:ring-orange-500 transition resize-none"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-orange-600 text-white font-semibold py-3 rounded-lg hover:bg-orange-600 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
