import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Compass, Phone, Mail, MapPin, MessageCircle, ArrowRight, ArrowUp } from "lucide-react";
import { BRAND, NAV, waLink } from "../data";
import { Scene } from "./Scene";

export function CTA() {
  return (
    <section className="bg-ocean-950 px-5 pb-28">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-7xl overflow-hidden border border-white/10"
      >
        <Scene theme="dusk" className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-r from-ocean-950/95 via-ocean-950/70 to-ocean-950/20" />
        <div className="stars absolute inset-0" />
        <div className="relative px-8 py-20 md:px-16 md:py-28">
          <span className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.35em] text-sun-400">
            <span className="h-px w-10 bg-sun-500" /> Ready when you are
          </span>
          <h2 className="mt-5 max-w-3xl font-display text-5xl font-bold uppercase leading-[0.95] tracking-wide text-white md:text-8xl">
            Your next adventure is{" "}
            <span className="font-serif text-[0.8em] font-semibold normal-case italic tracking-normal text-gradient">just a message away.</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg text-white/70">Chat with our travel experts now and get a personalised quote today.</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href={waLink("Hi Shree Holidays! I'd like to plan a holiday.")} target="_blank" rel="noreferrer" className="flex items-center gap-3 bg-sun-500 px-8 py-4 text-[12px] font-bold uppercase tracking-[0.2em] text-white transition hover:bg-sun-600">
              <MessageCircle size={18} /> Chat on WhatsApp
            </a>
            <a href={`tel:${BRAND.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 border border-white/40 px-8 py-4 text-[12px] font-bold uppercase tracking-[0.2em] text-white transition hover:bg-white/10">
              <Phone size={18} /> Call us
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ocean-950 px-5 pt-16 text-white/60">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 text-white">
            <span className="grid h-11 w-11 place-items-center rounded-full border border-white/40 text-sun-400">
              <Compass size={22} strokeWidth={1.8} />
            </span>
            <span className="font-display text-3xl font-bold uppercase tracking-[0.15em]">{BRAND.name}</span>
          </div>
          <p className="mt-5 max-w-md leading-relaxed">
            Handcrafted holidays across India and the world. Honest prices, trusted partners and a team that cares about your journey.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {BRAND.socials.map((s) => (
              <a key={s.label} href={s.href} className="border border-white/20 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-white transition hover:border-sun-500 hover:bg-sun-500">
                {s.label}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-display text-xl font-bold uppercase tracking-[0.2em] text-white">Explore</h4>
          <span className="mt-2 block h-0.5 w-10 bg-sun-500" />
          <ul className="mt-5 space-y-3 text-sm">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="inline-flex items-center gap-2 uppercase tracking-[0.15em] transition hover:translate-x-1 hover:text-sun-400">
                  <ArrowRight size={13} /> {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-display text-xl font-bold uppercase tracking-[0.2em] text-white">Contact</h4>
          <span className="mt-2 block h-0.5 w-10 bg-sun-500" />
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex gap-3"><Phone size={16} className="mt-0.5 shrink-0 text-sun-400" /> {BRAND.phone}</li>
            <li className="flex gap-3"><Mail size={16} className="mt-0.5 shrink-0 text-sun-400" /> {BRAND.email}</li>
            <li className="flex gap-3"><MapPin size={16} className="mt-0.5 shrink-0 text-sun-400" /> {BRAND.address}</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-14 flex max-w-7xl flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-xs uppercase tracking-[0.2em] md:flex-row">
        <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
        <p>Made with ♥ for travellers</p>
      </div>

      <p className="pointer-events-none select-none whitespace-nowrap text-center font-display text-[17vw] font-bold uppercase leading-[0.85] tracking-wide text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.1)]">
        Shree Holidays
      </p>
    </footer>
  );
}

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const on = () => setShowTop(window.scrollY > 700);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {showTop && (
          <motion.a
            href="#top"
            aria-label="Back to top"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="grid h-12 w-12 place-items-center border border-white/30 bg-ocean-950/80 text-white backdrop-blur transition hover:border-sun-500 hover:bg-sun-500"
          >
            <ArrowUp size={20} />
          </motion.a>
        )}
      </AnimatePresence>
      <a
        href={waLink("Hi Shree Holidays! I need help planning a trip.")}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="relative flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 font-bold text-white shadow-2xl shadow-black/40 transition hover:scale-110"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30" />
        <MessageCircle size={22} fill="currentColor" className="relative" />
        <span className="relative hidden sm:inline">Chat with us</span>
      </a>
    </div>
  );
}
