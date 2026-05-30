import React from "react";

const studentImages = [
  "https://randomuser.me/api/portraits/women/44.jpg",
  "https://randomuser.me/api/portraits/men/45.jpg",
  "https://randomuser.me/api/portraits/women/46.jpg",
  "https://randomuser.me/api/portraits/men/47.jpg",
];

export default function OnlineLearningSection() {
  return (
    <section className="px-6 py-16 bg-white">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold text-gray-900">
          <span className="text-purple-600">ONLINE LEARNING</span> PLATFORM
        </h2>
        <p className="mt-3 text-gray-600 max-w-xl mx-auto">
          Join thousands of learners and become the star of your class.
        </p>
      </div>

      <div className="flex justify-center gap-6 flex-wrap">
        {studentImages.map((img, idx) => (
          <img
            key={idx}
            src={img}
            alt={`Student ${idx + 1}`}
            className="w-28 h-28 rounded-full object-cover border-4 border-purple-200 hover:scale-105 transition"
          />
        ))}
      </div>

      <div className="mt-8 text-center">
        <p className="text-xl text-gray-700 font-medium mb-4">
          ⭐ Be the <span className="text-purple-600 font-bold">Star</span> of your class ⭐
        </p>
        <button className="px-6 py-2 bg-purple-600 text-white rounded-full shadow-md hover:bg-purple-700 transition">
          🚀 Start Learning
        </button>
      </div>
    </section>
  );
}
