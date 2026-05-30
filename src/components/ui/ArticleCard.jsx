
import React from "react";

export default function ArticleCard({ article }) {
  return (
    <div className="min-w-[300px] max-w-[300px] shrink-0 bg-white rounded-xl shadow-md overflow-hidden mr-4">
      <img
        src={article.image}
        alt={article.title}
        className="w-full h-40 object-cover"
      />
      <div className="p-4">
        <div className="text-xs text-orange-500 font-semibold">{article.author}</div>
        <div className="text-xs text-gray-500 mb-1">{article.date}</div>
        <h3 className="font-semibold text-sm mb-1">{article.title}</h3>
        <p className="text-xs text-gray-600 line-clamp-2">
          {article.description}
        </p>
        <a
          href="#"
          className="text-xs text-purple-600 font-medium mt-2 inline-block hover:underline"
        >
          More →
        </a>
      </div>
    </div>
  );
}
