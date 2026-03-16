"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

const hours = [
  { day: "Monday", time: "Closed" },
  { day: "Tuesday", time: "11 AM - 10 PM" },
  { day: "Wednesday", time: "10 AM - 08 PM" },
  { day: "Thursday", time: "10 AM - 11 PM" },
  { day: "Friday", time: "Closed" },
  { day: "Saturday", time: "11 AM - 10 PM" },
  { day: "Sunday", time: "12 PM - 9 PM" },
];

export default function OpeningHours() {
  return (
    <section className="relative w-full py-20 px-4">
      <div className="absolute inset-0">
        <Image
          src="/image/background.png"
          alt="Restaurant Background"
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>
      
      <div className="relative max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="text-white text-center md:text-left">
            <h2 className="text-4xl font-bold mb-4">Visit Us Today</h2>
            <p className="text-white/80 text-lg max-w-md">
              Experience the finest dining at Plateria. We're open throughout the week to serve you.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Opening Hours
            </h3>

            <div className="space-y-3">
              {hours.map((item, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0"
                >
                  <span className="font-semibold text-gray-900">{item.day}</span>
                  <span className={`font-medium ${item.time === "Closed" ? "text-red-500" : "text-green-600"}`}>
                    {item.time}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t">
              <Link href="/book-table">
                <button className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition">
                  Book a Table
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
