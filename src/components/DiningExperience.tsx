"use client";

import Image from "next/image";
import React from "react";

export default function DiningExperience() {
  return (
    <section className="w-full bg-[#f6efe8] py-24">

      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 lg:grid-cols-2 gap-8 lg:gap-16 items-center">

        {/* Left Image */}
        <div className="relative w-full h-64 sm:h-80 md:h-96 lg:h-[450px] rounded-2xl lg:rounded-3xl overflow-hidden shadow-xl order-2 md:order-1">
          <Image
            src="/image/Dainning.png"
            alt="Dining"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
            priority
          />
        </div>

        {/* Right Content */}
        <div className="space-y-4 sm:space-y-6 order-1 md:order-2">

          <p className="text-sm text-gray-700 tracking-widest uppercase">
            Best Dining Experience
          </p>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
            Best dining experience <br className="hidden sm:block" /> with every dish
          </h2>

          <p className="text-gray-700 max-w-lg text-sm sm:text-base">
            We believe dining is more than just a meal; it's an experience.
            Our chefs create dishes that combine the freshest ingredients.
          </p>

          {/* Location Card */}
          <div className="flex items-center gap-3 sm:gap-4 bg-orange-500 text-white rounded-xl lg:rounded-2xl px-4 sm:px-5 py-3 sm:py-4 w-fit shadow-lg hover:bg-orange-600 transition">

            <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-lg overflow-hidden">
              <Image
                src="/image/image.png"
                alt="dish"
                fill
                sizes="48px"
                className="object-cover"
              />
            </div>

            <div>
              <p className="font-semibold text-sm sm:text-base">Plateria Restaurant, LA</p>
              <p className="text-xs sm:text-sm text-white/80">View on Map</p>
            </div>

          </div>

        </div>

      </div>


      {/* Bottom Features */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-16 sm:mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-16 text-center">

        {/* Feature 1 */}
        <div>
          <h3 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-gray-900">01</h3>
          <h4 className="mt-4 text-lg sm:text-xl font-semibold">Authentic Flavors</h4>
          <p className="text-gray-700 mt-2 text-sm sm:text-base">
            We take pride in offering an array of dishes made with love & quality
          </p>
        </div>

        {/* Feature 2 */}
        <div>
          <h3 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-gray-900">02</h3>
          <h4 className="mt-4 text-lg sm:text-xl font-semibold">Cozy Ambiance</h4>
          <p className="text-gray-700 mt-2 text-sm sm:text-base">
            Our restaurant provides the perfect setting to enjoy your food
          </p>
        </div>

        {/* Feature 3 */}
        <div>
          <h3 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-gray-900">03</h3>
          <h4 className="mt-4 text-lg sm:text-xl font-semibold">Exceptional Service</h4>
          <p className="text-gray-700 mt-2 text-sm sm:text-base">
            Our team is dedicated to making your dining experience smooth
          </p>
        </div>

      </div>

    </section>
  );
}
