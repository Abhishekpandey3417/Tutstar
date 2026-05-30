// src/components/CallUs.jsx
import React from "react";
import { motion } from "framer-motion";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaWhatsapp,
} from "react-icons/fa";

export default function CallUs() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="bg-gradient-to-br from-purple-50 to-blue-50 py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          className="text-center mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          variants={fadeInUp}
        >
          <h2 className="text-4xl font-extrabold text-indigo-700 mb-4">
            Get in Touch with Us
          </h2>
          <p className="text-gray-600 text-lg">
            Have questions about admissions, courses, or events? We're here to
            help!
          </p>
        </motion.div>

        {/* Main Contact Details */}
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: <FaPhoneAlt className="text-indigo-600 text-4xl mb-4" />,
              title: "Phone Support",
              detail: "+91 98765 43210",
              subDetail: "Available 9 AM - 8 PM",
            },
            {
              icon: <FaEnvelope className="text-indigo-600 text-4xl mb-4" />,
              title: "Email Us",
              detail: "info@tutstaracademy.com",
              subDetail: "Reply within 24 hours",
            },
            {
              icon: (
                <FaMapMarkerAlt className="text-indigo-600 text-4xl mb-4" />
              ),
              title: "Visit Our Campus",
              detail: "123 Learning Street, Allahabad, India",
              subDetail: "Mon - Sat, 9 AM - 6 PM",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              className="bg-white shadow-lg rounded-xl p-6 text-center hover:shadow-xl transition duration-300"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              variants={fadeInUp}
            >
              {item.icon}
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.detail}</p>
              <p className="text-gray-500 text-sm">{item.subDetail}</p>
            </motion.div>
          ))}
        </div>

        {/* Extra Details Section */}
        <motion.div
          className="mt-16 grid md:grid-cols-2 gap-10 items-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          variants={fadeInUp}
        >
          <motion.img
            src="https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1000&q=80"
            alt="Academy Building"
            className="rounded-xl shadow-lg"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          />
          <div>
            <h3 className="text-2xl font-bold text-indigo-700 mb-4">
              Why Choose TutStar Academy?
            </h3>
            <ul className="space-y-3 text-gray-700">
              <li>✅ Experienced faculty with 10+ years in education</li>
              <li>✅ Interactive online & offline classes</li>
              <li>✅ Weekly doubt-solving sessions</li>
              <li>✅ Library and study resources available</li>
              <li>✅ Career guidance & mentorship</li>
              <li>✅ Affordable fees with scholarship programs</li>
            </ul>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="mt-16 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          variants={fadeInUp}
        >
          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-full text-lg font-semibold shadow-lg transition"
          >
            <FaWhatsapp className="mr-2 text-xl" />
            Chat with Us on WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
