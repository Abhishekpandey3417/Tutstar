/*import React from "react";

const features = [
  {
    title: "Power of 10",
    desc: "More personal attention, just like in a high-quality tuition.",
    number: "01",
    image: "https://images.unsplash.com/photo-1584697964404-8b2f6864fdb9",
  },
  {
    title: "No Lock-in",
    desc: "Students can stop any time next month if not satisfied.",
    number: "02",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b",
  },
  {
    title: "1 to 1 Interaction",
    desc: "Direct interaction – open and ask questions any time during the class.",
    number: "03",
    image: "https://images.unsplash.com/photo-1607746882042-944635dfe10e",
  },
  {
    title: "Affordable Fees",
    desc: "We understand finances & offer very affordable Advance Pay.",
    number: "04",
    image: "https://images.unsplash.com/photo-1586015559144-278d8e616fac",
  },
  {
    title: "Academic Support",
    desc: "Support in assignments, doubts, and high school prep.",
    number: "05",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1",
  },
  {
    title: "Evening Classes",
    desc: "Students attend classes after school at their own comfort time.",
    number: "06",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
  },
];

export default function UniqueFeatures() {
  return (
    <section className="px-6 py-16 bg-gray-50">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-900">
          Features that make us <span className="text-purple-600">Unique</span>
        </h2>
        <p className="text-gray-600 mt-3 max-w-xl mx-auto">
          Stay informed always. The top choice platform for students seeking help after school.
        </p>
        <button className="mt-5 px-6 py-2 bg-purple-600 text-white text-sm rounded-lg shadow-md hover:bg-purple-700 transition">
          Learn More
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {features.map((item, idx) => (
          <div
            key={idx}
            className="bg-white p-5 rounded-2xl shadow-sm hover:shadow-lg transition duration-300 border border-gray-100"
          >
            <div className="overflow-hidden rounded-lg mb-4 border border-purple-200">
              <img
                src={`${item.image}?w=600&auto=format`}
                alt={item.title}
                className="w-full h-40 object-cover rounded-md bg-gray-100"
              />
            </div>
            <div className="text-purple-600 text-xl font-semibold mb-1">
              {item.number}
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-1">
              {item.title}
            </h3>
            <p className="text-sm text-gray-600 mb-3">{item.desc}</p>
            <a
              href="#"
              className="text-sm text-purple-500 font-medium hover:underline"
            >
              Explore →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
} */

import React from "react";

const features = [
  {
    title: "Power of 10",
    desc: "More personal attention, just like in a high-quality tuition.",
    number: "01",
    image:
      "https://images.unsplash.com/photo-1596495577886-d920f1fb7238?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "No Lock-in",
    desc: "Students can stop any time next month if not satisfied.",
    number: "02",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "1 to 1 Interaction",
    desc: "Direct interaction – open and ask questions any time during the class.",
    number: "03",
    image:
      "https://images.unsplash.com/photo-1607746882042-944635dfe10e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Affordable Fees",
    desc: "We understand finances & offer very affordable Advance Pay.",
    number: "04",
    image:
      "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", // ✅ Working replacement
  },
  {
    title: "Academic Support",
    desc: "Support in assignments, doubts, and high school prep.",
    number: "05",
    image:
      "https://images.unsplash.com/photo-1588072432836-e10032774350?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Evening Classes",
    desc: "Students attend classes after school at their own comfort time.",
    number: "06",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  },
];



export default function UniqueFeatures() {
  return (
    <section className="px-6 py-16 bg-gray-50">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-900">
          Features that make us <span className="text-purple-600">Unique</span>
        </h2>
        <p className="text-gray-600 mt-3 max-w-xl mx-auto">
          Stay informed always. The top choice platform for students seeking
          help after school.
        </p>
        <button className="mt-5 px-6 py-2 bg-purple-600 text-white text-sm rounded-lg shadow-md hover:bg-purple-700 transition">
          Learn More
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {features.map((item, idx) => (
          <div
            key={idx}
            className="bg-white p-5 rounded-2xl shadow-sm hover:shadow-lg transition duration-300 border border-gray-100"
          >
            <div className="overflow-hidden rounded-lg mb-4 border border-purple-200">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-40 object-cover rounded-md bg-gray-100"
              />
            </div>
            <div className="text-purple-600 text-xl font-semibold mb-1">
              {item.number}
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-1">
              {item.title}
            </h3>
            <p className="text-sm text-gray-600 mb-3">{item.desc}</p>
            <a
              href="#"
              className="text-sm text-purple-500 font-medium hover:underline"
            >
              Explore →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

