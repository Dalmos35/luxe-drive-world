import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Phone, Mail, MapPin, Facebook, Instagram, Car, X, Navigation } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import njuskaloLogo from "@/assets/njuskalo-logo.png";

interface ContactProps {
  language: string;
}

const Contact = ({ language }: ContactProps) => {
  const [vozilo, setVozilo] = useState<string>("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get("vozilo");
    if (fromUrl) setVozilo(fromUrl);
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (detail) setVozilo(detail);
    };
    window.addEventListener("prefill-vozilo", handler);
    return () => window.removeEventListener("prefill-vozilo", handler);
  }, []);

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
      addressValue: "Ulica Marka Kazotica 8A, Kaštel Lukšić",
      socialMedia: "Pratite Nas",
      findUs: "Pronađite Nas",
      quickLinks: "Brzi Linkovi",
      linkAuto: "Pogledajte automobile",
      linkUsluge: "Naše usluge",
      linkNajam: "Najam vozila",
      formTitle: "Zatraži ponudu",
      selectedVehicle: "Odabrano vozilo",
      clear: "Ukloni",
      name: "Ime i prezime",
      phoneField: "Telefon",
      message: "Poruka",
      messagePlaceholder: "Vaš upit...",
      send: "Pošalji upit",
      sendVia: "ili pošaljite direktno na",
      directions: "Kako doći",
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
      addressValue: "Ulica Marka Kazotica 8A, Kaštel Lukšić",
      socialMedia: "Follow Us",
      findUs: "Find Us",
      quickLinks: "Quick Links",
      linkAuto: "View cars",
      linkUsluge: "Our services",
      linkNajam: "Car rental",
      formTitle: "Request a quote",
      selectedVehicle: "Selected vehicle",
      clear: "Remove",
      name: "Full name",
      phoneField: "Phone",
      message: "Message",
      messagePlaceholder: "Your inquiry...",
      send: "Send inquiry",
      sendVia: "or send directly to",
      directions: "Get directions",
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
      addressValue: "Ulica Marka Kazotica 8A, Kaštel Lukšić",
      socialMedia: "Folgen Sie uns",
      findUs: "Finden Sie uns",
      quickLinks: "Schnelle Links",
      linkAuto: "Autos ansehen",
      linkUsluge: "Unsere Dienste",
      linkNajam: "Autovermietung",
      formTitle: "Angebot anfordern",
      selectedVehicle: "Ausgewähltes Fahrzeug",
      clear: "Entfernen",
      name: "Vollständiger Name",
      phoneField: "Telefon",
      message: "Nachricht",
      messagePlaceholder: "Ihre Anfrage...",
      send: "Anfrage senden",
      sendVia: "oder senden Sie direkt an",
      directions: "Wegbeschreibung",
    },
  };

  const t = translations[language as keyof typeof translations];

  const openInNewTab = (url: string) => {
    const win = window.open(url, "_blank", "noopener,noreferrer");
    if (!win) {
      window.location.href = url;
    }
  };

  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              {t.title}
            </h2>
            <p className="text-xl text-muted-foreground whitespace-pre-line">{t.subtitle}</p>
          </div>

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

          {/* Google Maps */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold mb-6 text-center text-foreground">{t.findUs}</h3>
            <div className="rounded-lg overflow-hidden border border-border">
              <iframe
                src="https://maps.google.com/maps?q=Ulica+Marka+Kazotica+8A,+Ka%C5%A1tel+Luk%C5%A1i%C4%87&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="350"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="NaviMotion lokacija - Ulica Marka Kazotica 8A, Kaštel Lukšić"
              />
            </div>
            <div className="mt-4 flex justify-center">
              <a
                href="https://www.google.com/maps/dir//Ulica+Marka+Kazotica+8A,+Ka%C5%A1tel+Luk%C5%A1i%C4%87"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent text-accent-foreground rounded-md font-medium hover:bg-accent/90 transition-colors"
              >
                <Navigation className="h-4 w-4" />
                {t.directions}
              </a>
            </div>
          </div>

          {/* Request Quote Form */}
          <div id="request-quote" className="mb-12 max-w-2xl mx-auto p-6 md:p-8 bg-card rounded-lg border border-border">
            <h3 className="text-2xl font-bold mb-6 text-center text-foreground">{t.formTitle}</h3>

            {vozilo && (
              <div className="mb-6 flex items-center justify-between gap-3 p-4 rounded-md bg-accent/10 border border-accent/30">
                <div className="flex items-center gap-3 min-w-0">
                  <Car className="h-5 w-5 text-accent shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-wide text-muted-foreground">{t.selectedVehicle}</p>
                    <p className="font-semibold text-foreground truncate">{vozilo}</p>
                  </div>
                </div>
                <Badge variant="secondary" className="shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setVozilo("");
                      const url = new URL(window.location.href);
                      url.searchParams.delete("vozilo");
                      window.history.replaceState({}, "", url.toString());
                    }}
                    className="flex items-center gap-1"
                    aria-label={t.clear}
                  >
                    <X className="h-3 w-3" /> {t.clear}
                  </button>
                </Badge>
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (typeof window !== "undefined" && (window as any).gtag) {
                  (window as any).gtag("event", "quote_form_submit", {
                    event_category: "lead",
                    event_label: vozilo || "no_vehicle",
                    send_to: "AW-17728213783",
                  });
                }
                const subject = vozilo ? `Upit za vozilo: ${vozilo}` : "Upit s web stranice";
                const body = `Ime: ${name}%0D%0ATelefon: ${phone}%0D%0AVozilo: ${vozilo || "-"}%0D%0A%0D%0APoruka:%0D%0A${message}`;
                window.location.href = `mailto:info@navimotion.hr?subject=${encodeURIComponent(subject)}&body=${body}`;
              }}
              className="space-y-4"
            >
              <input type="hidden" name="vozilo" value={vozilo} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="rq-name">{t.name}</Label>
                  <Input id="rq-name" required value={name} onChange={(e) => setName(e.target.value)} className="mt-1" />
                </div>
                <div>
                  <Label htmlFor="rq-phone">{t.phoneField}</Label>
                  <Input id="rq-phone" type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} className="mt-1" />
                </div>
              </div>
              <div>
                <Label htmlFor="rq-message">{t.message}</Label>
                <Textarea
                  id="rq-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.messagePlaceholder}
                  className="mt-1"
                />
              </div>
              <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                {t.send}
              </Button>
              <p className="text-xs text-center text-muted-foreground">
                {t.sendVia}{" "}
                <a href="mailto:info@navimotion.hr" className="text-accent hover:underline">info@navimotion.hr</a>
              </p>
            </form>
          </div>


          <div className="mb-12">
            <h3 className="text-2xl font-bold mb-6 text-center text-foreground">{t.quickLinks}</h3>
            <div className="flex justify-center gap-4 flex-wrap">
              <Link
                to="/automobili"
                className="px-6 py-3 bg-card rounded-lg hover:bg-accent/10 transition-colors text-foreground font-medium border border-border"
              >
                🚗 {t.linkAuto}
              </Link>
              <Link
                to="/usluge"
                className="px-6 py-3 bg-card rounded-lg hover:bg-accent/10 transition-colors text-foreground font-medium border border-border"
              >
                🔧 {t.linkUsluge}
              </Link>
              <Link
                to="/najam"
                className="px-6 py-3 bg-card rounded-lg hover:bg-accent/10 transition-colors text-foreground font-medium border border-border"
              >
                🔑 {t.linkNajam}
              </Link>
            </div>
          </div>

          {/* Social Media */}
          <div className="mb-12 text-center">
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
    </section>
  );
};

export default Contact;