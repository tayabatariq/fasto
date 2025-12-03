// import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter, FaDribbble } from "react-icons/fa";

import { 
  FaFacebookF, 
  FaInstagram, 
  FaLinkedinIn, 
  FaTwitter, 
  FaDribbble 
} from "react-icons/fa";


export default function Footer() {
  const links = [
    { title: "Company", items: ["About Us", "Our Team", "Careers", "Newsroom"] },
    { title: "Services", items: ["Courier Service", "Parcel Tracking", "Fast Delivery", "Logistics Support"] },
    { title: "Support", items: ["Help Center", "Contact Us", "Privacy Policy", "Terms of Service"] },
  ];

  return (
    <footer className="bg-black text-gray-400 pt-16 pb-10 px-6 md:px-20">
      <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-10">

        {/* LEFT BRAND AREA */}
        <div>
          <h1 className="text-2xl font-semibold text-white">Fasto</h1>
          <p className="mt-3 leading-relaxed">
            Delivering speed, reliability, and hassle-free courier solutions for businesses and customers.
          </p>

          {/* SOCIAL ICONS */}
          <div className="flex items-center gap-4 mt-5">
            {[FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter, FaDribbble].map((Icon, i) => (
              <div
                key={i}
                className="w-10 h-10 rounded-md bg-neutral-900 flex items-center justify-center 
                hover:bg-orange-600 hover:text-white transition-all duration-300 transform hover:scale-110 cursor-pointer"
              >
                <Icon size={18} />
              </div>
            ))}
          </div>
        </div>

        {/* LINK COLUMNS */}
        {links.map((section, index) => (
          <div key={index}>
            <h2 className="text-white  font-semibold mb-4">{section.title}</h2>
            <ul className="space-y-3">
             <ul className="space-y-3">
  {section.items.map((item, i) => (
    <li
      key={i}
      className="group cursor-pointer flex items-center gap-2 text-gray-400 hover:text-orange-500 transition-all"
    >
      <span className="relative flex items-center">
        {/* Arrow animation */}
        <span
          className="absolute -left-5  opacity-0 transform transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-5"
        >
          →
        </span>
        {item}
      </span>
    </li>
  ))}
</ul>

            </ul>
          </div>
        ))}

        {/* CONNECT BUTTON */}
        <div>
          <h2 className="text-white font-semibold mb-4">Let’s Connect</h2>
          <button className="px-6 py-3 border border-gray-600 rounded-lg text-white hover:bg-orange-600 hover:border-orange-500 transition-all duration-300">
            GET IN TOUCH
          </button>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-neutral-800 mt-12 pt-6 flex flex-col md:flex-row justify-between text-sm">
        <p>© <span className="text-white">Fasto.</span> All rights reserved.</p>
        <p className="mt-2 md:mt-0">
          Designed by <span className="text-orange-500">Fasto Team</span>
        </p>
      </div>
    </footer>
  );
}
