import { useState, useEffect, useRef } from "react";
import porscheSplitImg from "@/assets/porsche-split-vodic.jpg";
import navimotionPorscheImg from "@/assets/navimotion-porsche.jpg";
import hibridiVodicImg from "@/assets/blog-hibridi-vodic.jpg";
import hibridiPrijevozImg from "@/assets/blog-hibridi-premium-prijevoz.jpg";
import uvozHibridaImg from "@/assets/blog-uvoz-hibrida-ppmv.jpg";
import odrzavanjeHibridaImg from "@/assets/blog-odrzavanje-hibrida.jpg";
import krajDizelaImg from "@/assets/blog-kraj-ere-dizela.jpg";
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
  seoTitle?: string;
  metaDescription?: string;
}

const blogPosts: BlogPost[] = [
  {
    id: "luksuzni-rent-a-car-dalmacija",
    title: "Zašto je luksuzni rent-a-car savršen izbor za istraživanje Dalmacije",
    seoTitle: "Luksuzni rent-a-car za istraživanje Dalmacije | NaviMotion",
    metaDescription: "Zašto odabrati premium vozilo za putovanje Dalmacijom i obalom oko Splita: udobnost, sigurnost i savršeno održavana vozila.",
    excerpt: "Vožnja jadranskom obalom i istraživanje skrivenih dragulja oko Splita zahtijevaju vozilo koje nudi više od pukog prijevoza od točke A do točke B. Luksuzni rent-a-car segment doživljava procvat jer gosti sve više traže premium iskustvo, potpunu udobnost i maksimalnu sigurnost.",
    content: `## Više od prijevoza

Vožnja jadranskom obalom i istraživanje skrivenih dragulja oko Splita zahtijevaju vozilo koje nudi više od pukog prijevoza od točke A do točke B. Luksuzni rent-a-car segment doživljava procvat jer gosti sve više traže premium iskustvo, potpunu udobnost i maksimalnu sigurnost.

## Premium iskustvo na cesti

Odabir premium limuzine ili prostranog SUV-a osigurava da svako putovanje prođe u besprijekornoj tišini i uz vrhunsku klimatizaciju. Umjesto stresa oko neprovjerenih vozila, premium najam garantira savršeno održavana vozila s vrhunskim paketima opreme, čime sam put postaje jednako važan i ugodan kao i sama destinacija.

## Zaključak

Za više informacija o vozilima i uvjetima [kontaktirajte nas](/#contact).`,
    date: "2026-11-03",
    readTime: "2 min",
    category: "Najam",
    image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=800&q=80",
  },
  {
    id: "vlastiti-auto-ili-najam-uber-bolt",
    title: "Isplati li se više voziti vlastiti auto ili unajmiti vozilo za platforme poput Ubera i Bolta?",
    seoTitle: "Vlastiti auto ili najam za Uber i Bolt? | NaviMotion",
    metaDescription: "Isplati li se voziti Uber ili Bolt vlastitim autom ili unajmiti vozilo? Usporedba troškova, amortizacije i servisa za vozače.",
    excerpt: "Početnici u svijetu ridesharinga često kreću s vlastitim vozilima, no ubrzo shvaćaju da skriveni troškovi drastično smanjuju profit. Svakodnevna gradska vožnja, gužve i stotine putnika tjedno ubrzano troše komponente automobila, a pad vrijednosti vlastitog vozila postaje ogroman teret.",
    content: `## Skriveni troškovi vlastitog vozila

Početnici u svijetu ridesharinga često kreću s vlastitim vozilima, no ubrzo shvaćaju da skriveni troškovi drastično smanjuju profit. Svakodnevna gradska vožnja, gužve i stotine putnika tjedno ubrzano troše komponente automobila, a pad vrijednosti vlastitog vozila postaje ogroman teret.

## Fiksni trošak umjesto iznenađenja

Dugoročni najam vozila namjenskih za taksi prijevoz rješava taj problem fiksnim tjednim ili mjesečnim troškom. U cijenu najma obično su uključeni svi servisi, skupa osiguranja, pa čak i zamjensko vozilo u slučaju kvara. Na taj način vozač točno zna koliki mu je trošak poslovanja i štiti svoju privatnu imovinu.

## Zaključak

Razmišljate o vozilu za rad na platformama? [Kontaktirajte nas](/#contact) ili pogledajte [ponudu vozila](/automobili).`,
    date: "2026-11-03",
    readTime: "2 min",
    category: "Poslovni korisnici",
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80",
  },
  {
    id: "standardi-uber-black-vozilo",
    title: "Standardi za Uber Black: Što čini savršeno vozilo za premium transfere",
    seoTitle: "Uber Black standardi: savršeno vozilo za premium transfere | NaviMotion",
    metaDescription: "Koje kriterije mora zadovoljiti vozilo za Uber Black i premium transfere – boja, interijer, prostor i zašto su hibridne limuzine favoriti.",
    excerpt: "Klijentela koja naručuje premium usluge poput Uber Blacka očekuje besprijekornu razinu usluge i komfora. Vozila u ovoj kategoriji moraju zadovoljiti stroge kriterije, koji najčešće uključuju elegantnu crnu boju, zatamnjena stakla, prostranu unutrašnjost i sjedala presvučena vrhunskom kožom.",
    content: `## Što očekuju klijenti

Klijentela koja naručuje premium usluge poput Uber Blacka očekuje besprijekornu razinu usluge i komfora. Vozila u ovoj kategoriji moraju zadovoljiti stroge kriterije, koji najčešće uključuju elegantnu crnu boju, zatamnjena stakla, prostranu unutrašnjost i sjedala presvučena vrhunskom kožom.

## Zašto hibridne limuzine

Uz to, vozači moraju osigurati savršenu čistoću i ugodnu, tihu atmosferu. Zbog toga su luksuzne hibridne limuzine apsolutni favoriti u ovom segmentu. Bešumno kretanje na električni pogon, obilje prostora za noge i napredni ovjes stvaraju okruženje u kojem se putnici mogu potpuno opustiti.

## Zaključak

Tražite limuzinu za premium transfere? Pogledajte [ponudu vozila](/automobili) ili nas [kontaktirajte](/#contact).`,
    date: "2026-11-03",
    readTime: "2 min",
    category: "Poslovni korisnici",
    image: "https://images.unsplash.com/photo-1485291571150-772bcfc10da5?w=800&q=80",
  },
  {
    id: "fleet-management-profesionalni-vozaci",
    title: "Prednosti specijaliziranog fleet managementa za profesionalne vozače",
    seoTitle: "Fleet management za profesionalne vozače | NaviMotion",
    metaDescription: "Prednosti specijaliziranog upravljanja voznim parkom za taksi i ridesharing vozače: servisi, gume, štete i manje izgubljenih dana.",
    excerpt: "Upravljanje voznim parkom postalo je okosnica modernog taksi poslovanja. Umjesto da vozač sam brine o terminima tehničkog pregleda, zamjeni guma, nabavi dijelova i rješavanju šteta, sve te logističke noćne more preuzima specijalizirana tvrtka.",
    content: `## Okosnica taksi poslovanja

Upravljanje voznim parkom postalo je okosnica modernog taksi poslovanja. Umjesto da vozač sam brine o terminima tehničkog pregleda, zamjeni guma, nabavi dijelova i rješavanju šteta, sve te logističke noćne more preuzima specijalizirana tvrtka.

## Vozač se bavi vožnjom, ne logistikom

Tvrtke koje nude vozila za ridesharing platforme imaju vlastite servisne mreže i podršku koja vozačima omogućuje da budu na cesti i zarađuju, umjesto da gube dane po radionicama. Takav model poslovanja eliminira stres neočekivanih kvarova i omogućuje vozačima da se potpuno fokusiraju na pružanje vrhunske usluge klijentima.

## Zaključak

Za suradnju i vozila za vaš vozni park [kontaktirajte nas](/#contact).`,
    date: "2026-11-03",
    readTime: "2 min",
    category: "Poslovni korisnici",
    image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&q=80",
  },
  {
    id: "ljetna-sezona-split-najam-automobila",
    title: "Ljetna sezona u Splitu: Kako izbjeći zamke pri najmu automobila",
    seoTitle: "Najam automobila u Splitu ljeti: kako izbjeći zamke | NaviMotion",
    metaDescription: "Kako izbjeći prenapuhane cijene i skrivene troškove pri najmu automobila u Splitu tijekom ljetne sezone: osiguranje, franšiza i uvjeti.",
    excerpt: "Tijekom ljetnih mjeseci, potražnja za rent-a-car uslugama leti u nebo, što često dovodi do prenapuhanih cijena i sumnjivih ponuda na tržištu. Kako biste izbjegli skrivene troškove, ključno je birati provjerene lokalne tvrtke koje nude transparentne uvjete najma bez sitnih slova ugovora.",
    content: `## Ljetna potražnja i cijene

Tijekom ljetnih mjeseci, potražnja za rent-a-car uslugama leti u nebo, što često dovodi do prenapuhanih cijena i sumnjivih ponuda na tržištu. Kako biste izbjegli skrivene troškove, ključno je birati provjerene lokalne tvrtke koje nude transparentne uvjete najma bez sitnih slova ugovora.

## Na što obratiti pažnju

Uvijek provjerite što točno pokriva osnovno osiguranje i koliki je iznos franšize. Pouzdan rent-a-car partner pružit će vam detaljne upute, besprijekorno čisto i sigurno vozilo spremno za najzahtjevnije ljetne rute, osiguravajući bezbrižan početak odmora.

## Zaključak

Pogledajte našu ponudu [najma vozila](/najam) ili nas [kontaktirajte](/#contact).`,
    date: "2026-11-03",
    readTime: "2 min",
    category: "Najam",
    image: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800&q=80",
  },
  {
    id: "vodic-kroz-hibride-mild-full-plug-in",
    title: "Vodič kroz hibride: Razlike između Mild, Full i Plug-in hibrida",
    seoTitle: "Mild, Full ili Plug-in hibrid: razlike i odabir | NaviMotion",
    metaDescription: "Koja je razlika između Mild (MHEV), Full (HEV) i Plug-in (PHEV) hibrida? Saznajte kako rade i koji se sustav najviše isplati za vašu vožnju.",
    excerpt: "Razlike između MHEV, HEV i PHEV sustava i kako odabrati hibrid koji odgovara vašim dnevnim rutinama.",
    content: `## Tri vrste hibrida

Kupnja hibridnog vozila donosi brojne prednosti, ali tržište danas nudi tri potpuno različita sustava. Mild Hybrid (MHEV) koristi mali elektromotor isključivo kao pomoć benzinskom ili dizelskom motoru pri ubrzanju i radu start-stop sustava, čime minimalno smanjuje potrošnju bez mogućnosti vožnje samo na struju. Full Hybrid (HEV), kakav je popularizirala Toyota, ima snažniju bateriju koja se puni isključivo u vožnji i regenerativnim kočenjem, a omogućuje kratke relacije po gradu potpuno bešumno i na električni pogon.

## Plug-in hibrid: most prema električnoj vožnji

Za najzahtjevnije vozače, Plug-in Hybrid (PHEV) predstavlja savršen most između klasičnih i električnih automobila. PHEV vozila dolaze s velikim baterijama koje se pune na utičnicu, osiguravajući između 50 i 100 kilometara čiste električne domene, dok se za duža putovanja oslanjaju na snažan motor s unutarnjim izgaranjem. Odabir ovisi o vašim dnevnim rutinama, ali za gradske i prigradske uvjete, PHEV i HEV sustavi donose najveću financijsku isplativost.

## Zaključak

Pogledajte hibridna vozila u našoj [ponudi](/automobili) ili nas [kontaktirajte](/#contact) za savjet pri odabiru.`,
    date: "2026-11-02",
    readTime: "3 min",
    category: "Hibridi",
    image: hibridiVodicImg,
  },
  {
    id: "hibridi-premium-prijevoz-uber-black",
    title: "Zašto su hibridi superioran izbor za premium prijevoz i Uber Black flote?",
    seoTitle: "Hibridi za premium prijevoz i Uber Black flote | NaviMotion",
    metaDescription: "Zašto su hibridna vozila najbolji izbor za luksuzni prijevoz putnika i Uber Black flote: tišina, udobnost i niži operativni troškovi.",
    excerpt: "Tišina u kabini, uglađena vožnja i niži troškovi – zašto profesionalni vozači prelaze na hibride.",
    content: `## Udobnost koju putnici primjećuju

Standardi u luksuznom prijevozu putnika drastično su se promijenili, a uglađenost vožnje postala je važnija od sirove snage. Hibridna vozila, posebice u premium segmentu, omogućuju potpuno nečujno kretanje u gradskim gužvama, eliminirajući vibracije motora koje umaraju putnike tijekom vožnje. Klijenti koji koriste usluge poput Uber Blacka sve više cijene ekološku osviještenost i tišinu u kabini koju može pružiti samo električni pogon pri niskim brzinama.

## Isplativost za flotu

S operativne strane, hibridi donose drastično smanjenje troškova goriva u kreni-stani uvjetima koji su svakodnevica profesionalnih vozača. Regenerativno kočenje smanjuje habanje kočionih pločica i diskova, čime se produžuje interval redovnih servisa. Prelazak flote na hibridni pogon nije samo ekološki iskorak, već proračunata poslovna odluka koja podiže razinu usluge uz istovremenu optimizaciju operativnih troškova.

## Zaključak

Opremate flotu? Pogledajte premium hibride u [ponudi](/automobili) ili nas [kontaktirajte](/#contact) za ponudu za više vozila.`,
    date: "2026-11-01",
    readTime: "3 min",
    category: "Poslovni korisnici",
    image: hibridiPrijevozImg,
  },
  {
    id: "uvoz-hibridnih-vozila-ppmv-usteda",
    title: "Uvoz hibridnih vozila u Hrvatsku: Kako maksimizirati uštedu na PPMV-u?",
    seoTitle: "Uvoz hibrida u Hrvatsku: kako uštedjeti na PPMV-u | NaviMotion",
    metaDescription: "Kako niska emisija CO2 kod hibrida i plug-in hibrida smanjuje PPMV pri uvozu vozila iz EU i Njemačke u Hrvatsku.",
    excerpt: "Niska emisija CO2 kod hibrida značajno smanjuje PPMV – za isti budžet dobivate novije i bolje opremljeno vozilo.",
    content: `## Kako se računa PPMV za hibride

Unos vozila iz Europske unije, posebice iz Njemačke, već je godinama najpopularniji način za kupnju provjerenih automobila s bogatom opremom. Međutim, prilikom unosa hibridnih vozila, matematika postaje iznimno naklonjena kupcu. Poseban porez na motorna vozila (PPMV) u Hrvatskoj izračunava se na temelju vrijednosti vozila i emisije CO2. Budući da hibridi, a naročito Plug-in hibridi, imaju službeno deklariranu iznimno nisku emisiju CO2 (često ispod 50 g/km), ekološka komponenta poreza pada na minimum ili se u potpunosti ukida.

## Više automobila za isti budžet

Ova razlika u davanjima omogućuje uvoznicima i kupcima da za isti budžet nabave vozilo više klase, novijeg godišta ili s boljim paketom opreme u usporedbi s čistim dizelašima. Uz transparentan proces unosa i pažljivo odabran model, hibrid iz uvoza predstavlja najpametniju investiciju na današnjem tržištu rabljenih automobila.

## Zaključak

Izračunajte okvirni PPMV u našem [kalkulatoru](/kalkulator) ili nas [kontaktirajte](/#contact).`,
    date: "2026-10-31",
    readTime: "3 min",
    category: "Uvoz",
    image: uvozHibridaImg,
  },
  {
    id: "odrzavanje-hibrida-baterije-troskovi",
    title: "Održavanje hibrida: Mitovi o baterijama i stvarni troškovi servisa",
    seoTitle: "Održavanje hibrida: mitovi o baterijama i troškovi servisa | NaviMotion",
    metaDescription: "Koliko traje baterija hibrida i koliko košta servis? Razbijamo mitove i uspoređujemo troškove održavanja hibrida i dizelaša.",
    excerpt: "Trajnost baterije i stvarni troškovi servisa – zašto je hibrid često jeftiniji za održavanje od dizelaša.",
    content: `## Koliko zapravo traje baterija

Najčešći strah pri prelasku na hibridna vozila vezan je uz trajnost baterije i potencijalno skupe popravke. Praksa i podaci s tržišta pokazuju potpuno drugačiju sliku. Hibridni sustavi dizajnirani su tako da nikada ne prazne bateriju do nule niti je pune do 100%, čime se drastično produžuje njezin životni vijek. Većina proizvođača nudi jamstva na baterijske sklopove u trajanju od 8 godina ili 160.000 kilometara, a mnoga vozila prelaze i dvostruko više bez značajnog pada kapaciteta.

## Redovno održavanje i troškovi

Što se tiče redovnog održavanja, hibridi su zapravo jeftiniji za posjedovanje od klasičnih dizelaša. Nemaju osjetljive komponente poput DPF filtera, dvomasenih zamašnjaka ili alternatora koji često stradaju u gradskoj vožnji. Benzinski motor u hibridu radi na nižim okretajima i pod manjim opterećenjem, dok regenerativni sustav preuzima većinu posla pri kočenju, čuvajući kočioni sustav godinama.

## Zaključak

Sva vozila u našoj [ponudi](/automobili) prolaze provjeru prije prodaje. Za pitanja nas [kontaktirajte](/#contact).`,
    date: "2026-10-30",
    readTime: "3 min",
    category: "Savjeti",
    image: odrzavanjeHibridaImg,
  },
  {
    id: "kraj-ere-dizelasa-luksuzni-segment",
    title: "Kraj ere dizelaša u luksuznom segmentu: Budućnost je elektrificirana",
    seoTitle: "Kraj ere dizelaša u luksuznom segmentu | NaviMotion",
    metaDescription: "Zašto premium proizvođači prelaze na plug-in hibride i kako to utječe na vrijednost rabljenih luksuznih vozila.",
    excerpt: "Premium brendovi svoje najnaprednije tehnologije danas rezerviraju za plug-in hibride. Što to znači za kupce?",
    content: `## Zašto dizel gubi primat

Dugogodišnja dominacija dizelskih motora u velikim limuzinama i SUV vozilima bliži se kraju. Postrožene ekološke norme i najave zabrana ulaska vozilima s unutarnjim izgaranjem u centre velikih europskih gradova natjerale su proizvođače na brzu tranziciju. Premium brendovi danas svoje najnaprednije tehnologije i najveće snage rezerviraju upravo za Plug-in hibridne modele, ostavljajući dizelaše u drugom planu.

## Što to znači za vozače

Za vozače to znači da moderni PHEV nudi najbolje od oba svijeta: ubrzanja i tišinu sportskih električnih automobila, uz domet i brzinu točenja goriva klasičnih benzinaca. Tržište rabljenih vozila već pokazuje kako luksuzni hibridi puno bolje drže cijenu od svojih dizelskih ekvivalenata. Investicija u hibridnu tehnologiju danas znači osiguranje mobilnosti, visoke preprodajne vrijednosti i tehnološke superiornosti za cijelo nadolazeće desetljeće.

## Zaključak

Pogledajte premium plug-in hibride u našoj [ponudi](/automobili) ili nas [kontaktirajte](/#contact).`,
    date: "2026-10-29",
    readTime: "3 min",
    category: "Hibridi",
    image: krajDizelaImg,
  },
  {
    id: "provjera-rabljenog-auta-checklista",
    title: "Provjera rabljenog automobila prije kupnje: Checklista u 12 koraka",
    seoTitle: "Provjera rabljenog auta prije kupnje – checklista | NaviMotion",
    metaDescription: "Na što paziti pri pregledu rabljenog automobila? Checklista u 12 koraka: dokumenti, karoserija, motor, probna vožnja i dijagnostika.",
    excerpt: "Pregled rabljenog automobila ne mora biti stresan. Donosimo checklistu u 12 koraka koja vam pomaže izbjeći skupe pogreške.",
    content: `Kupnja rabljenog automobila jedna je od većih financijskih odluka. Dobra vijest: većina problema može se otkriti prije potpisa ugovora, ako znate gdje gledati.

## Dokumenti i povijest

- **Prometna dozvola i vlasnik:** ime prodavatelja mora odgovarati vlasniku ili mora postojati punomoć.
- **VIN broj:** usporedite broj na vozilu (vjetrobransko staklo, okvir vrata) s dokumentima.
- **Servisna knjižica:** tražite pečate ili digitalni zapis servisa, s kilometrima i datumima.
- **Povijest vozila:** provjerite prijašnje štete i kilometražu putem dostupnih online servisa.

## Karoserija i interijer

- **Razmaci između panela:** neujednačeni razmaci često znače popravak nakon sudara.
- **Debljina laka:** mjerač debljine laka brzo otkriva prebojane dijelove.
- **Hrđa:** pregledajte pragove, rubove blatobrana i donji dio vrata – posebno kod vozila s obale.
- **Istrošenost interijera:** upravljač, papučice i sjedalo vozača moraju odgovarati prijeđenim kilometrima.

## Motor i probna vožnja

- **Hladan start:** zamolite da motor ne bude zagrijan prije dolaska.
- **Zvukovi i dim:** kuckanje, zviždanje ili plavi/crni dim upozoravaju na kvar.
- **Mjenjač i kočnice:** promjene brzina moraju biti glatke, a kočenje ravno.
- **Dijagnostika:** očitanje grešaka putem OBD uređaja otkriva skrivene probleme.

## Zaključak

Provjera traje sat vremena, a može vam uštedjeti tisuće eura. Sva vozila u našoj [ponudi](/automobili) prolaze detaljnu provjeru, a za pitanja nas [kontaktirajte](/#contact).`,
    date: "2026-10-09",
    readTime: "6 min",
    category: "Savjeti",
    image: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=800&q=80",
  },
  {
    id: "vraceni-kilometri-kako-prepoznati",
    title: "Vraćeni kilometri: Kako prepoznati namještenu kilometražu",
    seoTitle: "Kako prepoznati vraćene kilometre na rabljenom autu | NaviMotion",
    metaDescription: "Vraćeni kilometri jedan su od najčešćih problema rabljenih vozila. Saznajte znakove namještene kilometraže i kako se zaštititi.",
    excerpt: "Namještena kilometraža skriva stvarno stanje vozila. Ovo su znakovi na koje morate obratiti pozornost.",
    content: `Smanjivanje kilometraže ilegalna je praksa, ali se i dalje pojavljuje na tržištu rabljenih vozila. Auto s "manje" kilometara prodaje se skuplje, a kupac kasnije plaća popravke.

## Najčešći znakovi

- **Istrošenost ne odgovara kilometrima:** sjajan upravljač, izlizane papučice ili ulegnuto sjedalo kod auta s malo kilometara.
- **Nedostaje servisna povijest:** prazna ili "izgubljena" servisna knjižica razlog je za oprez.
- **Nelogični zapisi:** kilometri u servisnim zapisima ili na tehničkom pregledu veći su od trenutnih.
- **Nova naljepnica servisa bez računa:** naljepnica na stupu vrata nije dokaz.

## Kako se zaštititi

- **Usporedite zapise:** podaci s tehničkih pregleda i servisa trebaju rasti kroz vrijeme.
- **Dijagnostika:** neki kontrolni moduli pamte kilometre neovisno o instrument ploči.
- **Kupujte od provjerenog prodavatelja:** tražite pisano jamstvo za kilometražu u ugovoru.

## Zaključak

Ako vam se ponuda čini predobrom, vjerojatno jest. Kod nas dobivate transparentnu povijest vozila – pogledajte [ponudu automobila](/automobili).`,
    date: "2026-10-08",
    readTime: "5 min",
    category: "Savjeti",
    image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80",
  },
  {
    id: "dizel-ili-benzin-2026",
    title: "Dizel ili benzin u 2026.: Koji motor odabrati?",
    seoTitle: "Dizel ili benzin 2026 – koji motor odabrati | NaviMotion",
    metaDescription: "Dizel ili benzin? Usporedba potrošnje, održavanja i isplativosti ovisno o tome koliko i gdje vozite.",
    excerpt: "Odluka između dizela i benzina ovisi o vašem načinu vožnje. Donosimo jasnu usporedbu prednosti i mana.",
    content: `Dizel je godinama bio prvi izbor hrvatskih vozača. Danas izbor nije tako jednostavan – odgovor ovisi o tome koliko, gdje i kako vozite.

## Kada je dizel bolji izbor

- **Puno kilometara:** ako godišnje prelazite veliku kilometražu, posebno autocestom.
- **Niža potrošnja:** dizel troši manje goriva na duljim relacijama.
- **Vuča:** veći okretni moment pomaže pri vuči prikolice ili kamp kućice.

## Kada je benzin bolji izbor

- **Gradska vožnja:** kratke relacije ne odgovaraju filteru čestica (DPF) kod dizela.
- **Jednostavnije održavanje:** manje skupih komponenti poput DPF-a i AdBlue sustava.
- **Mirniji rad:** tiši motor i ugodnija vožnja na kraćim relacijama.

## Treća opcija: hibrid

Za vozače koji puno voze po gradu, hibrid ili plug-in hibrid može biti najisplativiji. Više o tome pročitajte u našem članku o plug-in hibridima.

## Zaključak

Napravite jednostavan izračun: koliko kilometara godišnje vozite i gdje. Pomoći ćemo vam odabrati pravo vozilo – [kontaktirajte nas](/#contact).`,
    date: "2026-10-07",
    readTime: "5 min",
    category: "Vodič",
    image: "https://images.unsplash.com/photo-1545262810-77515befe149?w=800&q=80",
  },
  {
    id: "elektricni-auto-dalmacija",
    title: "Električni automobil u Dalmaciji: Punjenje, doseg i iskustva",
    seoTitle: "Električni auto u Dalmaciji – punjenje i doseg | NaviMotion",
    metaDescription: "Isplati li se električni automobil u Splitu i Dalmaciji? Sve o punjenju kod kuće, javnim punionicama i dosegu ljeti i zimi.",
    excerpt: "Je li električni automobil praktičan za život u Dalmaciji? Odgovaramo na najčešća pitanja o punjenju i dosegu.",
    content: `Električni automobili sve su češći na hrvatskim cestama. Blaga dalmatinska klima i kraće gradske relacije čine ih zanimljivom opcijom za mnoge vozače.

## Punjenje kod kuće

- **Kućni punjač (wallbox):** najpraktičnije i najjeftinije rješenje za svakodnevno punjenje.
- **Obična utičnica:** moguće, ali sporo – prikladno samo za povremeno punjenje.
- **Noćna tarifa:** punjenjem noću dodatno smanjujete trošak.

## Javne punionice

Mreža punionica uz autoceste i u gradovima stalno raste. Prije dužeg puta isplanirajte stanice putem aplikacije.

## Doseg kroz godišnja doba

- **Ljeto:** klima utječe na doseg, ali manje od grijanja zimi.
- **Zima:** hladnoća smanjuje doseg; dizalica topline (toplinska pumpa) pomaže.
- **Brzina:** vožnja autocestom troši bateriju brže od gradske vožnje.

## Rabljeni električni auto

Kod kupnje rabljenog EV-a najvažnije je stanje baterije (SoH). Tražite izvještaj o zdravlju baterije prije kupnje.

## Zaključak

Ako imate mogućnost punjenja kod kuće, električni auto može biti vrlo isplativ. Za pomoć pri odabiru [javite nam se](/#contact).`,
    date: "2026-10-06",
    readTime: "6 min",
    category: "Vodič",
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&q=80",
  },
  {
    id: "priprema-auta-za-prodaju",
    title: "Kako pripremiti automobil za prodaju i dobiti bolju cijenu",
    seoTitle: "Kako pripremiti auto za prodaju – savjeti | NaviMotion",
    metaDescription: "Savjeti kako pripremiti automobil za prodaju: čišćenje, dokumenti, sitni popravci i realna cijena. Besplatna procjena vrijednosti.",
    excerpt: "Dobro pripremljen automobil prodaje se brže i skuplje. Evo što napraviti prije nego objavite oglas ili ga ponudite na otkup.",
    content: `Prvi dojam prodaje automobil. Nekoliko jednostavnih koraka može značajno podići cijenu koju ćete dobiti.

## Čišćenje i izgled

- **Detaljno pranje:** vanjsko pranje, poliranje i čišćenje felgi.
- **Interijer:** usisavanje, čišćenje sjedala i uklanjanje mirisa.
- **Motorni prostor:** uredan motorni prostor ostavlja dojam brige o vozilu.

## Dokumenti

- **Servisna knjižica i računi:** dokaz redovnog održavanja povećava povjerenje kupca.
- **Rezervni ključ i priručnik:** njihov nedostatak smanjuje vrijednost.
- **Važeći tehnički pregled:** auto s registracijom lakše se prodaje.

## Sitni popravci

Zamijenite pregorjele žarulje, metlice brisača i nadolijte tekućine. Veće popravke ne morate raditi – često se ne isplate.

## Realna cijena

Provjerite okvirnu vrijednost u našem [kalkulatoru procjene](/kalkulator) i usporedite sa sličnim oglasima.

## Brža opcija: otkup

Ako ne želite čekati kupce, ponudite nam vozilo na otkup – [zatražite ponudu](/kalkulator) i dobit ćete odgovor brzo.`,
    date: "2026-10-05",
    readTime: "5 min",
    category: "Savjeti",
    image: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=800&q=80",
  },
  {
    id: "registracija-tehnicki-pregled",
    title: "Registracija i tehnički pregled: Što trebate znati",
    seoTitle: "Registracija vozila i tehnički pregled u Hrvatskoj | NaviMotion",
    metaDescription: "Vodič kroz registraciju i tehnički pregled vozila u Hrvatskoj: potrebni dokumenti, najčešći razlozi pada i savjeti za pripremu.",
    excerpt: "Tehnički pregled ne mora biti stresan. Saznajte što pripremiti i koji su najčešći razlozi zbog kojih auto ne prođe.",
    content: `Godišnja registracija obavezna je za svako vozilo u prometu. Uz malo pripreme, tehnički pregled prolazi bez problema.

## Što ponijeti

- **Prometna dozvola** i osobna iskaznica.
- **Polica obveznog osiguranja** (AO) – može se ugovoriti i na samoj stanici.
- **Oprema:** prva pomoć, sigurnosni trokut i reflektirajući prsluk.

## Najčešći razlozi pada

- **Svjetla:** pregorjele žarulje ili loše podešena svjetla.
- **Kočnice:** neujednačeno kočenje lijevo-desno.
- **Gume:** premala dubina profila.
- **Ispušni plinovi:** prekoračene vrijednosti emisija.
- **Lampica greške:** upaljene kontrolne lampice na ploči.

## Savjet

Napravite brzu provjeru tjedan dana prije pregleda: svjetla, gume, brisači i tekućine. Tako izbjegavate ponovni dolazak.

## Uvezeno vozilo

Kod uvoza iz EU potrebni su dodatni koraci i plaćanje PPMV-a. Izračunajte trošak u našem [kalkulatoru uvoza](/kalkulator) ili prepustite uvoz nama putem [naših usluga](/usluge).`,
    date: "2026-10-04",
    readTime: "5 min",
    category: "Vodič",
    image: "https://images.unsplash.com/photo-1486006920555-c77dcf18193c?w=800&q=80",
  },
  {
    id: "klima-u-automobilu-ljeto",
    title: "Klima u automobilu: Održavanje za vruća dalmatinska ljeta",
    seoTitle: "Održavanje klime u autu – savjeti za ljeto | NaviMotion",
    metaDescription: "Kako održavati klima uređaj u automobilu? Punjenje plina, filter kabine, dezinfekcija i savjeti za vruće ljetne dane.",
    excerpt: "Ljeti u Dalmaciji klima u autu je nužnost. Ovo su savjeti kako da radi besprijekorno i ne razvija neugodne mirise.",
    content: `Kada temperature prijeđu 35 °C, ispravna klima postaje pitanje udobnosti i sigurnosti. Redovno održavanje produljuje vijek sustava.

## Redovno održavanje

- **Servis klime:** provjera i nadopuna rashladnog plina prema preporuci proizvođača.
- **Filter kabine:** zamijenite ga barem jednom godišnje – utječe na zrak koji udišete.
- **Dezinfekcija:** uklanja bakterije i neugodne mirise iz sustava.

## Savjeti za korištenje

- **Prozračite auto prije uključivanja klime:** otvorite prozore na minutu.
- **Ne pretjerujte s razlikom temperature:** prevelika razlika između vani i unutra opterećuje organizam.
- **Koristite klimu i zimi:** povremeno uključivanje održava brtve podmazanima i suši zrak.
- **Isključite klimu prije gašenja motora:** ventilator osuši isparivač i sprječava plijesan.

## Znakovi kvara

Slabo hlađenje, čudni zvukovi ili miris po plijesni znak su da je vrijeme za servis.

## Zaključak

Klima je jedan od sustava koji se najčešće zanemaruje. Za više savjeta pročitajte naš članak o održavanju premium automobila ili pogledajte [našu ponudu](/automobili).`,
    date: "2026-10-03",
    readTime: "4 min",
    category: "Održavanje",
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&q=80",
  },
  {
    id: "automatski-mjenjac-odrzavanje",
    title: "Automatski mjenjač: Vrste, prednosti i održavanje",
    seoTitle: "Automatski mjenjač – vrste i održavanje | NaviMotion",
    metaDescription: "Klasični automatik, DSG ili CVT? Razlike između automatskih mjenjača, na što paziti kod rabljenog auta i kako ih održavati.",
    excerpt: "Automatski mjenjači sve su popularniji. Objašnjavamo razlike između vrsta i kako produljiti njihov vijek.",
    content: `Sve više kupaca bira automatski mjenjač – udobniji je u gradu i često štedljiviji od ručnog. No nisu svi automatici isti.

## Vrste automatskih mjenjača

- **Klasični automatik (pretvarač momenta):** vrlo udoban i izdržljiv, čest kod premium vozila.
- **Dvostruka spojka (DSG, PDK):** brze promjene i sportski karakter.
- **CVT:** kontinuirani prijenos, glatka i štedljiva vožnja.

## Održavanje

- **Ulje mjenjača:** mnogi proizvođači navode "trajno punjenje", ali redovna zamjena produljuje vijek.
- **Zagrijavanje:** izbjegavajte agresivnu vožnju dok je mjenjač hladan.
- **Parkiranje:** prvo ručna kočnica, zatim položaj P.

## Na što paziti kod rabljenog vozila

- **Trzaji ili kašnjenje** pri promjeni brzina.
- **Proklizavanje** – okretaji rastu, a auto ne ubrzava.
- **Servisna povijest** zamjene ulja mjenjača.

## Zaključak

Dobro održavan automatski mjenjač služi stotinama tisuća kilometara. Većina vozila u našoj [ponudi](/automobili) ima automatski mjenjač – pitajte nas za detalje.`,
    date: "2026-10-02",
    readTime: "5 min",
    category: "Održavanje",
    image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&q=80",
  },
  {
    id: "kasko-ili-ao-osiguranje",
    title: "Kasko ili samo obvezno osiguranje: Što odabrati?",
    seoTitle: "Kasko ili AO osiguranje automobila – usporedba | NaviMotion",
    metaDescription: "Razlika između obveznog (AO) i kasko osiguranja automobila. Kada se isplati kasko i na što paziti u polici.",
    excerpt: "Obvezno osiguranje pokriva štetu drugima, kasko pokriva vaš auto. Kada se isplati platiti više?",
    content: `Osiguranje je trošak koji svaki vlasnik plaća, ali malo tko detaljno čita policu. Razumijevanje razlika može vam uštedjeti novac i živce.

## Obvezno osiguranje (AO)

- **Zakonska obveza** za svako registrirano vozilo.
- **Pokriva štetu koju napravite drugima** – ne i štetu na vlastitom vozilu.

## Kasko osiguranje

- **Pokriva vaše vozilo:** sudar, krađu, tuču, poplavu, vandalizam – ovisno o paketu.
- **Djelomični ili potpuni kasko:** razlikuju se opsegom pokrića.
- **Franšiza (sudjelovanje):** viša franšiza znači nižu premiju.

## Kada se kasko isplati

- **Novije i vrjednije vozilo** – posebno premium modeli.
- **Vozilo na leasing ili kredit** – banka ga često zahtijeva.
- **Parkiranje na ulici** ili u područjima s čestim tučama.

## Savjet

Usporedite ponude više osiguravatelja i pažljivo pročitajte isključenja. Za vozila na leasing izračunajte ukupni mjesečni trošak u našem [leasing kalkulatoru](/kalkulator).`,
    date: "2026-10-01",
    readTime: "5 min",
    category: "Savjeti",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80",
  },
  {
    id: "gume-ljetne-zimske-cjelogodisnje",
    title: "Ljetne, zimske ili cjelogodišnje gume: Vodič za Dalmaciju",
    seoTitle: "Ljetne, zimske ili cjelogodišnje gume – vodič | NaviMotion",
    metaDescription: "Koje gume odabrati u Dalmaciji? Usporedba ljetnih, zimskih i cjelogodišnjih guma, dubina profila i savjeti za vožnju prema unutrašnjosti.",
    excerpt: "Blaga obalna zima, ali hladno zaleđe – koje gume su pravi izbor? Usporedba i praktični savjeti.",
    content: `Gume su jedina veza automobila s cestom. Pravi izbor ovisi o tome vozite li samo uz obalu ili često idete prema zaleđu i kontinentu.

## Ljetne gume

- **Najbolje prianjanje** na toplom i suhom asfaltu.
- **Kraći put kočenja** ljeti.
- **Nisu za zimske uvjete** – na niskim temperaturama guma postaje tvrda.

## Zimske gume

- **Mekša smjesa** koja radi na niskim temperaturama.
- **Nužne za vožnju prema unutrašnjosti**, Gorskom kotaru ili Lici zimi.
- **Pratite zakonske propise** o zimskoj opremi u zimskom razdoblju.

## Cjelogodišnje gume

- **Praktičan kompromis** za vozače koji uglavnom voze uz obalu.
- **Nema sezonske zamjene** i skladištenja.
- **Manje performanse** od specijaliziranih guma u ekstremnim uvjetima.

## Dubina profila i starost

Redovno provjeravajte dubinu profila i starost gume (DOT oznaka). Stara guma gubi svojstva i kad profil izgleda dobro.

## Zaključak

Za većinu vozača uz obalu cjelogodišnje gume su dobar izbor, a za česte vožnje u zaleđe preporučujemo zimske. Pogledajte i našu [ponudu najma](/najam) za putovanja.`,
    date: "2026-09-30",
    readTime: "5 min",
    category: "Održavanje",
    image: "https://images.unsplash.com/photo-1578844251758-2f71da64c96f?w=800&q=80",
  },
  {
    id: "vodic-luksuzna-vozila-2026",
    title: "Vodič kroz ponudu, servis i kupnju luksuznih vozila 2026.",
    excerpt: "Može li se istinski užitak u vožnji mjeriti brojem konjskih snaga ili osjećajem potpune sigurnosti? Kompletni vodič za kupnju i održavanje premium vozila u Dalmaciji.",
    content: `Može li se istinski užitak u vožnji mjeriti brojem konjskih snaga ili osjećajem potpune sigurnosti dok ulazite u oštri zavoj iznad makarske rivijere? Za više od 1.200 vlasnika premium vozila u Dalmaciji, odgovor leži u besprijekornom spoju inženjerske izvrsnosti i lokalne stručnosti koju nudi porsche split. Slažete se da luksuz gubi svoj sjaj onog trenutka kada se pojavi sumnja u povijest održavanja ili strah od skrivenih kvarova koji mogu rezultirati troškovima većim od 12.500 €. Nitko ne želi da mu planirani bijeg na kristalno čistu obalu pokvari tehnička neispravnost uzrokovana nedostatkom povjerenja u neovlaštene uvoznike i njihova netransparentna obećanja.

Ovaj vodič za 2026. godinu pruža vam sve ključne informacije o tome kako pronaći personalizirano i provjereno vozilo, osigurati vrhunski servis te uživati u vožnji bez ijedne brige o tehničkoj ispravnosti. Provest ćemo vas kroz rigorozne procese provjere rabljenih modela, analizirati specifične uvjete održavanja u izazovnoj mediteranskoj klimi i pokazati vam kako vaša investicija može zadržati svoju maksimalnu vrijednost kroz godine koje dolaze.

## Key Takeaways

- Otkrijte kako se vrhunska njemačka tehnologija spaja s opuštenim dalmatinskim luksuzom, čineći Split savršenom kulisom za legendarne modele poput 911 ili Taycana.
- Upoznajte ponudu službenog centra Porsche Inter Auto Split i saznajte sve o prednostima kupnje novih vozila u samom srcu Dalmacije.
- Naučite na što točno paziti pri odabiru rabljenog porsche split modela, uz stručni fokus na zaštitu vozila od specifičnih utjecaja morske soli i vlage.
- Saznajte kako NaviMotion j.d.o.o., kao vaš pouzdani lokalni partner, olakšava put do savršenog rabljenog vozila kroz strogu selekciju i besprijekornu personaliziranu uslugu.

## Porsche u Splitu: Više od automobila, simbol mediteranskog prestiža

Split je grad koji ne trpi prosječnost. Njegove ulice, obrubljene tisućljetnim kamenom i okupane jadranskim suncem, zahtijevaju karakter koji im može parirati. Vožnja Porschea splitskom rivom ili usponom prema Marjanu nije tek puko kretanje od točke A do točke B; to je pažljivo režiran performans. Spoj hladne, kirurški precizne njemačke mehanike i vrelog dalmatinskog temperamenta stvara sinergiju koju rijetko koji drugi grad može ponuditi. Dok koračamo kroz 2026. godinu, tržište za porsche split doseže svoj vrhunac, privlačeći kolekcionare i entuzijaste koji u automobilu traže odraz vlastite ambicije.

Zašto je baš Split idealna kulisa za modele poput legendarne 911-ice ili progresivnog Taycana? Odgovor leži u kontrastima. Preciznost kojom Porsche savladava zavoje savršeno odgovara dinamici splitskog prometa, dok tiha snaga električnih modela poštuje mir kristalno čistih uvala u okolici. Razumijevanje ovog brenda zahtijeva poznavanje šireg konteksta, a povijest marke Porsche uči nas da je svaki model dizajniran da traje i dominira, baš kao i Dioklecijanova palača koja prkosi vremenu.

Zajednica vlasnika u Dalmaciji značajno se transformirala. Od 2021. do danas, broj registriranih Porsche vozila u Splitsko-dalmatinskoj županiji porastao je za 22%, što potvrđuje da lokalni vozači sve više cijene inženjersku izvrsnost.

### Porsche kao investicija na lokalnom tržištu

Kupnja Porschea u Splitu odavno je prestala biti samo trošak. To je strateški financijski potez. Rabljeni modeli 911 (serija 992) na hrvatskom tržištu zadržavaju do 88% svoje vrijednosti nakon tri godine, što je podatak koji fascinira poslovne krugove. Snažan utjecaj ima i luksuzni turizam. Vlasnici ekskluzivnih vila na otocima i obali sve češće uvrštavaju Porsche u svoju ponudu, jer dnevni najam ovakvih vozila u sezoni doseže iznose od 950 € do 1.400 €. U poslovnim krugovima Splita, Porsche je postao standardni "dress code" koji signalizira pouzdanost i uspjeh bez potrebe za suvišnim riječima.

### Najpopularnije rute za uživanje u vožnji oko Splita

Da biste doista osjetili dušu svog automobila, morate ga izvesti iz gradske gužve. Okolica Splita nudi staze koje kao da su projektirane u Stuttgartu:

- **Jadranska magistrala prema Makarskoj:** Dionica od 60 kilometara koja nudi savršen balans između oštrih zavoja i dugih pravaca uz samu obalu. Ovdje 911-ica pokazuje svoju nadmoć u prianjanju.
- **Uspon na Biokovo (Sveti Jure):** Za one koji posjeduju Caymana ili Boxstera, serpentine prema vrhu Biokova su ultimativni test agilnosti. Svaki zavoj na ovoj ruti zahtijeva maksimalnu koncentraciju i nagrađuje vozača kirurškom preciznošću upravljača.
- **Brza cesta prema Dugopolju:** Idealna za testiranje stabilnosti Taycana pri većim brzinama. Ova dionica omogućuje da osjetite trenutačni okretni moment električnog motora uz vrhunsku zvučnu izolaciju kabine.

## Porsche Inter Auto Split: Službeni centar i ponuda novih vozila

Porsche Inter Auto Split predstavlja centralnu točku za sve ljubitelje vrhunskog inženjeringa u Dalmaciji. Ovaj centar nije samo prodajni prostor; on je dom luksuza gdje se susreću precizna njemačka tehnologija i mediteranski stil života. Centar u Splitu nudi cjelovit portfelj grupacije, uključujući najnovije modele, čime pokriva širok spektar potreba, od gradske vožnje do poslovne elegancije.

Proces nabave novog vozila u splitskom salonu temelji se na potpunoj personalizaciji. Kupci ne biraju samo automobil s lagera. Oni sudjeluju u stvaranju jedinstvenog stroja. Kroz sustav Porsche Exclusive Manufaktur, možete birati između više od 150 različitih nijansi boja eksterijera i desetaka varijanti kožnih obloga. Svaki porsche split naručen u ovom centru nosi pečat individualnosti svog vlasnika.

### Aktualni modeli dostupni u splitskom salonu 2026.

Ponuda za 2026. godinu fokusirana je na spoj tradicije i futurizma:

- **Porsche 911** ostaje bezvremenska ikona koja plijeni poglede na splitskoj Rivi. Novi hibridni sustavi donose trenutni odziv na gas koji oduzima dah.
- **Taycan** postavlja standarde na dalmatinskim prometnicama. Uz poboljšanu infrastrukturu punionica u Splitu i okolici, Taycan omogućuje doseg veći od 600 kilometara s jednim punjenjem.
- **Cayenne i Macan** ostaju prvi izbor za obitelji. Njihov prostrani prtljažnik i pogon na sva četiri kotača idealni su za vikend izlete na Biokovo ili istraživanje skrivenih plaža.

### Servisni standardi i Top Card pogodnosti

Održavanje vašeg vozila u ovlaštenom centru ključno je za dugovječnost i očuvanje tvorničkog jamstva. Porsche Inter Auto Split koristi isključivo originalne rezervne dijelove koji su prošli rigorozna testiranja.

- **Top Card paketi:** Posebne pogodnosti za vozila starija od 4 godine, uključujući popuste na rad i materijal do 25%.
- **Mobilno jamstvo:** Sigurnost na cesti 24 sata dnevno, bilo gdje u Europi.
- **Digitalna servisna knjiga:** Transparentna povijest održavanja koja značajno podiže vrijednost vozila pri budućoj prodaji.
- **Pick-up & Delivery usluga:** Preuzimanje vozila na vašoj adresi i povratak nakon obavljenog servisa.

Prosječna ocjena zadovoljstva klijenata u 2025. godini iznosila je visokih 4.8 od 5, što potvrđuje posvećenost tima u Splitu svakom detalju.

## Rabljeni Porsche Split: Gdje pronaći provjerena vozila?

Kupnja rabljenog Porschea zahtijeva posebnu pažnju. Evo na što treba paziti:

### Zaštita od mediteranske klime

- **Morska sol i vlaga** mogu utjecati na elektroniku i karoseriju
- Redovito provjeravajte zaštitu podvozja
- Keramička zaštita laka je preporučena investicija
- Garažiranje je ključno za očuvanje vozila

### Checklista za kupnju Porschea u Splitu

- Provjerite kompletnu servisnu povijest u ovlaštenom servisu
- Zatražite PIWIS dijagnostiku - jedini pravi način provjere Porsche elektronike
- Testirajte PASM ovjes na različitim podlogama
- Provjerite stanje turbopunjača i kočionog sustava
- Provjerite ima li znakova korozije uzrokovane morskom solju

## NaviMotion j.d.o.o. - Vaš pouzdani lokalni partner

Kao vaš pouzdani lokalni partner, NaviMotion j.d.o.o. olakšava put do savršenog rabljenog vozila kroz strogu selekciju i besprijekornu personaliziranu uslugu. Svako vozilo prolazi 150-točkastnu inspekciju prije nego što dođe do vas.

[Pogledajte našu trenutnu ponudu](/automobili) ili nas [kontaktirajte za više informacija](/usluge).`,
    date: "2026-03-24",
    readTime: "12 min",
    category: "Vodič",
    image: porscheSplitImg,
  },
  {
    id: "navimotion-rabljeni-porsche",
    title: "Navimotion: Vaš most do savršenog rabljenog Porschea",
    excerpt: "Strast prema vrhunskom inženjeringu ne poznaje granice. Saznajte kako Navimotion kao vaš lokalni partner olakšava put do savršenog rabljenog Porschea u Splitu.",
    content: `Strast prema vrhunskom inženjeringu ne poznaje granice, a u Navimotionu tu strast živimo svaki dan. Naša priča započela je na moru, no ljubav prema preciznosti i performansama prirodno nas je dovela do asfalta. Razumijemo da potraga za porsche split modelima može biti izazovna jer tržište luksuznih rabljenih vozila zahtijeva razinu stručnosti koju rijetki posjeduju. Mi nismo samo posrednici; mi smo vaši lokalni partneri koji spajaju dalmatinski temperament s njemačkom preciznošću. Naš tim čine entuzijasti koji prepoznaju razliku između dobrog automobila i onog koji je u besprijekornom stanju, osiguravajući da svaki klijent osjeti sigurnost pri investiciji u legendarnu marku iz Stuttgarta.

Transparentnost je temelj na kojem gradimo povjerenje u svijetu luksuza gdje su ulozi visoki. Kupnja rabljenog Porschea često nosi skrivene rizike, od nejasne povijesti održavanja do prikrivenih oštećenja koja mogu koštati preko 15.000 € u popravcima. U Navimotionu primjenjujemo rigorozne standarde selekcije. Svako vozilo prolazi detaljnu provjeru u 111 točaka, sličnu onoj koju provode tvornički servisi, kako bismo eliminirali svaku sumnju. Fokusirani smo na modele s potpunom servisnom poviješću i originalnom kilometražom, jer znamo da dugoročno zadovoljstvo klijenta vrijedi više od bilo koje brze prodaje.

## Personalizirana usluga pronalaska vozila

Pronaći specifičan model, poput 911 Carrere u određenoj nijansi plave ili Taycana s točno definiranim paketom opreme, zahtijeva pristup europskim bazama podataka koje nisu dostupne općoj javnosti. Naš proces započinje detaljnim savjetovanjem gdje analiziramo vaše navike vožnje i estetske preferencije. Nakon što lociramo potencijalno vozilo, naši stručnjaci obavljaju fizički pregled na lokaciji, bilo da se automobil nalazi u Münchenu ili Milanu. Preuzimamo kompletnu logistiku, uključujući izračun posebnog poreza na motorna vozila (PPMV) koji u Hrvatskoj može značajno varirati ovisno o emisiji CO2, te rješavamo svu papirologiju do same registracije u Splitu.

## Zašto odabrati Navimotion u Splitu?

Split je specifična sredina gdje se povjerenje gradi godinama, a mi to duboko poštujemo. Naša lokalna prisutnost omogućuje nam da budemo dostupni za sve post-prodajne upite, savjete o održavanju ili buduću zamjenu vozila. Ne gledamo na vas kao na broj u tablici, već kao na člana zajednice ljubitelja vrhunskih strojeva. Naš cilj je pružiti osjećaj bezbrižnosti koji obično prati kupnju novog vozila, ali uz pametniju financijsku konstrukciju koju nudi tržište rabljenih automobila. Razumijemo lokalni mentalitet i znamo koliko je bitno da vaš porsche split cestama klizi bez ikakvih tehničkih poteškoća, ostavljajući vam samo čisti užitak u vožnji.

Vjerujemo da proces nabave automobila treba biti jednako elegantan kao i sama vožnja uz obalu. Dok se vi fokusirate na planiranje svoje sljedeće rute prema dubrovačkim zidinama ili preko planinskih prijevoja, mi brinemo o tehničkim detaljima, carinskim deklaracijama i provjeri svakog vijka. Naša mreža partnera diljem Europe osigurava nam pristup vozilima koja su tek stigla na tržište, često i prije nego što se pojave na velikim oglasnicima.

Vaš idealan sportski automobil udaljen je samo jedan razgovor. [Pogledajte našu ponudu rabljenih vozila](/automobili) i dopustite nam da pronađemo Porsche koji savršeno odgovara vašem stilu života. [Kontaktirajte nas](/usluge) za personaliziranu ponudu.`,
    date: "2026-03-22",
    readTime: "6 min",
    category: "Vodič",
    image: navimotionPorscheImg,
  },
  {
    id: "volvo-xc60-t8-vs-mercedes-glc-300e",
    seoTitle: "Volvo XC60 T8 vs Mercedes GLC 300e – usporedba | NaviMotion",
    metaDescription: "Usporedba plug-in hibrida Volvo XC60 T8 i Mercedes GLC 300e: snaga, električni domet, oprema i troškovi. Oba modela u ponudi u Splitu.",
    title: "Volvo XC60 T8 ili Mercedes GLC 300e: Koji plug-in hibrid odabrati?",
    excerpt: "Dva najtraženija premium plug-in hibrida na hrvatskom tržištu. Usporedili smo snagu, električni domet, opremu i troškove održavanja.",
    content: `Volvo XC60 T8 i Mercedes-Benz GLC 300e premium su SUV-ovi s plug-in hibridnim pogonom. Oba modela imamo u ponudi, pa ih ovdje uspoređujemo.

## Snaga i performanse

- **Volvo XC60 T8** – benzinski motor od 2.0 litre i elektromotor, ukupno preko 300 KS, pogon na sve kotače
- **Mercedes GLC 300e** – 2.0 benzinac i elektromotor, oko 320 KS i 9-stupanjski automatski mjenjač

Oba automobila ubrzavaju od 0 do 100 km/h za oko 5,5–6 sekundi.

## Električni domet

Stariji modeli (2019.–2021.) u stvarnoj vožnji prelaze oko 30–40 km samo na struju. To je dovoljno za svakodnevnu vožnju po Splitu, Kaštelima i Trogiru bez paljenja benzinskog motora.

## Oprema i udobnost

### Volvo XC60 T8
- Skandinavski interijer, ručica mjenjača od **Orrefors kristala**
- Harman Kardon ozvučenje, panoramski krov, 360 kamere
- Vrhunska sigurnosna oprema

### Mercedes GLC 300e
- AMG Line izgled, MBUX multimedija
- Night paket, Park Assist, 360 kamere
- Tiha i profinjena vožnja

## Troškovi

Kod oba modela punjenje kod kuće značajno smanjuje trošak goriva. Niske CO₂ emisije znače i niži PPMV pri uvozu. Prije kupnje provjerite stanje baterije i servisnu povijest.

## Koji odabrati?

Ako vam je najvažnija sigurnost i skandinavski dizajn, odaberite **XC60 T8**. Ako želite sportski izgled i prestiž zvijezde, odaberite **GLC 300e**.

## Povezana vozila i kontakt

- [Volvo XC60 T8 plug-in hibrid (2019.)](/?vozilo=Volvo%20XC60%20T8#contact) – zatražite ponudu
- [Mercedes-Benz GLC 300e plug-in hibrid (2021.)](/?vozilo=Mercedes-Benz%20GLC%20300e#contact) – zatražite ponudu
- [Sva vozila u ponudi](/automobili)
- [Kontaktirajte salon u Kaštel Lukšiću](/#contact)`,
    date: "2026-09-29",
    readTime: "6 min",
    category: "Hibridi",
    image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=800&q=80",
  },
  {
    id: "mercedes-e-klasa-rabljena",
    title: "Rabljena Mercedes E klasa: Vodič za kupnju u Hrvatskoj",
    excerpt: "Mercedes E klasa spaja udobnost, tehnologiju i dugovječnost. Saznajte koje motore birati, na što paziti i koliko košta rabljena E klasa u Hrvatskoj.",
    seoTitle: "Rabljena Mercedes E klasa Split – cijene i savjeti | NaviMotion",
    metaDescription: "Kupujete rabljeni Mercedes E klasu? Motori, cijene u Hrvatskoj i na što paziti. Provjerena premium vozila u salonu u Kaštel Lukšiću.",
    content: `Mercedes-Benz E klasa desetljećima je mjerilo poslovne limuzine. Za kupce rabljenih automobila u Splitu i cijeloj Hrvatskoj predstavlja idealan spoj prestiža, udobnosti i pouzdanosti.

## Generacije koje vrijedi razmotriti

- **W213 (2016.–2023.)** – moderni interijer s dvostrukim zaslonom, napredni asistenti vožnje, vrlo tražena na tržištu
- **W214 (od 2023.)** – najnovija generacija s MBUX Superscreen sustavom, za kupce koji žele najsvježiju tehnologiju

## Koji motor odabrati?

- **E 220d** – najpopularniji izbor, niska potrošnja (oko 5 l/100 km) i dug vijek motora
- **E 300e / E 300de** – plug-in hibrid, idealan za gradsku vožnju na struju i niži PPMV
- **E 350 / E 400** – za one koji traže više snage i mekoću šesterocilindraša

## Na što paziti kod kupnje

- Kompletna servisna povijest kod ovlaštenog servisa
- Stanje zračnog ovjesa (Air Body Control), ako ga vozilo ima
- Ispravnost multimedije i softverskih ažuriranja
- Kod hibrida – zdravlje baterije i dokumentacija punjenja

## Cijene rabljene E klase

Ovisno o godištu, kilometraži i opremi, rabljena W213 E klasa u Hrvatskoj kreće se otprilike od 22.000 € do 45.000 €. Paketi AMG Line i Night značajno podižu vrijednost pri kasnijoj preprodaji.

## Zašto kupiti preko NaviMotiona?

Svako vozilo detaljno provjeravamo prije prodaje i dostavljamo transparentnu povijest vozila. [Pogledajte trenutnu ponudu](/automobili) ili izračunajte trošak uvoza u našem [kalkulatoru](/kalkulator).

## Povezana vozila i kontakt

- [Mercedes-Benz GLC 300e u ponudi](/?vozilo=Mercedes-Benz%20GLC%20300e#contact) – zatražite ponudu
- [Sva vozila u ponudi](/automobili)
- [Kontaktirajte salon u Kaštel Lukšiću](/#contact)`,
    date: "2026-09-29",
    readTime: "6 min",
    category: "Modeli",
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80",
  },
  {
    id: "leasing-ili-kredit-rabljeni-auto",
    title: "Leasing ili kredit za rabljeni automobil: Što se više isplati?",
    excerpt: "Financirate kupnju rabljenog automobila? Usporedili smo leasing i kredit – učešće, kamate, porezne prednosti i fleksibilnost.",
    seoTitle: "Leasing ili kredit za rabljeni auto – usporedba 2026. | NaviMotion",
    metaDescription: "Leasing ili kredit za rabljeni automobil? Usporedba učešća, kamata i troškova te leasing kalkulator. Savjeti NaviMotion salona Split.",
    content: `Kupnja premium rabljenog automobila često uključuje financiranje. Dvije najčešće opcije u Hrvatskoj su financijski leasing i potrošački kredit. Evo kako ih usporediti.

## Financijski leasing

- Vozilo je u vlasništvu leasing kuće do otplate zadnje rate
- Učešće najčešće od 10% do 30%
- Brže odobrenje, vozilo služi kao jamstvo
- Za tvrtke: mogućnost odbitka troškova i PDV-a (ovisno o vrsti vozila)
- Obavezno kasko osiguranje

## Potrošački kredit

- Vi ste vlasnik vozila od prvog dana
- Nema obveze kasko osiguranja
- Stroža provjera kreditne sposobnosti
- Kamate ponekad više nego kod leasinga

## Što odabrati?

**Leasing** je praktičniji za tvrtke i obrtnike te za kupce koji žele manje učešće. **Kredit** je bolji ako želite punu slobodu raspolaganja vozilom i ne želite plaćati kasko.

## Savjeti prije potpisivanja

- Usporedite efektivnu kamatnu stopu (EKS), ne samo nominalnu
- Provjerite naknade za prijevremenu otplatu
- Izračunajte ukupan trošak kroz cijelo razdoblje

Mjesečnu ratu možete odmah izračunati u našem [leasing kalkulatoru](/kalkulator), a zatim odabrati vozilo iz [ponude](/automobili).

## Povezana vozila i kontakt

- [Mercedes-Benz GLC 300e – leasing bez učešća](/?vozilo=Mercedes-Benz%20GLC%20300e#contact)
- [Volvo XC60 T8 u ponudi](/?vozilo=Volvo%20XC60%20T8#contact)
- [Kontaktirajte salon za ponudu financiranja](/#contact)`,
    date: "2026-09-27",
    readTime: "5 min",
    category: "Savjeti",
    image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&q=80",
  },
  {
    id: "otkup-automobila-split",
    title: "Otkup automobila u Splitu: Kako brzo i sigurno prodati auto",
    excerpt: "Želite prodati automobil bez oglasa i pregovaranja? Saznajte kako funkcionira otkup automobila, koji su dokumenti potrebni i kako postići najbolju cijenu.",
    seoTitle: "Otkup automobila Split – brza procjena i isplata | NaviMotion",
    metaDescription: "Otkup rabljenih automobila u Splitu i Dalmaciji. Brza procjena, sigurna isplata, papirologija na nama. Mercedes, BMW, Audi, Porsche, Volvo.",
    content: `Prodaja automobila putem oglasa često znači tjedne čekanja, desetke poziva i neozbiljne kupce. Otkup automobila brža je i sigurnija alternativa.

## Kako funkcionira otkup?

1. **Javite nam se** s osnovnim podacima – marka, model, godište, kilometraža
2. **Procjena** – pregledamo vozilo i damo konkretnu ponudu
3. **Dogovor i isplata** – nakon prihvaćanja ponude sređujemo papirologiju i isplatu

## Potrebni dokumenti

- Prometna dozvola
- Osobna iskaznica vlasnika
- Servisna knjiga i rezervni ključevi (ako postoje)
- Kod vozila na leasing – suglasnost leasing kuće

## Kako postići bolju cijenu?

- Očistite vozilo iznutra i izvana
- Pripremite kompletnu servisnu povijest
- Riješite sitne kvarove i upaljene lampice na ploči
- Budite realni – usporedite cijene sličnih vozila na oglasnicima

## Zašto NaviMotion?

Posebno nas zanimaju premium vozila – Mercedes-Benz, BMW, Audi, Porsche i Volvo – na području Splita i cijele Hrvatske. Više o uslugama pročitajte na stranici [Usluge](/usluge) ili nas kontaktirajte za procjenu.

## Kontakt i ponuda

- [Zatražite procjenu vozila – kontaktirajte salon](/#contact)
- [Pogledajte vozila u ponudi](/automobili)`,
    date: "2026-09-24",
    readTime: "5 min",
    category: "Otkup",
    image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80",
  },
  {
    id: "najam-vozila-split-savjeti",
    title: "Najam vozila u Splitu: Savjeti za bezbrižno putovanje",
    excerpt: "Planirate najam automobila u Splitu? Donosimo savjete o odabiru vozila, osiguranju, gorivu i vožnji po Dalmaciji.",
    seoTitle: "Najam vozila Split – savjeti za najam auta | NaviMotion",
    metaDescription: "Najam automobila u Splitu: kako odabrati vozilo, osiguranje, gorivo i vožnja po Dalmaciji. Pouzdana vozila za kratkoročni i dugoročni najam.",
    content: `Split je savršeno polazište za istraživanje Dalmacije – od Trogira i Omiša do Makarske rivijere. Najam vozila daje vam slobodu da otkrijete skrivene uvale i zaleđe svojim tempom.

## Kako odabrati pravo vozilo

- **Gradski automobil** – lako parkiranje u uskim ulicama Splita
- **Karavan ili SUV** – za obitelji i više prtljage
- **Automatski mjenjač** – udobniji u ljetnim gužvama

## Na što paziti kod najma

- Provjerite što pokriva osiguranje i visinu franšize
- Fotografirajte vozilo pri preuzimanju
- Dogovorite pravilo goriva (pun–pun je najpraktičniji)
- Provjerite je li dopušten ulazak u BiH ili prijelaz trajektom

## Savjeti za vožnju po Dalmaciji

- Ljeti rezervirajte vozilo unaprijed
- Parking u centru Splita je ograničen – koristite javne garaže
- Jadranska magistrala je slikovita, ali zahtijeva oprez u zavojima

## Najam kod NaviMotiona

Nudimo pouzdana, održavana vozila za kratkoročni i dugoročni najam. Pogledajte ponudu na stranici [Najam](/najam).

## Kontakt i ponuda

- [Ponuda vozila za najam](/najam)
- [Kontaktirajte salon za rezervaciju](/#contact)`,
    date: "2026-09-21",
    readTime: "4 min",
    category: "Najam",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0afa?w=800&q=80",
  },
  {
    id: "plug-in-hibrid-isplativost",
    title: "Rabljeni plug-in hibrid: Isplati li se u Hrvatskoj 2026.?",
    excerpt: "Plug-in hibridi poput Volva XC60 T8 i Mercedesa GLC 300e sve su traženiji. Analiziramo potrošnju, PPMV, punjenje i stanje baterije.",
    seoTitle: "Rabljeni plug-in hibrid – isplati li se u Hrvatskoj? | NaviMotion",
    metaDescription: "Isplati li se rabljeni plug-in hibrid? Potrošnja, PPMV, baterija i punjenje. Volvo XC60 T8 i Mercedes GLC 300e u ponudi u Splitu.",
    content: `Plug-in hibridi (PHEV) nude najbolje od dva svijeta – električnu vožnju za svakodnevne kratke relacije i benzinski motor za duža putovanja bez brige o dometu.

## Prednosti plug-in hibrida

- **Niža potrošnja** – gradske vožnje od 30–50 km moguće su samo na struju
- **Niži PPMV** pri uvozu zahvaljujući niskim CO₂ emisijama
- **Snaga** – modeli poput Volva XC60 T8 imaju preko 300 KS
- **Tiha i ugodna vožnja** u gradu

## Na što paziti kod rabljenog PHEV-a

- **Stanje baterije** – zatražite dijagnostiku kapaciteta
- Ispravnost kabela i punjača
- Servisna povijest i softverska ažuriranja
- Jamstvo na bateriju (često 8 godina ili 160.000 km)

## Punjenje u Hrvatskoj

Kućna utičnica napuni prosječnu bateriju preko noći, a mreža javnih punionica u Splitu i duž autoceste stalno raste.

## Kome se isplati?

Ako dnevno vozite do 50 km i možete puniti kod kuće ili na poslu, PHEV može značajno smanjiti troškove goriva. Za vozače koji većinom voze autocestom, dizel može i dalje biti ekonomičniji.

Izračunajte PPMV za hibrid u našem [kalkulatoru](/kalkulator) i pogledajte hibride u [ponudi](/automobili).

## Povezana vozila i kontakt

- [Volvo XC60 T8 plug-in hibrid (2019.)](/?vozilo=Volvo%20XC60%20T8#contact) – zatražite ponudu
- [Mercedes-Benz GLC 300e plug-in hibrid (2021.)](/?vozilo=Mercedes-Benz%20GLC%20300e#contact)
- [Kontaktirajte salon u Kaštel Lukšiću](/#contact)`,
    date: "2026-09-18",
    readTime: "6 min",
    category: "Hibridi",
    image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=800&q=80",
  },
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
  {
    id: "bmw-x5-rabljeni-vodic",
    title: "BMW X5: Zašto je Kralj Rabljenih Premium SUV-ova?",
    excerpt: "BMW X5 je jedan od najpoželjnijih rabljenih SUV-ova. Koji motor odabrati, na što paziti, koliko košta održavanje? Kompletan vodič za kupce.",
    content: `BMW X5 je od svog predstavljanja 1999. godine definirao segment premium SUV-ova. Danas je rabljeni X5 jedna od najpametnijih kupnji u klasi. Evo zašto.

## Zašto BMW X5?

BMW X5 nudi savršenu kombinaciju:
- **Sportske vozne dinamike** - BMW-ov pogon na stražnje kotače s xDrive opcijom
- **Prostranoga unutrašnjost** - do 7 sjedala u nekim verzijama
- **Luksuzne opreme** - iDrive sustav, panoramski krov, kožna sjedala
- **Snažnih motora** - od ekonomičnih dizela do moćnih V8

## Preporučene Generacije

### G05 (2018-danas) - Najbolji Izbor
Trenutna generacija nudi:
- Najmoderniji iDrive 7.0 sustav
- Napredni sustavi pomoći vozaču (Level 2+)
- Plug-in hibridna verzija xDrive45e s 80+ km električnog dometa
- Izvanredan komfor vožnje

### F15 (2013-2018) - Odlična Vrijednost
Prethodna generacija po atraktivnim cijenama:
- Pouzdani motori (posebno 30d i 40d)
- Bogata oprema u M Sport paketu
- Cijena od 20.000-35.000€

## Najpopularniji Motori

### xDrive30d (3.0 diesel, 265 KS)
- Najbolji omjer snage i potrošnje
- Prosječna potrošnja: 7-8 l/100km
- Izvrsna pouzdanost

### xDrive40i (3.0 benzin turbo, 340 KS)
- Svilenkast i moćan šestocilindarski motor
- Idealan za autocestu
- Prosječna potrošnja: 9-11 l/100km

### xDrive45e (Plug-in Hybrid)
- 394 KS ukupne snage
- Do 80 km čisto električnog dometa
- Idealan za grad + autocestu

## Na Što Paziti Kod Kupnje

### Česti Problemi
- **Lanac razvoda** kod starijih 4-cilindričnih motora
- **Pneumatski ovjes** - provjerite sve 4 zračne opruge
- **Elektronika** - iDrive sustav mora raditi besprijekorno
- **Transfer kutija** kod xDrive modela

### Obvezne Provjere
- Carvertical izvještaj za povijest vozila
- Provjera u ovlaštenom BMW servisu
- Probna vožnja na autocesti i u gradu
- Provjera svih sustava pomoći vozaču

## Troškovi Održavanja

Godišnji troškovi za X5 30d (prosječno):
- Veliki servis: 600-900€
- Mali servis: 300-400€
- Gume (set): 800-1.200€
- Kočione pločice: 300-500€

## Cijena na Hrvatskom Tržištu

- **G05 xDrive30d (2019-2021):** 38.000-55.000€
- **G05 xDrive45e (2020-2022):** 45.000-60.000€
- **F15 xDrive30d (2015-2018):** 22.000-35.000€

## Zaključak

BMW X5 je odličan izbor za obitelji koje žele luksuz, prostor i sportske performanse. Rabljeni primjerci nude nevjerojatnu vrijednost u usporedbi s novom cijenom.

Tražite BMW X5? [Kontaktirajte nas](/usluge) - možemo ga uvesti iz EU po najboljoj cijeni!`,
    date: "2026-03-12",
    readTime: "7 min",
    category: "Recenzije",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80",
  },
  {
    id: "audi-q5-recenzija",
    title: "Audi Q5: Savršeni Kompaktni Premium SUV za Svaki Dan",
    excerpt: "Audi Q5 je najprodavaniji Audi SUV s razlogom. Quattro pogon, vrhunska kvaliteta izrade i moderna tehnologija. Detaljni vodič za kupce rabljenog Q5.",
    content: `Audi Q5 je jedan od najuravnoteženijih premium SUV-ova na tržištu. Kompaktan za grad, prostran za obitelj, i sposoban za svaki teren zahvaljujući legendarnom quattro pogonu.

## Zašto Audi Q5?

### Quattro Pogon
Audijev quattro pogon na sva 4 kotača pruža:
- Izvrsnu trakciju na svim podlogama
- Sigurnost u zimskim uvjetima
- Stabilnost pri velikim brzinama
- Pouzdanost bez premca

### Kvaliteta Izrade
Audi je poznat po:
- Premium materijalima u unutrašnjosti
- Preciznim spojevima i završnim obradama
- Dugotrajnosti interijera
- Minimalnoj buci u kabini

### Virtual Cockpit
Audijev digitalni instrument displej:
- 12.3" displej visoke rezolucije
- Prilagodljivi prikazi
- Integrirana navigacija
- Izvanredan dizajn

## Preporučene Generacije

### FY (2017-danas) - Trenutna Generacija
- Moderna platforma MLB Evo
- S line i SQ5 sportske verzije
- Plug-in hibrid 55 TFSIe
- Napredni Matrix LED farovi
- Cijena rabljenog: 28.000-50.000€

### 8R (2008-2017) - Prethodna Generacija
- Provjerena pouzdanost
- Dostupnija cijena
- Još uvijek moderan dizajn
- Cijena rabljenog: 12.000-25.000€

## Najpopularniji Motori

### 40 TDI (2.0 diesel, 190 KS)
- **Najbolji izbor za većinu kupaca**
- Prosječna potrošnja: 6-7 l/100km
- Dovoljno snage za svakodnevnu vožnju
- Izvrsna pouzdanost

### 45 TFSI (2.0 benzin turbo, 265 KS)
- Dinamičan i odzivan
- Idealan za kratke gradske vožnje
- S-tronic mjenjač za brze promjene

### SQ5 (3.0 V6 TDI/TFSI, 347+ KS)
- Sportski SUV bez kompromisa
- 0-100 km/h za 5.1 sekundi
- Sportski ovjes i kočnice
- Za entuzijaste

### 55 TFSIe (Plug-in Hybrid)
- 367 KS ukupne snage
- Do 62 km električnog dometa
- Idealan za gradsku vožnju + autocestu

## Na Što Paziti

### Potencijalni Problemi
- **DSG/S-tronic mjenjač** - potreban servis svakih 60.000 km
- **Vodena pumpa** kod 2.0 TFSI motora
- **Mechatronika** kod DSG mjenjača
- **Uljna potrošnja** kod starijih TFSI motora

### Preporučene Provjere
- S-tronic/DSG dijagnostika
- Provjera quattro sustava
- Test svih elektroničkih sustava
- Provjera Matrix LED farova (ako ih ima)

## Usporedba s Konkurencijom

| Značajka | Audi Q5 | BMW X3 | Mercedes GLC |
|----------|---------|--------|--------------|
| Pogon | quattro (serijski) | xDrive (opcija) | 4MATIC (opcija) |
| Kvaliteta izrade | ★★★★★ | ★★★★ | ★★★★★ |
| Vozna dinamika | ★★★★ | ★★★★★ | ★★★★ |
| Udobnost | ★★★★★ | ★★★★ | ★★★★★ |

## Troškovi Održavanja

Godišnji troškovi za Q5 40 TDI:
- Veliki servis: 500-750€
- Mali servis: 250-350€
- Gume (set): 700-1.000€
- DSG servis (svaki 3. servis): 400€

## Zaključak

Audi Q5 je idealan za kupce koji cijene kvalitetu izrade, pouzdanost i svestrannost. S quattro pogonom, Q5 je spreman za svaki izazov - od gradske gužve do zimskih cesta.

Zainteresirani za Audi Q5? [Pogledajte našu ponudu](/automobili) ili nas [kontaktirajte za uvoz](/usluge).`,
    date: "2026-03-08",
    readTime: "8 min",
    category: "Recenzije",
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80",
  },
  {
    id: "porsche-cayenne-vodic",
    title: "Porsche Cayenne: Sportski SUV koji Mijenja Pravila Igre",
    excerpt: "Porsche Cayenne je SUV s dušom sportskog automobila. Performanse, luksuz i prestiž - zašto je rabljeni Cayenne pametna investicija.",
    content: `Kada je Porsche 2002. predstavio Cayenne, mnogi su bili skeptični. Danas je Cayenne jedan od najuspješnijih modela u povijesti marke i definira segment sportskih SUV-ova.

## Porsche DNA u SUV Formatu

Cayenne nije samo luksuzni SUV - to je **pravi Porsche**:
- Sportski ovjes s PASM sustavom
- Precizno upravljanje
- Nevjerojatne performanse za SUV
- Porsche Traction Management (PTM)

## Zašto Rabljeni Cayenne?

### Deprecijacija u Vašu Korist
- **Novi Cayenne:** od 95.000€
- **Rabljeni Cayenne (3 god):** od 55.000€
- **Ušteda:** do 40.000€!

### Zadržava Vrijednost
Porsche ima **najbolju zadržanost vrijednosti** među premium markama. Nakon početne deprecijacije, Cayenne drži cijenu bolje od konkurencije.

## Preporučene Generacije

### E3/9YA (2018-danas) - Treća Generacija
Najmodernija generacija nudi:
- **Cayenne:** 3.0 V6 turbo, 340 KS
- **Cayenne S:** 2.9 V6 bi-turbo, 440 KS
- **Cayenne E-Hybrid:** 462 KS, plug-in hibrid
- **Cayenne Turbo:** 4.0 V8, 550 KS
- **Cayenne Turbo GT:** 4.0 V8, 640 KS (!!)

### 92A (2010-2017) - Druga Generacija
Izvrsna vrijednost:
- Pouzdani V6 i V8 motori
- Cayenne Diesel s izvrsnom ekonomičnosti
- Cijena od 25.000-45.000€
- Još uvijek impresivne performanse

## Jedinstvene Značajke

### Sport Chrono Paket
- Launch Control za maksimalno ubrzanje
- Sport i Sport+ modovi
- Kronometar na instrument ploči
- Oštrija reakcija motora i mjenjača

### PASM (Porsche Active Suspension Management)
- Elektronički kontrolirani amortizeri
- Prilagođava se stilu vožnje
- Komfor za autocestu, sportskost za zavoje

### Porsche Dynamic Chassis Control (PDCC)
- Aktivni stabilizatori
- Minimalno naginjanje u zavojima
- SUV koji se vozi kao sportski auto

## Coupe vs. SUV

Od 2019. Cayenne dolazi i u **Coupe** varijanti:
- Sportskiji dizajn
- Niža linija krova
- Panoramski krov (serijski)
- Malo manji prtljažnik (ali još uvijek ogroman)

## Na Što Paziti

### Česti Problemi
- **Curenje rashladne tekućine** kod V8 motora (plastične cijevi)
- **PDCC sustav** - popravak može biti skup
- **Transfer kutija** - provjerite da nema vibracija
- **Zračni ovjes** - provjerite sve 4 opruge

### Obvezne Provjere
- Porsche PIWIS dijagnostika (jedini pravi način)
- Provjera turbopunjača
- Test PASM sustava na različitim modovima
- Provjera kočionog sustava (PCCB keramičke kočnice su skupe za zamjenu)

## Troškovi Održavanja

Budimo iskreni - Porsche nije jeftin za održavanje:
- Veliki servis: 800-1.200€
- Mali servis: 400-600€
- Gume (set): 1.200-2.000€
- Kočione pločice + diskovi: 1.500-3.000€
- PCCB kočnice (ako ih ima): 8.000-15.000€

**Ali:** redovito održavanje sprječava skupe popravke. Porsche koji je servisiran u ovlaštenom servisu je izuzetno pouzdan.

## Cijena na Hrvatskom Tržištu

- **E3 Cayenne (2019-2021):** 55.000-75.000€
- **E3 Cayenne S (2019-2021):** 65.000-90.000€
- **E3 Cayenne E-Hybrid (2019-2021):** 60.000-80.000€
- **92A Cayenne S (2015-2017):** 35.000-50.000€

## Zaključak

Porsche Cayenne je za kupce koji ne žele kompromise. Ako želite SUV koji se vozi kao sportski auto, izgleda spektakularno i drži vrijednost - Cayenne je jedini pravi izbor.

Sanjate o Porsche Cayenne? [Kontaktirajte NaviMoto](/usluge) - pronađemo vam savršeni primjerak iz EU!`,
    date: "2026-03-01",
    readTime: "9 min",
    category: "Recenzije",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80",
  },
  {
    id: "volvo-xc60-sigurnost",
    title: "Volvo XC60: Najsigurniji Rabljeni SUV na Tržištu",
    excerpt: "Volvo XC60 je sinonim za sigurnost. Zašto je idealan obiteljski SUV i kako odabrati pravi rabljeni primjerak? Sve o XC60 na jednom mjestu.",
    content: `Volvo XC60 je dosljedno jedan od **najsigurnijih automobila na svijetu**. Za obitelji koje stavljaju sigurnost na prvo mjesto, XC60 je nenadmašan izbor.

## Sigurnost Bez Premca

### Euro NCAP: 5 Zvjezdica
Volvo XC60 redovito osvaja najviše ocjene u testovima sigurnosti:
- **Zaštita odraslih:** 98%
- **Zaštita djece:** 87%
- **Zaštita pješaka:** 76%
- **Sigurnosni sustavi:** 95%

### Intellisafe Sustav
Volvo je pionir u sigurnosnoj tehnologiji:
- **City Safety** - automatsko kočenje u gradu
- **Pilot Assist** - polu-autonomna vožnja
- **BLIS** - praćenje mrtvog kuta
- **Cross Traffic Alert** - upozorenje pri izlazu iz parkirnog mjesta
- **Run-off Road Protection** - zaštita pri slijetanju s ceste

### Struktura Karoserije
- Ultra-čvrsti boron čelik
- Napredni airbag sustav (7+ airbagova)
- Whiplash zaštita sjedala (WHIPS)
- Automatsko pozivanje hitnih službi

## Skandinavski Dizajn

Volvo XC60 je i vizualno impresivan:
- **Thor's Hammer** LED farovi - prepoznatljiv dizajn
- Čist, minimalistički interijer
- Premium materijali (drvo, koža, metal)
- Bowers & Wilkins audio sustav (opcija)

## Preporučene Verzije

### T6 AWD (2.0 benzin turbo + supercharger, 320 KS)
- Snažan i odzivan
- Drive-E tehnologija
- Idealan za autocestu

### T8 Plug-in Hybrid (407 KS)
- Električni domet do 50 km
- Najsnažnija verzija
- Niske emisije CO2

### D5 AWD (2.0 diesel, 235 KS)
- Ekonomičan za veće kilometraže
- PowerPulse tehnologija (eliminira turbo lag)
- Prosječna potrošnja: 6-7 l/100km

### B5 AWD (2.0 benzin mild-hybrid, 250 KS)
- Najnovija mild-hybrid tehnologija
- Dobar balans snage i potrošnje
- 48V električni sustav

## R-Design vs. Inscription

### R-Design
- Sportskiji izgled
- Crni detalji
- Sportska sjedala
- Čvršći ovjes

### Inscription
- Elegantniji izgled
- Kromirana oprema
- Udobnija sjedala
- Mekši ovjes

**Naša preporuka:** R-Design za mlađe kupce, Inscription za one koji preferiraju komfor.

## Na Što Paziti

### Potencijalni Problemi
- **Automatski mjenjač (Aisin)** - redovita zamjena ulja je ključna
- **Turbo/Supercharger** kod T6 - provjerite rad na visokim okretajima
- **Infotainment sustav Sensus** - ponekad spor, ali popravljen ažuriranjima
- **Prednji kočioni diskovi** - trošiviji kod sportskije vožnje

### Preporučene Provjere
- Volvo VIDA dijagnostika
- Provjera svih sigurnosnih sustava
- Test Pilot Assist sustava
- Provjera City Safety kalibracije

## Troškovi Održavanja

Volvo je iznenađujuće pristupačan za održavanje:
- Veliki servis: 500-700€
- Mali servis: 250-350€
- Gume (set): 700-1.000€
- Kočione pločice: 250-400€

## Cijena na Hrvatskom Tržištu

- **XC60 D5 R-Design (2018-2020):** 30.000-42.000€
- **XC60 T6 R-Design (2018-2020):** 33.000-45.000€
- **XC60 T8 Inscription (2019-2021):** 38.000-55.000€
- **XC60 B5 (2020-2022):** 35.000-48.000€

## Zaključak

Volvo XC60 je automobil koji štiti ono što vam je najvažnije - vašu obitelj. Kombinacija vrhunske sigurnosti, skandinavskog dizajna i premium udobnosti čini ga jednim od najboljih izbora u segmentu.

Želite Volvo XC60? [Pogledajte našu ponudu](/automobili) ili nas [kontaktirajte za uvoz](/usluge)!`,
    date: "2026-02-25",
    readTime: "8 min",
    category: "Recenzije",
    image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=800&q=80",
  },
];
const SoroBlogEmbed = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const params = new URLSearchParams(window.location.search);
    let url = 'https://app.trysoro.com/api/embed/46333a61-ae06-4d69-b0ac-8304f8a30e0f';
    const post = params.get('post');
    if (post) url += '?post=' + encodeURIComponent(post);
    const script = document.createElement('script');
    script.src = url;
    containerRef.current.appendChild(script);
    return () => {
      script.remove();
    };
  }, []);

  return (
    <div ref={containerRef}>
      <div id="soro-blog"></div>
    </div>
  );
};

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
          title={selectedPost.seoTitle ?? `${selectedPost.title} | NaviMoto Blog`}
          description={selectedPost.metaDescription ?? selectedPost.excerpt}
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

          {/* Soro Blog Embed */}
          <div className="max-w-7xl mx-auto mt-16">
            <SoroBlogEmbed />
          </div>
        </div>
      </main>
      <Footer language="hr" />
    </div>
  );
};

export default Blog;
