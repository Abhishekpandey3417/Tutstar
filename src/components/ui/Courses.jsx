// src/components/Courses.jsx
import React from "react";
import { motion } from "framer-motion";

const courses = [
  {
    title: "Nursery - Class 5",
    image: "https://images.pexels.com/photos/8613088/pexels-photo-8613088.jpeg",
    description: "Foundation courses for young learners with engaging activities.",
  },
  {
    title: "Class 6 - 8",
    image: "https://images.pexels.com/photos/5905706/pexels-photo-5905706.jpeg",
    description: "Strengthening concepts with interactive learning methods.",
  },
  {
    title: "Class 9 - 10",
    image: "https://images.pexels.com/photos/5212324/pexels-photo-5212324.jpeg",
    description: "Comprehensive coverage of board exam syllabus.",
  },
  {
    title: "Class 11-12 (Mathematics)",
    image: "https://images.pexels.com/photos/4144221/pexels-photo-4144221.jpeg",
    description: "Advanced Mathematics preparation for boards and competitive exams.",
  },
  {
    title: "Class 11-12 (Biology)",
    image: "https://images.pexels.com/photos/3825536/pexels-photo-3825536.jpeg",
    description: "In-depth Biology learning with practical insights.",
  },
  {
    title: "Class 11-12 (Commerce)",
    image: "https://images.pexels.com/photos/210990/pexels-photo-210990.jpeg",
    description: "Commerce subjects with a focus on accounting, economics, and business.",
  },
  {
    title: "Class 11-12 (Humanities)",
    image: "https://images.pexels.com/photos/733852/pexels-photo-733852.jpeg",
    description: "Arts and humanities stream with critical thinking approach.",
  },
  {
  title: "JEE Preparation",
  
  image: "https://images.unsplash.com/photo-1596495577886-d920f1fb7238?auto=format&fit=crop&w=800&q=80",
   description: "Focused coaching for JEE Main & Advanced with expert-led sessions.",
  },
  {
    title: "NEET Preparation",
    image: "https://images.pexels.com/photos/3825537/pexels-photo-3825537.jpeg",
    description: "Complete guidance for NEET with regular practice tests.",
  },
];

export default function Courses() {
  return (
    <section className="bg-gray-50 py-16 px-6">
      <div className="max-w-7xl mx-auto text-center mb-12">
        <motion.h2
          className="text-4xl font-bold text-indigo-600"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Our Courses
        </motion.h2>
        <p className="text-gray-600 mt-4">
          Explore our wide range of courses tailored for different classes and competitive exams.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {courses.map((course, index) => (
          <motion.div
            key={index}
            className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-2xl transition duration-300"
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <img
              src={course.image}
              alt={course.title}
              className="h-48 w-full object-cover"
            />
            <div className="p-5">
              <h3 className="text-xl font-semibold text-indigo-700">{course.title}</h3>
              <p className="text-gray-600 mt-2">{course.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}