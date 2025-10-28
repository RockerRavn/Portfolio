import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, Mail, Instagram, Facebook, X, ChevronLeft, ChevronRight, Filter, Download, MapPin } from "lucide-react";

// ====== HOW TO USE ======
// 1) Replace SITE_TITLE, NAME, TAGLINE, LOCATION, SOCIALS, and IMAGES.
// 2) Drop this file into a React project (Vite/Next/CRA). Tailwind CSS recommended.
// 3) Deploy: Netlify, Vercel, GitHub Pages.
// Tailwind quick config (if needed): https://tailwindcss.com/docs/guides/vite

const SITE_TITLE = "Nicklas — Photography";
const NAME = "Nicklas";
const TAGLINE = "People. Places. Quiet light.";
const LOCATION = "Copenhagen, DK";

const SOCIALS = [
  { label: "Email", href: "mailto:hello@example.com", Icon: Mail },
  { label: "Instagram", href: "https://instagram.com/yourhandle", Icon: Instagram },
  { label: "Facebook", href: "https://facebook.com/yourhandle", Icon: Facebook },
  { label: "X", href: "https://x.com/yourhandle", Icon: X },
];

// Replace with your images. Use full URLs or /public paths.
// category is used for filtering.
const IMAGES = [
  { src: "https://images.unsplash.com/photo-1520975922071-a6321f2ae1f7?q=80&w=1600&auto=format&fit=crop", w: 1600, h: 1067, title: "Morning ferry", category: "Travel" },
  { src: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?q=80&w=1600&auto=format&fit=crop", w: 1600, h: 1067, title: "Studio hush", category: "Portraits" },
  { src: "https://images.unsplash.com/photo-1487412912498-0447578fcca8?q=80&w=1600&auto=format&fit=crop", w: 1600, h: 1067, title: "Blue hour", category: "City" },
  { src: "https://images.unsplash.com/photo-1520170359219-c8ae3a04a9d1?q=80&w=1600&auto=format&fit=crop", w: 1600, h: 1067, title: "Forest mist", category: "Nature" },
  { src: "https://images.unsplash.com/photo-1500674425229-f692875b0ab7?q=80&w=1600&auto=format&fit=crop", w: 1600, h: 1067, title: "Side street", category: "City" },
  { src: "https://images.unsplash.com/photo-1520975922071-a6321f2ae1f7?q=80&w=1600&auto=format&fit=crop", w: 1600, h: 1067, title: "Harbor light", category: "Travel" },
  { src: "https://images.unsplash.com/photo-1520975894081-8c0b3e00a9d1?q=80&w=1600&auto=format&fit=crop", w: 1600, h: 1067, title: "Window seat", category: "Travel" },
  { src: "https://images.unsplash.com/photo-1519340241574-2cec6aef0c01?q=80&w=1600&auto=format&fit=crop", w: 1600, h: 1067, title: "Profile in shadow", category: "Portraits" },
  { src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=1600&auto=format&fit=crop", w: 1600, h: 1067, title: "Pine valley", category: "Nature" },
];

const CATEGORIES = ["All", ...Array.from(new Set(IMAGES.map(i => i.category)))];

function classNames(...xs) {
  return xs.filter(Boolean).join(" ");
}

function useKeyboardNavigation(enabled, onPrev, onNext, onClose) {
  React.useEffect(() => {
    function handler(e) {
      if (!enabled) return;
      if (e.key === "Escape") onClose?.();
      if (e.key === "ArrowLeft") onPrev?.();
      if (e.key === "ArrowRight") onNext?.();
    }
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [enabled, onPrev, onNext, onClose]);
}

export default function PortfolioSite() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filtered = useMemo(() => {
    const base = activeCategory === "All" ? IMAGES : IMAGES.filter(i => i.category === activeCategory);
    if (!query) return base;
    const q = query.toLowerCase();
    return base.filter(i => i.title.toLowerCase().includes(q) || i.category.toLowerCase().includes(q));
  }, [activeCategory, query]);

  const openLightbox = (idx) => setLightboxIndex(idx);
  const closeLightbox = () => setLightboxIndex(null);
  const prev = () => setLightboxIndex(i => (i === null ? i : (i + filtered.length - 1) % filtered.length));
  const next = () => setLightboxIndex(i => (i === null ? i : (i + 1) % filtered.length));

  useKeyboardNavigation(lightboxIndex !== null, prev, next, closeLightbox);

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 antialiased">
      <head>
        <title>{SITE_TITLE}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Photography portfolio of Nicklas: portraits, travel, and quiet urban light." />
        <link rel="preconnect" href="https://images.unsplash.com" />
      </head>

      {/* Nav */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-neutral-950/60 bg-neutral-950/80 border-b border-neutral-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Camera className="h-6 w-6" />
            <span className="font-semibold tracking-tight">{NAME}</span>
            <span className="text-neutral-400 hidden sm:inline">{TAGLINE}</span>
          </div>
          <nav className="hidden sm:flex items-center gap-6 text-sm text-neutral-300">
            <a href="#work" className="hover:text-white">Work</a>
            <a href="#about" className="hover:text-white">About</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="space-y-6">
              <h1 className="text-4xl sm:text-6xl font-semibold leading-tight tracking-tight">
                {NAME}
              </h1>
              <p className="text-neutral-300 text-lg max-w-prose">{TAGLINE}</p>
              <div className="flex items-center gap-3 text-neutral-300">
                <MapPin className="h-4 w-4" />
                <span>{LOCATION}</span>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                {SOCIALS.map(({ label, href, Icon }) => (
                  <a key={label} href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-2xl border border-neutral-800 bg-neutral-900 px-4 py-2 text-sm hover:border-neutral-700">
                    <Icon className="h-4 w-4" /> {label}
                  </a>
                ))}
                <a href="#work" className="inline-flex items-center gap-2 rounded-2xl bg-white text-black px-4 py-2 text-sm font-medium hover:opacity-90">
                  View work
                </a>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.1 }} className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl ring-1 ring-neutral-800">
                <img src={IMAGES[0].src} alt={IMAGES[0].title} loading="eager" className="h-full w-full object-cover" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="border-t border-neutral-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold">Selected work</h2>
              <p className="text-neutral-400 text-sm mt-1">{IMAGES.length} photos across {CATEGORIES.length - 1} categories</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 sm:items-center">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-neutral-400" />
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map(cat => (
                    <button key={cat} onClick={() => setActiveCategory(cat)} className={classNames("px-3 py-1.5 rounded-xl text-sm border", activeCategory === cat ? "bg-white text-black border-white" : "border-neutral-800 hover:border-neutral-700 bg-neutral-900")}>{cat}</button>
                  ))}
                </div>
              </div>
              <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search titles or categories" className="mt-2 sm:mt-0 sm:ml-3 w-full sm:w-64 rounded-xl bg-neutral-900 border border-neutral-800 px-3 py-2 text-sm placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-white/20" />
            </div>
          </div>

          {/* Masonry grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 [column-fill:_balance]"><div className="hidden" />
            {filtered.map((img, idx) => (
              <motion.button
                key={img.src + idx}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => openLightbox(idx)}
                className="mb-4 w-full overflow-hidden rounded-2xl ring-1 ring-neutral-800 bg-neutral-900">
                <img
                  src={img.src}
                  alt={img.title}
                  loading="lazy"
                  className="w-full h-auto object-cover" />
                <div className="flex items-center justify-between px-3 py-2 text-left text-sm text-neutral-300">
                  <span className="truncate">{img.title}</span>
                  <span className="text-neutral-500">{img.category}</span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-t border-neutral-800">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-6">About</h2>
          <p className="text-neutral-300 leading-7">
            I photograph people and places with an honest, documentary approach. Available for editorial, brand work, and personal commissions across Scandinavia and beyond.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-neutral-800">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-6">Contact</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            <form action="mailto:hello@example.com" method="post" encType="text/plain" className="space-y-3">
              <input name="name" placeholder="Name" className="w-full rounded-xl bg-neutral-900 border border-neutral-800 px-3 py-2 text-sm" />
              <input name="email" placeholder="Email" type="email" className="w-full rounded-xl bg-neutral-900 border border-neutral-800 px-3 py-2 text-sm" />
              <textarea name="message" placeholder="Message" rows={5} className="w-full rounded-xl bg-neutral-900 border border-neutral-800 px-3 py-2 text-sm" />
              <button type="submit" className="inline-flex items-center gap-2 rounded-2xl bg-white text-black px-4 py-2 text-sm font-medium hover:opacity-90">Send</button>
            </form>
            <div className="text-neutral-300 text-sm space-y-2">
              <p>Direct bookings and assignments: <a href="mailto:hello@example.com" className="underline">hello@example.com</a></p>
              <p>Selected clients and full CV available on request.</p>
              <a href="#" className="inline-flex items-center gap-2 rounded-2xl border border-neutral-800 bg-neutral-900 px-4 py-2"><Download className="h-4 w-4" /> Download portfolio PDF</a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 text-sm text-neutral-500 flex items-center justify-between">
          <span>© {new Date().getFullYear()} {NAME}. All rights reserved.</span>
          <a href="#top" className="hover:text-neutral-300">Back to top</a>
        </div>
      </footer>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/90">
            <button onClick={closeLightbox} className="absolute inset-0 w-full h-full" aria-label="Close" />
            <div className="absolute inset-0 flex items-center justify-center p-4">
              <motion.div initial={{ scale: 0.98, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.98, opacity: 0 }} className="relative max-w-6xl w-full">
                <img src={filtered[lightboxIndex].src} alt={filtered[lightboxIndex].title} className="w-full h-auto rounded-xl" />
                <div className="absolute inset-x-0 -bottom-12 flex items-center justify-between text-neutral-300 text-sm">
                  <span className="truncate pr-4">{filtered[lightboxIndex].title}</span>
                  <span className="text-neutral-500">{filtered[lightboxIndex].category}</span>
                </div>
                <div className="absolute inset-y-0 left-0 flex items-center">
                  <button onClick={(e) => { e.stopPropagation(); prev(); }} className="p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur">
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                </div>
                <div className="absolute inset-y-0 right-0 flex items-center">
                  <button onClick={(e) => { e.stopPropagation(); next(); }} className="p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur">
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
