import { Link } from "react-router-dom";

interface FooterProps {
  language: string;
}

const Footer = ({ language }: FooterProps) => {
  const translations = {
    hr: {
      rights: "Sva prava pridržana.",
      description: "Luksuzni rabljeni automobili Split/Hrvatska.",
      links: "Navigacija",
      home: "Početna",
      cars: "Automobili",
      services: "Usluge",
      rental: "Najam",
    },
    en: {
      rights: "All rights reserved.",
      description: "Premium used cars from trusted brands.",
      links: "Navigation",
      home: "Home",
      cars: "Cars",
      services: "Services",
      rental: "Rental",
    },
    de: {
      rights: "Alle Rechte vorbehalten.",
      description: "Premium-Gebrauchtwagen von vertrauenswürdigen Marken.",
      links: "Navigation",
      home: "Startseite",
      cars: "Autos",
      services: "Dienste",
      rental: "Vermietung",
    },
  };

  const t = translations[language as keyof typeof translations];

  return (
    <footer className="bg-secondary/50 border-t border-border py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
          <div className="text-center md:text-left">
            <p className="font-semibold text-foreground">NaviMotion j.d.o.o.</p>
            <p className="text-sm text-muted-foreground">CEO/Direktor Karlo Juratić</p>
            <p className="text-sm text-muted-foreground">Sjedište: Gajeva 20, 21000 Split, Croatia</p>
            <p className="text-sm text-muted-foreground">Prodajni salon: Ulica Marka Kazotica 8A, Kaštel Lukšić</p>
            <p className="text-sm text-muted-foreground">+385 91 549 1899</p>
            <p className="text-sm text-muted-foreground">+385 99 756 8398</p>
          </div>
          <nav className="text-center md:text-left" aria-label="Footer navigation">
            <p className="font-semibold text-foreground mb-2">{t.links}</p>
            <ul className="space-y-1">
              <li><Link to="/" className="text-sm text-muted-foreground hover:text-accent transition-colors">{t.home}</Link></li>
              <li><Link to="/automobili" className="text-sm text-muted-foreground hover:text-accent transition-colors">{t.cars}</Link></li>
              <li><Link to="/usluge" className="text-sm text-muted-foreground hover:text-accent transition-colors">{t.services}</Link></li>
              <li><Link to="/najam" className="text-sm text-muted-foreground hover:text-accent transition-colors">{t.rental}</Link></li>
              <li><Link to="/blog" className="text-sm text-muted-foreground hover:text-accent transition-colors">Blog</Link></li>
            </ul>
          </nav>
          <div className="text-center">
            <p className="font-semibold text-foreground mb-1">Bank Details</p>
            <p className="text-sm text-muted-foreground">ERSTE&STEIERMÄRKISCHE BANK D.D.</p>
            <p className="text-sm text-muted-foreground">IBAN: HR20 2402 0061 1013 0895 6</p>
            <p className="text-sm text-muted-foreground">SWIFT CODE: ESBCHR22</p>
          </div>
          <div className="text-center md:text-right">
            <p className="text-muted-foreground">{t.description}</p>
            <p className="text-sm text-muted-foreground mt-2">
              © {new Date().getFullYear()} NaviMotion. {t.rights}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
