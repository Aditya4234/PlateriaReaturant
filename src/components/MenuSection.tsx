"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const categories = ["Full Menu", "Courses", "Desserts", "Starters", "Appetizers"];

const menuItems = [
  { name: "Mashed potatoes", price: "USD 10.00", image: "/image/Mashed potatoes.png", category: "Courses" },
  { name: "Truffle fries", price: "USD 42.00", image: "/image/Truffle fries.png", category: "Courses" },
  { name: "Caesar salad", price: "USD 30.00", image: "/image/Caesar salad.png", category: "Courses" },
  { name: "Mushroom soup", price: "USD 70.00", image: "/image/Mushroom soup.png", category: "Courses" },
  { name: "Crème brûlée", price: "USD 120.00", image: "/image/Creme brulee.png", category: "Desserts" },
  { name: "NY cheesecake", price: "USD 60.00", image: "/image/NY  cheesecake.png", category: "Desserts" },
  { name: "Molten lava cake", price: "USD 80.00", image: "/image/Molten lava cake.png", category: "Desserts" },
  { name: "Classic tiramisu", price: "USD 27.00", image: "/image/Classic tiramisu.png", category: "Desserts" },
  { name: "Cheese crostini", price: "USD 18.00", image: "/image/Cheese crostini.png", category: "Starters" },
  { name: "Chilled gazpacho", price: "USD 40.00", image: "/image/Chilled gazpacho.png", category: "Starters" },
  { name: "Smoked salmon", price: "USD 50.00", image: "/image/Smoked salmon.png", category: "Starters" },
  { name: "Caprese salad", price: "USD 70.00", image: "/image/Caprese salad.png", category: "Starters" },
  { name: "Bruschetta", price: "USD 15.00", image: "/image/Bruschetta trio.png", category: "Appetizers" },
  { name: "Spring rolls", price: "USD 20.00", image: "/image/Spicy chicken wing.png", category: "Appetizers" },
  { name: "Garlic bread", price: "USD 12.00", image: "/image/Starter.png", category: "Appetizers" },
  { name: "Stuffed mushrooms", price: "USD 25.00", image: "/image/Stuffed mushrooms.png", category: "Appetizers" },
];

const getItemSlug = (name: string) => name.toLowerCase().replace(/ /g, "-");

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("Full Menu");

  const filteredItems =
    activeCategory === "Full Menu"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  return (
    <section className="w-full py-20 px-4 bg-[#f6efe8]">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 px-2"
        >
          Discover the perfect meal for every taste
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mt-8 mb-14"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition ${
                activeCategory === category
                  ? "bg-orange-500 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-orange-500 hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-10">
          {filteredItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="text-center"
            >
              <Link href={`/menu/${getItemSlug(item.name)}`}>
                <div className="relative w-28 h-28 sm:w-32 sm:h-32 md:w-40 md:h-40 mx-auto rounded-full overflow-hidden shadow-lg cursor-pointer group">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 640px) 112px, (max-width: 768px) 128px, 160px"
                    className="object-cover group-hover:scale-110 transition duration-300"
                  />
                </div>
              </Link>

              <h3 className="mt-4 text-lg font-semibold text-gray-900">
                {item.name}
              </h3>

              <p className="text-gray-700 text-sm mt-1">
                {item.price}
              </p>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}
