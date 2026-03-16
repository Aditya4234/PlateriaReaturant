"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const images = [
  { src: "/image/main course.png", name: "Main Course" },
  { src: "/image/Desserts.png", name: "Desserts" },
  { src: "/image/Appetizer.png", name: "Appetizer" },
  { src: "/image/Starter.png", name: "Starter" },
  { src: "/image/Caprese salad.png", name: "Salad" },
  { src: "/image/Smoked salmon.png", name: "Seafood" },
  { src: "/image/Chilled gazpacho.png", name: "Soup" },
  { src: "/image/Cheese crostini.png", name: "Cheese" },
];

export default function Gallery() {
  return (
    <section className="w-full py-24 px-4 bg-[#f6efe8] relative overflow-hidden">

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 bg-orange-100 text-orange-600 rounded-full text-sm font-medium mb-4">
            Our Portfolio
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Glimpse of Our Creation
          </h2>
          <p className="text-gray-700 text-lg max-w-2xl mx-auto">
            Take a look at our beautifully crafted memories that showcase the passion and dedication in every dish
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {images.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="group cursor-pointer"
            >
              <div className="relative w-32 h-32 md:w-40 md:h-40 mx-auto rounded-full overflow-hidden border-4 border-white shadow-2xl group-hover:border-orange-500 transition-all duration-500">
                <Image
                  src={item.src}
                  alt={item.name}
                  fill
                  sizes="(max-width: 768px) 128px, 160px"
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="text-center mt-4">
                <p className="text-gray-900 font-medium group-hover:text-orange-500 transition-colors">
                  {item.name}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-16"
        >
          <Link href="/gallery">
            <button className="group bg-orange-500 text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-orange-600 transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/30 flex items-center gap-2 mx-auto">
              <span>View All Creations</span>
              <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
