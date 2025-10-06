import { Shield, Award, CheckCircle, Users } from "lucide-react";

interface AboutProps {
  language: string;
}

const About = ({ language }: AboutProps) => {
  const translations = {
    hr: {
      title: "Zašto Odabrati Nas",
      subtitle: "Vaš Pouzdani Partner za Premium Polovne Automobile",
      feature1Title: "Certificirana Kvaliteta",
      feature1Desc: "Svako vozilo prolazi rigoroznu 150-točkastnu inspekciju",
      feature2Title: "Najbolje Cijene",
      feature2Desc: "Konkurentne cijene na sva premium vozila",
      feature3Title: "Garancija Uključena",
      feature3Desc: "Sveobuhvatna garancija uz svaku kupnju",
      feature4Title: "Stručni Tim",
      feature4Desc: "Iskusni profesionalci posvećeni vašem zadovoljstvu",
    },
    en: {
      title: "Why Choose Us",
      subtitle: "Your Trusted Partner for Premium Used Cars",
      feature1Title: "Certified Quality",
      feature1Desc: "Every vehicle undergoes rigorous 150-point inspection",
      feature2Title: "Best Prices",
      feature2Desc: "Competitive pricing on all premium vehicles",
      feature3Title: "Warranty Included",
      feature3Desc: "Comprehensive warranty coverage on every purchase",
      feature4Title: "Expert Team",
      feature4Desc: "Experienced professionals dedicated to your satisfaction",
    },
    de: {
      title: "Warum uns wählen",
      subtitle: "Ihr vertrauenswürdiger Partner für Premium-Gebrauchtwagen",
      feature1Title: "Zertifizierte Qualität",
      feature1Desc: "Jedes Fahrzeug durchläuft eine strenge 150-Punkte-Inspektion",
      feature2Title: "Beste Preise",
      feature2Desc: "Wettbewerbsfähige Preise für alle Premium-Fahrzeuge",
      feature3Title: "Garantie inklusive",
      feature3Desc: "Umfassende Garantieabdeckung bei jedem Kauf",
      feature4Title: "Expertenteam",
      feature4Desc: "Erfahrene Profis, die sich Ihrer Zufriedenheit widmen",
    },
  };

  const t = translations[language as keyof typeof translations];

  const features = [
    {
      icon: Shield,
      title: t.feature1Title,
      description: t.feature1Desc,
    },
    {
      icon: Award,
      title: t.feature2Title,
      description: t.feature2Desc,
    },
    {
      icon: CheckCircle,
      title: t.feature3Title,
      description: t.feature3Desc,
    },
    {
      icon: Users,
      title: t.feature4Title,
      description: t.feature4Desc,
    },
  ];

  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            {t.title}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-lg bg-card hover:shadow-[var(--shadow-premium)] transition-all duration-300"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-full mb-4">
                <feature.icon className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-foreground">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
