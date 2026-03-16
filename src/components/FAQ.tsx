"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "How can I book a table at Plateria?",
    answer: "Simply visit our booking page, choose your date, time, and number of guests, and we'll confirm your reservation.",
  },
  {
    question: "Are there vegetarian options available on the menu?",
    answer: "Yes, we offer a wide variety of vegetarian dishes. Please check our menu for options.",
  },
  {
    question: "What makes your sauces special?",
    answer: "Our sauces are made from secret family recipes passed down through generations, using only the freshest ingredients.",
  },
  {
    question: "Who are the chefs at Plateria?",
    answer: "Our team consists of award-winning chefs with decades of experience in various cuisines from around the world.",
  },
  {
    question: "Can I request a special dish for an event?",
    answer: "Yes, we offer custom menu options for events and special occasions. Please contact us for more details.",
  },
  {
    question: "Do you offer gluten-free options?",
    answer: "Yes, we have a selection of gluten-free dishes available. Please inform your server about any dietary restrictions.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="w-full py-20 px-4 bg-[#f6efe8]">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-center text-4xl font-bold text-gray-900 mb-4">
          Answers to your most common questions
        </h2>
        <p className="text-center text-gray-700 mb-12">Your questions, answered</p>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="border border-gray-200 rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition"
              >
                <span className="text-lg font-semibold text-gray-900">
                  {faq.question}
                </span>
                <motion.span
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  className="text-orange-500 text-2xl"
                >
                  ↓
                </motion.span>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 text-gray-700">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
