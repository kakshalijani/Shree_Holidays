import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Sparkles, ArrowRight, MessageCircle } from "lucide-react";
import { PACKAGES, fmt, waLink } from "../data";
import { hd } from "../hooks";
import { Visual } from "./Scene";

/* ------------------------------------------------------------------
   NEW-TOUR NOTIFICATION
   Shows a small pop-up (bottom-left) a few seconds after the page opens
   for the first package in src/data.js that has  isNew: true.
   - Visitor closes it  -> it will not show again for that tour.
   - Remove `isNew: true` from the package -> notification stops.
   ------------------------------------------------------------------ */

const DELAY_MS = 4000; // wait before the pop-up appears

export default function Notice() {
  const tour = PACKAGES.find((p) => p.isNew);
  const key = tour ? `sh-notice-${tour.title}` : "";
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!tour) return;
    let seen = false;
    try {
      seen = localStorage.getItem(key) === "1";
    } catch (e) {
      /* private mode: just show it */
    }
    if (seen) return;
    const t = setTimeout(() => setShow(true), DELAY_MS);
    return () => clearTimeout(t);
  }, [key]);

  const close = () => {
    setShow(false);
    try {
      localStorage.setItem(key, "1");
    } catch (e) {
      /* ignore */
    }
  };

  if (!tour) return null;

  return (
    <AnimatePresence>
      {show && (
        <motion.aside
          role="status"
          initial={{ opacity: 0, y: 40, x: -20 }}
          animate={{ opacity: 1, y: 0, x: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ type: "spring", stiffness: 200, damping: 22 }}
          className="fixed bottom-5 left-5 z-50 w-[calc(100vw-2.5rem)] max-w-[380px] overflow-hidden border border-white/20 bg-ocean-950/95 shadow-2xl shadow-black/50 backdrop-blur-xl"
        >
          <span className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-sun-500 via-gold-400 to-dusk-400" />
          <button
            aria-label="Close notification"
            onClick={close}
            className="absolute right-2 top-3 z-10 grid h-8 w-8 place-items-center text-white/60 transition hover:text-white"
          >
            <X size={18} />
          </button>

          <div className="flex gap-4 p-4 pt-5">
            <Visual theme={tour.theme} img={hd(tour.img, 400)} alt={tour.title} className="h-24 w-24 shrink-0" />
            <div className="min-w-0 pr-6">
              <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.3em] text-sun-400">
                <Sparkles size={12} /> New tour just added
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold uppercase leading-none tracking-wide text-white">{tour.title}</h3>
              <p className="mt-1 truncate text-xs text-white/60">
                {tour.place} · {tour.days}
              </p>
              <p className="mt-1 text-sm text-white/70">
                from <span className="font-display text-xl font-bold text-gold-400">{fmt(tour.price)}</span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 border-t border-white/10">
            <a
              href="#packages"
              onClick={close}
              className="flex items-center justify-center gap-2 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-white transition hover:bg-white/10"
            >
              View tour <ArrowRight size={13} />
            </a>
            <a
              href={waLink(`Hi Shree Holidays! I saw the new tour "${tour.title}" on your website. Please share the itinerary & best price.`)}
              target="_blank"
              rel="noreferrer"
              onClick={close}
              className="flex items-center justify-center gap-2 bg-sun-500 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-white transition hover:bg-sun-600"
            >
              <MessageCircle size={13} /> Enquire
            </a>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
