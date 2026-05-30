// src/pages/AboutUs.jsx
import React from "react";
import { motion } from "framer-motion";
import { FaUsers, FaRocket, FaAward } from "react-icons/fa";

export default function AboutUs() {
  return (
    <section className="bg-gradient-to-b from-purple-50 to-blue-50 min-h-screen py-16 px-6">
      {/* Hero Section with Cinematic Image */}
      <div className="max-w-6xl mx-auto text-center mb-12">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-indigo-600 mb-4"
        >
          About Us
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-gray-700 max-w-3xl mx-auto mb-8"
        >
          We are a passionate team dedicated to delivering top-notch online
          learning experiences. Our mission is to empower students and
          professionals with quality education, innovative tools, and a
          supportive community.
        </motion.p>

        {/* Cinematic Zoom/Pan Hero Image */}
        <div className="overflow-hidden rounded-xl shadow-lg max-w-4xl mx-auto">
          <motion.img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1200&q=80"
            alt="Team working"
            className="w-full h-auto"
            initial={{ scale: 1.1, x: -20 }}
            animate={{ scale: 1, x: 0 }}
            transition={{
              duration: 5,
              ease: "easeInOut",
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        </div>
      </div>

      {/* Feature Cards */}
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          whileHover={{ scale: 1.05 }}
          className="bg-white p-6 rounded-xl shadow-md text-center"
        >
          <FaUsers className="text-4xl text-purple-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">Expert Team</h3>
          <p className="text-gray-600 mb-4">
            Learn from experienced mentors and industry experts who guide you
            every step of the way.
          </p>
          <img
            src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
            alt="Expert Team"
            className="mx-auto rounded-md"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          whileHover={{ scale: 1.05 }}
          className="bg-white p-6 rounded-xl shadow-md text-center"
        >
          <FaRocket className="text-4xl text-indigo-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">Innovative Learning</h3>
          <p className="text-gray-600 mb-4">
            Explore interactive courses, real-world projects, and advanced
            learning tools.
          </p>
          <img
            src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80"
            alt="Innovative Learning"
            className="mx-auto rounded-md"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          whileHover={{ scale: 1.05 }}
          className="bg-white p-6 rounded-xl shadow-md text-center"
        >
          <FaAward className="text-4xl text-orange-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">Recognized Excellence</h3>
          <p className="text-gray-600 mb-4">
            Our achievements and awards reflect our commitment to quality and
            success.
          </p>
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80"
            alt="Awards"
            className="mx-auto rounded-md"
          />
        </motion.div>
      </div>

      {/* Team Section */}
      <div className="max-w-6xl mx-auto mt-16">
        <h2 className="text-3xl font-bold text-center text-indigo-600 mb-10">
          Meet Our Team
        </h2>
        <div className="grid md:grid-cols-4 gap-8">
          {[
            {
              name: "Alice",
              img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
            },
            {
              name: "Bob",
              img: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?w=300&q=80",
            },
            {
              name: "Charlie",
              img: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=300&q=80",
            },
            {
              name: "Diana",
              img: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=300&q=80",
            },
          ].map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 * index, duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white p-4 rounded-lg shadow-md text-center"
            >
              <img
                src={member.img}
                alt={member.name}
                className="w-24 h-24 mx-auto rounded-full mb-4 object-cover"
              />
              <h3 className="font-semibold text-lg">{member.name}</h3>
              <p className="text-sm text-gray-500">Team Member</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Final Call to Action */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="mt-16 text-center"
      >
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg shadow-md transition">
          Join Our Journey
        </button>
      </motion.div>
    </section>
  );
}
