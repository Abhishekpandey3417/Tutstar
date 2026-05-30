import React from "react";

export default function Hero() {
  return (
    <section className="p-6">
      <div className="flex flex-col md:flex-row gap-6 items-start">
        {/* Dummy hero image */}
        <img
          src="https://picsum.photos/600/400?random=10"
          alt="Hero"
          className="rounded-md w-full md:w-[35%] max-h-[360px] border border-gray-300 shadow-md"
        />

        <div className="flex-1">
          <span className="bg-purple-100 text-purple-600 text-sm px-3 py-1 rounded-full font-medium">
            New · 10 min ago
          </span>

          <h2 className="text-2xl md:text-3xl font-bold mt-3 mb-2 leading-snug">
            Discover the Future of Learning with TutStar
          </h2>

          <p className="text-gray-700 mb-4 text-sm">
            Explore new learning techniques and digital resources designed to
            help you succeed faster. Our team brings the best content right to
            your screen.
          </p>

          <a
            href="#"
            className="text-blue-600 hover:underline text-sm font-medium"
          >
            More →
          </a>
        </div>
      </div>
    </section>
  );
}
