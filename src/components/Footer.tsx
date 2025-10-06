interface FooterProps {
  language: string;
}

const Footer = ({ language }: FooterProps) => {
  const translations = {
    hr: {
      rights: "Sva prava pridržana.",
      description: "Premium polovni automobili od provjerenih brendova.",
    },
    en: {
      rights: "All rights reserved.",
      description: "Premium used cars from trusted brands.",
    },
    de: {
      rights: "Alle Rechte vorbehalten.",
      description: "Premium-Gebrauchtwagen von vertrauenswürdigen Marken.",
    },
  };

  const t = translations[language as keyof typeof translations];

  return (
    <footer className="bg-secondary/50 border-t border-border py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-2xl font-bold text-accent">
            Premium<span className="text-foreground">Motors</span>
          </div>
          <div className="text-center md:text-left">
            <p className="text-muted-foreground">{t.description}</p>
            <p className="text-sm text-muted-foreground mt-2">
              © {new Date().getFullYear()} PremiumMotors. {t.rights}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
