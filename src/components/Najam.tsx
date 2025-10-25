import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Car, Mail, MessageCircle } from "lucide-react";

interface NajamProps {
  language: string;
}

const Najam = ({ language }: NajamProps) => {
  const content = {
    hr: {
      title: "Najam Vozila",
      subtitle: "Profesionalna usluga najma vozila",
      description: "Nudimo najam kvalitetnih vozila po pristupačnim cijenama. Sva vozila su redovno servisirana i osigurana.",
      standardTitle: "Standardna Vozila",
      standardPrice: "od 130 € / tjedno",
      standardDescription: "Idealna za svakodnevnu upotrebu",
      standardCars: ["Renault", "Ford", "Dacia", "Toyota", "Volkswagen"],
      premiumTitle: "Premium Vozila",
      premiumPrice: "od 400 € / tjedno",
      premiumDescription: "Luksuz i udobnost za posebne prilike",
      premiumCars: ["Mercedes-Benz", "BMW", "Audi", "Volvo", "Porsche"],
      features: "Sve cijene uključuju:",
      featuresList: [
        "Neograničena kilometraža (Standardna vozila)",
        "Redovno servisirana vozila"
      ],
      cta: "Kontaktirajte nas za rezervaciju",
    },
    en: {
      title: "Car Rental",
      subtitle: "Professional car rental service",
      description: "We offer rental of quality vehicles at affordable prices. All vehicles are regularly serviced and insured.",
      standardTitle: "Standard Vehicles",
      standardPrice: "from €130 / week",
      standardDescription: "Perfect for everyday use",
      standardCars: ["Renault", "Ford", "Dacia", "Toyota", "Volkswagen"],
      premiumTitle: "Premium Vehicles",
      premiumPrice: "from €400 / week",
      premiumDescription: "Luxury and comfort for special occasions",
      premiumCars: ["Mercedes-Benz", "BMW", "Audi", "Volvo", "Porsche"],
      features: "All prices include:",
      featuresList: [
        "Full insurance",
        "Unlimited mileage",
        "24/7 technical support",
        "Regularly serviced vehicles"
      ],
      cta: "Contact us for reservation",
    },
    de: {
      title: "Autovermietung",
      subtitle: "Professioneller Autovermietungsservice",
      description: "Wir bieten die Vermietung von Qualitätsfahrzeugen zu erschwinglichen Preisen an. Alle Fahrzeuge werden regelmäßig gewartet und versichert.",
      standardTitle: "Standardfahrzeuge",
      standardPrice: "ab 130 € / Woche",
      standardDescription: "Perfekt für den täglichen Gebrauch",
      standardCars: ["Renault", "Ford", "Dacia", "Toyota", "Volkswagen"],
      premiumTitle: "Premium-Fahrzeuge",
      premiumPrice: "ab 400 € / Woche",
      premiumDescription: "Luxus und Komfort für besondere Anlässe",
      premiumCars: ["Mercedes-Benz", "BMW", "Audi", "Volvo", "Porsche"],
      features: "Alle Preise beinhalten:",
      featuresList: [
        "Vollkaskoversicherung",
        "Unbegrenzte Kilometerzahl",
        "24/7 technischer Support",
        "Regelmäßig gewartete Fahrzeuge"
      ],
      cta: "Kontaktieren Sie uns für eine Reservierung",
    },
  };

  const lang = content[language as keyof typeof content] || content.hr;

  return (
    <section id="najam" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-foreground">{lang.title}</h2>
          <p className="text-xl text-muted-foreground mb-6">{lang.subtitle}</p>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {lang.description}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
          {/* Standard Cars */}
          <Card className="border-2 hover:border-primary/50 transition-colors">
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <Car className="h-6 w-6 text-primary" />
                <CardTitle className="text-2xl">{lang.standardTitle}</CardTitle>
              </div>
              <CardDescription className="text-3xl font-bold text-primary">
                {lang.standardPrice}
              </CardDescription>
              <p className="text-muted-foreground">{lang.standardDescription}</p>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {lang.standardCars.map((car, index) => (
                  <li key={index} className="flex items-center gap-2 text-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    {car}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Premium Cars */}
          <Card className="border-2 hover:border-primary/50 transition-colors bg-muted/30">
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <Car className="h-6 w-6 text-primary" />
                <CardTitle className="text-2xl">{lang.premiumTitle}</CardTitle>
              </div>
              <CardDescription className="text-3xl font-bold text-primary">
                {lang.premiumPrice}
              </CardDescription>
              <p className="text-muted-foreground">{lang.premiumDescription}</p>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {lang.premiumCars.map((car, index) => (
                  <li key={index} className="flex items-center gap-2 text-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    {car}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="max-w-3xl mx-auto mb-8">
          <h3 className="text-xl font-semibold mb-4 text-center text-foreground">{lang.features}</h3>
          <ul className="grid md:grid-cols-2 gap-4">
            {lang.featuresList.map((feature, index) => (
              <li key={index} className="flex items-center gap-2 text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-primary" />
                {feature}
              </li>
            ))}
          </ul>
        </div>
        
        <div className="text-center mt-8">
          <Dialog>
            <DialogTrigger asChild>
              <Button size="lg" className="px-8">
                {lang.cta}
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Kontaktirajte nas</DialogTitle>
                <DialogDescription>
                  Odaberite način komunikacije
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <a
                  href="mailto:info@navimotion.hr?subject=Upit za najam vozila"
                  className="flex items-center gap-3 p-4 rounded-lg border-2 hover:border-primary transition-colors"
                >
                  <Mail className="h-6 w-6 text-primary" />
                  <div className="text-left">
                    <div className="font-medium">Email</div>
                    <div className="text-sm text-muted-foreground">info@navimotion.hr</div>
                  </div>
                </a>
                <a
                  href="https://wa.me/385916667778?text=Pozdrav,%20zanima%20me%20najam%20vozila"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 rounded-lg border-2 hover:border-primary transition-colors"
                >
                  <MessageCircle className="h-6 w-6 text-primary" />
                  <div className="text-left">
                    <div className="font-medium">WhatsApp</div>
                    <div className="text-sm text-muted-foreground">+385 91 666 7778</div>
                  </div>
                </a>
                <a
                  href="https://wa.me/385915491899?text=Pozdrav,%20zanima%20me%20najam%20vozila"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 rounded-lg border-2 hover:border-primary transition-colors"
                >
                  <MessageCircle className="h-6 w-6 text-primary" />
                  <div className="text-left">
                    <div className="font-medium">WhatsApp</div>
                    <div className="text-sm text-muted-foreground">+385 91 549 1899</div>
                  </div>
                </a>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </section>
  );
};

export default Najam;
