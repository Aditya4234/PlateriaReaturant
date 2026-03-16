"use client";

import React from "react";
import Image from "next/image";

const features = [
  {
    icon: "🍃",
    title: "Fresh Ingredients",
    description: "Only the freshest ingredients are used in our dishes daily",
  },
  {
    icon: "🎨",
    title: "Creative Plating",
    description: "Every meal is beautifully plated, showcasing our culinary art",
  },
  {
    icon: "📜",
    title: "Artisan Recipes",
    description: "Each dish is made with our unique, handcrafted artisan recipes",
  },
  {
    icon: "🌱",
    title: "Locally Sourced",
    description: "We work with local farmers to bring the best ingredients",
  },
  {
    icon: "♻️",
    title: "Sustainable Practices",
    description: "We focus on reducing food waste while supporting sustainability",
  },
  {
    icon: "⭐",
    title: "Exceptional Service",
    description: "Delivering personalized service for an unforgettable dining experience",
  },
];

const stats = [
  { number: "25+", label: "Expert Chefs" },
  { number: "500+", label: "Happy Customers" },
  { number: "120+", label: "Menu Items" },
  { number: "10+", label: "Years Experience" },
];

export default function WhyChooseUs() {
  return (
    <section className="w-full bg-[#f6efe8] py-16 sm:py-24 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-orange-200 rounded-full opacity-30 blur-3xl" />
        <div className="absolute bottom-40 right-10 w-48 h-48 bg-amber-200 rounded-full opacity-30 blur-3xl" />

        {/* Heading */}
        <div className="text-center mb-12 sm:mb-20 relative">
          <span className="text-orange-500 font-medium tracking-widest uppercase text-sm">
            Our Advantages
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-gray-900 mt-3 px-2">
            Why Choose Plateria for <br className="hidden md:block" />
            Your Dining Experience
          </h2>
          <p className="text-gray-700 mt-4 max-w-2xl mx-auto text-sm sm:text-base px-4">
            We combine passion, quality, and innovation to deliver an exceptional
            culinary journey that delights every palate.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 sm:gap-y-10 gap-x-8 sm:gap-x-12">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group flex items-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-2xl hover:bg-white hover:shadow-lg transition-all duration-300 cursor-default"
              >
                {/* Icon */}
                <div className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center rounded-full bg-orange-100 text-xl sm:text-2xl group-hover:bg-orange-500 group-hover:text-white transition-all duration-300 shadow-md">
                  {feature.icon}
                </div>

                {/* Text */}
                <div className="flex-1">
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 group-hover:text-orange-500 transition-colors">
                    {feature.title}
                  </h3>

                  <p className="text-gray-700 text-sm mt-1 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Chef Image */}
          <div className="relative group mt-8 lg:mt-0">
            <div className="absolute inset-0 bg-orange-200 rounded-3xl transform rotate-3 group-hover:rotate-6 transition-transform duration-300" />
            <div className="relative w-full h-64 sm:h-80 md:h-96 lg:h-[520px] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/image/chef.png"
                alt="Chef"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                priority
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            {/* Floating Badge */}
            <div className="absolute -bottom-4 sm:-bottom-6 -left-4 sm:-left-6 bg-white rounded-xl sm:rounded-2xl shadow-xl p-3 sm:p-4 flex items-center gap-2 sm:gap-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-orange-100 rounded-full flex items-center justify-center">
                <span className="text-xl sm:text-2xl">👨‍🍳</span>
              </div>
              <div>
                <p className="font-bold text-gray-900 text-sm sm:text-base">Expert Chefs</p>
                <p className="text-xs sm:text-sm text-gray-700">25+ Professionals</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 mt-16 sm:mt-24">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-4 sm:p-8 bg-white rounded-xl sm:rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-orange-500">
                {stat.number}
              </h3>
              <p className="text-gray-700 mt-2 font-medium text-sm sm:text-base">{stat.label}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
