"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useParams } from "next/navigation";
import { Poppins } from "next/font/google";
import { useCart } from "../../../context/CartContext";

const poppins = Poppins({ weight: ["400", "500", "600", "700"], subsets: ["latin"] });

const menuItems = [
  { name: "Mashed potatoes", price: "USD 10.00", image: "/image/Mashed potatoes.png", category: "Courses", description: "Creamy mashed potatoes made with butter and herbs." },
  { name: "Truffle fries", price: "USD 42.00", image: "/image/Truffle fries.png", category: "Courses", description: "Crispy fries topped with truffle oil and parmesan." },
  { name: "Caesar salad", price: "USD 30.00", image: "/image/Caesar salad.png", category: "Courses", description: "Fresh romaine lettuce with Caesar dressing and croutons." },
  { name: "Mushroom soup", price: "USD 70.00", image: "/image/Mushroom soup.png", category: "Courses", description: "Rich and creamy mushroom soup with fresh herbs." },
  { name: "Crème brûlée", price: "USD 120.00", image: "/image/Creme brulee.png", category: "Desserts", description: "Classic French dessert with caramelized sugar top." },
  { name: "NY cheesecake", price: "USD 60.00", image: "/image/NY  cheesecake.png", category: "Desserts", description: "New York style creamy cheesecake." },
  { name: "Molten lava cake", price: "USD 80.00", image: "/image/Molten lava cake.png", category: "Desserts", description: "Chocolate cake with a gooey molten center." },
  { name: "Classic tiramisu", price: "USD 27.00", image: "/image/Classic tiramisu.png", category: "Desserts", description: "Italian coffee-flavored layered dessert." },
  { name: "Cheese crostini", price: "USD 18.00", image: "/image/Cheese crostini.png", category: "Starters", description: "Crispy bread topped with melted cheese." },
  { name: "Chilled gazpacho", price: "USD 40.00", image: "/image/Chilled gazpacho.png", category: "Starters", description: "Refreshing cold tomato soup." },
  { name: "Smoked salmon", price: "USD 50.00", image: "/image/Smoked salmon.png", category: "Starters", description: "Premium smoked salmon with lemon." },
  { name: "Caprese salad", price: "USD 70.00", image: "/image/Caprese salad.png", category: "Starters", description: "Fresh tomatoes, mozzarella, and basil." },
  { name: "Bruschetta", price: "USD 15.00", image: "/image/Bruschetta trio.png", category: "Appetizers", description: "Toasted bread with tomato and basil topping." },
  { name: "Spring rolls", price: "USD 20.00", image: "/image/Spicy chicken wing.png", category: "Appetizers", description: "Crispy spring rolls with dipping sauce." },
  { name: "Garlic bread", price: "USD 12.00", image: "/image/Starter.png", category: "Appetizers", description: "Toasted bread with garlic butter." },
  { name: "Stuffed mushrooms", price: "USD 25.00", image: "/image/Stuffed mushrooms.png", category: "Appetizers", description: "Mushrooms stuffed with cheese and herbs." },
];

export default function MenuItemPage() {
  const params = useParams();
  const itemName = params?.name as string;
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const item = menuItems.find(
    (i) => i.name.toLowerCase().replace(/ /g, "-") === itemName
  );

  const handleAddToCart = () => {
    if (item) {
      addToCart({
        id: item.name.toLowerCase().replace(/ /g, "-"),
        name: item.name,
        price: item.price,
        image: item.image,
      });
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    }
  };

  if (!item) {
    return (
      <div style={{ fontFamily: poppins.style.fontFamily }} className="min-h-screen flex items-center justify-center bg-[#f6efe8]">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Item not found</h1>
          <a href="/menu" className="text-orange-500 hover:underline mt-4 inline-block">
            Back to Menu
          </a>
        </div>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: poppins.style.fontFamily }} className="min-h-screen bg-[#f6efe8] py-20 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="md:flex">
          <div className="md:w-1/2 relative h-80 md:h-auto">
            <Image
              src={item.image}
              alt={item.name}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="md:w-1/2 p-8 flex flex-col justify-center">
            <span className="text-orange-500 font-medium text-sm uppercase tracking-wide">
              {item.category}
            </span>
            <h1 className="text-3xl font-bold text-gray-900 mt-2 mb-4">
              {item.name}
            </h1>
            <p className="text-gray-600 mb-6">
              {item.description}
            </p>
            <p className="text-2xl font-bold text-gray-900">
              {item.price}
            </p>
            <button
              onClick={handleAddToCart}
              className={`mt-8 px-6 py-3 rounded-full font-medium transition ${
                added
                  ? "bg-green-500 text-white"
                  : "bg-orange-500 text-white hover:bg-orange-600"
              }`}
            >
              {added ? "Added to Cart!" : "Add to Cart"}
            </button>
            <a
              href="/menu"
              className="mt-4 inline-block text-orange-500 hover:underline"
            >
              Back to Menu
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
