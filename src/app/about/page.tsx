"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Lora } from "next/font/google";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { motion, useInView } from "framer-motion";

const lora = Lora({ subsets: ["latin"] });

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

const chefs = [
  { name: "Hiroshi Tanaka", role: "Umami Specialist", image: "/image/chef.png" },
  { name: "Luca Moretti", role: "Italian Cuisine", image: "/image/chef2.png" },
  { name: "Camille Laurent", role: "Dessert Chef", image: "/image/chef3.png" },
  { name: "Alejandro Cruz", role: "Latin Grill Master", image: "/image/chef4.png" },
  { name: "Mei Lin", role: "Pan-Asian Cuisine", image: "/image/chef5.png" },
  { name: "Olivia Bennett", role: "Head Chef", image: "/image/chef6.png" },
];

const events = [
  { name: "Weddings", image: "/image/chef6.png", number: "01" },
  { name: "Birthday Parties", image: "/image/chef7.png", number: "02" },
  { name: "Corporate Events", image: "/image/Product Launches.png", number: "03" },
  { name: "Anniversaries", image: "/image/Anniversaries.png", number: "04" },
  { name: "Private Dinners", image: "/image/Private Dinners.png", number: "05" },
  { name: "Product Launches", image: "/image/Product Launches.png", number: "06" },
  { name: "Holiday Celebrations", image: "/image/Holiday Celebrations.png", number: "07" },
  { name: "Fundraising", image: "/image/Fundraising.png", number: "08" },
];

const faqs = [
  "How can I book a table at Plateria?",
  "Are there vegetarian options available on the menu?",
  "What makes your sauces special?",
  "Who are the chefs at Plateria?",
  "Can I request a special dish for an event?",
  "Do you offer gluten-free options?",
];

function Counter({ number, title }: { number: number; title: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    
    let start = 0;
    const duration = 2000;
    const stepTime = 20;
    const step = Math.ceil(number / (duration / stepTime));

    const timer = setInterval(() => {
      start += step;
      if (start >= number) {
        setCount(number);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, number]);

  return (
    <div ref={ref}>
      <h2 className="text-4xl font-bold">{count}+</h2>
      <p className="mt-2 text-lg text-gray-600">{title}</p>
    </div>
  );
}

export default function About() {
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
      <div style={{ fontFamily: lora.style.fontFamily }}>
      <Navbar />

      {/* Hero Section */}
      <section className="w-full min-h-[80vh] bg-[#f6efe8] flex flex-col items-center justify-center text-center px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
            What we stand for
          </h1>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-6">
            Discover the passion behind our restaurant
          </h2>
          <Link
            href="/menu"
            className="inline-block mt-4 px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-full transition-colors duration-300 font-medium"
          >
            View Menu
          </Link>
        </motion.div>
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {["/image/chef.png", "/image/chef2.png", "/image/chef3.png", "/image/chef4.png"].map((img, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative h-[150px] md:h-[200px] rounded-xl overflow-hidden"
              >
                <Image
                  src={img}
                  alt="Gallery image"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      
      {/* Our Journey Section */}
      <section className="w-full py-20 px-4 bg-[#f6efe8]">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">
              Our Journey of Passion
            </h2>
            <h3 className="text-2xl md:text-3xl font-semibold text-center text-gray-800 mb-8">
              Where flavor meets passion on every plate
            </h3>
            <p className="text-lg text-gray-600 text-center max-w-2xl mx-auto mb-12">
              Dining is not just a meal; it's an experience. We've always been dedicated to combining global flavors with fresh
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center p-6">
                <h4 className="text-6xl font-bold text-orange-500 mb-4">01</h4>
                <h5 className="text-xl font-bold text-gray-900 mb-2">Global Flavors</h5>
                <p className="text-gray-600">Our chefs combine global flavors with the freshest local ingredients</p>
              </div>
              <div className="text-center p-6">
                <h4 className="text-6xl font-bold text-orange-500 mb-4">02</h4>
                <h5 className="text-xl font-bold text-gray-900 mb-2">Ambiance</h5>
                <p className="text-gray-600">We reduce food waste by using imperfect fruits & vegetables</p>
              </div>
              <div className="text-center p-6">
                <h4 className="text-6xl font-bold text-orange-500 mb-4">03</h4>
                <h5 className="text-xl font-bold text-gray-900 mb-2">Passion</h5>
                <p className="text-gray-600">Every dish is crafted with love and attention to details</p>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.4}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center mt-16">
              <div className="relative h-[300px] md:h-[400px] rounded-2xl overflow-hidden order-2 md:order-1">
                <Image
                  src="/image/chef5.png"
                  alt="Our kitchen"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="order-1 md:order-2">
                <h4 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h4>
                <p className="text-gray-600 leading-relaxed">
                  We believe in using perfectly imperfect fruits and vegetables to create our sauces and spreads while reducing food waste and delivering fresh flavors to your table.
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Counter Section */}
      <section className="w-full py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <Counter number={10} title="Years Global Flavors" />
          <Counter number={25} title="Ambiance" />
          <Counter number={50} title="Passion for Cooking" />
        </div>
      </section>

      {/* Special Events Section */}
      <section className="w-full py-20 px-4 bg-[#f6efe8]">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">
              Let us handle you
            </h2>
            <h3 className="text-2xl md:text-3xl font-semibold text-center text-gray-800 mb-12">
              Ready to cater for your all special events
            </h3>
          </AnimatedSection>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {events.map((event, index) => (
              <AnimatedSection key={index} delay={index * 0.05}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="relative h-[200px] md:h-[250px] rounded-xl overflow-hidden group"
                >
                  <Image
                    src={event.image}
                    alt={event.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <p className="text-orange-500 font-bold text-sm">{event.number}</p>
                    <p className="text-white font-medium">{event.name}</p>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Meet the Chefs Section */}
      <section className="w-full py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">
              Passionate creators
            </h2>
            <h3 className="text-2xl md:text-3xl font-semibold text-center text-gray-600 mb-12">
              Meet the chefs behind our culinary creations
            </h3>
          </AnimatedSection>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {chefs.map((chef, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className="text-center"
                >
                  <div className="relative h-[150px] md:h-[200px] rounded-2xl overflow-hidden mb-4">
                    <Image
                      src={chef.image}
                      alt={chef.name}
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 50vw, 33vw"
                    />
                  </div>
                  <h4 className="font-bold text-gray-900">{chef.name}</h4>
                  <p className="text-orange-500 text-sm">{chef.role}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/menu"
              className="inline-block px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-full transition-colors duration-300 font-medium"
            >
              View menu
            </Link>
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
