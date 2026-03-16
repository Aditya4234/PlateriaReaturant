"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Nunito } from "next/font/google";
import { useCart } from "../../context/CartContext";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const nunito = Nunito({ subsets: ["latin"] });

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();

  const handleCheckout = () => {
    alert("Order placed successfully! Thank you for your order.");
    clearCart();
  };

  if (items.length === 0) {
    return (
      <>
        <div style={{ fontFamily: nunito.style.fontFamily }}>
        <Navbar />
        <div className="min-h-screen bg-[#f6efe8] pt-24 px-4">
          <div className="max-w-4xl mx-auto text-center py-20">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Your Cart is Empty</h1>
            <p className="text-gray-600 mb-8">Looks like you haven't added any items yet.</p>
            <Link href="/menu">
              <button className="bg-orange-500 text-white px-8 py-3 rounded-full font-medium hover:bg-orange-600 transition">
                Browse Menu
              </button>
            </Link>
          </div>
        </div>
        <Footer />
        </div>
      </>
    );
  }

  return (
    <>
      <div style={{ fontFamily: nunito.style.fontFamily }}>
      <Navbar />
      <div className="min-h-screen bg-[#f6efe8] pt-24 px-4">
        <div className="max-w-4xl mx-auto py-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Your Cart</h1>
          
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            {items.map((item) => (
              <div key={item.id} className="flex items-center gap-4 p-4 border-b border-gray-100 last:border-0">
                <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                  <Image src={item.image} alt={item.name} fill sizes="80px" className="object-cover" />
                </div>
                
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{item.name}</h3>
                  <p className="text-gray-600">{item.price}</p>
                </div>
                
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition"
                  >
                    -
                  </button>
                  <span className="font-medium w-8 text-center">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition"
                  >
                    +
                  </button>
                </div>
                
                <p className="font-semibold text-gray-900 w-24 text-right">
                  USD {(parseFloat(item.price.replace("USD ", "")) * item.quantity).toFixed(2)}
                </p>
                
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 hover:text-red-700 p-2"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
          
          <div className="mt-8 bg-white rounded-2xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-4">
              <span className="text-gray-600">Subtotal</span>
              <span className="text-xl font-bold">USD {totalPrice}</span>
            </div>
            <div className="flex justify-between items-center mb-6">
              <span className="text-gray-600">Total</span>
              <span className="text-2xl font-bold text-orange-500">USD {totalPrice}</span>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full bg-orange-500 text-white py-4 rounded-full font-semibold hover:bg-orange-600 transition"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
      <Footer />
      </div>
    </>
  );
}
