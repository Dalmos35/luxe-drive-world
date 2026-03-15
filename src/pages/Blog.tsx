import { useState } from "react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, ArrowRight, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
}

const blogPosts: BlogPost[] = [
  {
    id: "kako-kupiti-rabljeni-auto",
    title: "Kako Kupiti Rabljeni Automobil: Kompletni Vodič za 2026.",
    excerpt: "Sve što trebate znati prije kupnje rabljenog automobila - od provjere povijesti vozila do pregovora o cijeni. Savjeti stručnjaka iz NaviMoto tima.",
    content: `Kupnja rabljenog automobila može biti odlična investicija, ali zahtijeva pažljiv pristup. Evo našeg sveobuhvatnog vodiča koji će vam pomoći donijeti pravu odluku.

## 1. Odredite Proračun

Prije nego što počnete tražiti automobil, odredite koliko ste spremni potrošiti. Uzmite u obzir ne samo cijenu vozila, već i troškove registracije, osiguranja i eventualne popravke.

**Savjet:** Ostavite 10-15% proračuna za neočekivane troškove.

## 2. Provjerite Servisnu Knjigu

Servisna knjiga je najvažniji dokument kod rabljenog automobila. Redovito servisirano vozilo je pouzdanije i dugotrajnije.

Na što obratiti pozornost:
- Redovitost servisa (prema preporuci proizvođača)
- Zamjena ulja i filtera
- Zamjena zupčastog remena (kod vozila s većom kilometražom)
- Eventualne veće popravke

## 3. Obavite Detaljni Pregled

Prije kupnje obavezno pregledajte:
- **Karoseriju** - znakovi korozije, prebojavanja, udarca
- **Motor** - čudni zvukovi, curenje ulja
- **Unutrašnjost** - stanje sjedala, instrument ploče
- **Gume** - dubina profila, ravnomjerna istrošenost

## 4. Provjerite Kilometražu

Provjerite poklapa li se kilometraža sa stanjem vozila. Prosječna godišnja kilometraža je 15.000-20.000 km.

## 5. Probna Vožnja

Nikada ne kupujte automobil bez probne vožnje! Obratite pozornost na:
- Rad mjenjača (ručnog ili automatskog)
- Kočnice - moraju biti odzivne i tihe
- Upravljač - ne smije vibrirati
- Ovjes - bez lupanja na neravninama

## Zašto Kupiti od NaviMoto?

Kod nas svako vozilo prolazi **150-točkastnu inspekciju**, dolazi s provjerenom poviješću i garancijom. Uvozimo vozila od prvog vlasnika iz EU-a, s dokumentiranom servisnom poviješću.

[Pogledajte našu trenutnu ponudu](/automobili) ili nas [kontaktirajte](/kontakt) za više informacija.`,
    date: "2026-03-10",
    readTime: "7 min",
    category: "Savjeti",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0afa?w=800&q=80",
  },
  {
    id: "mercedes-glc-recenzija",
    title: "Mercedes-Benz GLC 300e: Zašto je Najbolji Premium SUV?",
    excerpt: "Detaljna recenzija Mercedes-Benz GLC 300e plug-in hibrida. Performanse, potrošnja, oprema i zašto je idealan izbor za hrvatsko tržište.",
    content: `Mercedes-Benz GLC 300e je jedan od najpopularnijih premium SUV-ova na hrvatskom tržištu, i to s dobrim razlogom. Kombinacija luksuzne opreme, izvrsnih performansi i ekonomične hibridne tehnologije čini ga idealnim izborom.

## Performanse

GLC 300e kombinira 2.0 benzinski motor s električnim motorom, dajući ukupno **320 KS** i **700 Nm** okretnog momenta. Ubrzanje 0-100 km/h traje samo **5.7 sekundi**.

## Plug-In Hibridna Tehnologija

Ono što izdvaja GLC 300e je mogućnost čisto električnog pogona:
- **Električni domet:** do 100 km (WLTP)
- **Punjenje:** 30 min na brzom punjaču
- **Idealno za grad:** većinu svakodnevnih putovanja možete prijeći na struju

## AMG Oprema

Modeli s AMG paketom nude:
- AMG body kit s agresivnijim dizajnom
- 19" ili 20" AMG felge
- Sportski ovjes
- AMG interijer s sportskim sjedalima

## Night Paket

Night paket dodaje:
- Crne akcentne detalje umjesto kromiranoh
- Zatamnjene prednje i stražnje maske
- Crne okvire prozora
- Sportskiji, moderniji izgled

## Naša Preporuka

Mercedes-Benz GLC 300e je idealan za kupce koji žele:
- Premium SUV s niskim troškovima goriva
- Snažne performanse za autocestu
- Električni domet za svakodnevnu vožnju
- Luksuznu opremu i udobnost

U NaviMoto smo imali prilike prodati nekoliko GLC 300e modela i svaki kupac je bio oduševljen. [Kontaktirajte nas](/kontakt) ako tražite svoj savršeni GLC.`,
    date: "2026-03-05",
    readTime: "5 min",
    category: "Recenzije",
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80",
  },
  {
    id: "prednosti-uvoza-vozila-eu",
    title: "Uvoz Vozila iz EU: Prednosti i Kako Uštedjeti",
    excerpt: "Zašto se isplati uvoziti automobil iz EU? Koliko možete uštedjeti? Koji su koraci u procesu uvoza? Sve odgovore pronađite u našem vodiču.",
    content: `Uvoz rabljenih automobila iz EU-a u Hrvatsku je popularan izbor za kupce koji žele premium vozilo po povoljnijoj cijeni. Evo zašto.

## Zašto Uvoziti iz EU?

### 1. Niže Cijene
Rabljeni automobili u zemljama poput Njemačke, Austrije i Nizozemske su često **15-30% jeftiniji** nego u Hrvatskoj za isti model i opremu.

### 2. Bolja Ponuda
EU tržište nudi mnogo veći izbor modela, opreme i boja. Lakše je pronaći točno ono što tražite.

### 3. Kvalitetnija Vozila
Vozila iz zapadne Europe su često:
- Od prvog vlasnika
- Redovito servisirana u ovlaštenim servisima
- S kompletnom dokumentacijom
- S nižom kilometražom

## Proces Uvoza

### Korak 1: Pronalaženje Vozila
Tražimo vozila na pouzdanim platformama i kod provjerenih dealera u EU.

### Korak 2: Provjera
Svako vozilo detaljno provjeravamo:
- Carvertical izvještaj
- Provjera u ovlaštenom servisu
- Provjera kilometraže
- Provjera pravnog statusa

### Korak 3: Kupnja i Transport
Nakon dogovora, organiziramo kupnju i siguran transport do Hrvatske.

### Korak 4: Registracija
Obavljamo kompletnu administraciju:
- Carinjenje
- Homologacija
- Registracija u Hrvatskoj
- Osiguranje

## NaviMoto Usluga Uvoza

Naša [usluga uvoza po narudžbi](/usluge) uključuje sve navedene korake za samo **750€ + prijevoz**. Vi samo birate automobil, mi obavljamo sve ostalo.

### Što je Uključeno:
- Komunikacija s prodavateljem
- Pregovaranje o cijeni
- Organizacija prijevoza
- Kompletna administracija
- Garancija na vozilo

[Kontaktirajte nas](/kontakt) i pronađite svoj savršeni automobil iz EU!`,
    date: "2026-02-28",
    readTime: "6 min",
    category: "Vodič",
    image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80",
  },
  {
    id: "odrzavanje-premium-automobila",
    title: "Održavanje Premium Automobila: 10 Savjeta za Dugi Vijek",
    excerpt: "Kako pravilno održavati luksuzni rabljeni automobil? Mercedes, BMW, Audi - savjeti za redovito održavanje koji će produžiti vijek vašeg vozila.",
    content: `Premium automobili zahtijevaju posebnu pažnju kada je u pitanju održavanje. Evo 10 ključnih savjeta koji će vam pomoći da vaše vozilo ostane u vrhunskom stanju.

## 1. Redovita Zamjena Ulja

Premium motori zahtijevaju kvalitetno sintetičko ulje. Mijenjajte ga prema preporuci proizvođača, obično svakih 15.000-20.000 km ili jednom godišnje.

## 2. Kvalitetno Gorivo

Koristite gorivo koje preporučuje proizvođač. Za turbo motore, premium gorivo može značajno utjecati na performanse i dugovječnost.

## 3. Redoviti Servisi

Ne preskačite servisne intervale! Ovlašteni servisi poznaju vaše vozilo i imaju pristup najnovijim dijagnostičkim alatima.

## 4. Briga o Gumama

- Provjeravajte tlak svakih 2 tjedna
- Rotirajte gume svakih 10.000 km
- Zamijenite kada profil padne ispod 3mm

## 5. Kočioni Sustav

Premium automobili imaju složene kočione sustave. Redovito provjeravajte:
- Debljinu kočionih pločica
- Stanje diskova
- Razinu kočione tekućine

## 6. Klimatizacija

Servisirajte klimu svake 2 godine. To uključuje:
- Punjenje plinom
- Zamjenu filtera kabine
- Dezinfekciju sustava

## 7. Akumulator

Premium automobili s mnogo elektronike troše više energije. Provjeravajte stanje akumulatora, posebno prije zime.

## 8. Lak i Zaštita

Investirajte u kvalitetnu zaštitu laka:
- Redovito pranje (idealno ručno)
- Voskanje ili keramička zaštita
- Parking u garaži kada je moguće

## 9. Elektronika i Software

Moderni Mercedes, BMW i Audi imaju složenu elektroniku. Redovito ažurirajte softver u ovlaštenom servisu.

## 10. Zimska Priprema

Prije zime provjerite:
- Antifriz
- Zimske gume
- Akumulator
- Grijanje sjedala i ogledala

## Zaključak

Pravilno održavanje premium automobila ne mora biti skupo - redovitost je ključ. Bolje je ulagati u preventivu nego plaćati skupe popravke.

Tražite kvalitetan rabljeni premium automobil? [Pogledajte našu ponudu](/automobili) - sva naša vozila su redovito održavana i dolaze s garancijom.`,
    date: "2026-02-20",
    readTime: "8 min",
    category: "Održavanje",
    image: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=800&q=80",
  },
  {
    id: "rabljeni-vs-novi-automobil",
    title: "Rabljeni vs. Novi Automobil: Što se Više Isplati u 2026?",
    excerpt: "Detaljno usporedba kupnje novog i rabljenog premium automobila. Financijska analiza, deprecijacija, garancija - sve što trebate znati.",
    content: `Jedna od najčešćih dilema kod kupnje automobila je: kupiti novi ili rabljeni? Posebno kada govorimo o premium markama kao što su Mercedes-Benz, BMW i Audi, razlika u cijeni može biti značajna.

## Deprecijacija: Glavni Argument za Rabljeno

Novi automobil gubi **15-25% vrijednosti** čim napusti salon. Nakon 3 godine, prosječni premium automobil vrijedi oko **50-60%** originalne cijene.

### Primjer:
- **Novi Mercedes GLC 300e:** ~75.000€
- **Rabljeni GLC 300e (3 god, 60.000 km):** ~39.000€
- **Ušteda:** ~36.000€!

## Prednosti Rabljenog

### Financijski
- Značajno niža cijena
- Niži troškovi osiguranja
- Manja deprecijacija od točke kupnje
- Mogućnost kupnje višeg modela za isti budžet

### Praktično
- Odmah dostupan (nema čekanja na proizvodnju)
- Poznati problemi modela su već riješeni
- Online recenzije i iskustva vlasnika

## Prednosti Novog

### Garancija
- Tvornička garancija (2-5 godina)
- Potpuno novi dijelovi
- Roadside assistance

### Tehnologija
- Najnovija sigurnosna oprema
- Najnoviji infotainment sustav
- Najnoviji standardi emisija

## Naša Preporuka

Za većinu kupaca, **rabljeni premium automobil star 2-4 godine** nudi najbolji omjer cijene i kvalitete. Dobivate:
- Vrhunsku opremu i tehnologiju
- Značajnu uštedu
- Još uvijek moderan dizajn
- Mogućnost produžene garancije

## NaviMoto Garancija

Kod nas svaki rabljeni automobil dolazi s:
- 150-točkastnom inspekcijom
- Provjerenom poviješću vozila
- Garancijom na stanje pri preuzimanju
- Mogućnošću produžene garancije do 12 mjeseci

[Pogledajte naše trenutne automobile](/automobili) ili nam se [javite za uvoz po narudžbi](/usluge).`,
    date: "2026-02-15",
    readTime: "6 min",
    category: "Savjeti",
    image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&q=80",
  },
];

const categoryColors: Record<string, string> = {
  Savjeti: "bg-accent text-accent-foreground",
  Recenzije: "bg-primary text-primary-foreground",
  Vodič: "bg-secondary text-secondary-foreground",
  Održavanje: "bg-muted text-muted-foreground",
};

const Blog = () => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const jsonLdList = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "NaviMoto Blog - Savjeti o Rabljenim Automobilima",
    description: "Stručni savjeti o kupnji, održavanju i uvozu premium rabljenih automobila u Hrvatskoj.",
    url: "https://navimoto.lovable.app/blog",
    publisher: {
      "@type": "Organization",
      name: "NaviMotion j.d.o.o.",
      url: "https://navimoto.lovable.app",
    },
    blogPost: blogPosts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      datePublished: post.date,
      author: {
        "@type": "Organization",
        name: "NaviMotion j.d.o.o.",
      },
      url: `https://navimoto.lovable.app/blog#${post.id}`,
    })),
  };

  const jsonLdArticle = selectedPost
    ? {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: selectedPost.title,
        description: selectedPost.excerpt,
        datePublished: selectedPost.date,
        author: {
          "@type": "Organization",
          name: "NaviMotion j.d.o.o.",
        },
        publisher: {
          "@type": "Organization",
          name: "NaviMotion j.d.o.o.",
          url: "https://navimoto.lovable.app",
        },
        url: `https://navimoto.lovable.app/blog#${selectedPost.id}`,
        mainEntityOfPage: `https://navimoto.lovable.app/blog#${selectedPost.id}`,
      }
    : null;

  const renderMarkdown = (text: string) => {
    const lines = text.split("\n");
    const elements: JSX.Element[] = [];
    let listItems: string[] = [];

    const flushList = () => {
      if (listItems.length > 0) {
        elements.push(
          <ul key={`list-${elements.length}`} className="space-y-2 mb-6 ml-4">
            {listItems.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-muted-foreground">
                <span className="text-accent mt-1 shrink-0">•</span>
                <span dangerouslySetInnerHTML={{ __html: formatInline(item) }} />
              </li>
            ))}
          </ul>
        );
        listItems = [];
      }
    };

    const formatInline = (text: string) => {
      return text
        .replace(/\*\*(.*?)\*\*/g, '<strong class="text-foreground font-semibold">$1</strong>')
        .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-accent hover:underline">$1</a>');
    };

    lines.forEach((line, index) => {
      const trimmed = line.trim();

      if (trimmed.startsWith("## ")) {
        flushList();
        elements.push(
          <h2 key={index} className="text-2xl font-bold text-foreground mt-8 mb-4">
            {trimmed.replace("## ", "")}
          </h2>
        );
      } else if (trimmed.startsWith("### ")) {
        flushList();
        elements.push(
          <h3 key={index} className="text-xl font-semibold text-foreground mt-6 mb-3">
            {trimmed.replace("### ", "")}
          </h3>
        );
      } else if (trimmed.startsWith("- ")) {
        listItems.push(trimmed.replace("- ", ""));
      } else if (trimmed === "") {
        flushList();
      } else {
        flushList();
        elements.push(
          <p
            key={index}
            className="text-muted-foreground leading-relaxed mb-4"
            dangerouslySetInnerHTML={{ __html: formatInline(trimmed) }}
          />
        );
      }
    });

    flushList();
    return elements;
  };

  if (selectedPost) {
    return (
      <div className="min-h-screen bg-background">
        <SEOHead
          title={`${selectedPost.title} | NaviMoto Blog`}
          description={selectedPost.excerpt}
          canonical={`https://navimoto.lovable.app/blog#${selectedPost.id}`}
          jsonLd={jsonLdArticle!}
        />
        <Navigation />
        <main className="pt-32 pb-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <Button
                variant="ghost"
                className="mb-6 text-muted-foreground hover:text-foreground"
                onClick={() => setSelectedPost(null)}
              >
                <ChevronLeft className="h-4 w-4 mr-1" />
                Natrag na blog
              </Button>

              <img
                src={selectedPost.image}
                alt={selectedPost.title}
                className="w-full h-64 md:h-96 object-cover rounded-lg mb-8"
                loading="lazy"
              />

              <div className="flex items-center gap-4 mb-6">
                <Badge className={categoryColors[selectedPost.category]}>
                  {selectedPost.category}
                </Badge>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  {new Date(selectedPost.date).toLocaleDateString("hr-HR")}
                </div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  {selectedPost.readTime}
                </div>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
                {selectedPost.title}
              </h1>

              <article className="prose-custom">{renderMarkdown(selectedPost.content)}</article>

              {/* CTA */}
              <div className="mt-12 p-8 bg-card rounded-lg border border-border text-center">
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  Tražite Premium Rabljeni Automobil?
                </h3>
                <p className="text-muted-foreground mb-6">
                  Pogledajte našu trenutnu ponudu ili nas kontaktirajte za uvoz po narudžbi.
                </p>
                <div className="flex gap-4 justify-center flex-wrap">
                  <Link
                    to="/automobili"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground font-semibold rounded-lg hover:bg-accent/90 transition-colors"
                  >
                    🚗 Pogledajte automobile
                  </Link>
                  <Link
                    to="/usluge"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-card border border-border text-foreground font-semibold rounded-lg hover:bg-accent/10 transition-colors"
                  >
                    🔧 Usluga uvoza
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </main>
        <Footer language="hr" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Blog - Savjeti o Rabljenim Automobilima | NaviMoto Split"
        description="Stručni savjeti o kupnji, održavanju i uvozu premium rabljenih automobila. Mercedes, BMW, Audi vodič za kupce u Hrvatskoj."
        canonical="https://navimoto.lovable.app/blog"
        jsonLd={jsonLdList}
      />
      <Navigation />
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Blog
            </h1>
            <p className="text-lg text-muted-foreground">
              Stručni savjeti i vodiči o kupnji, održavanju i uvozu premium rabljenih automobila u Hrvatskoj.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {blogPosts.map((post) => (
              <Card
                key={post.id}
                className="overflow-hidden hover:shadow-[var(--shadow-premium)] transition-all duration-300 group bg-card cursor-pointer"
                onClick={() => setSelectedPost(post)}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <Badge className={`absolute top-4 right-4 ${categoryColors[post.category]}`}>
                    {post.category}
                  </Badge>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-3 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {new Date(post.date).toLocaleDateString("hr-HR")}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime}
                    </div>
                  </div>
                  <h2 className="text-xl font-bold mb-3 text-foreground group-hover:text-accent transition-colors line-clamp-2">
                    {post.title}
                  </h2>
                  <p className="text-muted-foreground text-sm line-clamp-3 mb-4">
                    {post.excerpt}
                  </p>
                  <span className="text-accent font-medium text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                    Pročitaj više
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <Footer language="hr" />
    </div>
  );
};

export default Blog;
