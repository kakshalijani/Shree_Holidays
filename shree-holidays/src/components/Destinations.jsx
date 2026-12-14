import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Mouse } from "lucide-react";
import { DESTINATIONS, fmt, waLink } from "../data";
import { SectionHead, hd } from "../hooks";
import { Visual } from "./Scene";

/* ====================================================================
   TOP DESTINATIONS — scroll-driven sliding
   When the visitor scrolls down with the mouse wheel (or swipes up on a
   phone) this section stays on screen and the destination cards slide
   automatically from right to left. When the last card is reached the
   page continues normally.

   Destinations come from DESTINATIONS in src/data.js
   ==================================================================== */

const TABS = ["All", "India", "International", "Spiritual"];

// How much page-scrolling the slide needs.
// 1 = cards move at the same speed as the scroll
// 0.8 = cards move a little faster (less scrolling needed)   <- default
// 0.5 = cards move twice as fast as your scroll
const SCROLL_RATIO = 0.8;

export default function Destinations() {
  const [tab, setTab] = useState("All");
  const [dist, setDist] = useState(0); // how far the cards must travel sideways
  const [index, setIndex] = useState(0);

  const ref = useRef(null); // the tall section
  const track = useRef(null); // the row of cards
  const stepRef = useRef(300); // width of one card + gap
  const distRef = useRef(0);
  const distMV = useMotionValue(0);

  const list = tab === "All" ? DESTINATIONS : DESTINATIONS.filter((d) => d.tag === tab);

  // measure how far the cards have to travel
  const measure = useCallback(() => {
    const t = track.current;
    if (!t) return;
    const first = t.children[0];
    const gap = parseFloat(getComputedStyle(t).columnGap) || 24;
    stepRef.current = first ? first.offsetWidth + gap : 300;
    const d = Math.max(0, t.scrollWidth - document.documentElement.clientWidth);
    distRef.current = d;
    distMV.set(d);
    setDist(d);
  }, [distMV]);

  useEffect(() => {
    measure();
    const t = setTimeout(measure, 400);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", measure);
    };
  }, [tab, measure]);

  // scroll progress of this section (0 -> 1) drives the sideways movement
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const rawX = useTransform([scrollYProgress, distMV], ([p, d]) => -p * d);
  const x = useSpring(rawX, { stiffness: 140, damping: 30, mass: 0.4 }); // smooth, soft movement
  const bar = useTransform(scrollYProgress, [0, 1], [0.04, 1]);
  const bgX = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const k = Math.round((p * distRef.current) / stepRef.current);
    setIndex(Math.min(list.length - 1, Math.max(0, k)));
  });

  const sectionTop = () => (ref.current ? window.scrollY + ref.current.getBoundingClientRect().top : 0);

  // arrow buttons: scroll the page to the position of a card
  const goTo = (k) => {
    const kk = Math.max(0, Math.min(list.length - 1, k));
    const d = distRef.current;
    const p = d ? Math.min(1, (kk * stepRef.current) / d) : 0;
    window.scrollTo({ top: sectionTop() + p * d * SCROLL_RATIO, behavior: "smooth" });
  };

  const changeTab = (t) => {
    setTab(t);
    window.scrollTo({ top: sectionTop() }); // start again from the first card
  };

  return (
    <section
      id="destinations"
      ref={ref}
      style={{ height: `calc(100svh + ${Math.round(dist * SCROLL_RATIO)}px)` }}
      className="relative bg-gradient-to-b from-ocean-950 to-ocean-900"
    >
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden pb-4 pt-20 [justify-content:safe_center] md:pb-6 md:pt-24">
        {/* big background word that drifts as you scroll */}
        <motion.p
          style={{ x: bgX }}
          className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 select-none whitespace-nowrap font-display text-[26vw] font-bold uppercase leading-none text-white/[0.03]"
        >
          Explore · Discover · Wander
        </motion.p>

        <div className="relative mx-auto w-full max-w-7xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <SectionHead center={false} kicker="Create meaningful memories" title="Top" accent="destinations" />
            <div className="flex items-center gap-3">
              <p className="mr-1 font-display text-xl font-bold tracking-widest text-white/60">
                <span className="text-white">{String(Math.min(index + 1, list.length)).padStart(2, "0")}</span> / {String(list.length).padStart(2, "0")}
              </p>
              <button aria-label="Previous destination" onClick={() => goTo(index - 1)} className="grid h-11 w-11 place-items-center border border-white/25 text-white transition hover:border-sun-500 hover:bg-sun-500">
                <ChevronLeft size={20} />
              </button>
              <button aria-label="Next destination" onClick={() => goTo(index + 1)} className="grid h-11 w-11 place-items-center border border-white/25 text-white transition hover:border-sun-500 hover:bg-sun-500">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap md:mt-5 items-center justify-between gap-3 border-b border-white/10 pb-3 md:pb-4">
            <div className="flex flex-wrap gap-1.5">
              {TABS.map((t) => (
                <button
                  key={t}
                  onClick={() => changeTab(t)}
                  className={`px-3 py-2 text-[10px] font-bold uppercase tracking-[0.15em] transition sm:px-4 sm:text-[11px] sm:tracking-[0.2em] ${
                    tab === t ? "bg-sun-500 text-white" : "text-white/55 hover:text-white"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <p className="hidden items-center gap-2 text-[11px] font-bold uppercase tracking-[0.25em] text-white/45 md:flex">
              <Mouse size={15} className="animate-pulse text-sun-400" /> Scroll to slide
            </p>
          </div>
        </div>

        {/* the sliding row of cards */}
        <motion.div
          ref={track}
          style={{ x }}
          className="relative mt-4 flex w-max gap-6 md:mt-6 px-5 md:px-[max(1.25rem,calc((100vw-80rem)/2+1.25rem))]"
        >
          {list.map((d, i) => (
            <a
              key={d.name}
              href={waLink(`Hi Shree Holidays! Please share details & best price for ${d.name}.`)}
              target="_blank"
              rel="noreferrer"
              className="group relative block w-[78vw] shrink-0 overflow-hidden border border-white/10 bg-ocean-950/60 transition duration-500 hover:-translate-y-2 hover:border-sun-500/60 sm:w-[340px] lg:w-[350px]"
            >
              <Visual theme={d.theme} img={hd(d.img, 1100)} alt={d.name} className="h-[26vh] min-h-[120px] w-full sm:h-[32vh] sm:min-h-[150px]" imgClassName="transition duration-1000 group-hover:scale-110">
                <div className="absolute inset-0 bg-gradient-to-t from-ocean-950 via-ocean-950/10 to-transparent" />
                <span className="absolute left-4 top-3 font-display text-5xl font-bold text-white/30">{String(i + 1).padStart(2, "0")}</span>
                <span className="absolute right-4 top-4 border border-white/30 bg-ocean-950/40 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur">
                  {d.tag}
                </span>
              </Visual>
              <div className="relative p-5">
                <span className="absolute inset-x-0 top-0 h-px bg-white/15" />
                <span className="absolute left-0 top-0 h-px w-0 bg-sun-500 transition-all duration-700 group-hover:w-full" />
                <h3 className="font-display text-3xl font-bold uppercase tracking-wide text-white">{d.name}</h3>
                <p className="mt-0.5 text-sm text-white/60">{d.note}</p>
                <div className="mt-3 flex items-center justify-between">
                  <p className="text-sm text-white/60">
                    from <span className="font-display text-2xl font-bold text-gold-400">{fmt(d.from)}</span>
                  </p>
                  <span className="grid h-10 w-10 place-items-center border border-white/25 text-white transition group-hover:border-sun-500 group-hover:bg-sun-500">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </motion.div>

        {/* progress */}
        <div className="relative mx-auto mt-4 flex w-full md:mt-6 max-w-7xl items-center gap-5 px-5">
          <div className="h-px flex-1 bg-white/15">
            <motion.div style={{ scaleX: bar }} className="h-[3px] origin-left -translate-y-px bg-sun-500" />
          </div>
          <a href="#planner" className="flex items-center gap-2 whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.25em] text-white/80 transition hover:text-sun-400">
            Can’t find yours? Ask us <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}