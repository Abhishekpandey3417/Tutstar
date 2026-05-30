// src/components/ui/CourseDetail.jsx
import React from "react";
import { useParams, Link } from "react-router-dom";
import { courseData } from "../../data/coursesData";

export default function CourseDetail() {
  const { classRangeSlug, courseSlug } = useParams();

  const classRangeObj = courseData.find((cr) => cr.slug === classRangeSlug);

  if (!classRangeObj) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-2xl font-bold mb-4">Class Range not found</h2>
        <Link to="/">Go back Home</Link>
      </div>
    );
  }

  const course = classRangeObj.courses.find((c) => c.slug === courseSlug);

  if (!course) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-2xl font-bold mb-4">Course not found</h2>
        <Link to="/">Go back Home</Link>
      </div>
    );
  }

  const { title, details } = course;

  return (
    <div className="max-w-4xl mx-auto p-6 my-12 bg-white rounded shadow-md">
      <h1 className="text-4xl font-bold mb-6">{title}</h1>
      <p>
        <strong>Class Range:</strong> {classRangeObj.classRange}
      </p>
      <p>
        <strong>Subjects:</strong> {details.subjects.join(", ")}
      </p>
      <p>
        <strong>Syllabus:</strong> {details.syllabus}
      </p>
      <p>
        <strong>Duration:</strong> {details.duration}
      </p>
      <Link to="/" className="inline-block mt-6 text-blue-600 underline">
        ← Back to Home
      </Link>
    </div>
  );
}
