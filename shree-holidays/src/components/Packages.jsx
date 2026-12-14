import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check, Clock, MapPin, Star, ArrowRight, ChevronLeft, ChevronRight, Heart,
  LayoutGrid, BookOpen, MessageCircle, RotateCcw,
} from "lucide-react";
import { PACKAGES, fmt, waLink } from "../data";
import { Reveal, SectionHead, hd } from "../hooks";
import { Visual } from "./Scene";

/* ====================================================================
   PACKAGES — "Ready-to-go holidays, made for you"
   Everything on this page is built from PACKAGES in src/data.js.
   Add / edit a tour there and this section updates by itself.

   Optional field in data.js for each tour:  type: "India" | "International"
   (If you skip it, the section guesses from the place name.)
   ==================================================================== */

const AUTOPLAY_MS = 7000; // spotlight changes by itself every 7 seconds

const INTL_WORDS = [
  "dubai", "abu dhabi", "bali", "maldives", "thailand", "phuket", "bangkok", "singapore", "malaysia",
  "vietnam", "nepal", "bhutan", "sri lanka", "mauritius", "turkey", "japan", "europe", "paris",
  "switzerland", "london", "usa", "australia",
];

const nightsOf = (p) => parseInt(p.days, 10) || 0; // "6N / 7D" -> 6
const typeOf = (p) =>
  p.type || (INTL_WORDS.some((w) => `${p.place} ${p.title}`.toLowerCase().includes(w)) ? "International" : "India");
const offOf = (p) => Math.round(((p.old - p.price) / p.old) * 100);

const SORTS = [
  { id: "rec", label: "Recommended" },
  { id: "low", label: "Price: low to high" },
  { id: "high", label: "Price: high to low" },
  { id: "top", label: "Top rated" },
];

/* ------------------------------ grid card ------------------------------ */
function GridCard({ p, isSaved, onSave }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col overflow-hidden border border-white/10 bg-ocean-950/70 backdrop-blur transition-colors duration-500 hover:border-sun-500/50"
    >
      <span className="absolute left-0 top-0 z-20 h-[2px] w-0 bg-sun-500 transition-all duration-700 group-hover:w-full" />
      <Visual theme={p.theme} img={hd(p.img, 1200)} alt={p.title} className="h-60" imgClassName="transition duration-1000 group-hover:scale-110">
        <div className="absolute inset-0 bg-gradient-to-t from-ocean-950 via-ocean-950/10 to-transparent" />
        <span className="absolute left-0 top-5 bg-sun-500 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-white">
          {p.isNew ? "✦ New · " : ""}{p.badge}
        </span>
        <button
          aria-label={isSaved ? "Remove from saved" : "Save this tour"}
          onClick={onSave}
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center border border-white/30 bg-ocean-950/50 text-white backdrop-blur transition hover:bg-white/20"
        >
          <Heart size={16} className={isSaved ? "fill-sun-500 text-sun-500" : ""} />
        </button>
        <div className="absolute bottom-4 left-5 flex items-center gap-4 text-xs font-semibold text-white">
          <span className="flex items-center gap-1.5"><Clock size={14} className="text-gold-400" /> {p.days}</span>
          <span className="flex items-center gap-1.5"><Star size={14} className="text-gold-400" fill="currentColor" /> {p.rating}</span>
        </div>
      </Visual>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-3xl font-bold uppercase leading-none tracking-wide text-white">{p.title}</h3>
        <p className="mt-2 flex items-center gap-1.5 text-sm text-white/60"><MapPin size={14} className="text-sun-400" /> {p.place}</p>
        <ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-2 text-sm text-white/75">
          {p.inc.map((x) => (
            <li key={x} className="flex items-start gap-2"><Check size={15} className="mt-0.5 shrink-0 text-gold-400" /> {x}</li>
          ))}
        </ul>
        <div className="mt-auto flex items-end justify-between gap-3 border-t border-white/10 pt-5">
          <div>
            <p className="text-xs text-white/40 line-through">{fmt(p.old)}</p>
            <p className="font-display text-4xl font-bold text-white">{fmt(p.price)}</p>
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/45">per person</p>
          </div>
          <a
            href={waLink(`Hi Shree Holidays! I'm interested in "${p.title}" (${p.days}). Please share the itinerary & best price.`)}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 border border-white/30 px-5 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-white transition hover:border-sun-500 hover:bg-sun-500"
          >
            Enquire <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

/* ------------------------------ torn-paper edges ------------------------------ */
const jag = (seed, steps, amp) =>
  Array.from({ length: steps + 1 }, (_, k) => {
    const r = Math.abs(Math.sin((k + 1) * 12.9898 + seed * 78.233) * 43758.5453) % 1;
    return { t: (k * 100) / steps, v: Math.round(amp * (0.25 + 0.75 * r)) };
  });
// left edge torn (wide screens)  /  top edge torn (phones)
const sideClip = (seed) => `polygon(${jag(seed, 26, 15).map((p) => `${p.v}px ${p.t}%`).join(",")},100% 100%,100% 0)`;
const topClip = (seed) => `polygon(${jag(seed, 22, 15).map((p) => `${p.t}% ${p.v}px`).join(",")},100% 100%,0 100%)`;
const CLIP = { side: [sideClip(2), sideClip(7)], top: [topClip(3), topClip(9)] }; // [paper, white rim]

const PAPER = "#f4ecdb";
const RIM = "#fffdf6";

function Sun() {
  return (
    <svg viewBox="0 0 64 64" className="h-full w-full" fill="none" stroke="#f6b73c" strokeWidth="3.6" strokeLinecap="round">
      {Array.from({ length: 11 }, (_, i) => {
        const a = (i * 360) / 11;
        return <line key={i} x1="32" y1="9" x2="32" y2="2.5" transform={`rotate(${a} 32 32)`} />;
      })}
      <path d="M32 32 m0 -2.5 a2.5 2.5 0 1 1 -2.5 2.5 a7 7 0 1 1 7 7 a11.5 11.5 0 1 1 -11.5 -11.5 a16 16 0 1 1 16 16" />
    </svg>
  );
}

/* ------------------------------ 3D book stage ------------------------------ */
function BookStage({ list, idx, n, setActive, go, saved, toggleSave, setPaused, paused }) {
  const box = useRef(null);
  const [W, setW] = useState(1100);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const read = () => setW(el.clientWidth);
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const wide = W >= 820;
  const cw = wide ? Math.min(900, W * 0.72) : Math.min(420, W * 0.8); // open page width
  const H = wide ? 620 : 760; // open page height
  const sw = cw * (wide ? 0.27 : 0.3); // width of a closed page seen from the side
  const ANGLE = 62; // how much side pages turn (degrees)
  const GAP = wide ? 40 : 22; // space between stacked pages
  const clip = CLIP.top; // torn edge along the top of the paper strip

  const onKey = (e) => {
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  };

  return (
    <div className="mt-10">
      <p className="mb-2 flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.3em] text-white/55">
        <BookOpen size={15} className="text-sun-400" /> {n} {n === 1 ? "tour" : "tours"} · swipe or tap a page
      </p>

      <motion.div
        ref={box}
        tabIndex={0}
        onKeyDown={onKey}
        onPanEnd={(_, info) => {
          if (info.offset.x < -50) go(1);
          else if (info.offset.x > 50) go(-1);
        }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        aria-label="Tour packages book. Use left and right arrow keys."
        className="relative outline-none"
        style={{ height: H + 70, perspective: 2000, touchAction: "pan-y" }}
      >
        {list.map((p, i) => {
          let off = i - idx;
          if (off > n / 2) off -= n;
          if (off < -n / 2) off += n;
          const a = Math.abs(off);
          const s = off < 0 ? -1 : 1;
          const on = off === 0;
          const hh = on ? H : H * (1 - 0.045 * Math.min(a, 5));
          const w = on ? cw : sw;
          const xc = on ? 0 : s * (cw / 2 + 12 + (a - 1) * GAP + (sw / 2) * Math.cos((ANGLE * Math.PI) / 180));
          const isSaved = saved.includes(p.title);

          return (
            <motion.div
              key={p.title}
              role={on ? undefined : "button"}
              aria-label={on ? undefined : `Open ${p.title}`}
              onClick={on ? undefined : () => setActive(p.title)}
              initial={false}
              animate={{
                width: w,
                height: hh,
                x: xc - w / 2,
                y: -hh / 2,
                z: on ? 0 : -50 * a,
                rotateY: on ? 0 : s * ANGLE,
                opacity: a > 4 ? 0 : 1,
              }}
              transition={{ type: "spring", stiffness: 70, damping: 15, mass: 0.9 }}
              style={{ left: "50%", top: "50%", zIndex: 60 - a, pointerEvents: a > 4 ? "none" : "auto", transformStyle: "preserve-3d", backgroundColor: PAPER }}
              className={`absolute overflow-hidden border-[5px] border-[#f4ecdb] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.7)] ${on ? "" : "cursor-pointer"}`}
            >
              {/* photo page */}
              <motion.div
                initial={false}
                animate={{ width: "100%", height: on ? (wide ? "66%" : "33%") : "100%" }}
                transition={{ type: "spring", stiffness: 70, damping: 16 }}
                className="absolute left-0 top-0 overflow-hidden"
              >
                <Visual theme={p.theme} img={hd(p.img, 1600)} alt={p.title} className="h-full w-full" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />
                <motion.div initial={false} animate={{ opacity: on ? 0 : Math.min(0.7, a * 0.2) }} className="absolute inset-0 bg-ocean-950" />

                {/* scrapbook stickers */}
                <motion.div initial={false} animate={{ opacity: on ? 1 : 0, rotate: on ? 0 : -25 }} transition={{ delay: on ? 0.45 : 0 }}>
                  <span className="absolute left-3 top-3 h-14 w-14 md:h-20 md:w-20 animate-[spin_40s_linear_infinite]"><Sun /></span>
                  <span className="absolute right-4 top-4 -rotate-3 bg-sun-500/90 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-white shadow-lg">
                    {p.isNew ? "✦ New · " : ""}{p.badge}
                  </span>
                  <span className="absolute bottom-9 left-4 grid h-20 w-20 rotate-[-8deg] place-items-center rounded-full border-2 border-dashed border-white/80 bg-ocean-950/45 text-center font-display text-white backdrop-blur-sm md:h-24 md:w-24">
                    <span className="leading-none">
                      <span className="block text-2xl font-bold md:text-3xl">{p.days.split("/")[0].trim()}</span>
                      <span className="block text-[9px] font-bold uppercase tracking-[0.2em] text-gold-400">{p.days.split("/")[1] ? p.days.split("/")[1].trim() : "trip"}</span>
                    </span>
                  </span>
                </motion.div>
              </motion.div>

              {/* paper page with details (torn edge) */}
              <motion.div
                initial={false}
                animate={{ opacity: on ? 1 : 0 }}
                transition={{ duration: 0.5, delay: on ? 0.35 : 0 }}
                style={{ pointerEvents: on ? "auto" : "none", filter: "drop-shadow(0 0 7px rgba(0,0,0,0.3))" }}
                className={`absolute bottom-0 left-0 w-full ${wide ? "h-[40%]" : "h-[67%]"}`}
              >
                <div className="absolute" style={{ background: RIM, clipPath: clip[1], inset: "-10px 0 0 0" }} />
                <div className="absolute inset-0" style={{ background: PAPER, clipPath: clip[0] }} />

                <div className={`relative h-full text-ocean-950 ${wide ? "flex items-center gap-6 px-8 pb-3 pt-9" : "flex flex-col px-6 pb-5 pt-8"}`}>
                  {/* title block */}
                  <div className={wide ? "w-[33%] shrink-0" : ""}>
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-sun-600">{typeOf(p)} · {offOf(p)}% off</p>
                      {!wide && (
                        <button
                          aria-label={isSaved ? "Remove from saved" : "Save this tour"}
                          onClick={() => toggleSave(p.title)}
                          className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-ocean-950/20 transition hover:bg-ocean-950/10"
                        >
                          <Heart size={16} className={isSaved ? "fill-sun-500 text-sun-500" : "text-ocean-950"} />
                        </button>
                      )}
                    </div>
                    <h3 className={`mt-2 font-display font-bold uppercase leading-[0.92] tracking-wide ${wide ? "text-3xl" : "text-3xl"}`}>{p.title}</h3>
                    <p className="mt-2 flex items-center gap-1.5 text-sm text-ocean-950/65"><MapPin size={14} className="shrink-0 text-sun-600" /> {p.place}</p>
                    {wide && (
                      <div className="mt-2 flex gap-2 text-xs font-semibold">
                        <span className="flex items-center gap-1.5 border border-ocean-950/20 px-2.5 py-1"><Clock size={12} className="text-sun-600" /> {p.days}</span>
                        <span className="flex items-center gap-1.5 border border-ocean-950/20 px-2.5 py-1"><Star size={12} className="text-sun-600" fill="currentColor" /> {p.rating}</span>
                      </div>
                    )}
                  </div>

                  {/* what is included */}
                  <ul className={`grid grid-cols-2 gap-x-3 gap-y-1.5 text-[13px] text-ocean-950/80 ${wide ? "flex-1 border-l border-dashed border-ocean-950/25 pl-6" : "mt-3"}`}>
                    {p.inc.map((x) => (
                      <li key={x} className="flex items-start gap-1.5"><Check size={14} className="mt-0.5 shrink-0 text-sun-600" /> {x}</li>
                    ))}
                  </ul>

                  {/* price + buttons */}
                  <div className={wide ? "w-[31%] shrink-0 border-l border-dashed border-ocean-950/25 pl-6" : "mt-auto border-t border-dashed border-ocean-950/25 pt-4"}>
                    <div>
                      <p className="flex items-center gap-2 text-xs text-ocean-950/45">
                        <span className="line-through">{fmt(p.old)}</span>
                        <span className="bg-gold-400/30 px-1.5 py-0.5 font-bold text-ocean-950">Save {fmt(p.old - p.price)}</span>
                      </p>
                      <p className={`whitespace-nowrap font-display font-bold leading-none ${wide ? "mt-1 text-4xl" : "text-4xl"}`}>
                        {fmt(p.price)} <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-ocean-950/50">/ person</span>
                      </p>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <a
                        href={waLink(`Hi Shree Holidays! I'm interested in "${p.title}" (${p.days}). Please share the itinerary & best price.`)}
                        target="_blank"
                        rel="noreferrer"
                        className="flex flex-1 items-center justify-center gap-2 whitespace-nowrap bg-ocean-950 px-3 py-3 text-[11px] font-bold uppercase tracking-[0.18em] text-white transition hover:bg-sun-500"
                      >
                        <MessageCircle size={15} /> Enquire now
                      </a>
                      {wide ? (
                        <button
                          aria-label={isSaved ? "Remove from saved" : "Save this tour"}
                          onClick={() => toggleSave(p.title)}
                          className="grid w-11 shrink-0 place-items-center border border-ocean-950/40 transition hover:bg-ocean-950/10"
                        >
                          <Heart size={16} className={isSaved ? "fill-sun-500 text-sun-500" : "text-ocean-950"} />
                        </button>
                      ) : (
                        <a href="#planner" className="border border-ocean-950/40 px-4 py-3 text-[11px] font-bold uppercase tracking-[0.18em] transition hover:bg-ocean-950/10">
                          Customise
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* controls */}
      {n > 1 && (
        <div className="mt-4 flex items-center justify-center gap-5">
          <button aria-label="Previous tour" onClick={() => go(-1)} className="grid h-11 w-11 place-items-center border border-white/30 text-white transition hover:border-sun-500 hover:bg-sun-500">
            <ChevronLeft size={20} />
          </button>
          <div className="flex flex-col items-center gap-2">
            <p className="font-display text-lg font-bold tracking-widest text-white/60">
              <span className="text-white">{String(idx + 1).padStart(2, "0")}</span> / {String(n).padStart(2, "0")}
            </p>
            <div className="flex max-w-[60vw] flex-wrap justify-center gap-1.5">
              {list.map((p, i) => (
                <button
                  key={p.title}
                  aria-label={`Go to ${p.title}`}
                  onClick={() => setActive(p.title)}
                  className="relative h-1.5 overflow-hidden bg-white/25 transition-all"
                  style={{ width: i === idx ? 38 : 14 }}
                >
                  {i === idx && (
                    paused ? (
                      <span className="absolute inset-0 bg-sun-500" />
                    ) : (
                      <motion.span key={p.title} initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: AUTOPLAY_MS / 1000, ease: "linear" }} className="absolute inset-y-0 left-0 bg-sun-500" />
                    )
                  )}
                </button>
              ))}
            </div>
          </div>
          <button aria-label="Next tour" onClick={() => go(1)} className="grid h-11 w-11 place-items-center border border-white/30 text-white transition hover:border-sun-500 hover:bg-sun-500">
            <ChevronRight size={20} />
          </button>
        </div>
      )}
    </div>
  );
}

/* ------------------------------ section ------------------------------ */
export default function Packages() {
  // filter chips are built from your data
  const chips = useMemo(() => {
    const c = ["All", ...new Set(PACKAGES.map(typeOf))];
    if (PACKAGES.some((p) => nightsOf(p) <= 3)) c.push("Short breaks");
    if (PACKAGES.some((p) => p.isNew)) c.push("New");
    return c;
  }, []);

  const prices = PACKAGES.map((p) => p.price);
  const lo = Math.floor(Math.min(...prices) / 5000) * 5000;
  const hi = Math.ceil(Math.max(...prices) / 5000) * 5000;

  const [cat, setCat] = useState("All");
  const [sort, setSort] = useState("rec");
  const [budget, setBudget] = useState(hi);
  const [view, setView] = useState("showcase");
  const [active, setActive] = useState(PACKAGES[0] ? PACKAGES[0].title : "");
  const [paused, setPaused] = useState(false);
  const [saved, setSaved] = useState([]);

  const list = useMemo(() => {
    let l = PACKAGES.filter((p) => p.price <= budget);
    if (cat === "Short breaks") l = l.filter((p) => nightsOf(p) <= 3);
    else if (cat === "New") l = l.filter((p) => p.isNew);
    else if (cat !== "All") l = l.filter((p) => typeOf(p) === cat);
    if (sort === "low") l = [...l].sort((a, b) => a.price - b.price);
    if (sort === "high") l = [...l].sort((a, b) => b.price - a.price);
    if (sort === "top") l = [...l].sort((a, b) => b.rating - a.rating);
    return l;
  }, [cat, sort, budget]);

  const n = list.length;
  const idx = Math.max(0, list.findIndex((p) => p.title === active));
  const cur = list[idx];
  const go = (d) => n && setActive(list[(idx + d + n) % n].title);
  const toggleSave = (t) => setSaved((s) => (s.includes(t) ? s.filter((x) => x !== t) : [...s, t]));
  const reset = () => {
    setCat("All");
    setBudget(hi);
    setSort("rec");
  };

  // auto-advance the spotlight
  useEffect(() => {
    if (view !== "showcase" || paused || n < 2) return;
    const t = setTimeout(() => setActive(list[(idx + 1) % n].title), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [view, paused, n, idx, cur && cur.title]);

  const savedLink = waLink(
    `Hi Shree Holidays! I'm interested in these tours:\n${saved.map((t) => `• ${t}`).join("\n")}\n\nPlease share itineraries & best prices.`
  );

  return (
    <section id="packages" className="stars relative overflow-clip bg-ocean-900 px-5 py-28">
      <div className="absolute -left-40 top-20 h-96 w-96 animate-float-slow rounded-full bg-dusk-500/20 blur-[120px]" />
      <div className="absolute -right-40 bottom-20 h-96 w-96 animate-float rounded-full bg-sun-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        <SectionHead
          kicker="Signature packages"
          title="Ready-to-go holidays,"
          accent="made for you"
          text="Filter by style and budget, tap a tour to preview it, and save your favourites. Love it as it is — or let us tweak every detail."
        />

        {/* ---------------- controls ---------------- */}
        <Reveal className="mt-14">
          <div className="border-y border-white/10 py-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {chips.map((c) => (
                  <button
                    key={c}
                    onClick={() => setCat(c)}
                    className={`px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.18em] transition ${
                      cat === c ? "bg-sun-500 text-white" : "border border-white/15 text-white/65 hover:border-white/40 hover:text-white"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
              <div className="flex border border-white/15">
                {[
                  { id: "showcase", Icon: BookOpen, label: "Book view" },
                  { id: "grid", Icon: LayoutGrid, label: "Grid view" },
                ].map(({ id, Icon, label }) => (
                  <button
                    key={id}
                    aria-label={label}
                    title={label}
                    onClick={() => setView(id)}
                    className={`grid h-11 w-12 place-items-center transition ${view === id ? "bg-white text-ocean-950" : "text-white/70 hover:text-white"}`}
                  >
                    <Icon size={18} />
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 grid gap-5 md:grid-cols-[auto_1fr_auto] md:items-center md:gap-8">
              <label className="flex items-center gap-3">
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/50">Sort</span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="border border-white/20 bg-transparent px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-white outline-none focus:border-sun-500 [&>option]:text-ocean-950"
                >
                  {SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
                </select>
              </label>

              <label className="flex items-center gap-4">
                <span className="whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.3em] text-white/50">
                  Budget up to <span className="ml-1 font-display text-lg tracking-wide text-gold-400">{fmt(budget)}</span>
                </span>
                <input
                  type="range"
                  min={lo}
                  max={hi}
                  step={1000}
                  value={budget}
                  onChange={(e) => setBudget(Number(e.target.value))}
                  aria-label="Maximum budget per person"
                  className="h-1 w-full cursor-pointer accent-sun-500"
                />
              </label>

              <div className="flex items-center gap-3">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/50">
                  {n} {n === 1 ? "tour" : "tours"}
                </span>
                <AnimatePresence>
                  {saved.length > 0 && (
                    <motion.a
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      href={savedLink}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 bg-sun-500 px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.15em] text-white transition hover:bg-sun-600"
                    >
                      <Heart size={14} className="fill-white" /> {saved.length} saved · Enquire
                    </motion.a>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </Reveal>

        {/* ---------------- empty state ---------------- */}
        {n === 0 && (
          <div className="mt-12 border border-dashed border-white/20 py-20 text-center">
            <p className="font-display text-4xl font-bold uppercase text-white">No tours match this filter</p>
            <p className="mt-2 text-white/55">Try a higher budget or another category — or tell us what you want and we’ll plan it.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button onClick={reset} className="flex items-center gap-2 bg-sun-500 px-6 py-3 text-[12px] font-bold uppercase tracking-[0.2em] text-white hover:bg-sun-600">
                <RotateCcw size={15} /> Reset filters
              </button>
              <a href="#planner" className="border border-white/30 px-6 py-3 text-[12px] font-bold uppercase tracking-[0.2em] text-white hover:bg-white/10">
                Customise my trip
              </a>
            </div>
          </div>
        )}

        {/* ---------------- book view ---------------- */}
        {n > 0 && view === "showcase" && cur && (
          <BookStage list={list} idx={idx} n={n} setActive={setActive} go={go} saved={saved} toggleSave={toggleSave} setPaused={setPaused} paused={paused} />
        )}

        {/* ---------------- grid view ---------------- */}
        {n > 0 && view === "grid" && (
          <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {list.map((p) => (
                <GridCard key={p.title} p={p} isSaved={saved.includes(p.title)} onSave={() => toggleSave(p.title)} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        <p className="mt-10 text-center text-xs uppercase tracking-[0.2em] text-white/40">
          * Prices are indicative per person on twin-sharing and vary by season & availability.
        </p>
      </div>
    </section>
  );
}