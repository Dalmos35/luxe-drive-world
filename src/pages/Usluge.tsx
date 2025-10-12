import { useState } from "react";
import Navigation from "@/components/Navigation";
import Services from "@/components/Services";
import Footer from "@/components/Footer";

const Usluge = () => {
  const [language, setLanguage] = useState("hr");

  return (
    <div className="min-h-screen bg-background">
      <Navigation language={language} onLanguageChange={setLanguage} />
      <div className="pt-20">
        <Services language={language} />
      </div>
      <Footer language={language} />
    </div>
  );
};

export default Usluge;
