import Image from "next/image";
import { Playfair_Display } from "next/font/google";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import DiningExperience from "../components/DiningExperience";
import MenuSection from "../components/MenuSection";
import WhyChooseUs from "../components/WhyChooseUs";
import Stats from "../components/Stats";
import Gallery from "../components/Gallery";
import Reservation from "../components/Reservation";
import OpeningHours from "../components/OpeningHours";
import Testimonials from "../components/Testimonials";
import BlogSection from "../components/BlogSection";
import FAQ from "../components/FAQ";
import Footer from "../components/Footer";

const playfair = Playfair_Display({ subsets: ["latin"] });

export default function Home() {
  return (
    <>
      <div style={{ fontFamily: playfair.style.fontFamily }}>
        <Navbar />
      <Hero />
      <DiningExperience />
      <MenuSection />
      <WhyChooseUs />
      <Stats />
      <BlogSection />
      <Gallery />
      <Reservation />
      <OpeningHours />
      <Testimonials />
      <FAQ />
      <Footer />
      </div>
    </>
  );
}
