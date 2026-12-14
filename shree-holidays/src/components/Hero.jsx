import { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDown, Search } from "lucide-react";
import { SLIDES, STATS, MARQUEE } from "../data";
import { CountUp, hd } from "../hooks";
import { Visual } from "./Scene";

/* ====================================================================
   HERO — full HD photo, big headline, live destination details
   The background photos come from SLIDES in src/data.js.

   TO USE YOUR OWN HD PHOTO (best quality):
   1. Put the file in the  public  folder, e.g.  public/maldives.jpg
      (landscape, at least 2560 x 1440 pixels, under 800 KB)
   2. Add it below:   const MY_PHOTOS = { Maldives: "/maldives.jpg" };
   ==================================================================== */

const MY_PHOTOS = { Maldives: "/hero.jpg" };

const FIRST_SLIDE = "Maldives"; // the ONE photo that is shown (Kashmir, Bali, Dubai, Maldives, Rajasthan)

// ask for a photo as sharp as this screen needs (up to 4K)
const photoWidth = () =>
  Math.min(3840, Math.max(1600, Math.round(window.innerWidth * (window.devicePixelRatio || 1))));

// highest quality version of a photo (your own /public photos are used as they are)
const sharp = (url, w) => hd(url, w).replace(/q=\d+/, "q=92");

const EASE = [0.22, 1, 0.36, 1];

// waits for the opening "Packing your bags" screen to finish
const reveal = (delay) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.9, ease: EASE },
});

// a line of text whose words slide up one by one
function Words({ text, delay = 0, className = "" }) {
  return text.split(" ").map((w, k) => (
    <span key={k} className={`inline-block overflow-hidden pb-[0.14em] align-bottom ${className}`}>
      <motion.span
        className="inline-block"
        initial={{ y: "115%" }}
        animate={{ y: 0 }}
        transition={{ delay: delay + k * 0.08, duration: 0.95, ease: EASE }}
      >
        {w}&nbsp;
      </motion.span>
    </span>
  ));
}

export default function Hero() {
  const [width] = useState(photoWidth);
  const photo = (d, w) => MY_PHOTOS[d.word] || sharp(d.img, w);
  // the ONE photo that is shown (change FIRST_SLIDE at the top to pick another)
  const s = SLIDES.find((d) => d.word === FIRST_SLIDE) || SLIDES[0];

  // photo moves slightly with the mouse (premium depth effect)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(useTransform(mx, [-0.5, 0.5], [16, -16]), { stiffness: 60, damping: 20 });
  const py = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 60, damping: 20 });
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <>
      {/* the photo fills the whole screen and runs behind the clear header */}
      <section id="top" className="relative bg-ocean-950">
        <div
          onMouseMove={onMove}
          className="relative h-[100svh] min-h-[640px] overflow-hidden rounded-b-[1.5rem] bg-ocean-900 md:min-h-[600px] md:rounded-b-[2rem]"
        >
          {/* ---------- photo (slow zoom + mouse depth) ---------- */}
          <motion.div style={{ x: px, y: py, scale: 1.07 }} className="absolute inset-0">
            <motion.div
              initial={{ scale: 1.08, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 2.2, ease: "easeOut" }}
              className="absolute inset-0"
            >
              <Visual
                theme={s.theme}
                img={photo(s, width)}
                alt={s.word}
                eager
                className="h-full w-full"
                imgClassName="[filter:contrast(1.07)_saturate(1.14)_brightness(1.02)]"
              />
            </motion.div>
          </motion.div>

          {/* soft shade only where text sits — the photo itself stays bright and sharp */}
          <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-black/55 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-black/65 via-black/20 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_65%_48%_at_50%_38%,rgba(0,0,0,0.38),transparent_72%)]" />
          <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_160px_rgba(0,0,0,0.35)]" />

          {/* ---------- headline ---------- */}
          <div className="relative z-10 flex flex-col items-center px-5 pt-[clamp(6.5rem,16svh,11rem)] text-center">
            <motion.span
              {...reveal(1.65)}
              className="hidden items-center gap-2 rounded-full border border-white/35 bg-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.3em] text-white backdrop-blur-md [@media(min-height:700px)]:flex"
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold-400" /> Handcrafted journeys
            </motion.span>

            <h1 className="mt-4 font-sans text-[clamp(2.1rem,min(5.8vw,9.5svh),5.4rem)] font-extrabold leading-[1.06] tracking-tight text-white [filter:drop-shadow(0_4px_22px_rgba(0,0,0,0.45))]">
              <Words text="Life is short and the" delay={1.75} />
              <span className="block">
                <Words text="world" delay={2.0} />
                <motion.span aria-hidden="true" initial={{ opacity: 0, scale: 0.3, rotate: -40 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 2.3, type: "spring", stiffness: 160, damping: 11 }} className="inline-block text-[0.75em]">🌍</motion.span>{" "}
                <Words text="is wide" delay={2.1} />
                <motion.span aria-hidden="true" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.5, type: "spring", stiffness: 140, damping: 10 }} className="inline-block text-[0.6em]">🧳</motion.span>
              </span>
            </h1>

            <motion.p {...reveal(2.3)} className="mt-4 max-w-2xl text-sm font-medium leading-relaxed text-white/90 [text-shadow:0_2px_16px_rgba(0,0,0,0.6)] md:text-lg">
              Find places that make you feel alive, where every sunrise feels new and every journey
              becomes a story worth remembering.
            </motion.p>

            <motion.div {...reveal(2.45)} className="mt-6 flex flex-wrap items-center justify-center gap-4 md:mt-7">
              <a href="#packages" className="shimmer-btn rounded-full bg-sun-500 px-7 py-4 text-sm font-bold text-white shadow-[0_10px_40px_-8px_rgba(232,100,58,0.8)] transition hover:-translate-y-0.5 hover:bg-sun-600">
                View Packages
              </a>
              <a href="#destinations" className="group flex items-center gap-3 rounded-full border border-white/40 bg-white/15 py-2 pl-2 pr-7 text-sm font-bold text-white shadow-xl backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-white/25">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-ocean-950 transition group-hover:bg-sun-500 group-hover:text-white">
                  <Search size={18} />
                </span>
                Find Destinations
              </a>
            </motion.div>

          </div>

          {/* ---------- bottom-right: scroll down (sits above the chat button) ---------- */}
          <motion.a
            {...reveal(2.35)}
            href="#destinations"
            aria-label="Scroll down"
            className="absolute bottom-24 right-4 z-10 grid h-12 w-12 place-items-center rounded-full border border-white/40 bg-white/20 text-white shadow-xl backdrop-blur-md transition hover:bg-white hover:text-ocean-950 md:right-6"
          >
            <ArrowDown size={20} className="animate-bounce" />
          </motion.a>
        </div>
      </section>

      {/* stats */}
      <section className="relative border-b border-white/10 bg-ocean-950 px-5 py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-10 md:grid-cols-4 md:divide-x md:divide-white/10">
          {STATS.map((st, k) => (
            <motion.div
              key={st.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: k * 0.1 }}
              className="text-center"
            >
              <p className="font-display text-6xl font-bold text-white md:text-7xl">
                <CountUp value={st.value} decimals={st.decimals || 0} />
                <span className="text-sun-500">{st.suffix}</span>
              </p>
              <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.3em] text-white/50">{st.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* destination strip */}
      <div className="border-b border-white/10 bg-ocean-900 py-4">
        <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
          <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap [animation-duration:60s]">
            {[...MARQUEE, ...MARQUEE].map((m, k) => (
              <span key={k} className="flex items-center gap-8 text-sm font-semibold uppercase tracking-[0.3em] text-white/70">
                {m}
                <span className="h-1 w-1 rounded-full bg-sun-500" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}