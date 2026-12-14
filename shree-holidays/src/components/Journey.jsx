import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Map, BadgeCheck, Plane, Check, ArrowRight } from "lucide-react";
import { STEPS, fmt } from "../data";
import { SectionHead } from "../hooks";
import { Scene } from "./Scene";

/* ------------------------------------------------------------------ */
/*  HOW IT WORKS — scroll-driven story.                                */
/*  Flight tracker + boarding pass + phone. Auto-advances, click to jump.         */
/*  Step titles & text come from STEPS in src/data.js.          */
/* ------------------------------------------------------------------ */

const ICONS = { MessageCircle, Map, BadgeCheck, Plane };

// Small highlight chips shown under each step. EDIT these freely.
const EXTRA = [
  ["Free consultation", "Reply in minutes", "No obligation"],
  ["Day-wise plan", "Hotel options", "Transparent quote"],
  ["Small booking amount", "UPI · Card · Bank", "Instant confirmation"],
  ["24×7 support", "Live trip updates", "Local experts"],
];

const STARS = Array.from({ length: 46 }, (_, i) => ({
  x: (i * 37) % 100,
  y: (i * 53) % 100,
  s: (i % 3) + 1,
  d: (i % 6) * 0.5,
}));

/* ---------------------------- phone frame ---------------------------- */
function Phone({ children }) {
  return (
    <div className="relative mx-auto h-[500px] w-[270px] rounded-[3rem] border-[10px] border-[#0b0620] bg-sand shadow-[0_40px_90px_-20px_rgba(0,0,0,0.7)] sm:w-[270px]">
      <div className="absolute left-1/2 top-0 z-20 h-5 w-24 -translate-x-1/2 rounded-b-2xl bg-[#06243d]" />
      <div className="relative h-full overflow-hidden rounded-[2.2rem]">{children}</div>
    </div>
  );
}

/* ------------------------------ screens ------------------------------ */
function ChatScreen() {
  const msgs = [
    { me: true, t: "Hi! Plan a 6-night Kashmir trip for 2 🏔️" },
    { me: false, t: "Sure! Share your dates & budget and we’ll craft it 😊" },
    { me: true, t: "15 Dec · around ₹25k per person" },
    { me: false, t: "Perfect! Preparing your itinerary ✨" },
  ];
  return (
    <div className="flex h-full flex-col bg-[#efe7dc]">
      <div className="flex items-center gap-3 bg-ocean-900 px-4 pb-3 pt-8 text-white">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-gold-400 to-sun-500 text-sm font-extrabold text-ocean-950">SH</span>
        <div>
          <p className="text-sm font-bold">Shree Holidays</p>
          <p className="flex items-center gap-1 text-[11px] text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> online
          </p>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        {msgs.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + i * 0.8, duration: 0.4 }}
            className={`max-w-[84%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-snug text-ocean-950 shadow ${
              m.me ? "ml-auto rounded-br-sm bg-[#d9fdd3]" : "rounded-bl-sm bg-white"
            }`}
          >
            {m.t}
          </motion.div>
        ))}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 + msgs.length * 0.8 }}
          className="flex w-14 gap-1 rounded-2xl rounded-bl-sm bg-white px-3 py-3 shadow"
        >
          {[0, 1, 2].map((d) => (
            <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-ocean-950/40" style={{ animationDelay: `${d * 0.15}s` }} />
          ))}
        </motion.div>
      </div>
    </div>
  );
}

function ItineraryScreen() {
  const days = [
    ["🛬", "Day 1", "Arrive Srinagar · Shikara ride"],
    ["🏔️", "Day 2", "Gulmarg · Gondola ride"],
    ["🌲", "Day 3", "Pahalgam valley tour"],
    ["🏡", "Day 4", "Houseboat stay on Dal Lake"],
  ];
  return (
    <div className="flex h-full flex-col bg-sand">
      <div className="bg-gradient-to-br from-ocean-700 to-ocean-950 px-5 pb-5 pt-9 text-white">
        <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-gold-400">Your itinerary</p>
        <p className="font-display text-2xl font-bold">Kashmir · 6N / 7D</p>
      </div>
      <div className="relative flex-1 px-5 py-4">
        <div className="absolute bottom-6 left-[2.15rem] top-6 w-px border-l-2 border-dashed border-ocean-950/20" />
        <div className="space-y-3">
          {days.map(([emoji, d, t], i) => (
            <motion.div
              key={d}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 + i * 0.35, duration: 0.5 }}
              className="relative flex items-center gap-3"
            >
              <span className="z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-lg shadow ring-2 ring-sun-500/40">{emoji}</span>
              <div className="flex-1 rounded-2xl bg-white px-3 py-2 shadow-sm">
                <p className="text-[10px] font-bold uppercase tracking-widest text-sun-600">{d}</p>
                <p className="text-[13px] font-semibold leading-tight text-ocean-950">{t}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 1.8 }}
        className="m-4 mt-0 flex items-center justify-between rounded-2xl bg-ocean-950 px-4 py-3 text-white"
      >
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-white/50">Total quote</p>
          <p className="font-display text-2xl font-extrabold text-gold-400">{fmt(21999)}</p>
        </div>
        <span className="rounded-full bg-emerald-500 px-3 py-1 text-xs font-bold">Ready ✓</span>
      </motion.div>
    </div>
  );
}

function ConfirmScreen() {
  const items = ["Hotels booked", "Flights ticketed", "Cabs arranged", "Activities locked"];
  return (
    <div className="flex h-full flex-col items-center bg-gradient-to-b from-emerald-50 to-white px-5 pt-10 text-center">
      <div className="relative grid h-24 w-24 place-items-center">
        <motion.span
          className="absolute inset-0 rounded-full bg-emerald-400/30"
          initial={{ scale: 0.6, opacity: 0.8 }}
          animate={{ scale: 1.7, opacity: 0 }}
          transition={{ duration: 1.8, repeat: Infinity }}
        />
        <motion.span
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 200, damping: 14 }}
          className="grid h-20 w-20 place-items-center rounded-full bg-emerald-500 shadow-xl shadow-emerald-500/40"
        >
          <svg viewBox="0 0 24 24" className="h-10 w-10" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <motion.path d="M5 13l4 4L19 7" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ delay: 0.4, duration: 0.6 }} />
          </svg>
        </motion.span>
      </div>
      <h4 className="mt-5 font-display text-2xl font-bold text-ocean-950">Booking confirmed!</h4>
      <p className="mt-1 text-xs font-semibold text-ocean-950/50">Booking ID · SH-2026-0142</p>
      <ul className="mt-4 w-full space-y-2 text-left">
        {items.map((t, i) => (
          <motion.li
            key={t}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.9 + i * 0.3 }}
            className="flex items-center gap-3 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-ocean-950 shadow"
          >
            <span className="grid h-6 w-6 place-items-center rounded-full bg-emerald-500 text-white">
              <Check size={14} strokeWidth={3} />
            </span>
            {t}
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

function TakeoffScreen() {
  return (
    <div className="relative h-full">
      <Scene theme="sunset" className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/55" />
      <svg className="absolute inset-0 h-full w-full" fill="none">
        <motion.line
          x1="0%" y1="86%" x2="92%" y2="12%"
          stroke="white" strokeOpacity="0.85" strokeWidth="2" strokeDasharray="6 8"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
          transition={{ duration: 2.4, ease: "linear" }}
        />
      </svg>
      <motion.span
        className="absolute -translate-x-1/2 -translate-y-1/2 text-4xl drop-shadow-lg"
        initial={{ left: "0%", top: "86%", opacity: 0 }}
        animate={{ left: ["0%", "92%"], top: ["86%", "12%"], opacity: [0, 1, 1] }}
        transition={{ duration: 3.2, ease: "linear", repeat: Infinity, repeatDelay: 1.4 }}
      >
        ✈️
      </motion.span>
      <div className="absolute inset-x-0 bottom-0 p-5 text-center">
        <p className="font-display text-3xl font-bold text-white">Bon voyage!</p>
        <p className="mt-1 text-xs text-white/85">We’re with you 24×7 — just enjoy the trip.</p>
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {["📍 Live updates", "☎️ 24×7 help"].map((c) => (
            <span key={c} className="rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold text-white backdrop-blur">{c}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

const SCREENS = [ChatScreen, ItineraryScreen, ConfirmScreen, TakeoffScreen];

function Stage({ i }) {
  const Screen = SCREENS[i];
  return (
    <Phone>
      <Screen />
    </Phone>
  );
}

/* ------------------------------ section ------------------------------ */
// Short names used on the flight tracker and boarding pass. EDIT freely.
const STAGES = [
  { code: "ASK", label: "Tell us", time: "In minutes" },
  { code: "PLAN", label: "Itinerary", time: "Within hours" },
  { code: "BOOK", label: "Confirm", time: "Same day" },
  { code: "FLY", label: "Take-off", time: "Your travel date" },
];

const AUTOPLAY_MS = 6500;

export default function Journey() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = STEPS.length;

  // auto-advance (pauses while the mouse is over the content)
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % n), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [active, paused, n]);

  const go = (d) => setActive((a) => (a + d + n) % n);
  const step = STEPS[active];
  const st = STAGES[active];
  const next = STAGES[active + 1];
  const pct = (i) => `${(i / (n - 1)) * 100}%`;

  return (
    <section id="journey" className="relative overflow-hidden bg-gradient-to-b from-[#073b61] via-[#3b1f8f] to-[#7a4fe0] px-5 py-20">
      {STARS.map((s, i) => (
        <span
          key={i}
          style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s, animationDelay: `${s.d}s` }}
          className="absolute animate-pulse rounded-full bg-white/70"
        />
      ))}
      <div className="absolute -left-32 top-40 h-96 w-96 animate-float-slow rounded-full bg-sun-500/20 blur-[120px]" />
      <div className="absolute -right-32 bottom-10 h-96 w-96 animate-float rounded-full bg-ocean-400/20 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">
        <SectionHead light kicker="How it works" title="From idea to" accent="take-off" text="Four simple stages. Tap any stop on the route to preview it." />

        {/* ---------- flight tracker ---------- */}
        <div className="mx-auto mt-10 max-w-3xl px-4 sm:px-8">
          <div className="relative h-[118px]">
            <div className="absolute inset-x-0 top-[58px] border-t-2 border-dashed border-white/25" />
            <motion.div
              className="absolute left-0 top-[57px] h-[3px] rounded bg-gradient-to-r from-gold-400 to-sun-500"
              animate={{ width: pct(active) }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.span
              className="absolute top-0 z-20 -translate-x-1/2 text-3xl drop-shadow-lg"
              animate={{ left: pct(active), y: [0, -4, 0] }}
              transition={{ left: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }, y: { duration: 2, repeat: Infinity } }}
            >
              ✈️
            </motion.span>
            {STEPS.map((s, i) => {
              const NodeIcon = ICONS[s.icon];
              return (
                <button
                  key={s.title}
                  onClick={() => setActive(i)}
                  aria-label={`Go to step ${i + 1}: ${s.title}`}
                  style={{ left: pct(i) }}
                  className="absolute top-9 z-10 flex -translate-x-1/2 flex-col items-center gap-1"
                >
                  <span
                    className={`grid h-11 w-11 place-items-center rounded-full border-2 transition duration-500 ${
                      i <= active
                        ? "border-gold-400 bg-gold-400 text-ocean-950 shadow-[0_0_24px_rgba(143,220,255,0.55)]"
                        : "border-white/30 bg-[#3b1f8f] text-white/70 hover:border-white/60"
                    } ${i === active ? "scale-110" : ""}`}
                  >
                    <NodeIcon size={18} />
                  </span>
                  <span className={`text-[11px] font-bold uppercase tracking-[0.2em] transition ${i === active ? "text-gold-400" : "text-white/50"}`}>
                    {STAGES[i].code}
                  </span>
                  <span className="hidden text-xs text-white/60 sm:block">{STAGES[i].label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ---------- boarding pass + phone ---------- */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="mt-10 grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]"
        >
          {/* boarding pass */}
          <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/10 shadow-2xl backdrop-blur-xl">
            {!paused && (
              <motion.div
                key={active}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: AUTOPLAY_MS / 1000, ease: "linear" }}
                className="absolute inset-x-0 top-0 z-10 h-1 origin-left bg-gradient-to-r from-gold-400 to-sun-500"
              />
            )}
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4 }}
                className="min-h-[440px] p-7 md:p-9"
              >
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.25em] text-white/50">
                  <span>Shree Holidays · Journey pass</span>
                  <span className="text-gold-400">Step {active + 1} / {n}</span>
                </div>

                <div className="mt-5 flex items-center gap-4 font-display">
                  <span className="text-6xl font-extrabold text-gradient md:text-7xl">{st.code}</span>
                  <span className="flex flex-1 items-center gap-2 text-white/40">
                    <span className="flex-1 border-t-2 border-dashed border-white/25" />
                    <Plane size={22} className="rotate-45 text-gold-400" fill="currentColor" />
                    <span className="flex-1 border-t-2 border-dashed border-white/25" />
                  </span>
                  <span className="text-4xl font-extrabold text-outline md:text-5xl">{next ? next.code : "ENJOY"}</span>
                </div>

                <div className="my-6 border-t-2 border-dashed border-white/20" />

                <h3 className="font-display text-3xl font-bold text-white md:text-4xl">{step.title}</h3>
                <p className="mt-3 max-w-lg text-lg leading-relaxed text-white/70">{step.text}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {EXTRA[active].map((c) => (
                    <span key={c} className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-sm font-semibold text-white/90">
                      <Check size={14} className="text-gold-400" /> {c}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-end justify-between gap-5 border-t-2 border-dashed border-white/20 pt-5">
                  <div className="flex gap-8">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">Stage</p>
                      <p className="font-bold text-white">{st.label}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">Time</p>
                      <p className="font-bold text-white">{st.time}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button aria-label="Previous step" onClick={() => go(-1)} className="grid h-11 w-11 place-items-center rounded-full border border-white/25 text-white transition hover:bg-white hover:text-ocean-950">
                      <ArrowRight size={18} className="rotate-180" />
                    </button>
                    <button aria-label="Next step" onClick={() => go(1)} className="grid h-11 w-11 place-items-center rounded-full border border-white/25 text-white transition hover:bg-white hover:text-ocean-950">
                      <ArrowRight size={18} />
                    </button>
                    <a href="#planner" className="shimmer-btn ml-1 rounded-full px-6 py-3 text-sm font-bold text-ocean-950 shadow-lg shadow-sun-500/30 transition hover:scale-105">
                      Plan my trip
                    </a>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* phone */}
          <div className="relative flex justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 40, rotate: -4, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, y: -40, rotate: 4, scale: 0.95 }}
                transition={{ duration: 0.45 }}
              >
                <Stage i={active} />
              </motion.div>
            </AnimatePresence>
            <div className="absolute -left-2 top-20 hidden animate-float rounded-2xl bg-white/15 px-4 py-2.5 text-sm font-bold text-white shadow-xl backdrop-blur-xl [--r:-5deg] sm:block">
              ✅ Verified hotels
            </div>
            <div className="absolute -right-2 bottom-24 hidden animate-float-slow rounded-2xl bg-white/15 px-4 py-2.5 text-sm font-bold text-white shadow-xl backdrop-blur-xl [--r:5deg] sm:block">
              ⚡ Reply in minutes
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}