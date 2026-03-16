import Image from "next/image";
import { Open_Sans } from "next/font/google";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const openSans = Open_Sans({ subsets: ["latin"] });

const blogPosts = [
  {
    id: 1,
    title: "The Art of Italian Cooking",
    excerpt: "Discover the secrets behind authentic Italian cuisine...",
    date: "March 10, 2026",
    image: "/image/main course.png",
  },
  {
    id: 2,
    title: "Seasonal Menu Highlights",
    excerpt: "Explore our newest spring dishes featuring fresh ingredients...",
    date: "March 5, 2026",
    image: "/image/Desserts.png",
  },
  {
    id: 3,
    title: "Chef's Special: Truffle Experience",
    excerpt: "Learn about our exclusive truffle-infused delicacies...",
    date: "February 28, 2026",
    image: "/image/Appetizer.png",
  },
];

export default function Blog() {
  return (
    <>
      <div style={{ fontFamily: openSans.style.fontFamily }}>
      <Navbar />
      <section className="w-full py-16 px-4 bg-[#f6efe8]">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Our Blog</h1>
          <p className="text-xl text-gray-600">
            Latest news, recipes, and culinary stories
          </p>
        </div>
      </section>
      <section className="w-full py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <div key={post.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition">
              <div className="relative h-48 w-full">
                <Image src={post.image} alt={post.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" priority={post.id === 1} />
              </div>
              <div className="p-6">
                <p className="text-sm text-gray-600 mb-2">{post.date}</p>
                <h2 className="text-xl font-bold text-gray-900 mb-2">{post.title}</h2>
                <p className="text-gray-600">{post.excerpt}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <Footer />
      </div>
    </>
  );
}
