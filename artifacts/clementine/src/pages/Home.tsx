import React from "react";
import { motion } from "framer-motion";
import { Phone, MapPin, Clock, Menu, X, XIcon } from "lucide-react";
import { FaInstagram, FaFacebook } from "react-icons/fa";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

import exteriorImg from "@assets/image_1780164017083.png";
import interiorImg from "@assets/image_1780163997727.png";
import cakesImg from "@assets/image_1780163965630.png";
import pancakesImg from "@assets/image_1780163888767.png";
import breakfastImg from "@assets/image_1780163893112.png";
import mainDishesImg from "@assets/image_1780163963571.png";

// ─── TYPES ───────────────────────────────────────────────────────────────────

interface MenuItemRow { id: number; category: string; name: string; description: string; price: string; active: boolean; }
interface TestimonialRow { id: number; authorName: string; text: string; rating: number; }
interface GalleryImageRow { id: number; imageUrl: string; caption: string; }
interface OpeningHourRow { id?: number; dayLv: string; hours: string; }
type BusinessInfo = Record<string, string>;

const MENU_TABS = [
  { id: "brokastis", label: "Brokastis" },
  { id: "otrie", label: "Otrie ēdieni" },
  { id: "deserti", label: "Deserti" },
  { id: "dzērieni", label: "Dzērieni" },
];

// ─── TOP INFO BAR ─────────────────────────────────────────────────────────────

const TopInfo = ({ info }: { info: BusinessInfo }) => {
  const phone = info.phone || "+371 29 587 936";
  const address = info.address || "Akadēmijas iela 4a, Jelgava";

  return (
    <div className="bg-secondary text-secondary-foreground text-xs font-medium py-2 px-4 flex flex-col md:flex-row justify-between items-center z-50 relative">
      <div className="flex items-center gap-4 mb-2 md:mb-0">
        <a href={`tel:${phone.replace(/\s/g, "")}`} className="flex items-center gap-1 hover:text-white transition-colors">
          <Phone size={14} /> {phone}
        </a>
        <span className="flex items-center gap-1">
          <MapPin size={14} /> {address}
        </span>
      </div>
      <div className="flex items-center gap-1">
        <Clock size={14} /> Darba laiks: O: pēc piepras. | Ot–Ct: 8–19 | Pk: 8–21 | S: 9–21 | Sv: 9–18
      </div>
    </div>
  );
};

// ─── HEADER ───────────────────────────────────────────────────────────────────

const Header = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Sākums", href: "#sakums" },
    { name: "Par mums", href: "#par-mums" },
    { name: "Ēdienkarte", href: "#edienkarte" },
    { name: "Galerija", href: "#galerija" },
    { name: "Kontakti", href: "#kontakti" },
  ];

  return (
    <header className={`sticky top-0 w-full z-40 transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur-sm shadow-sm" : "bg-white"}`}>
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <a href="#sakums" className="flex items-center gap-2 group">
          <span className="font-serif text-3xl font-semibold text-foreground">Clementine</span>
          <span className="w-2 h-2 rounded-full bg-primary mb-2 group-hover:scale-125 transition-transform" />
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-sm font-medium text-foreground hover:text-primary transition-colors relative group">
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
            </a>
          ))}
          <a href="#kontakti" className="bg-primary text-primary-foreground px-6 py-2.5 rounded-full text-sm font-medium hover:bg-primary/90 transition-colors shadow-sm">
            Rezervēt galdu
          </a>
        </nav>

        <button className="md:hidden p-2 text-foreground" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-white shadow-lg py-4 px-4 flex flex-col gap-4 border-t border-border">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href}
              className="text-base font-medium text-foreground py-2 border-b border-border/50"
              onClick={() => setIsOpen(false)}>
              {link.name}
            </a>
          ))}
          <a href="#kontakti" className="bg-primary text-primary-foreground px-6 py-3 rounded-full text-center font-medium mt-2" onClick={() => setIsOpen(false)}>
            Rezervēt galdu
          </a>
        </div>
      )}
    </header>
  );
};

// ─── HERO ─────────────────────────────────────────────────────────────────────

const Hero = () => (
  <section id="sakums" className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img src={exteriorImg} alt="Clementine kafejnīca ziemā" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-black/45" />
    </div>
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="relative z-10 text-center px-4 max-w-4xl mx-auto"
    >
      <h1 className="text-5xl md:text-7xl font-serif text-white mb-6 leading-tight">
        Clementine — ģimenes<br />kafejnīca Jelgavā
      </h1>
      <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto font-sans leading-relaxed">
        Vieta, kura apvieno cilvēkus. Brokastis visas dienas garumā, gardi ēdieni un pašceptas kūkas.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <a href="#edienkarte" className="bg-primary text-primary-foreground px-8 py-3.5 rounded-full font-medium hover:bg-primary/90 transition-colors w-full sm:w-auto text-center">
          Skatīt ēdienkarti
        </a>
        <a href="#kontakti" className="bg-transparent border border-white text-white px-8 py-3.5 rounded-full font-medium hover:bg-white/10 transition-colors w-full sm:w-auto text-center">
          Rezervēt galdu
        </a>
      </div>
    </motion.div>
  </section>
);

// ─── ABOUT ────────────────────────────────────────────────────────────────────

const About = ({ info }: { info: BusinessInfo }) => {
  const story = info.about_story || "Kafejnīca \"Clementine\" ir ģimenes bizness, kuru 2025. gada martā atvēra Karīna un Dmitrijs Kirilovi. Karīna par šo vietu sapņoja jau desmit gadus — viņa bieži gāja garām un nodomāja: kādreiz man šeit būs kafejnīca. Kad iepriekšējie saimnieki atbrīvoja telpas, abiem ar vīru tapa skaidrs — tagad ir īstais brīdis rīkoties. Viss izremontēts pašu spēkiem.";
  const quote = info.about_quote || "Es dzīvoju netālu, bieži gāju garām šai vietai un vienmēr pie sevis nodomāju – kādreiz man šeit būs kafejnīca.";
  const quoteAuthor = info.about_quote_author || "Karīna";

  return (
    <section id="par-mums" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-serif text-foreground mb-6">Par Clementine</h2>
            <div className="text-foreground/80 space-y-6 text-lg leading-relaxed">
              <p>{story}</p>
              <blockquote className="border-l-4 border-primary pl-6 py-2 italic font-serif text-xl text-foreground">
                "{quote}" — {quoteAuthor}
              </blockquote>
              <ul className="space-y-3 mt-8">
                {[
                  "Ģimeniska siltuma atmosfēra",
                  "Pašgatavoti ēdieni un kūkas",
                  "Individuāla pieeja katram viesim",
                  "Kvalitatīvas sastāvdaļas",
                  "Mājīga vide bez restorāna stingrības",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <span className="text-primary font-bold text-xl">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img src={interiorImg} alt="Clementine interjers" className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// ─── MENU SECTION ─────────────────────────────────────────────────────────────

const MenuSection = ({ items }: { items: MenuItemRow[] }) => {
  const [activeTab, setActiveTab] = React.useState("brokastis");

  const tabItems = items.filter(i => i.category === activeTab);

  return (
    <section id="edienkarte" className="py-24 bg-card text-card-foreground">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif mb-4">Mūsu ēdienkarte</h2>
          <p className="text-muted-foreground">Papildus iespējams pielāgot ēdienu jūsu gaumei.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 md:gap-8 mb-12 border-b border-border">
          {MENU_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-4 px-2 text-lg font-medium transition-colors relative ${activeTab === tab.id ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
              )}
            </button>
          ))}
        </div>

        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="grid md:grid-cols-2 gap-x-12 gap-y-8"
        >
          {tabItems.length > 0 ? tabItems.map((item) => (
            <div key={item.id} className="flex flex-col">
              <div className="flex justify-between items-baseline gap-4">
                <h3 className="font-semibold text-lg">{item.name}</h3>
                <div className="border-b border-dotted border-border flex-grow mx-4 relative top-[-6px]" />
                <span className="text-primary font-bold whitespace-nowrap">{Number(item.price).toFixed(2).replace(".", ",")} €</span>
              </div>
              {item.description && <p className="text-sm text-muted-foreground mt-1">{item.description}</p>}
            </div>
          )) : (
            <p className="text-muted-foreground col-span-2 text-center py-8">Šobrīd nav pieejamu vienumu</p>
          )}
        </motion.div>

        {activeTab === "brokastis" && (
          <div className="mt-16 grid grid-cols-2 gap-4">
            <img src={pancakesImg} alt="Sīrņiki" className="rounded-xl h-48 w-full object-cover shadow-sm" />
            <img src={breakfastImg} alt="Brokastis" className="rounded-xl h-48 w-full object-cover shadow-sm" />
          </div>
        )}
        {activeTab === "otrie" && (
          <div className="mt-16 flex justify-center">
            <img src={mainDishesImg} alt="Otrie ēdieni" className="rounded-xl h-64 w-full md:w-2/3 object-cover shadow-sm" />
          </div>
        )}
        {activeTab === "deserti" && (
          <div className="mt-16 flex justify-center">
            <img src={cakesImg} alt="Kūkas" className="rounded-xl h-64 w-full md:w-2/3 object-cover shadow-sm" />
          </div>
        )}

        <div className="mt-16 text-center">
          <a href="#kontakti" className="inline-block bg-secondary text-secondary-foreground px-8 py-3 rounded-full font-medium hover:bg-secondary/90 transition-colors">
            Sazināties par pilnu ēdienkarti
          </a>
        </div>
      </div>
    </section>
  );
};

// ─── GALLERY ─────────────────────────────────────────────────────────────────

const FALLBACK_GALLERY = [exteriorImg, interiorImg, cakesImg, pancakesImg, breakfastImg, mainDishesImg];

const Gallery = ({ images }: { images: GalleryImageRow[] }) => {
  const [selectedImg, setSelectedImg] = React.useState<string | null>(null);

  const displayImages: { src: string; alt: string }[] = images.length > 0
    ? images.map(i => ({ src: i.imageUrl, alt: i.caption || "Galerija" }))
    : FALLBACK_GALLERY.map((src, i) => ({ src, alt: `Galerija ${i + 1}` }));

  return (
    <section id="galerija" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-serif text-center mb-16">Mūsu kafejnīca</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[250px]">
          {displayImages.map((img, i) => (
            <div
              key={i}
              className={`relative rounded-xl overflow-hidden cursor-pointer group ${i === 1 || i === 4 ? "md:col-span-2 lg:col-span-1" : ""}`}
              onClick={() => setSelectedImg(img.src)}
            >
              <img src={img.src} alt={img.alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
              {img.alt && img.alt !== "Galerija" && (
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-white text-sm">{img.alt}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {selectedImg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4" onClick={() => setSelectedImg(null)}>
          <button className="absolute top-6 right-6 text-white hover:text-primary transition-colors" onClick={() => setSelectedImg(null)}>
            <XIcon size={32} />
          </button>
          <img src={selectedImg} alt="Palielināts attēls" className="max-w-full max-h-[90vh] object-contain rounded-sm" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </section>
  );
};

// ─── FEATURES ────────────────────────────────────────────────────────────────

const Features = () => {
  const features = [
    { icon: "👨‍👩‍👧", title: "Ģimenēm ar bērniem", desc: "Mājīga vide, piemērota visai ģimenei" },
    { icon: "♿", title: "Pieejamība", desc: "Pieejama cilvēkiem ar kustību traucējumiem" },
    { icon: "💍", title: "Kāzu vieta", desc: "Kāzas, banketi, dzimšanas dienas un svinības" },
    { icon: "🍷", title: "Degustācijas", desc: "Īpaši degustācijas pasākumi" },
    { icon: "💳", title: "Maksājums ar karti", desc: "Pieņemam visas maksājumu kartes" },
    { icon: "🅿️", title: "Stāvvieta", desc: "Bezmaksas auto stāvvieta" },
    { icon: "🍽️", title: "Ēdienu pielāgošana", desc: "Pielāgojam ēdienus jūsu gaumei" },
    { icon: "📶", title: "Wi-Fi", desc: "Bezmaksas internets" },
  ];

  return (
    <section className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-serif text-center mb-16">Ko piedāvājam</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-border"
            >
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-muted-foreground text-sm">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── TESTIMONIALS ─────────────────────────────────────────────────────────────

const Testimonials = ({ reviews }: { reviews: TestimonialRow[] }) => (
  <section id="atsauksmes" className="py-24 bg-background">
    <div className="max-w-7xl mx-auto px-4">
      <h2 className="text-4xl font-serif text-center mb-16">Ko saka mūsu viesi</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {reviews.map((r) => (
          <div key={r.id} className="bg-card p-8 rounded-2xl shadow-sm border border-border relative">
            <span className="absolute top-4 right-6 text-6xl text-primary/20 font-serif leading-none">"</span>
            <div className="text-yellow-400 mb-4 text-sm">{"⭐".repeat(r.rating)}</div>
            <p className="text-foreground/80 mb-6 italic relative z-10">"{r.text}"</p>
            <p className="font-medium text-foreground">— {r.authorName}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ─── CONTACT ──────────────────────────────────────────────────────────────────

const Contact = ({ info, hours }: { info: BusinessInfo; hours: OpeningHourRow[] }) => {
  const phone = info.phone || "+371 29 587 936";
  const address = info.address || "Akadēmijas iela 4a, Jelgava, LV-3001";
  const email = info.email || "info@clementine.lv";
  const instagram = info.instagram || "#";
  const facebook = info.facebook || "#";

  return (
    <section id="kontakti" className="py-24 bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-serif mb-8">Kontakti</h2>

            <div className="space-y-6 mb-10 text-lg">
              <p className="flex items-center gap-3">
                <MapPin className="text-primary shrink-0" />
                <span>{address}</span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="text-primary shrink-0" />
                <a href={`tel:${phone.replace(/\s/g, "")}`} className="hover:text-primary transition-colors">{phone}</a>
              </p>
              <p className="flex items-center gap-3">
                <span className="font-bold text-primary text-xl shrink-0">@</span>
                <a href={`mailto:${email}`} className="hover:text-primary transition-colors">{email}</a>
              </p>
            </div>

            {hours.length > 0 && (
              <div className="mb-10">
                <h3 className="font-semibold mb-4 text-xl">Darba laiks</h3>
                <table className="w-full text-left">
                  <tbody className="divide-y divide-border">
                    {hours.map((h, i) => (
                      <tr key={i}>
                        <td className="py-2 text-muted-foreground">{h.dayLv}</td>
                        <td className="py-2 font-medium">{h.hours}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="flex flex-wrap gap-2 mb-8">
              {["💳 Maksājums ar karti", "🅿️ Bezmaksas stāvvieta", "♿ Pieejams visiem", "👨‍👩‍👧 Ģimenēm draudzīga"].map((badge, i) => (
                <span key={i} className="bg-background px-3 py-1 rounded-full text-sm font-medium border border-border">{badge}</span>
              ))}
            </div>

            <p className="text-sm text-muted-foreground mb-8">Valodas: Latviešu • English • Русский</p>

            <div className="flex gap-4">
              <a href={instagram} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary/90 transition-colors">
                <FaInstagram size={24} />
              </a>
              <a href={facebook} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary/90 transition-colors">
                <FaFacebook size={24} />
              </a>
            </div>
          </div>

          <div className="h-[400px] lg:h-auto rounded-2xl overflow-hidden shadow-sm border border-border">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2214.7123456789!2d23.71234567890123!3d56.64987654321098!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46e92b2bc6b66441%3A0x2d9e1c6e9f3a5b7c!2sAkad%C4%93mijas%20iela%204a%2C%20Jelgava%2C%20LV-3001!5e0!3m2!1slv!2slv!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── FOOTER ───────────────────────────────────────────────────────────────────

const Footer = ({ info }: { info: BusinessInfo }) => {
  const regNr = info.reg_nr || "40203560761";
  const instagram = info.instagram || "#";
  const facebook = info.facebook || "#";

  return (
    <footer className="bg-foreground text-background py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <h2 className="font-serif text-2xl mb-2 text-white">Clementine</h2>
          <p className="text-sm text-white/60">Reģ. nr.: {regNr} | Jelgava, Latvija</p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-sm font-medium">
          <a href="#sakums" className="hover:text-primary transition-colors">Sākums</a>
          <a href="#par-mums" className="hover:text-primary transition-colors">Par mums</a>
          <a href="#edienkarte" className="hover:text-primary transition-colors">Ēdienkarte</a>
          <a href="#galerija" className="hover:text-primary transition-colors">Galerija</a>
          <a href="#kontakti" className="hover:text-primary transition-colors">Kontakti</a>
        </div>

        <div className="flex flex-col items-center md:items-end gap-4">
          <div className="flex gap-4">
            <a href={instagram} target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white transition-colors"><FaInstagram size={20} /></a>
            <a href={facebook} target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white transition-colors"><FaFacebook size={20} /></a>
          </div>
          <p className="text-xs text-white/40">© 2026 SIA Clementine. Visas tiesības aizsargātas.</p>
        </div>
      </div>
    </footer>
  );
};

// ─── MAIN PAGE ────────────────────────────────────────────────────────────────

export default function Home() {
  const { data: businessInfo = {} } = useQuery<BusinessInfo>({
    queryKey: ["business-info"],
    queryFn: () => api.get("/business-info"),
    staleTime: 60_000,
  });

  const { data: menuItems = [] } = useQuery<MenuItemRow[]>({
    queryKey: ["menu-items"],
    queryFn: () => api.get("/menu-items"),
    staleTime: 60_000,
  });

  const { data: testimonials = [] } = useQuery<TestimonialRow[]>({
    queryKey: ["testimonials"],
    queryFn: () => api.get("/testimonials"),
    staleTime: 60_000,
  });

  const { data: galleryImages = [] } = useQuery<GalleryImageRow[]>({
    queryKey: ["gallery"],
    queryFn: () => api.get("/gallery"),
    staleTime: 60_000,
  });

  const { data: openingHours = [] } = useQuery<OpeningHourRow[]>({
    queryKey: ["opening-hours"],
    queryFn: () => api.get("/opening-hours"),
    staleTime: 60_000,
  });

  return (
    <div className="font-sans min-h-screen text-foreground selection:bg-primary/30">
      <TopInfo info={businessInfo} />
      <Header />
      <main>
        <Hero />
        <About info={businessInfo} />
        <MenuSection items={menuItems} />
        <Gallery images={galleryImages} />
        <Features />
        <Testimonials reviews={testimonials} />
        <Contact info={businessInfo} hours={openingHours} />
      </main>
      <Footer info={businessInfo} />
    </div>
  );
}
