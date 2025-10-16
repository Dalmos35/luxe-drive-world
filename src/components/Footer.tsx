import { Facebook } from "lucide-react";

interface FooterProps {
  language: string;
}

const Footer = ({ language }: FooterProps) => {
  const translations = {
    hr: {
      rights: "Sva prava pridržana.",
      description: "Premium rabljeni automobili od provjerenih brendova.",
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
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="font-semibold text-foreground">NaviMotion j.d.o.o.</p>
            <p className="text-sm text-muted-foreground">CEO/Direktor Karlo Juratić</p>
            <p className="text-sm text-muted-foreground">Gajeva 20, 21000 Split, Croatia</p>
            <p className="text-sm text-muted-foreground">+385 91 549 1899</p>
            <p className="text-sm text-muted-foreground">+385 99 756 8398</p>
            <a
              href="https://www.facebook.com/profile.php?id=61581104423446"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 text-foreground hover:text-accent transition-colors"
            >
              <Facebook className="h-5 w-5" />
              <span className="text-sm">Facebook</span>
            </a>
          </div>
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
