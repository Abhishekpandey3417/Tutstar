import React from "react";
import { FaFacebookF, FaInstagram, FaTelegramPlane } from "react-icons/fa";

export default function ContactUs() {
  return (
    <section
      id="contact"
      className="bg-gradient-to-b from-purple-50 to-blue-50 py-16"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-3">Contact Us</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We’re always ready to assist you! Reach out for queries, assistance,
            or just to say hello.
          </p>
        </div>

        {/* Contact Info */}
        <div className="grid md:grid-cols-3 gap-8 mb-12 text-center">
          <div className="p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition duration-300">
            <img
              src="https://cdn-icons-png.flaticon.com/512/597/597177.png"
              alt="Phone Icon"
              className="mx-auto mb-4 w-16 h-16"
            />
            <p className="font-semibold text-lg">(808) 998-34256</p>
            <p className="text-sm text-gray-500">Mon–Fri: 6 am to 8 pm EST</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition duration-300">
            <img
              src="https://cdn-icons-png.flaticon.com/512/561/561127.png"
              alt="Email Icon"
              className="mx-auto mb-4 w-16 h-16"
            />
            <p className="font-semibold text-lg">help@info.com</p>
            <p className="text-sm text-gray-500">Mon–Fri: 6 am to 8 pm EST</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition duration-300">
            <img
              src="https://cdn-icons-png.flaticon.com/512/684/684908.png"
              alt="Location Icon"
              className="mx-auto mb-4 w-16 h-16"
            />
            <p className="font-semibold text-lg">Noida</p>
            <p className="text-sm text-gray-500">1234 Anchord St, IN</p>
          </div>
        </div>

        {/* Form + Image */}
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Form */}
          <form className="bg-white p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold mb-4">Get In Touch!</h3>
            <input
              type="email"
              placeholder="Email"
              className="w-full p-3 mb-4 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
            <input
              type="text"
              placeholder="Name"
              className="w-full p-3 mb-4 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
            <textarea
              placeholder="Message"
              className="w-full p-3 mb-4 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
              rows="4"
            ></textarea>
            <button
              type="submit"
              className="w-full bg-purple-500 hover:bg-purple-600 text-white py-3 rounded-lg font-semibold"
            >
              Submit
            </button>
          </form>

          {/* Real Image beside form */}
          <div>
            <img
              src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=800&q=80"
              alt="Contact Banner"
              className="w-full h-full object-cover rounded-xl shadow-lg"
            />
          </div>
        </div>

        {/* Map */}
        <div className="mt-12">
          <h3 className="text-xl font-semibold mb-4">Our Location</h3>
          <iframe
            title="location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224345.8392686761!2d77.0688994!3d28.5272803!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce52c59e6a9ef%3A0x8f26db2c51b1e6bb!2sNoida%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1622213702991!5m2!1sen!2sin"
            width="100%"
            height="300"
            allowFullScreen=""
            loading="lazy"
            className="rounded-lg shadow-lg"
          ></iframe>
        </div>

        {/* Social Media */}
        <div className="mt-10 flex space-x-4 justify-center">
          <a
            href="#"
            className="p-3 bg-purple-200 rounded-full hover:bg-purple-300"
          >
            <FaFacebookF />
          </a>
          <a
            href="#"
            className="p-3 bg-purple-200 rounded-full hover:bg-purple-300"
          >
            <FaInstagram />
          </a>
          <a
            href="#"
            className="p-3 bg-purple-200 rounded-full hover:bg-purple-300"
          >
            <FaTelegramPlane />
          </a>
        </div>
      </div>
    </section>
  );
}
