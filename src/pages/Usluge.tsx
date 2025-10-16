import Navigation from "@/components/Navigation";
import Services from "@/components/Services";
import Footer from "@/components/Footer";

const Usluge = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-20">
        <Services language="hr" />
      </div>
      <Footer language="hr" />
    </div>
  );
};

export default Usluge;
