"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Merriweather } from "next/font/google";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const merriweather = Merriweather({ weight: ["300", "400", "700", "900"], subsets: ["latin"] });

const chefs = [
  {
    name: "Hiroshi Tanaka",
    role: "Umami Specialist",
    image: "/image/chef.png",
  },
  {
    name: "Luca Moretti",
    role: "Italian Cuisine",
    image: "/image/chef2.png",
  },
  {
    name: "Camille Laurent",
    role: "Dessert Chef",
    image: "/image/chef3.png",
  },
  {
    name: "Alejandro Cruz",
    role: "Latin Grill Master",
    image: "/image/chef4.png",
  },
  {
    name: "Mei Lin",
    role: "Pan-Asian Cuisine",
    image: "/image/chef5.png",
  },
  {
    name: "Olivia Bennett",
    role: "Head Chef",
    image: "/image/chef6.png",
  },
];

const reviews = [
  {
    date: "19/01/2025",
    text: "We've made Plateria our go-to spot. Their cozy vibe and flavorful dishes make it unforgettable.",
    name: "Aisha Rahman",
    image: "/image/guest1.png",
  },
  {
    date: "27/02/2025",
    text: "From the first bite to the last sip, everything is crafted with care. Plateria never disappoints.",
    name: "Ravi Shah",
    image: "/image/guest2.png",
  },
  {
    date: "12/03/2025",
    text: "Every visit to Plateria feels like a special occasion. The presentation and taste are truly unmatched.",
    name: "Sarah Mendez",
    image: "/image/guest3.png",
  },
  {
    date: "05/12/2024",
    text: "What sets Plateria apart is the passion in every plate. The service is just as memorable as the food.",
    name: "Luca Romano",
    image: "/image/guest4.png",
  },
  {
    date: "22/11/2024",
    text: "Fresh ingredients, warm staff, and bold flavors—Plateria checks every box for a perfect meal.",
    name: "Emily Chen",
    image: "/image/guest5.png",
  },
  {
    date: "08/04/2025",
    text: "Plateria delivers a perfect balance of flavor and atmosphere. It's become our favorite dining spot.",
    name: "Nina Patel",
    image: "/image/guest6.png",
  },
];

const faqs = [
  "How can I book a table at Plateria?",
  "Are there vegetarian options available on the menu?",
  "What makes your sauces special?",
  "Who are the chefs at Plateria?",
  "Can I request a special dish for an event?",
  "Do you offer gluten-free options?",
];

export default function Chef() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <>
      <div style={{ fontFamily: merriweather.style.fontFamily }}>
      <Navbar />

      {/* Hero Section */}
      <section className="w-full min-h-[80vh] bg-[#f6efe8] flex flex-col items-center justify-center text-center px-4 py-20">
        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-4">
          Meet the experts
        </h1>
        <p className="text-xl md:text-2xl text-gray-700 max-w-2xl mb-8">
          Get to know the people that creates magic
        </p>
        <p className="text-lg text-gray-600 max-w-3xl mb-10">
          Come experience a world of rich flavors, cozy ambiance, and dishes crafted with love. From sizzling grills
        </p>
        <Link
          href="/menu"
          className="px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-full transition-colors duration-300 font-medium"
        >
          View Menu
        </Link>
      </section>

      {/* Hero Image */}
      <section className="w-full h-[50vh] md:h-[70vh] relative">
        <Image
          src="/image/chef.png"
          alt="Chef"
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
      </section>

      {/* Chef Section */}
      <section className="w-full py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-4">
            Passionate creators
          </h2>
          <p className="text-xl text-center text-gray-600 mb-12">
            Meet the chefs behind our culinary creations
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {chefs.map((chef, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="relative h-[400px] rounded-2xl overflow-hidden mb-4">
                  <Image
                    src={chef.image}
                    alt={chef.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900">{chef.name}</h3>
                <p className="text-orange-500 font-medium">{chef.role}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col md:flex-row justify-center gap-4 mt-12">
            <Link
              href="/book-table"
              className="px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-full transition-colors duration-300 text-center font-medium"
            >
              Book a table
            </Link>
            <Link
              href="/book-table"
              className="px-8 py-3 border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white rounded-full transition-colors duration-300 text-center font-medium"
            >
              Book a table
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="w-full py-20 px-4 bg-[#f6efe8]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">
            Real experiences, real satisfaction
          </h2>
          <p className="text-xl text-center text-gray-600 mb-12">
            Customer reviews that speak for themselves
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl">
                <p className="text-sm text-gray-500 mb-4">{review.date}</p>
                <p className="text-gray-700 mb-6">{review.text}</p>
                <div className="flex items-center gap-3">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden">
                    <Image
                      src={review.image}
                      alt={review.name}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>
                  <p className="font-medium text-gray-900">{review.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">
            Your questions, answered
          </h2>
          <p className="text-xl text-center text-gray-600 mb-12">
            Answers to your most common questions
          </p>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-4 text-left flex justify-between items-center bg-white hover:bg-gray-50 transition-colors"
                >
                  <span className="font-medium text-gray-900">{faq}</span>
                  <span className="text-orange-500 text-2xl">
                    {openFaq === index ? "−" : "+"}
                  </span>
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-4 text-gray-600">
                    {index === 0 && "Simply visit our booking page, choose your date, time, and number of guests, and we'll confirm your reservation."}
                    {index === 1 && "Yes, we offer a variety of vegetarian options on our menu."}
                    {index === 2 && "Our sauces are made from perfectly imperfect fruits and vegetables, reducing food waste while delivering fresh flavors."}
                    {index === 3 && "Meet our talented team of chefs on this page - each brings unique expertise to our kitchen."}
                    {index === 4 && "Yes, we can accommodate special dish requests for events. Please contact us to discuss your requirements."}
                    {index === 5 && "Yes, we offer gluten-free options. Please inform your server about any dietary restrictions."}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-20 px-4 bg-[#f6efe8]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Reserve your spot today
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Ready to indulge in a memorable meal? Reserve your table now and enjoy a delightful dining experience with exceptional flavors
          </p>
          <div className="flex items-center justify-center gap-2 mb-8">
            <span className="text-yellow-500 text-xl">★</span>
            <span className="font-medium text-gray-900">4.9/5</span>
          </div>
          <Link
            href="/book-table"
            className="inline-block px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-full transition-colors duration-300 font-medium"
          >
            Book a table
          </Link>
        </div>
      </section>

      <Footer />
      </div>
    </>
  );
}
