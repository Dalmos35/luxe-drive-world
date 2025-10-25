import Navigation from "@/components/Navigation";
import Najam from "@/components/Najam";
import Footer from "@/components/Footer";

const NajamPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-20">
        <Najam language="hr" />
      </div>
      <Footer language="hr" />
    </div>
  );
};

export default NajamPage;
