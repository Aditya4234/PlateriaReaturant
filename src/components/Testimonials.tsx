"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const reviews = [
  {
    date: "19/01/2025",
    text: "We've made Plateria our go-to spot. Their cozy vibe and flavorful dishes make it unforgettable.",
    image: "/image/Caprese salad.png",
    name: "Aisha Rahman",
  },
  {
    date: "27/02/2025",
    text: "From the first bite to the last sip, everything is crafted with care. Plateria never disappoints.",
    image: "/image/Mushroom soup.png",
    name: "Ravi Shah",
  },
  {
    date: "12/03/2025",
    text: "Every visit to Plateria feels like a special occasion. The presentation and taste are truly unmatched.",
    image: "/image/Creme brulee.png",
    name: "Sarah Mendez",
  },
  {
    date: "05/12/2024",
    text: "What sets Plateria apart is the passion in every plate. The service is just as memorable as the food.",
    image: "/image/Truffle fries.png",
    name: "Luca Romano",
  },
  {
    date: "22/11/2024",
    text: "Fresh ingredients, warm staff, and bold flavors—Plateria checks every box for a perfect meal.",
    image: "/image/Caesar salad.png",
    name: "Emily Chen",
  },
  {
    date: "08/04/2025",
    text: "Plateria delivers a perfect balance of flavor and atmosphere. It's become our favorite dining spot.",
    image: "/image/Classic tiramisu.png",
    name: "Nina Patel",
  },
];

export default function Testimonials() {
  return (
    <section className="w-full py-20 px-4 bg-[#f6efe8]">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center text-4xl font-bold text-gray-900 mb-4"
        >
          Customer reviews that speak for themselves
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center text-gray-700 mb-12"
        >
          Real experiences, real satisfaction
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300"
            >
              <p className="text-gray-700 text-sm mb-4">{review.date}</p>
              <p className="text-gray-700 mb-6">{review.text}</p>
              <div className="flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden">
                  <Image
                    src={review.image}
                    alt={review.name}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <p className="font-semibold text-gray-900">{review.name}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
