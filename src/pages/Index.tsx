import { useState } from "react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import BrandShowcase from "@/components/BrandShowcase";
import FeaturedCars from "@/components/FeaturedCars";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  const [language, setLanguage] = useState("hr");

  return (
    <div className="min-h-screen bg-background">
      <Navigation language={language} onLanguageChange={setLanguage} />
      <Hero language={language} />
      <BrandShowcase language={language} />
      <FeaturedCars language={language} />
      <About language={language} />
      <Contact language={language} />
      <Footer language={language} />
    </div>
  );
};

export default Index;
