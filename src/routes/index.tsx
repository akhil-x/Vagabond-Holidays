import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import {
  Plane, MapPin, Star, Hotel, Utensils, Car, Camera, Phone, Mail, MessageCircle,
  Facebook, Instagram, Twitter, Youtube, Menu, X, Calendar, Users, Wallet,
  CheckCircle2, Globe2, HeartHandshake, Headphones, Sparkles, Clock, Tag,
} from "lucide-react";
import logoAsset from "@/assets/logo-bg-transparent.png";
import hero from "@/assets/hero.jpg";
import kerala from "@/assets/kerala.jpg";
import dubai from "@/assets/dubai.jpg";
import bali from "@/assets/bali.jpg";
import thailand from "@/assets/thailand.jpg";
import singapore from "@/assets/singapore.jpg";
import kashmir from "@/assets/kashmir.jpg";
import maldives from "@/assets/maldives.jpg";
import europe from "@/assets/europe.jpg";
import india from "@/assets/india.jpg";
import mountains from "@/assets/mountains.jpg";
import family from "@/assets/family.jpg";
import honeymoon from "@/assets/honeymoon.jpg";

const WHATSAPP_NUMBER = "917994035140";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vagabond Holidays — Premium Travel & Tour Packages | Travel More. Experience Beyond." },
      { name: "description", content: "Personalized tour packages for Kerala, Dubai, Bali, Thailand, Maldives, Europe & more. Honeymoon, family & group holidays from Vagabond Holidays." },
      { name: "keywords", content: "Vagabond Holidays, travel packages, tour packages, holiday packages, Kerala tour packages, international tour packages, honeymoon packages, family tour packages, best travel agency, travel and tourism company" },
      { property: "og:title", content: "Vagabond Holidays — Travel More. Experience Beyond." },
      { property: "og:description", content: "Personalized tour packages, unforgettable destinations, and seamless travel experiences." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: hero },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: hero },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "TravelAgency",
        name: "Vagabond Holidays",
        slogan: "Travel More. Experience Beyond.",
        description: "Premium travel and tour package company offering personalized domestic and international holidays.",
        url: "/",
      }),
    }],
  }),
  component: Home,
});

const nav = [
  { label: "Home", href: "#home" },
  { label: "Packages", href: "#packages" },
  { label: "Destinations", href: "#destinations" },
  { label: "Gallery", href: "#gallery" },
  { label: "Offers", href: "#offers" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

const packages = [
  { img: kerala, name: "Kerala Backwater Escape", duration: "5 Days / 4 Nights", price: "₹18,999", desc: "Glide through serene backwaters in a private houseboat and unwind in lush hill stations." },
  { img: dubai, name: "Dubai Holiday Package", duration: "6 Days / 5 Nights", price: "₹54,999", desc: "Skyscrapers, desert safaris, Burj Khalifa and luxury shopping in the city of wonders." },
  { img: bali, name: "Bali Honeymoon Trip", duration: "7 Days / 6 Nights", price: "₹62,499", desc: "Private villas, candlelight dinners and dreamy beaches for an unforgettable romance." },
  { img: thailand, name: "Thailand Family Tour", duration: "6 Days / 5 Nights", price: "₹39,999", desc: "Bangkok thrills, Phuket beaches and Phi Phi island adventures for the whole family." },
];

const destinations = [
  { img: india, name: "India", desc: "From the Himalayas to backwaters — a kaleidoscope of culture.", best: "Oct – Mar", spots: "Taj Mahal, Jaipur, Goa" },
  { img: kerala, name: "Kerala", desc: "God's own country with houseboats, hills and pristine beaches.", best: "Sep – Mar", spots: "Alleppey, Munnar, Kochi" },
  { img: dubai, name: "Dubai", desc: "A futuristic playground of luxury, deserts and skylines.", best: "Nov – Mar", spots: "Burj Khalifa, Palm Jumeirah" },
  { img: maldives, name: "Maldives", desc: "Crystal lagoons, coral reefs and overwater bliss.", best: "Nov – Apr", spots: "Malé, Maafushi Atoll" },
];

const offers = [
  { discount: "30% OFF", name: "Summer Holiday Deals", desc: "Beat the heat with hill stations and coastal escapes.", validity: "Valid till 30 June 2026" },
  { discount: "25% OFF", name: "Honeymoon Special", desc: "Romantic packages with private villas & candlelight dining.", validity: "Valid till 31 Aug 2026" },
  { discount: "20% OFF", name: "Family Vacation Offers", desc: "Kid-friendly itineraries, theme parks and free stay for kids.", validity: "Valid till 31 Dec 2026" },
];

const features = [
  { icon: Sparkles, title: "Customized Packages", desc: "Tailored to your style, pace and budget." },
  { icon: Wallet, title: "Affordable Pricing", desc: "Best market rates with zero hidden costs." },
  { icon: HeartHandshake, title: "Trusted Support", desc: "Real humans, real guidance — always." },
  { icon: Hotel, title: "Hotel & Transport", desc: "Hand-picked stays and seamless transfers." },
];

const galleryCats = ["Beaches", "Mountains", "Cities", "Honeymoon", "Family Trips", "International"] as const;
const galleryItems: Record<(typeof galleryCats)[number], { src: string; alt: string }[]> = {
  Beaches: [{ src: maldives, alt: "Maldives overwater villas" }, { src: bali, alt: "Bali infinity pool" }, { src: thailand, alt: "Thailand longtail boats" }, { src: hero, alt: "Tropical paradise beach" }],
  Mountains: [{ src: kashmir, alt: "Kashmir Dal Lake at sunset" }, { src: mountains, alt: "Swiss Alps village" }, { src: hero, alt: "Sunset over mountain coast" }, { src: europe, alt: "Cliffs of Santorini" }],
  Cities: [{ src: dubai, alt: "Dubai skyline" }, { src: singapore, alt: "Singapore Marina Bay" }, { src: europe, alt: "Santorini white village" }, { src: india, alt: "Taj Mahal at sunrise" }],
  Honeymoon: [{ src: honeymoon, alt: "Honeymoon couple at sunset" }, { src: bali, alt: "Romantic Bali villa" }, { src: maldives, alt: "Maldives lagoon retreat" }, { src: hero, alt: "Sunset beach escape" }],
  "Family Trips": [{ src: family, alt: "Family on the beach" }, { src: singapore, alt: "Singapore city break" }, { src: thailand, alt: "Family island hopping" }, { src: dubai, alt: "Dubai with kids" }],
  International: [{ src: europe, alt: "Europe travel" }, { src: dubai, alt: "Dubai travel" }, { src: maldives, alt: "Maldives travel" }, { src: singapore, alt: "Singapore travel" }],
};

const testimonials = [
  { name: "Priya & Arjun Menon", loc: "Bengaluru, India", rating: 5, text: "Our Bali honeymoon was straight out of a dream. Every villa, every dinner, every transfer was perfect. Vagabond truly delivers on its promise." },
  { name: "Rahul Verma", loc: "Mumbai, India", rating: 5, text: "Took my parents to Kashmir and they keep talking about it. The team was attentive to every small need. Worth every rupee." },
  { name: "Sneha Iyer", loc: "Chennai, India", rating: 5, text: "Maldives with the kids felt effortless. The itinerary was paced beautifully and the resort was incredible." },
];


function Home() {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<(typeof galleryCats)[number]>("Beaches");

  return (
    <div id="home" className="min-h-screen bg-background text-foreground">
      <Header open={open} setOpen={setOpen} />
      <Hero />
      <Packages />
      <Destinations />
      <Offers />
      <WhyUs />
      <Gallery tab={tab} setTab={setTab} />
      <Testimonials />
      <Enquiry />
      <Contact />
      <Footer />
    </div>
  );
}

/* ---------------- HEADER ---------------- */
function Header({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between py-3">
        <a href="#home" className="flex items-center gap-2 min-w-0 shrink-0">
          <img src={logoAsset} alt="Vagabond Holidays logo" className="h-12 w-12 object-contain" width={48} height={48} />
          <div className="hidden sm:flex flex-col leading-none">
            <span className="font-display font-bold text-primary text-lg">Vagabond Holidays</span>
            <span className="text-[10px] text-teal font-semibold tracking-widest uppercase">Travel More. Experience Beyond.</span>
          </div>
        </a>
        <nav className="hidden lg:flex items-center gap-7">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">{n.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#enquiry" className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-brand text-primary-foreground text-sm font-semibold shadow-soft hover:shadow-glow transition-all hover:-translate-y-0.5">
            <Plane className="size-4" /> Plan My Trip
          </a>
          <button onClick={() => setOpen(!open)} className="lg:hidden p-2 rounded-md hover:bg-muted" aria-label="Toggle menu">
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <div className="px-4 py-3 flex flex-col gap-1">
            {nav.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="px-3 py-2 rounded-md text-sm font-medium hover:bg-muted">{n.label}</a>
            ))}
            <a href="#enquiry" onClick={() => setOpen(false)} className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gradient-brand text-primary-foreground text-sm font-semibold">
              <Plane className="size-4" /> Plan My Trip
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

/* ---------------- HERO ---------------- */
function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img src={hero} alt="Tropical sunset beach with overwater villas and an airplane in the sky" className="h-full w-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-hero" />
      </div>
      {/* floating decor */}
      <Plane className="hidden md:block absolute top-24 right-[15%] size-10 text-white/80 animate-float-plane" aria-hidden />
      <div className="hidden md:block absolute top-40 left-[10%] size-20 rounded-full bg-white/10 blur-xl animate-float-cloud" aria-hidden />
      <MapPin className="hidden md:block absolute bottom-32 right-[25%] size-7 text-accent/90 animate-bounce" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-28 sm:pt-28 sm:pb-36 lg:pt-36 lg:pb-44">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur border border-white/25 text-white text-xs font-semibold tracking-wide uppercase animate-fade-up">
            <Sparkles className="size-3.5" /> Premium Travel Experiences
          </span>
          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white leading-[1.05] animate-fade-up" style={{ animationDelay: "0.1s" }}>
            Explore the World <br /> with <span className="bg-gradient-to-r from-[oklch(0.85_0.18_180)] to-[oklch(0.85_0.18_150)] bg-clip-text text-transparent">Vagabond Holidays</span>
          </h1>
          <p className="mt-5 text-base sm:text-lg text-white/85 max-w-2xl animate-fade-up" style={{ animationDelay: "0.2s" }}>
            Personalized tour packages, unforgettable destinations, and seamless travel experiences — crafted for travelers who want to feel everything.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <a href="#packages" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-primary font-semibold shadow-glow hover:-translate-y-0.5 transition-all">
              Explore Packages <Plane className="size-4" />
            </a>
            <a href="#enquiry" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-teal/90 hover:bg-teal text-teal-foreground font-semibold border border-white/30 backdrop-blur transition-all hover:-translate-y-0.5">
              Enquire Now
            </a>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-4 max-w-xl animate-fade-up" style={{ animationDelay: "0.4s" }}>
            {[["50+", "Destinations"], ["10k+", "Happy Travelers"], ["4.9★", "Avg. Rating"]].map(([n, l]) => (
              <div key={l} className="rounded-2xl bg-white/10 backdrop-blur border border-white/20 px-3 py-3 text-center">
                <div className="text-xl sm:text-2xl font-bold text-white">{n}</div>
                <div className="text-[11px] sm:text-xs uppercase tracking-wider text-white/80">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- SECTION HEADING ---------------- */
function SectionHead({ eyebrow, title, desc }: { eyebrow: string; title: string; desc?: string }) {
  return (
    <div className="max-w-2xl mx-auto text-center mb-12">
      <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal">{eyebrow}</span>
      <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary">{title}</h2>
      {desc && <p className="mt-4 text-muted-foreground">{desc}</p>}
    </div>
  );
}

/* ---------------- PACKAGES ---------------- */
function Packages() {
  return (
    <section id="packages" className="py-14 sm:py-20 bg-gradient-soft">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHead eyebrow="Popular Tour Packages" title="Handpicked journeys, ready to book" desc="Curated itineraries that balance iconic sights with hidden moments — at prices that respect your budget." />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((p) => (
            <article key={p.name} className="group rounded-3xl overflow-hidden bg-card border border-border shadow-soft hover:shadow-glow transition-all hover:-translate-y-1">
              <div className="relative h-52 overflow-hidden">
                <img src={p.img} alt={p.name} loading="lazy" className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" width={800} height={600} />
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 text-primary text-xs font-bold flex items-center gap-1">
                  <Clock className="size-3" /> {p.duration}
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-primary">{p.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{p.desc}</p>
                <div className="mt-4 flex items-center gap-3 text-teal">
                  <Hotel className="size-4" /><Utensils className="size-4" /><Car className="size-4" /><Camera className="size-4" />
                </div>
                <div className="mt-4 flex items-end justify-between">
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Starting from</div>
                    <div className="text-xl font-extrabold text-primary">{p.price}</div>
                  </div>
                  <a href="#enquiry" className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors">View Details</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- ITINERARY ---------------- */

/* ---------------- DESTINATIONS ---------------- */
function Destinations() {
  return (
    <section id="destinations" className="py-14 sm:py-20 bg-gradient-soft">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHead eyebrow="Destinations We Love" title="Where will your story unfold?" desc="From sun-soaked islands to alpine villages — explore the world's most loved destinations." />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((d) => (
            <article key={d.name} className="group relative rounded-3xl overflow-hidden h-80 shadow-soft hover:shadow-glow transition-all hover:-translate-y-1">
              <img src={d.img} alt={`${d.name} travel destination`} loading="lazy" className="absolute inset-0 h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" width={800} height={600} />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/40 to-transparent" />
              <div className="absolute inset-0 p-5 flex flex-col justify-end text-primary-foreground">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-accent"><MapPin className="size-3.5" /> {d.spots}</div>
                <h3 className="mt-1 text-2xl font-extrabold">{d.name}</h3>
                <p className="mt-1 text-xs text-white/85 line-clamp-2">{d.desc}</p>
                <div className="mt-2 text-[11px] text-white/80"><span className="font-semibold text-accent">Best time:</span> {d.best}</div>
                <a href="#enquiry" className="mt-3 inline-flex w-fit items-center gap-1 px-4 py-2 rounded-full bg-white/95 text-primary text-xs font-bold hover:bg-white transition-colors">Explore Destination</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- OFFERS ---------------- */
function Offers() {
  return (
    <section id="offers" className="py-14 sm:py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHead eyebrow="Seasonal Offers" title="Limited-time travel deals" desc="Grab seasonal discounts on our most loved packages. Offers refresh every quarter." />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {offers.map((o, i) => (
            <article key={o.name} className={`relative rounded-3xl p-7 border border-border shadow-soft hover:shadow-glow transition-all hover:-translate-y-1 ${i % 2 === 0 ? "bg-gradient-brand text-primary-foreground" : "bg-card"}`}>
              <div className={`absolute -top-3 -right-3 px-4 py-2 rounded-full font-extrabold text-sm shadow-lg ${i % 2 === 0 ? "bg-white text-primary" : "bg-gradient-leaf text-leaf-foreground"}`}>
                <Tag className="inline size-3.5 mr-1" />{o.discount}
              </div>
              <h3 className={`text-2xl font-extrabold ${i % 2 === 0 ? "text-primary-foreground" : "text-primary"}`}>{o.name}</h3>
              <p className={`mt-2 text-sm ${i % 2 === 0 ? "text-primary-foreground/85" : "text-muted-foreground"}`}>{o.desc}</p>
              <div className={`mt-4 text-xs font-semibold ${i % 2 === 0 ? "text-accent" : "text-teal"}`}>{o.validity}</div>
              <a href="#enquiry" className={`mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all hover:-translate-y-0.5 ${i % 2 === 0 ? "bg-white text-primary" : "bg-primary text-primary-foreground"}`}>
                Grab Offer <Sparkles className="size-3.5" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- WHY US ---------------- */
function WhyUs() {
  return (
    <section className="py-14 sm:py-20 bg-gradient-soft">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHead eyebrow="Why Vagabond" title="Travel with people who care" desc="A boutique team obsessed with crafting trips you'll remember forever." />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f) => (
            <div key={f.title} className="rounded-2xl bg-card border border-border p-6 shadow-soft hover:shadow-glow hover:-translate-y-1 transition-all">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-leaf text-leaf-foreground">
                <f.icon className="size-6" />
              </div>
              <h3 className="mt-4 font-bold text-primary">{f.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- GALLERY ---------------- */
function Gallery({ tab, setTab }: { tab: (typeof galleryCats)[number]; setTab: (v: (typeof galleryCats)[number]) => void }) {
  return (
    <section id="gallery" className="py-14 sm:py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHead eyebrow="Travel Gallery" title="Moments captured by our travelers" desc="A peek into the journeys we've crafted." />
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {galleryCats.map((c) => (
            <button key={c} onClick={() => setTab(c)} className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${tab === c ? "bg-gradient-brand text-primary-foreground shadow-soft" : "bg-muted text-foreground/70 hover:bg-muted/70"}`}>{c}</button>
          ))}
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {galleryItems[tab].map((g, i) => (
            <div key={i} className={`group relative overflow-hidden rounded-2xl shadow-soft ${i === 0 ? "lg:row-span-2 lg:col-span-2 aspect-square lg:aspect-auto" : "aspect-square"}`}>
              <img src={g.src} alt={g.alt} loading="lazy" className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" width={800} height={600} />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-3 left-3 right-3 text-primary-foreground text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">{g.alt}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- TESTIMONIALS ---------------- */
function Testimonials() {
  return (
    <section id="testimonials" className="py-14 sm:py-20 bg-gradient-soft">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHead eyebrow="Stories from our travelers" title="Loved by 10,000+ happy explorers" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <article key={t.name} className="rounded-3xl bg-card border border-border p-7 shadow-soft hover:shadow-glow transition-all hover:-translate-y-1">
              <div className="flex items-center gap-1 text-amber-400">
                {Array.from({ length: t.rating }).map((_, i) => <Star key={i} className="size-4 fill-current" />)}
              </div>
              <p className="mt-4 text-foreground/90 leading-relaxed">"{t.text}"</p>
              <div className="mt-5 flex items-center gap-3 pt-5 border-t border-border">
                <div className="grid h-11 w-11 place-items-center rounded-full bg-gradient-brand text-primary-foreground font-bold">{t.name.charAt(0)}</div>
                <div>
                  <div className="font-bold text-primary">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.loc}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- ENQUIRY ---------------- */
function Enquiry() {
  const [submitted, setSubmitted] = useState(false);
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) || "").trim();
    const msg =
`*New Trip Enquiry — Vagabond Holidays*

👤 Name: ${get("name")}
📞 Phone: ${get("phone")}
✉️ Email: ${get("email")}
📍 Destination: ${get("destination")}
📅 Travel Date: ${get("date")}
👥 Travelers: ${get("travelers")}
💰 Budget: ${get("budget")}

📝 Requirements:
${get("message")}`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    setSubmitted(true);
    window.open(url, "_blank");
  }

  return (
    <section id="enquiry" className="py-14 sm:py-20 bg-background">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal">Plan your trip</span>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary">Tell us your dream — we'll craft it.</h2>
            <p className="mt-4 text-muted-foreground max-w-md">Share a few details and our travel expert will reach out on WhatsApp within minutes with a personalized quote.</p>
            <div className="mt-8 space-y-4">
              {([[Headphones, "Free consultation"], [HeartHandshake, "No-obligation quote"], [Sparkles, "Reply within minutes"]] as const).map(([Icon, t]) => (
                <div key={t} className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-leaf text-leaf-foreground">
                    <Icon className="size-5" />
                  </div>
                  <div className="font-semibold text-foreground">{t}</div>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={onSubmit} className="rounded-3xl bg-card border border-border p-6 sm:p-8 shadow-glow">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Full Name" name="name" required placeholder="John Doe" />
              <Field label="Phone Number" name="phone" required type="tel" placeholder="+91 9XXXXXXXXX" />
              <Field label="Email" name="email" required type="email" placeholder="you@email.com" />
              <Field label="Destination" name="destination" required placeholder="e.g. Bali" icon={<MapPin className="size-4" />} />
              <Field label="Travel Date" name="date" required type="date" icon={<Calendar className="size-4" />} />
              <Field label="Travelers" name="travelers" required type="number" min={1} placeholder="2" icon={<Users className="size-4" />} />
              <div className="sm:col-span-2">
                <Label>Budget Range</Label>
                <div className="relative mt-1.5">
                  <Wallet className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                  <select name="budget" required defaultValue="" className="w-full pl-10 pr-4 py-3 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                    <option value="" disabled>Select your budget</option>
                    <option>Under ₹25,000</option>
                    <option>₹25,000 – ₹50,000</option>
                    <option>₹50,000 – ₹1,00,000</option>
                    <option>₹1,00,000 – ₹2,00,000</option>
                    <option>Above ₹2,00,000</option>
                  </select>
                </div>
              </div>
              <div className="sm:col-span-2">
                <Label>Message / Requirements</Label>
                <textarea name="message" rows={4} maxLength={1000} placeholder="Tell us about your dream trip..." className="mt-1.5 w-full px-4 py-3 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none" />
              </div>
            </div>
            <button type="submit" className="mt-6 w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gradient-brand text-primary-foreground font-bold shadow-soft hover:shadow-glow hover:-translate-y-0.5 transition-all">
              <MessageCircle className="size-5" /> Send Enquiry via WhatsApp
            </button>
            {submitted && <p className="mt-3 text-center text-sm text-leaf font-semibold">Opening WhatsApp with your enquiry…</p>}
          </form>
        </div>
      </div>
    </section>
  );
}
function Label({ children }: { children: React.ReactNode }) {
  return <label className="text-xs font-bold uppercase tracking-wider text-foreground/80">{children}</label>;
}
function Field({ label, name, type = "text", required, placeholder, icon, min }: { label: string; name: string; type?: string; required?: boolean; placeholder?: string; icon?: React.ReactNode; min?: number }) {
  return (
    <div>
      <Label>{label}</Label>
      <div className="relative mt-1.5">
        {icon && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">{icon}</span>}
        <input
          name={name} type={type} required={required} placeholder={placeholder} min={min} maxLength={120}
          className={`w-full ${icon ? "pl-10" : "pl-4"} pr-4 py-3 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring`}
        />
      </div>
    </div>
  );
}

/* ---------------- CONTACT ---------------- */
function Contact() {
  return (
    <section id="contact" className="py-14 sm:py-20 bg-gradient-brand text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Get in touch</span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold">Start Planning Your Trip Today</h2>
          <p className="mt-4 text-primary-foreground/80 max-w-2xl mx-auto">Reach us by call, WhatsApp or email — we usually reply in minutes.</p>
        </div>
        <div className="grid lg:grid-cols-3 gap-5">
          <div className="lg:col-span-1 space-y-4">
            <ContactCard icon={Phone} title="Call us" lines={["+91 79940 35140", "Mon – Sun, 9am – 9pm"]} href="tel:+917994035140" />
            <ContactCard icon={MessageCircle} title="WhatsApp" lines={["+91 79940 35140"]} href={`https://wa.me/${WHATSAPP_NUMBER}`} cta="Chat now" />
            <ContactCard icon={Mail} title="Email" lines={["smirnophmedia@gmail.com"]} href="mailto:smirnophmedia@gmail.com" />
            <ContactCard icon={MapPin} title="Office" lines={["Aluva, Ernakulam, Kerala"]} />
            <div className="flex gap-3 pt-2">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="grid h-11 w-11 place-items-center rounded-full bg-white/15 hover:bg-white/25 transition-colors" aria-label="Social link"><Icon className="size-5" /></a>
              ))}
            </div>
          </div>
          <div className="lg:col-span-2 rounded-3xl overflow-hidden shadow-glow border border-white/20 min-h-[300px]">
            <iframe
              title="Vagabond Holidays office location"
              src="https://www.openstreetmap.org/export/embed.html?bbox=76.28%2C10.08%2C76.42%2C10.14&layer=mapnik"
              className="w-full h-full min-h-[300px] border-0"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
function ContactCard({ icon: Icon, title, lines, href, cta }: { icon: typeof Phone; title: string; lines: string[]; href?: string; cta?: string }) {
  const inner = (
    <div className="rounded-2xl bg-white/10 backdrop-blur border border-white/20 p-5 hover:bg-white/15 transition-colors">
      <div className="flex items-start gap-4">
        <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-primary"><Icon className="size-5" /></div>
        <div className="min-w-0">
          <div className="font-bold">{title}</div>
          {lines.map((l) => <div key={l} className="text-sm text-primary-foreground/85 truncate">{l}</div>)}
          {cta && <div className="mt-2 text-xs font-bold text-accent">{cta} →</div>}
        </div>
      </div>
    </div>
  );
  return href ? <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{inner}</a> : inner;
}

/* ---------------- FOOTER ---------------- */
function Footer() {
  return (
    <footer className="bg-[oklch(0.15_0.05_258)] text-white/80 pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2">
              <img src={logoAsset} alt="Vagabond Holidays logo" className="h-12 w-12 object-contain" width={48} height={48} />
              <div>
                <div className="font-display font-bold text-white">Vagabond Holidays</div>
                <div className="text-[10px] uppercase tracking-widest text-accent">Travel More. Experience Beyond.</div>
              </div>
            </div>
            <p className="mt-4 text-sm">A boutique travel agency crafting personalized holidays across India and the world. Customized itineraries, transparent pricing, and 24/7 support.</p>
          </div>
          <FooterCol title="Quick Links" links={nav} />
          <FooterCol title="Popular Destinations" links={destinations.slice(0, 6).map((d) => ({ label: d.name, href: "#destinations" }))} />
          <div>
            <h4 className="text-white font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2"><Phone className="size-4 mt-0.5 text-accent" /> +91 79940 35140</li>
              <li className="flex items-start gap-2"><Mail className="size-4 mt-0.5 text-accent" /> smirnophmedia@gmail.com</li>
              <li className="flex items-start gap-2"><MapPin className="size-4 mt-0.5 text-accent" /> Aluva, Ernakulam, Kerala</li>
            </ul>
            <div className="flex gap-2 mt-4">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-accent hover:text-primary transition-colors" aria-label="Social link"><Icon className="size-4" /></a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-white/10 text-center text-xs text-white/60">
          © 2026 Vagabond Holidays. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h4 className="text-white font-bold mb-4">{title}</h4>
      <ul className="space-y-2 text-sm">
        {links.map((l) => (
          <li key={l.label}><a href={l.href} className="hover:text-accent transition-colors">{l.label}</a></li>
        ))}
      </ul>
    </div>
  );
}
