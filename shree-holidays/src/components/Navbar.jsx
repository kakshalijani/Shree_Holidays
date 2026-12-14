import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X, Phone, Compass } from "lucide-react";
import { BRAND, NAV, waLink } from "../data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // at the very top the header is clear and sits on the bright hero photo,
  // so it needs dark lettering; after scrolling (or with the menu open) it is white
  const onPhoto = !scrolled && !open;

  return (
    <>
      <motion.div
        style={{ scaleX: progress }}
        className="fixed left-0 top-0 z-[70] h-[3px] w-full origin-left bg-gradient-to-r from-sun-500 via-gold-400 to-dusk-400"
      />

      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ${
          scrolled ? "border-white/10 bg-ocean-950/70 py-3 backdrop-blur-xl" : "border-transparent bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5">
          <a href="#top" className={`flex shrink-0 items-center gap-3 whitespace-nowrap transition-colors ${onPhoto ? "text-ocean-950" : "text-white"}`}>
            <motion.span
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.9 }}
              className={`grid h-10 w-10 place-items-center rounded-full border ${onPhoto ? "border-ocean-950/40 text-sun-600" : "border-white/40 text-sun-400"}`}
            >
              <Compass size={20} strokeWidth={1.8} />
            </motion.span>
            <span className="leading-none">
              <span className="block font-display text-xl font-bold uppercase tracking-[0.12em] sm:text-2xl sm:tracking-[0.16em]">{BRAND.name}</span>
              <span className={`mt-0.5 block text-[9px] font-semibold uppercase tracking-[0.4em] ${onPhoto ? "text-ocean-950/70" : "text-white/60"}`}>
                {BRAND.tagline}
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-3 whitespace-nowrap xl:gap-6 lg:flex">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className={`group relative py-2 text-[11px] font-bold uppercase tracking-[0.04em] transition xl:text-[12px] xl:tracking-[0.14em] ${
                  onPhoto ? "text-ocean-950/80 hover:text-ocean-950" : "text-white/80 hover:text-white"
                }`}
              >
                {n.label}
                <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-sun-500 transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="hidden shrink-0 items-center gap-5 whitespace-nowrap lg:flex">
            <a href={`tel:${BRAND.phone.replace(/\s/g, "")}`} className={`hidden items-center gap-2 text-sm font-bold transition min-[1400px]:flex ${onPhoto ? "text-ocean-950" : "text-white/90 hover:text-white"}`}>
              <Phone size={15} className={onPhoto ? "text-sun-600" : "text-sun-400"} /> {BRAND.phone}
            </a>
            <a
              href="#planner"
              className="rounded-full bg-sun-500 px-4 py-3 text-[11px] font-bold uppercase tracking-[0.1em] xl:px-5 xl:tracking-[0.16em] text-white shadow-lg transition"
            >
              Plan my trip
            </a>
          </div>

          <button
            aria-label="Toggle menu"
            onClick={() => setOpen(!open)}
            className={`relative z-[60] grid h-11 w-11 shrink-0 place-items-center rounded-full border lg:hidden ${onPhoto ? "border-ocean-950/30 text-ocean-950" : "border-white/30 text-white"}`}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.header>

      {/* mobile menu (outside the header so it can cover the whole screen) */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="stars fixed inset-0 z-[55] flex flex-col justify-center bg-ocean-950/98 px-8 lg:hidden"
          >
            {NAV.map((n, i) => (
              <motion.a
                key={n.href}
                href={n.href}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.08 + i * 0.06 }}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 border-b border-white/10 py-4 font-display text-4xl font-bold uppercase tracking-wide text-white"
              >
                <span className="text-sm font-semibold text-sun-500">0{i + 1}</span>
                {n.label}
              </motion.a>
            ))}
            <a href="#planner" onClick={() => setOpen(false)} className="mt-8 bg-sun-500 py-4 text-center text-sm font-bold uppercase tracking-[0.2em] text-white">
              Plan my trip
            </a>
            <a href={waLink("Hi Shree Holidays, I want to plan a trip.")} target="_blank" rel="noreferrer" className="mt-3 border border-white/25 py-4 text-center text-sm font-bold uppercase tracking-[0.2em] text-white">
              Chat on WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}