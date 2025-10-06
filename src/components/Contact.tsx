import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin } from "lucide-react";

interface ContactProps {
  language: string;
}

const Contact = ({ language }: ContactProps) => {
  const translations = {
    hr: {
      title: "Kontaktirajte Nas",
      subtitle: "Spremni pronaći vaš savršeni premium automobil?",
      cta: "Kontaktirajte Nas Danas",
      phone: "Telefon",
      email: "Email",
      address: "Adresa",
      phoneValue: "+385 (0) 1 234 5678",
      emailValue: "info@premiummotors.hr",
      addressValue: "Luksuzna Auto Ulica 123, Zagreb, 10000",
    },
    en: {
      title: "Get in Touch",
      subtitle: "Ready to find your perfect premium car?",
      cta: "Contact Us Today",
      phone: "Phone",
      email: "Email",
      address: "Address",
      phoneValue: "+1 (555) 123-4567",
      emailValue: "info@premiummotors.com",
      addressValue: "123 Luxury Auto Lane, Premium City, PC 12345",
    },
    de: {
      title: "Kontaktieren Sie uns",
      subtitle: "Bereit, Ihr perfektes Premium-Auto zu finden?",
      cta: "Kontaktieren Sie uns heute",
      phone: "Telefon",
      email: "E-Mail",
      address: "Adresse",
      phoneValue: "+49 (0) 123 456789",
      emailValue: "info@premiummotors.de",
      addressValue: "Luxury Auto Straße 123, Premium Stadt, 12345",
    },
  };

  const t = translations[language as keyof typeof translations];

  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            {t.title}
          </h2>
          <p className="text-xl text-muted-foreground mb-8">{t.subtitle}</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="p-6 bg-card rounded-lg">
              <Phone className="h-8 w-8 text-accent mx-auto mb-3" />
              <h3 className="font-semibold mb-2 text-foreground">{t.phone}</h3>
              <p className="text-muted-foreground">{t.phoneValue}</p>
            </div>
            <div className="p-6 bg-card rounded-lg">
              <Mail className="h-8 w-8 text-accent mx-auto mb-3" />
              <h3 className="font-semibold mb-2 text-foreground">{t.email}</h3>
              <p className="text-muted-foreground">{t.emailValue}</p>
            </div>
            <div className="p-6 bg-card rounded-lg">
              <MapPin className="h-8 w-8 text-accent mx-auto mb-3" />
              <h3 className="font-semibold mb-2 text-foreground">{t.address}</h3>
              <p className="text-muted-foreground">{t.addressValue}</p>
            </div>
          </div>

          <Button
            size="lg"
            className="bg-accent text-accent-foreground hover:bg-accent/90"
            onClick={() => window.location.href = `mailto:${t.emailValue}`}
          >
            {t.cta}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Contact;
