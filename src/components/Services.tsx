interface ServicesProps {
  language: string;
}

const Services = ({ language }: ServicesProps) => {
  const translations = {
    hr: {
      title: "Usluge",
      serviceTitle: "Usluga uvoza vozila po narudžbi",
      price: "750 € + Prijevoz",
      description: "Uključuje sve korake – od komunikacije i pregovora s prodavateljem do organizacije prijevoza, uvoza i kompletne administracije. Izražena cijena je s PDV-om.",
      secondServiceTitle: "Posredovanje u prodaji vlastitog automobila",
    },
    en: {
      title: "Services",
      serviceTitle: "Custom Vehicle Import Service",
      price: "750 €",
      description: "Includes all steps – from communication and negotiation with the seller to organizing transport, import, and complete administration. The stated price is with VAT.",
      secondServiceTitle: "Mediation in helping to sell your own car",
    },
    de: {
      title: "Dienstleistungen",
      serviceTitle: "Fahrzeugimport nach Bestellung",
      price: "750 €",
      description: "Umfasst alle Schritte – von der Kommunikation und Verhandlung mit dem Verkäufer bis zur Organisation des Transports, Imports und der vollständigen Verwaltung. Der angegebene Preis ist mit MwSt.",
      secondServiceTitle: "Vermittlung beim Verkauf Ihres eigenen Autos",
    },
  };

  const t = translations[language as keyof typeof translations];

  return (
    <section id="services" className="py-20 bg-accent/5">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-foreground">
          {t.title}
        </h2>
        
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="bg-card border border-border rounded-lg p-8 shadow-lg">
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              {t.serviceTitle}
            </h3>
            <p className="text-3xl font-bold text-accent mb-6">
              {t.price}
            </p>
            <p className="text-muted-foreground leading-relaxed">
              {t.description}
            </p>
          </div>
          
          <div className="bg-card border border-border rounded-lg p-8 shadow-lg">
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              {t.secondServiceTitle}
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
