// src/components/FAQSection.jsx
import { useState, useRef, useEffect } from "react";

export default function FAQSection() {
  const faqs = [
    {
      question: "What courses do you offer?",
      answer:
        "We offer a wide range of courses in Web Development, Data Science, UI/UX Design, and more, designed for both beginners and advanced learners."
    },
    {
      question: "Are the courses beginner-friendly?",
      answer:
        "Yes! We have structured courses that start from the basics and gradually move to advanced concepts."
    },
    {
      question: "Will I get a certificate after completion?",
      answer:
        "Absolutely. You’ll receive a verifiable certificate upon completing any of our courses."
    },
    {
      question: "Do you provide job placement assistance?",
      answer:
        "Yes, we offer career guidance, resume reviews, and interview preparation for eligible students."
    }
  ];

  const [openIndex, setOpenIndex] = useState(null);
  const contentRefs = useRef([]);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  useEffect(() => {
    if (openIndex !== null) {
      contentRefs.current[openIndex]?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [openIndex]);

  return (
    <section className="bg-white py-14 mt-2">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">
          Your Doubts, <span className="text-indigo-600">Clarified</span>
        </h2>
        <p className="text-gray-600 text-center mb-10">
          Here are some of the most frequently asked questions by our students.
        </p>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-xl overflow-hidden shadow-sm"
            >
              {/* Question button */}
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center p-5 text-left"
              >
                <span className="font-medium text-gray-800">{faq.question}</span>
                <svg
                  className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Animated Answer */}
              <div
                ref={(el) => (contentRefs.current[index] = el)}
                className="overflow-hidden transition-all duration-500 ease-in-out"
                style={{
                  maxHeight: openIndex === index ? `${contentRefs.current[index]?.scrollHeight}px` : "0px"
                }}
              >
                <div className="px-5 pb-5 text-gray-600">{faq.answer}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}