"use client";

import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full py-20 px-4 bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6">
          Ready to indulge in a memorable meal?
        </h2>
        <p className="text-gray-700 mb-8 max-w-xl mx-auto text-sm sm:text-base">
          Reserve your table now and enjoy a delightful dining experience with
          exceptional flavors
        </p>
        <Link href="/book-table">
          <button className="bg-orange-500 text-white px-6 py-3 sm:px-8 sm:py-4 rounded-full text-base sm:text-lg font-semibold hover:bg-orange-600 transition shadow-lg">
            Book a table
          </button>
        </Link>

        <div className="mt-16 pt-8 border-t border-gray-800">
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            <Link href="/about" className="hover:text-orange-500">
              About
            </Link>
            <Link href="/menu" className="hover:text-orange-500">
              Menu
            </Link>
            <Link href="/gallery" className="hover:text-orange-500">
              Gallery
            </Link>
            <Link href="/blog" className="hover:text-orange-500">
              Blog
            </Link>
            <Link href="/chef" className="hover:text-orange-500">
              Chef
            </Link>
            <Link href="/contact" className="hover:text-orange-500">
              Contact
            </Link>
            <Link href="/book-table" className="hover:text-orange-500">
              Book a Table
            </Link>
          </div>
          
        </div>
      </div>
    </footer>
  );
}