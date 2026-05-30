/*import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/ui/Home";

import CourseDetail from "./components/ui/CourseDetail";


export default function App() {
  return (
       
          
          <Router>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/courses/:classRangeSlug/:courseSlug" element={<CourseDetail />}/>
            </Routes>
          </Router>
          
  );
}*/

// App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/ui/Home";
import CourseDetail from "./components/ui/CourseDetail";
import ContactUs from "./components/ui/ContactUs";
import AboutUs from "./components/ui/AboutUs";
import Courses from "./components/ui/Courses";
import CallUs from "./components/ui/CallUs";
import SignupLogin from "./components/ui/SignupLogin";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses/:classRangeSlug/:courseSlug" element={<CourseDetail />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/callus" element={<CallUs />} />
        <Route path="/signuplogin" element={<SignupLogin />} />
      </Routes>
    </Router>
  );
}

