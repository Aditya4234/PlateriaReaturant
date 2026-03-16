"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout, isLoading } = useAuth();
  const { totalItems } = useCart();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/menu", label: "Menu" },
    { href: "/gallery", label: "Gallery" },
    { href: "/blog", label: "Blog" },
    { href: "/chef", label: "Chef" },
    { href: "/contact", label: "Contact" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const handleLogout = () => {
    logout();
    setShowDropdown(false);
    router.push("/");
  };

  return (
    <header className="w-full bg-white text-black shadow-md fixed top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <Link href="/" className="text-2xl font-bold text-orange-500">
          Plateria
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition ${
                isActive(link.href) ? "text-orange-500" : "text-gray-800 hover:text-orange-500"
              }`}
            >
              {link.label}
            </Link>
          ))}
          
          {isLoading ? (
            <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
          ) : user ? (
            <div className="flex items-center gap-4">
              <Link href="/cart" aria-label="Shopping cart" className="relative p-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-800 hover:text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-medium">
                    {totalItems}
                  </span>
                )}
              </Link>
              <div className="relative">
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center gap-2 text-sm font-medium text-gray-800 hover:text-orange-500 transition"
              >
                <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white font-semibold">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span>{user.name}</span>
              </button>
              
              {showDropdown && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-50">
                  <Link
                    href="/profile"
                    onClick={() => setShowDropdown(false)}
                    className="block px-4 py-2 text-gray-800 hover:bg-orange-50 hover:text-orange-500"
                  >
                    My Profile
                  </Link>
                  <Link
                    href="/my-orders"
                    onClick={() => setShowDropdown(false)}
                    className="block px-4 py-2 text-gray-800 hover:bg-orange-50 hover:text-orange-500"
                  >
                    My Orders
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50"
                  >
                    Logout
                  </button>
                </div>
              )}
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <Link href="/cart" aria-label="Shopping cart" className="relative p-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-800 hover:text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-medium">
                    {totalItems}
                  </span>
                )}
              </Link>
              <Link href="/login">
                <button className="bg-orange-500 text-white px-5 py-2.5 rounded-lg hover:bg-orange-600 transition font-medium">
                  Login
                </button>
              </Link>
            </div>
          )}
        </nav>

        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <span className={`w-6 h-0.5 bg-gray-900 transition ${isOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`w-6 h-0.5 bg-gray-900 transition ${isOpen ? "opacity-0" : ""}`} />
          <span className={`w-6 h-0.5 bg-gray-900 transition ${isOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      <div className={`md:hidden bg-white shadow-lg transition-all duration-300 ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0 overflow-hidden"}`}>
        <nav className="flex flex-col px-6 py-4 gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`text-base font-medium py-2 border-b border-gray-100 ${
                isActive(link.href) ? "text-orange-500" : "text-gray-800"
              }`}
            >
              {link.label}
            </Link>
          ))}
          
          {isLoading ? (
            <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
          ) : user ? (
            <>
              <Link href="/profile" onClick={() => setIsOpen(false)} className="text-base font-medium py-2 border-b border-gray-100">
                My Profile
              </Link>
              <Link href="/my-orders" onClick={() => setIsOpen(false)} className="text-base font-medium py-2 border-b border-gray-100">
                My Orders
              </Link>
              <button onClick={() => { handleLogout(); setIsOpen(false); }} className="text-red-600 font-medium py-2 text-left">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/cart" onClick={() => setIsOpen(false)} className="text-base font-medium py-2 border-b border-gray-100 flex items-center gap-2">
                <span>Cart</span>
                {totalItems > 0 && (
                  <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full">
                    {totalItems}
                  </span>
                )}
              </Link>
              <Link href="/login" onClick={() => setIsOpen(false)}>
                <button className="bg-orange-500 text-white px-5 py-3 rounded-lg hover:bg-orange-600 transition font-medium w-full mt-2">
                  Login
                </button>
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
