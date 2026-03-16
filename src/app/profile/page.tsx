"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Quicksand } from "next/font/google";
import { useAuth } from "../../context/AuthContext";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const quicksand = Quicksand({ subsets: ["latin"] });

interface Order {
  id: string;
  date: string;
  items: string[];
  total: string;
  status: string;
}

export default function Profile() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [activeTab, setActiveTab] = useState("profile");

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login");
    }
    
    const storedOrders = localStorage.getItem("plateria_orders");
    if (storedOrders) {
      setOrders(JSON.parse(storedOrders));
    }
  }, [user, isLoading, router]);

  if (isLoading || !user) {
    return (
      <div className="min-h-screen bg-[#f6efe8] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <>
      <div style={{ fontFamily: quicksand.style.fontFamily }}>
      <Navbar />
      <section className="min-h-screen bg-[#f6efe8] py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">My Account</h1>

          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="flex border-b">
              <button
                onClick={() => setActiveTab("profile")}
                className={`flex-1 py-4 px-6 font-medium transition ${
                  activeTab === "profile"
                    ? "bg-orange-500 text-white"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                Profile
              </button>
              <button
                onClick={() => setActiveTab("orders")}
                className={`flex-1 py-4 px-6 font-medium transition ${
                  activeTab === "orders"
                    ? "bg-orange-500 text-white"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                My Orders
              </button>
            </div>

            <div className="p-6">
              {activeTab === "profile" && (
                <div className="space-y-6">
                  <div className="flex items-center gap-6">
                    <div className="w-20 h-20 bg-orange-500 rounded-full flex items-center justify-center text-white text-3xl font-bold">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">{user.name}</h2>
                      <p className="text-gray-600">{user.email}</p>
                    </div>
                  </div>

                  <div className="border-t pt-6">
                    <h3 className="text-lg font-semibold mb-4">Account Details</h3>
                    <div className="grid gap-4">
                      <div className="flex justify-between py-2 border-b">
                        <span className="text-gray-600">Name</span>
                        <span className="font-medium">{user.name}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b">
                        <span className="text-gray-600">Email</span>
                        <span className="font-medium">{user.email}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b">
                        <span className="text-gray-600">Account ID</span>
                        <span className="font-medium">#{user.id}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "orders" && (
                <div>
                  {orders.length === 0 ? (
                    <div className="text-center py-12">
                      <p className="text-gray-600 text-lg">No orders yet</p>
                      <a href="/menu" className="text-orange-500 hover:underline mt-2 inline-block">
                        Browse Menu
                      </a>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {orders.map((order) => (
                        <div key={order.id} className="border rounded-xl p-4">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <p className="font-semibold">Order #{order.id}</p>
                              <p className="text-sm text-gray-600">{order.date}</p>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-sm ${
                              order.status === "Delivered" ? "bg-green-100 text-green-700" :
                              order.status === "Processing" ? "bg-blue-100 text-blue-700" :
                              "bg-yellow-100 text-yellow-700"
                            }`}>
                              {order.status}
                            </span>
                          </div>
                          <div className="border-t pt-3">
                            <p className="text-sm text-gray-600 mb-2">
                              {order.items.join(", ")}
                            </p>
                            <p className="font-bold text-lg">Total: {order.total}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
      <Footer />
      </div>
    </>
  );
}
