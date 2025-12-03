import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, Facebook, Instagram } from "lucide-react";
import njuskaloLogo from "@/assets/njuskalo-logo.png";
interface ContactProps {
  language: string;
}
const Contact = ({
  language
}: ContactProps) => {
  const translations = {
    hr: {
      title: "Kontaktirajte Nas",
      subtitle: "Rabljeni Automobili Split\nRabljeni Automobili Hrvatska",
      cta: "Kontaktirajte Nas Danas",
      phone: "Telefon",
      email: "Email",
      address: "Adresa",
      phoneValue: "+385 (0) 91 549 1899",
      emailValue: "info@navimotion.hr",
      addressValue: "Gajeva, 21000 Split, Hrvatska",
      socialMedia: "Pratite Nas"
    },
    en: {
      title: "Get in Touch",
      subtitle: "Ready to find your perfect premium car?",
      cta: "Contact Us Today",
      phone: "Phone",
      email: "Email",
      address: "Address",
      phoneValue: "+385 (0) 91 549 1899",
      emailValue: "info@navimotion.hr",
      addressValue: "Gajeva, 21000 Split, Hrvatska",
      socialMedia: "Follow Us"
    },
    de: {
      title: "Kontaktieren Sie uns",
      subtitle: "Bereit, Ihr perfektes Premium-Auto zu finden?",
      cta: "Kontaktieren Sie uns heute",
      phone: "Telefon",
      email: "E-Mail",
      address: "Adresse",
      phoneValue: "+385 (0) 91 549 1899",
      emailValue: "info@navimotion.hr",
      addressValue: "Gajeva, 21000 Split, Hrvatska",
      socialMedia: "Folgen Sie uns"
    }
  };
  const t = translations[language as keyof typeof translations];

  const openInNewTab = (url: string) => {
    const win = window.open(url, "_blank", "noopener,noreferrer");
    if (!win) {
      window.location.href = url;
    }
  };

  return <section id="contact" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            {t.title}
          </h2>
          <p className="text-xl text-muted-foreground mb-8 whitespace-pre-line">{t.subtitle}</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="p-6 bg-card rounded-lg">
              <Phone className="h-8 w-8 text-accent mx-auto mb-3" />
              <h3 className="font-semibold mb-2 text-foreground">{t.phone}</h3>
              <a href="tel:+385915491899" className="text-muted-foreground hover:text-accent transition-colors">
                {t.phoneValue}
              </a>
            </div>
            <div className="p-6 bg-card rounded-lg">
              <Mail className="h-8 w-8 text-accent mx-auto mb-3" />
              <h3 className="font-semibold mb-2 text-foreground">{t.email}</h3>
              <a href="mailto:info@navimotion.hr" className="text-muted-foreground hover:text-accent transition-colors">
                {t.emailValue}
              </a>
            </div>
            <div className="p-6 bg-card rounded-lg">
              <MapPin className="h-8 w-8 text-accent mx-auto mb-3" />
              <h3 className="font-semibold mb-2 text-foreground">{t.address}</h3>
              <p className="text-muted-foreground">{t.addressValue}</p>
            </div>
          </div>

          <div className="mb-12">
            <h3 className="text-2xl font-bold mb-6 text-foreground">{t.socialMedia}</h3>
            <div className="flex justify-center gap-6 flex-wrap">
              <a href="https://www.facebook.com/profile.php?id=61581104423446"
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  e.preventDefault();
                  openInNewTab("https://www.facebook.com/profile.php?id=61581104423446");
                }}
                className="flex items-center gap-2 p-4 bg-card rounded-lg hover:bg-accent/10 transition-colors"
              >
                <Facebook className="h-6 w-6 text-accent" />
                <span className="text-foreground font-medium">Facebook</span>
              </a>
              <a href="https://www.instagram.com/navi.motion/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  e.preventDefault();
                  openInNewTab("https://www.instagram.com/navi.motion/");
                }}
                className="flex items-center gap-2 p-4 bg-card rounded-lg hover:bg-accent/10 transition-colors"
              >
                <Instagram className="h-6 w-6 text-accent" />
                <span className="text-foreground font-medium">Instagram</span>
              </a>
              <a href="https://www.njuskalo.hr/trgovina/st-karlo"
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  e.preventDefault();
                  openInNewTab("https://www.njuskalo.hr/trgovina/st-karlo");
                }}
                className="flex items-center gap-2 p-4 bg-card rounded-lg hover:bg-accent/10 transition-colors"
              >
                <img src={njuskaloLogo} alt="Njuškalo profil trgovine NaviMotion" className="h-6" />
                <span className="text-foreground font-medium">Njuškalo</span>
              </a>
            </div>
          </div>

          
        </div>
      </div>
    </section>;
};
export default Contact;