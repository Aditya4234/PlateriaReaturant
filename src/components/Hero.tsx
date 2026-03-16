"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="w-full min-h-screen bg-[#f6efe8] flex flex-col items-center justify-center py-20 overflow-hidden">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-orange-500 text-sm tracking-widest uppercase mb-6"
      >
       
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-center text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight px-4"
      >
        Where every meal is <br className="hidden sm:block" /> a chef masterpiece
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="text-center text-gray-700 mt-6 max-w-xl"
      >
        We bring you the finest flavors, carefully crafted with the
        freshest ingredients & every meal
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="flex items-center gap-6 mt-8"
      >
        <Link href="/book-table">
          <button className="bg-orange-500 text-white px-7 py-3 rounded-full shadow-lg hover:bg-orange-600 transition hover:scale-105">
            Book a table
          </button>
        </Link>

        <div className="flex items-center gap-2 text-orange-500 font-semibold">
          <span>(4.9/5)</span>
          <span>★★★★★</span>
        </div>
      </motion.div>

      <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 md:mt-20 flex flex-wrap justify-center items-center gap-6 md:gap-16 px-4"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex flex-col items-center"
          >
            <div className="relative w-28 h-40 sm:w-36 sm:h-48 md:w-40 md:h-56 rounded-[40px] sm:rounded-[60px] md:rounded-[80px] overflow-hidden shadow-xl">
              <Image
                src="/image/main course.png" 
                alt="main course"
                fill
                sizes="(max-width: 640px) 112px, (max-width: 768px) 144px, 160px"
                className="object-cover"
                priority
              />
            </div>
            <p className="mt-3 text-sm sm:text-base text-gray-900">Main Course</p>
          </motion.div>

          <span className="hidden sm:block w-2 h-2 bg-orange-500 rounded-full"></span>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex flex-col items-center"
          >
            <div className="relative w-32 h-44 sm:w-40 sm:h-52 md:w-44 md:h-60 rounded-[50px] sm:rounded-[70px] md:rounded-[90px] overflow-hidden shadow-xl">
              <Image
                src="/image/Desserts.png"
                alt="Desserts"
                fill
                sizes="(max-width: 640px) 128px, (max-width: 768px) 160px, 176px"
                className="object-cover"
              />
            </div>
            <p className="mt-3 text-sm sm:text-base text-gray-900">Desserts</p>
          </motion.div>

          <span className="hidden sm:block w-2 h-2 bg-orange-500 rounded-full"></span>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex flex-col items-center"
          >
            <div className="relative w-28 h-40 sm:w-36 sm:h-48 md:w-40 md:h-56 rounded-[40px] sm:rounded-[60px] md:rounded-[80px] overflow-hidden shadow-xl">
              <Image
                src="/image/Appetizer.png"
                alt="Appetizer"
                fill
                sizes="(max-width: 640px) 112px, (max-width: 768px) 144px, 160px"
                className="object-cover"
              />
            </div>
            <p className="mt-3 text-sm sm:text-base text-gray-900">Appetizer</p>
          </motion.div>

          <span className="hidden sm:block w-2 h-2 bg-orange-500 rounded-full"></span>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex flex-col items-center"
          >
            <div className="relative w-32 h-44 sm:w-40 sm:h-52 md:w-44 md:h-60 rounded-[50px] sm:rounded-[70px] md:rounded-[90px] overflow-hidden shadow-xl">
              <Image
                src="/image/Starter.png"
                alt="Starter"
                fill
                sizes="(max-width: 640px) 128px, (max-width: 768px) 160px, 176px"
                className="object-cover"
              />
            </div>
            <p className="mt-3 text-sm sm:text-base text-gray-900">Starter</p>
          </motion.div>

      </motion.div>

    </section>
  );
}
