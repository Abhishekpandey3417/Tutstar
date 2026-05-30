// src/components/FooterSection.jsx
import { FaFacebookF, FaInstagram, FaTwitter, FaTelegramPlane, FaGlobe } from "react-icons/fa";

export default function FooterSection() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-gray-300">
      {/* Top Subscription Bar */}
      <div className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-400 py-6 shadow-md">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between px-6 gap-4">
          <p className="text-sm md:text-base font-semibold text-white">
            Subscribe to stay tuned for new web design and latest updates. Let’s do it!
          </p>
          <div className="flex w-full md:w-auto bg-white/20 backdrop-blur-md rounded-full overflow-hidden">
            <input
              type="email"
              placeholder="Enter your email address"
              className="px-4 py-2 bg-transparent placeholder-gray-200 text-white w-full md:w-72 focus:outline-none"
            />
            <button className="bg-black text-white px-5 py-2 hover:bg-gray-800 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Footer Links */}
      <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-5 gap-8">
        {/* Brand */}
        <div>
          <h3 className="text-white text-2xl font-bold mb-3">
            <span className="text-indigo-400">Tut</span>Star
          </h3>
          <p className="text-sm leading-relaxed text-gray-400">
            Hi! My name is Dmitrii Rogoza and I’m an expert in web design and branding.
            I can help you make your website more attractive.
          </p>
        </div>

        {/* Product */}
        <div>
          <h4 className="text-white font-semibold mb-4">Product</h4>
          <ul className="space-y-2 text-sm">
            {["Landing Page", "Popup Builder", "Web-design", "Content", "Integrations"].map((item, i) => (
              <li key={i} className="hover:text-white transition-colors cursor-pointer">{item}</li>
            ))}
          </ul>
        </div>

        {/* Use Cases */}
        <div>
          <h4 className="text-white font-semibold mb-4">Use Cases</h4>
          <ul className="space-y-2 text-sm">
            {["Web-designers", "Marketers", "Small Business", "Website Builder"].map((item, i) => (
              <li key={i} className="hover:text-white transition-colors cursor-pointer">{item}</li>
            ))}
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h4 className="text-white font-semibold mb-4">Resources</h4>
          <ul className="space-y-2 text-sm">
            {["Academy", "Blog", "Themes", "Hosting", "Developers", "Support"].map((item, i) => (
              <li key={i} className="hover:text-white transition-colors cursor-pointer">{item}</li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className="text-white font-semibold mb-4">Company</h4>
          <ul className="space-y-2 text-sm">
            {["About Us", "Careers", "FAQs", "Teams", "Contact Us"].map((item, i) => (
              <li key={i} className="hover:text-white transition-colors cursor-pointer">{item}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Contact & Social */}
      <div className="max-w-6xl mx-auto px-6 pb-6 border-t border-gray-700 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-sm text-gray-400">
          © 2025 All Rights Reserved
        </div>
        <div className="flex items-center gap-5 text-lg">
          <FaTelegramPlane className="hover:text-purple-400 cursor-pointer transition-colors" />
          <FaTwitter className="hover:text-blue-400 cursor-pointer transition-colors" />
          <FaInstagram className="hover:text-pink-400 cursor-pointer transition-colors" />
          <FaFacebookF className="hover:text-blue-500 cursor-pointer transition-colors" />
          <FaGlobe className="hover:text-green-400 cursor-pointer transition-colors" />
        </div>
      </div>
    </footer>
  );
}