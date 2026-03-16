"use client";

import React from "react";
import Image from "next/image";

const stats = [
  { value: "79,950+", label: "Meals served", icon: "🍽️" },
  { value: "10K+", label: "Creative experience", icon: "✨" },
  { value: "982+", label: "Events created", icon: "🎉" },
  { value: "481K+", label: "Customer Reviews", icon: "⭐" },
];

const images = [
  "/image/main course.png",
  "/image/Desserts.png",
  "/image/Appetizer.png",
  "/image/Starter.png",
];

export default function Stats() {
  return (
    <section className="relative w-full min-h-[600px] bg-gradient-to-br from-amber-900 via-amber-800 to-orange-900 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-64 h-64 bg-orange-400 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-amber-500 rounded-full blur-3xl" />
      </div>

      <div className="absolute top-8 left-8 w-20 h-20 md:w-28 md:h-28 rounded-full overflow-hidden shadow-2xl border-4 border-white/20 transform hover:scale-110 transition-transform duration-500">
        <Image src={images[0]} alt="Main Course" fill sizes="80px" className="object-cover" />
      </div>

      <div className="absolute top-8 right-8 w-20 h-20 md:w-28 md:h-28 rounded-full overflow-hidden shadow-2xl border-4 border-white/20 transform hover:scale-110 transition-transform duration-500">
        <Image src={images[1]} alt="Desserts" fill sizes="80px" className="object-cover" />
      </div>

      <div className="absolute bottom-8 left-8 w-20 h-20 md:w-28 md:h-28 rounded-full overflow-hidden shadow-2xl border-4 border-white/20 transform hover:scale-110 transition-transform duration-500">
        <Image src={images[2]} alt="Appetizer" fill sizes="80px" className="object-cover" />
      </div>

      <div className="absolute bottom-8 right-8 w-20 h-20 md:w-28 md:h-28 rounded-full overflow-hidden shadow-2xl border-4 border-white/20 transform hover:scale-110 transition-transform duration-500">
        <Image src={images[3]} alt="Starter" fill sizes="80px" className="object-cover" />
      </div>

      <div className="max-w-6xl mx-auto px-4 py-24 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 bg-orange-500/30 rounded-full text-orange-200 text-sm font-medium mb-4">
            Our Achievements
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Discover What Makes Us Special
          </h2>
          <p className="text-orange-100/80 text-lg max-w-2xl mx-auto">
            Serving excellence with every dish, creating memorable experiences for our valued guests
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group bg-white/10 backdrop-blur-sm rounded-3xl p-6 md:p-8 text-center border border-white/10 hover:bg-white/20 hover:border-white/30 transition-all duration-500 hover:-translate-y-2"
            >
              <div className="text-4xl md:text-5xl mb-4">{stat.icon}</div>
              <p className="text-3xl md:text-5xl font-bold text-white mb-2 font-serif">
                {stat.value}
              </p>
              <p className="text-orange-100/90 text-sm md:text-base">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <p className="text-orange-200 font-medium flex items-center justify-center gap-2">
            <span className="w-12 h-[1px] bg-orange-400"></span>
            Captured with love
            <span className="w-12 h-[1px] bg-orange-400"></span>
          </p>
        </div>
      </div>
    </section>
  );
}
