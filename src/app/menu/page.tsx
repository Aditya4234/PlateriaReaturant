"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Poppins } from "next/font/google";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import MenuSection from "../../components/MenuSection";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const poppins = Poppins({ weight: ["400", "500", "600", "700"], subsets: ["latin"] });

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

function AnimatedSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export default function Menu() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  if (!mounted) {
    return null;
  }

  return (
    <>
      <div style={{ fontFamily: poppins.style.fontFamily }}>
      <Navbar />

      {/* Hero Section */}
      <section className="w-full min-h-[70vh] bg-[#f6efe8] flex flex-col items-center justify-center text-center px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
            What we serve
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-6 max-w-2xl mx-auto">
            Explore our menu of delicious dishes
          </p>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
            Indulge in our carefully crafted menu featuring a range of flavorful dishes, from mouthwatering starters
          </p>
          <Link
            href="/book-table"
            className="inline-block px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-full transition-colors duration-300 font-medium"
          >
            Book a table
          </Link>
        </motion.div>
      </section>

      {/* Hero Images */}
      <section className="w-full py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {["/image/Desserts.png", "/image/main course.png", "/image/Starter.png", "/image/Appetizer.png"].map((img, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative h-[200px] md:h-[300px] rounded-2xl overflow-hidden"
              >
                <Image
                  src={img}
                  alt="Menu image"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 50vw, 25vw"
                  priority={index === 0}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sauce Section */}
      <section className="w-full py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="relative h-[300px] md:h-[400px] rounded-2xl overflow-hidden">
                <Image
                  src="/image/chef.png"
                  alt="Our sauces"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              </div>
              <div>
                <p className="text-orange-500 font-medium mb-2">
                  Muzamal hussain - Restaurant owner
                </p>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  Our sauces and spreads are made from perfectly imperfect fruits and vegetables that others discard. Nutritious, delicious, and ready for your table
                </h2>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Menu Section */}
      <MenuSection />

      {/* Reviews Section */}
      <section className="w-full py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">
              Real experiences, real satisfaction
            </h2>
            <p className="text-xl text-center text-gray-600 mb-12">
              Customer reviews that speak for themselves
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="bg-[#f6efe8] p-6 rounded-2xl">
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
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full py-20 px-4 bg-[#f6efe8]">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">
              Your questions, answered
            </h2>
            <p className="text-xl text-center text-gray-600 mb-12">
              Answers to your most common questions
            </p>
          </AnimatedSection>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <AnimatedSection key={index} delay={index * 0.05}>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="border border-gray-200 rounded-lg overflow-hidden bg-white"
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
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      className="px-6 pb-4 text-gray-600"
                    >
                      {index === 0 && "Simply visit our booking page, choose your date, time, and number of guests, and we'll confirm your reservation."}
                      {index === 1 && "Yes, we offer a variety of vegetarian options on our menu."}
                      {index === 2 && "Our sauces are made from perfectly imperfect fruits and vegetables, reducing food waste while delivering fresh flavors."}
                      {index === 3 && "Meet our talented team of chefs on this page - each brings unique expertise to our kitchen."}
                      {index === 4 && "Yes, we can accommodate special dish requests for events. Please contact us to discuss your requirements."}
                      {index === 5 && "Yes, we offer gluten-free options. Please inform your server about any dietary restrictions."}
                    </motion.div>
                  )}
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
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
          </AnimatedSection>
        </div>
      </section>

      <Footer />
      </div>
    </>
  );
}
