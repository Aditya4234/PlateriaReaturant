"use client";

import React from "react";
import Link from "next/link";

const steps = [
  {
    number: "01",
    title: "Select your date & time",
    description:
      "Choose the date that works best for your dining experience and let us know when you'll be joining us",
  },
  {
    number: "02",
    title: "Confirm your reservation",
    description:
      "Provide your name, contact info, and number of guests to help us prepare for your arrival",
  },
  {
    number: "03",
    title: "Confirmation & preparation",
    description:
      "Review all your details carefully and confirm your booking with us for a seamless dining experience",
  },
];

export default function Reservation() {
  return (
    <section className="w-full py-16 sm:py-20 px-4 bg-[#f6efe8]">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 px-2">
          Reserve your table with just a few clicks
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mt-8 sm:mt-12">
          {steps.map((step, index) => (
            <div key={index} className="text-center p-4 sm:p-8">
              <p className="text-4xl sm:text-5xl font-bold text-orange-500 mb-3 sm:mb-4">
                {step.number}
              </p>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">
                {step.title}
              </h3>
              <p className="text-gray-700 text-sm sm:text-base">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-8 sm:mt-12">
          <Link href="/book-table">
            <button className="bg-orange-500 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg font-semibold hover:bg-orange-600 transition shadow-lg">
              Book a table
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}