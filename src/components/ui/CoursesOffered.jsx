
/*import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { courseData } from "../../data/coursesData";

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, type: "spring", stiffness: 120, damping: 15 },
  }),
  hover: {
    scale: 1.06,
    boxShadow: "0 15px 30px rgba(0,0,0,0.15)",
    transition: { type: "spring", stiffness: 300 },
  },
};

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, transition: { duration: 0.25 } },
};

const modalVariants = {
  hidden: { opacity: 0, scale: 0.85, y: 50 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 250, damping: 25 },
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    y: 40,
    transition: { duration: 0.25 },
  },
};


export default function CoursesOffered() {
  const [selectedCourse, setSelectedCourse] = useState(null);

  return (
    <section className="max-w-7xl mx-auto px-6 py-12 bg-white rounded-lg shadow-md my-12">
      <h2 className="text-3xl font-extrabold mb-10 text-center text-gray-900 tracking-tight">
        Courses Offered
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {courseData.map(({ classRange, slug: classSlug, courses }) => (
          <div
            key={classRange}
            className="border border-gray-200 p-6 rounded-xl bg-gray-50 shadow-sm"
          >
            <h3 className="text-2xl font-semibold mb-6 text-indigo-700">
              {classRange}
            </h3>
            <div className="space-y-4">
              {courses.map((course, i) => (
                <motion.div
                  key={course.title}
                  custom={i}
                  initial="hidden"
                  animate="visible"
                  variants={cardVariants}
                  whileHover="hover"
                  layout
                  className="p-5 bg-white rounded-lg shadow-md cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  onClick={() => setSelectedCourse({ ...course, classSlug })}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      setSelectedCourse({ ...course, classSlug });
                    }
                  }}
                >
                  <h4 className="text-lg font-medium text-indigo-600 underline flex items-center gap-2 select-none">
                    <span>🎓</span> {course.title}
                  </h4>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {selectedCourse && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50 p-6"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={() => setSelectedCourse(null)}
          >
            <motion.div
              className="bg-white rounded-2xl max-w-xl w-full p-8 relative shadow-2xl"
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
            >
              <button
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-900 text-3xl font-extrabold transition-colors duration-200"
                onClick={() => setSelectedCourse(null)}
                aria-label="Close details"
              >
                &times;
              </button>

              <h3
                id="modal-title"
                className="text-3xl font-extrabold mb-6 text-indigo-700"
              >
                {selectedCourse.title}
              </h3>
              <p className="mb-3 text-gray-800">
                <strong>Subjects:</strong>{" "}
                {selectedCourse.details.subjects.join(", ")}
              </p>
              <p className="mb-3 text-gray-800">
                <strong>Syllabus:</strong> {selectedCourse.details.syllabus}
              </p>
              <p className="mb-5 text-gray-800">
                <strong>Duration:</strong> {selectedCourse.details.duration}
              </p>

              <Link
                to={`/courses/${selectedCourse.classSlug}/${selectedCourse.slug}`}
                className="inline-block text-indigo-600 font-semibold underline hover:text-indigo-800 transition-colors duration-200"
                onClick={() => setSelectedCourse(null)}
              >
                Learn More →
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
} */

  import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { courseData } from "../../data/coursesData";

const headingVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 150, damping: 15, duration: 0.6 }
  },
  hover: {
    scale: 1.05,
    transition: { duration: 0.3 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, type: "spring", stiffness: 120, damping: 15 },
  }),
  hover: {
    scale: 1.06,
    boxShadow: "0 15px 30px rgba(0,0,0,0.15)",
    transition: { type: "spring", stiffness: 300 },
  },
};

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, transition: { duration: 0.25 } },
};

const modalVariants = {
  hidden: { opacity: 0, scale: 0.85, y: 50 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 250, damping: 25 },
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    y: 40,
    transition: { duration: 0.25 },
  },
};

export default function CoursesOffered() {
  const [selectedCourse, setSelectedCourse] = useState(null);

  return (
    <section className="max-w-7xl mx-auto px-6 py-12 bg-white rounded-lg shadow-md my-12 mt-2">
      <motion.h2
        className="text-3xl font-extrabold mb-10 text-center text-gray-900 tracking-tight"
        variants={headingVariants}
        initial="hidden"
        animate="visible"
        whileHover="hover"
      >
        Courses Offered
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {courseData.map(({ classRange, slug: classSlug, courses }) => (
          <div
            key={classRange}
            className="border border-gray-200 p-6 rounded-xl bg-gray-50 shadow-sm"
          >
            <h3 className="text-2xl font-semibold mb-6 text-indigo-700">
              {classRange}
            </h3>
            <div className="space-y-4">
              {courses.map((course, i) => (
                <motion.div
                  key={course.title}
                  custom={i}
                  initial="hidden"
                  animate="visible"
                  variants={cardVariants}
                  whileHover="hover"
                  layout
                  className="p-5 bg-white rounded-lg shadow-md cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  onClick={() => setSelectedCourse({ ...course, classSlug })}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      setSelectedCourse({ ...course, classSlug });
                    }
                  }}
                >
                  <h4 className="text-lg font-medium text-indigo-600 underline flex items-center gap-2 select-none">
                    <span>🎓</span> {course.title}
                  </h4>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {selectedCourse && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50 p-6"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={() => setSelectedCourse(null)}
          >
            <motion.div
              className="bg-white rounded-2xl max-w-xl w-full p-8 relative shadow-2xl"
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
            >
              <button
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-900 text-3xl font-extrabold transition-colors duration-200"
                onClick={() => setSelectedCourse(null)}
                aria-label="Close details"
              >
                &times;
              </button>

              <h3
                id="modal-title"
                className="text-3xl font-extrabold mb-6 text-indigo-700"
              >
                {selectedCourse.title}
              </h3>
              <p className="mb-3 text-gray-800">
                <strong>Subjects:</strong>{" "}
                {selectedCourse.details.subjects.join(", ")}
              </p>
              <p className="mb-3 text-gray-800">
                <strong>Syllabus:</strong> {selectedCourse.details.syllabus}
              </p>
              <p className="mb-5 text-gray-800">
                <strong>Duration:</strong> {selectedCourse.details.duration}
              </p>

              <Link
                to={`/courses/${selectedCourse.classSlug}/${selectedCourse.slug}`}
                className="inline-block text-indigo-600 font-semibold underline hover:text-indigo-800 transition-colors duration-200"
                onClick={() => setSelectedCourse(null)}
              >
                Learn More →
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}



  










