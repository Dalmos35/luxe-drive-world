import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import BrandShowcase from "@/components/BrandShowcase";
import Najam from "@/components/Najam";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero language="hr" />
      <BrandShowcase language="hr" />
      <Najam language="hr" />
      <About language="hr" />
      <Contact language="hr" />
      <Footer language="hr" />
    </div>
  );
};

export default Index;
