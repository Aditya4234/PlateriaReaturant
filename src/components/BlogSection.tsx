"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

const blogs = [
  {
    category: "Cooking",
    date: "May 8, 2025",
    title: "The silent hidden power of acid in every dish",
    image: "/image/Creme brulee.png",
    readTime: "5 min read",
  },
  {
    category: "Cooking",
    date: "May 14, 2025",
    title: "From pan to plate: timing is everything",
    image: "/image/Mushroom soup.png",
    readTime: "4 min read",
  },
  {
    category: "Insights",
    date: "May 18, 2025",
    title: "Cooking with color: what your plate is missing",
    image: "/image/Caesar salad.png",
    readTime: "6 min read",
  },
  {
    category: "Tips",
    date: "May 2, 2025",
    title: "The one knife skill that changes everything",
    image: "/image/Truffle fries.png",
    readTime: "3 min read",
  },
];

export default function BlogSection() {
  return (
    <section className="w-full py-24 px-4 bg-gradient-to-b from-[#faf8f5] to-[#f0ebe3]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 bg-orange-100 text-orange-600 rounded-full text-sm font-medium mb-4">
            Latest Stories
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-serif">
            Food Stories & Blogs
          </h2>
          <p className="text-gray-700 text-lg max-w-2xl mx-auto">
            Stay updated with the latest trends in dining, food recipes, and exclusive news from Plateria
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {blogs.map((blog, index) => (
            <Link href="/blog" key={index} className="group">
              <article className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                <div className="relative h-56 w-56 mx-auto overflow-hidden rounded-full border-4 border-white shadow-lg -mt-16 relative z-10">
                  <Image
                    src={blog.image}
                    alt={blog.title}
                    fill
                    sizes="224px"
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="p-6 pt-12">
                  <div className="flex items-center gap-3 text-xs text-gray-700 mb-3">
                    <span>{blog.date}</span>
                    <span className="w-1 h-1 bg-gray-300 rounded-full" />
                    <span>{blog.readTime}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-orange-600 transition-colors duration-300 line-clamp-2">
                    {blog.title}
                  </h3>
                  <div className="mt-4 flex items-center text-orange-600 font-semibold text-sm group-hover:gap-3 gap-2 transition-all duration-300">
                    <span>Read Article</span>
                    <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link href="/blog">
            <button className="group bg-orange-500 text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-orange-600 transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/30 flex items-center gap-2 mx-auto">
              <span>View All Stories</span>
              <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
