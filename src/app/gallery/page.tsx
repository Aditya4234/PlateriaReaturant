"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Raleway } from "next/font/google";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const raleway = Raleway({ subsets: ["latin"] });



const restaurantImages = [
  { src: "/image/Clean%20&%20hygienic%20kitchen%20view.png", alt: "Famous visit to restaurant" },
  { src: "/image/Always%20server%20with%20love.png", alt: "Famous visit to restaurant" },
  { src: "/image/Famous%20visit%20to%20restaurant.png", alt: "Famous visit to restaurant" },
];

const galleryImages = [
  { src: "/image/guest.png" },
  { src: "/image/guest1.png" },
  { src: "/image/guest2.png" },
  { src: "/image/guest3.png" },
  { src: "/image/guest4.png" },
  { src: "/image/guest5.png" },
  { src: "/image/guest6.png" },
  { src: "/image/guest7.png" },
  { src: "/image/guest8.png" },
  
];

const faqs = [
  "How can I book a table at Plateria?",
  "Are there vegetarian options available on the menu?",
  "What makes your sauces special?",
  "Who are the chefs at Plateria?",
  "Can I request a special dish for an event?",
  "Do you offer gluten-free options?",
];

export default function GalleryPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <>
      <div style={{ fontFamily: raleway.style.fontFamily }}>
      <Navbar />

      {/* Hero Section */}
      <section className="w-full py-20 px-4 bg-[#f6efe8]">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Visual stories behind moments
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-6">
            Discover the beauty of our food creations
          </p>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Take a look at our gallery, showcasing the art and passion that go into every dish at Plateria restaurant
          </p>
        </div>
      </section>
      {/* Restaurant Section */}
      <section className="w-full py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {restaurantImages.map((img, index) => (
              <div key={index} className="relative h-[300px] md:h-[400px] rounded-2xl overflow-hidden">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                  <p className="text-white font-medium">{img.alt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* More Gallery Section */}
      <section className="w-full py-16 px-4 bg-[#f6efe8]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">
            Other moments captured with ❤️
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImages.map((img, index) => (
              <div key={index} className="relative h-[200px] md:h-[250px] rounded-xl overflow-hidden">
                <Image
                  src={img.src}
                  alt={`Gallery image ${index + 1}`}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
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
