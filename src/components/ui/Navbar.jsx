// Navbar.jsx
import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="w-full bg-white shadow-sm px-6 py-3 flex justify-between items-center">
      <div className="text-2xl font-bold text-indigo-600">TutStar</div>

      <div className="hidden md:flex gap-4 items-center">
        <Link
          to="/contact"
          className="cursor-pointer border-2 border-indigo-500 text-indigo-600 px-4 py-1 rounded-lg font-medium transition duration-300 hover:bg-indigo-500 hover:text-white shadow-sm hover:shadow-md"
        >
          Contact
        </Link>
        <Link
          to="/about"
          className="cursor-pointer border-2 border-gray-500 text-brown-600 px-4 py-1 rounded-lg font-medium transition duration-300 hover:bg-gray-500 hover:text-white shadow-sm hover:shadow-md"
        >
          About us
        </Link>

        <Link
          to="/courses"
          className="cursor-pointer border-2 border-sky-500 text-brown-600 px-4 py-1 rounded-lg font-medium transition duration-300 hover:bg-sky-500 hover:text-white shadow-sm hover:shadow-md"
        >
          Courses
        </Link>

        <Link
          to="/callus"
          className="cursor-pointer border-2 border-green-600 text-brown-600 px-4 py-1 rounded-lg font-medium transition duration-300 hover:bg-green-600 hover:text-white shadow-sm hover:shadow-md"
        >
          Call Us
        </Link>
         <Link
          to="/signuplogin"
          className="cursor-pointer border-2 border-blue-800 text-brown-600 px-4 py-1 rounded-lg font-medium transition duration-300 hover:bg-blue-800 hover:text-white shadow-sm hover:shadow-md"
         >
          Signup/Login
        </Link>
        
      </div>

      <div className="md:hidden">
        <button className="text-gray-700 text-2xl">&#9776;</button>
      </div>
    </nav>
  );
}
