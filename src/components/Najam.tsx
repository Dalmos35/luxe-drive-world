interface NajamProps {
  language: string;
}

const Najam = ({ language }: NajamProps) => {
  const content = {
    hr: {
      title: "Najam Vozila",
      subtitle: "Profesionalna usluga najma vozila",
      description: "Nudimo najam kvalitetnih vozila po pristupačnim cijenama. Sva vozila su redovno servisirana i osigurana.",
      cta: "Kontaktirajte nas",
    },
    en: {
      title: "Car Rental",
      subtitle: "Professional car rental service",
      description: "We offer rental of quality vehicles at affordable prices. All vehicles are regularly serviced and insured.",
      cta: "Contact us",
    },
    de: {
      title: "Autovermietung",
      subtitle: "Professioneller Autovermietungsservice",
      description: "Wir bieten die Vermietung von Qualitätsfahrzeugen zu erschwinglichen Preisen an. Alle Fahrzeuge werden regelmäßig gewartet und versichert.",
      cta: "Kontaktieren Sie uns",
    },
  };

  const lang = content[language as keyof typeof content] || content.hr;

  return (
    <section id="najam" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-foreground">{lang.title}</h2>
          <p className="text-xl text-muted-foreground mb-6">{lang.subtitle}</p>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {lang.description}
          </p>
        </div>
        
        <div className="text-center mt-8">
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-3 bg-primary text-primary-foreground hover:bg-primary/90 rounded-md font-medium transition-colors"
          >
            {lang.cta}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Najam;
