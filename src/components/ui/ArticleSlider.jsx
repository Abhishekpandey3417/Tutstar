
import React, { useRef } from "react";
import ArticleCard from "./ArticleCard";

// Dummy article data with online images
const articles = [
  {
    image: "https://picsum.photos/300/200?random=1",
    author: "John Doe",
    date: "Aug 8, 2025",
    title: "Republic Day Celebration",
    description:
      "This day provide the feeling of brotherhood and ideas of liberty among the student and faculty.",
  },
  {
    image: "https://picsum.photos/300/200?random=2",
    author: "Jane Smith",
    date: "Aug 7, 2025",
    title: "Tech-Fest",
    description:
      "It provide students to grown on their own skill and feeling of excitement through various level.",
  },
  {
    image: "https://picsum.photos/300/200?random=3",
    author: "Aman Pandey",
    date: "Aug 6, 2025",
    title: "Sports and Gaming",
    description: "Make your dreams and hobbies to be colourful by participating in various tournament.",
  },
  {
    image: "https://picsum.photos/300/200?random=4",
    author: "Sarah Lee",
    date: "Aug 5, 2025",
    title: "Cultural Activities",
    description: "A beginner-friendly environment to show interest by showing our talents and your passionate jobs.",
  },
];

export default function ArticleSlider() {
  const scrollRef = useRef();

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -320, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 320, behavior: "smooth" });
  };

  return (
    <section className="p-6">
      {/* Header with arrows */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-2xl font-bold">Our Recent Articles</h2>
          <p className="text-sm text-gray-500">Stay informed always</p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={scrollLeft}
            className="bg-white shadow-md p-2 rounded-full hover:bg-gray-100"
          >
            ←
          </button>
          <button
            onClick={scrollRight}
            className="bg-white shadow-md p-2 rounded-full hover:bg-gray-100"
          >
            →
          </button>
        </div>
      </div>

      {/* Article cards scroll container */}
      <div
        ref={scrollRef}
        className="flex overflow-x-auto space-x-4 scroll-smooth no-scrollbar"
      >
        {articles.map((article, index) => (
          <ArticleCard key={index} article={article} />
        ))}
      </div>
    </section>
  
  );
}
