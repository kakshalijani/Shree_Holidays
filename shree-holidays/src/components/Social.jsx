import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Quote, Star, Plus, ChevronLeft, ChevronRight } from "lucide-react";
import { DESTINATIONS, REVIEWS, FAQS } from "../data";
import { Reveal, SectionHead, hd } from "../hooks";
import { Visual } from "./Scene";

export function Gallery() {
  // Photos come from DESTINATIONS in src/data.js. Change .slice(0, 7) to show more/fewer.
  const items = DESTINATIONS.slice(0, 7);
  const n = items.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setActive((a) => (a + 1) % n), 3800);
    return () => clearInterval(t);
  }, [paused, n]);

  const go = (d) => setActive((a) => (a + d + n) % n);
  const current = items[active];

  return (
    <section className="bg-ocean-900 px-5 py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHead
          kicker="Moments"
          title="Memories made with"
          accent="Shree Holidays"
          text="A glimpse of the places and smiles from our recent journeys. Swipe, click or use the arrows."
        />

        <Reveal className="mt-14">
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="relative overflow-hidden border border-white/10 bg-ocean-950 px-4 pb-8 pt-6 shadow-2xl md:px-10"
          >
            <AnimatePresence>
              <motion.div
                key={active}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9 }}
                className="absolute inset-0"
              >
                <Visual theme={current.theme} img={hd(current.img, 700)} alt="" className="h-full w-full scale-125 blur-2xl" />
                <div className="absolute inset-0 bg-ocean-950/55" />
              </motion.div>
            </AnimatePresence>

            <div className="relative z-20 mx-auto flex max-w-xl items-center gap-3 border border-white/25 bg-white/10 px-4 py-2 backdrop-blur-xl">
              <span className="flex gap-1.5">
                <i className="h-2 w-2 rounded-full bg-sun-500" />
                <i className="h-2 w-2 rounded-full bg-gold-400" />
                <i className="h-2 w-2 rounded-full bg-dusk-400" />
              </span>
              <span className="flex-1 truncate text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
                shreeholidays.in / {current.name.toLowerCase()}
              </span>
              <span className="text-[11px] font-bold tracking-widest text-white/80">
                {active + 1}/{n}
              </span>
            </div>

            <motion.div
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.15}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60) go(1);
                else if (info.offset.x > 60) go(-1);
              }}
              style={{ perspective: 1400 }}
              className="relative z-10 mt-8 h-[380px] cursor-grab active:cursor-grabbing md:h-[460px]"
            >
              {items.map((d, i) => {
                let off = i - active;
                if (off > n / 2) off -= n;
                if (off < -n / 2) off += n;
                const a = Math.abs(off);
                const show = a <= 2;
                return (
                  <motion.button
                    key={d.name}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`Show ${d.name}`}
                    initial={false}
                    animate={{
                      x: `${off * 64}%`,
                      scale: 1 - a * 0.13,
                      rotateY: off * -16,
                      opacity: show ? 1 - a * 0.12 : 0,
                    }}
                    transition={{ type: "spring", stiffness: 170, damping: 22 }}
                    style={{ zIndex: 10 - a, pointerEvents: show ? "auto" : "none" }}
                    className="absolute inset-0 m-auto h-full w-[62%] max-w-[300px] overflow-hidden border border-white/60 bg-white/10 shadow-2xl shadow-black/50"
                  >
                    <Visual theme={d.theme} img={hd(d.img, 900)} alt={d.name} className="h-full w-full">
                      <div className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-ocean-950/90 to-transparent p-4 pt-14 text-left transition duration-500 ${off === 0 ? "opacity-100" : "opacity-0"}`}>
                        <p className="font-display text-3xl font-bold uppercase tracking-wide text-white">{d.name}</p>
                        <p className="text-xs text-white/70">{d.note}</p>
                      </div>
                    </Visual>
                  </motion.button>
                );
              })}
            </motion.div>

            <button aria-label="Previous photo" onClick={() => go(-1)} className="absolute left-3 top-1/2 z-30 grid h-12 w-12 -translate-y-1/2 place-items-center border border-white/40 bg-white/10 text-white backdrop-blur-xl transition hover:border-sun-500 hover:bg-sun-500 md:left-6">
              <ChevronLeft size={22} />
            </button>
            <button aria-label="Next photo" onClick={() => go(1)} className="absolute right-3 top-1/2 z-30 grid h-12 w-12 -translate-y-1/2 place-items-center border border-white/40 bg-white/10 text-white backdrop-blur-xl transition hover:border-sun-500 hover:bg-sun-500 md:right-6">
              <ChevronRight size={22} />
            </button>

            <div className="relative z-20 mt-6 flex justify-center gap-2">
              {items.map((d, k) => (
                <button key={d.name} aria-label={`Photo ${k + 1}`} onClick={() => setActive(k)} className={`h-[3px] transition-all ${k === active ? "w-10 bg-sun-500" : "w-4 bg-white/35"}`} />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Reviews() {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  useEffect(() => {
    const t = setInterval(() => {
      setDir(1);
      setI((x) => (x + 1) % REVIEWS.length);
    }, 7000);
    return () => clearInterval(t);
  }, [i]);
  const go = (d) => {
    setDir(d);
    setI((i + d + REVIEWS.length) % REVIEWS.length);
  };
  const r = REVIEWS[i];

  return (
    <section id="reviews" className="stars relative overflow-hidden bg-gradient-to-b from-ocean-900 via-dusk-900 to-ocean-950 px-5 py-28">
      <div className="mx-auto max-w-4xl">
        <SectionHead kicker="Traveller love" title="Stories from our" accent="happy guests" text="Drag the card or use the arrows." />

        <div className="relative mt-16">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={i}
              custom={dir}
              initial={{ opacity: 0, x: 120 * dir }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -120 * dir }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.5}
              onDragEnd={(_, info) => {
                if (info.offset.x < -80) go(1);
                else if (info.offset.x > 80) go(-1);
              }}
              className="relative cursor-grab border border-white/15 bg-white/[0.04] p-8 backdrop-blur-xl active:cursor-grabbing md:p-14"
            >
              <span className="absolute -top-6 left-10 grid h-12 w-12 place-items-center bg-sun-500 text-white">
                <Quote size={22} fill="currentColor" />
              </span>
              <div className="flex text-gold-400">
                {[...Array(5)].map((_, k) => <Star key={k} size={18} fill="currentColor" />)}
              </div>
              <p className="mt-6 select-none font-serif text-2xl italic leading-relaxed text-white md:text-3xl">“{r.text}”</p>
              <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">
                <div className="flex items-center gap-4">
                  <span className="grid h-12 w-12 place-items-center border border-white/30 font-display text-2xl font-bold text-white">{r.name[0]}</span>
                  <div>
                    <p className="font-display text-xl font-bold uppercase tracking-wider text-white">{r.name}</p>
                    <p className="text-xs uppercase tracking-[0.2em] text-sun-400">{r.trip}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button aria-label="Previous review" onClick={() => go(-1)} className="grid h-11 w-11 place-items-center border border-white/25 text-white transition hover:border-sun-500 hover:bg-sun-500">
                    <ChevronLeft size={20} />
                  </button>
                  <button aria-label="Next review" onClick={() => go(1)} className="grid h-11 w-11 place-items-center border border-white/25 text-white transition hover:border-sun-500 hover:bg-sun-500">
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex justify-center gap-2">
          {REVIEWS.map((_, k) => (
            <button
              key={k}
              aria-label={`Review ${k + 1}`}
              onClick={() => {
                setDir(k > i ? 1 : -1);
                setI(k);
              }}
              className={`h-[3px] transition-all ${k === i ? "w-10 bg-sun-500" : "w-4 bg-white/30"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="bg-ocean-950 px-5 py-28">
      <div className="mx-auto max-w-3xl">
        <SectionHead kicker="Good to know" title="Questions," accent="answered" />
        <div className="mt-12 border-t border-white/10">
          {FAQS.map((f, k) => {
            const isOpen = open === k;
            return (
              <Reveal key={f.q} delay={k * 60} y={24}>
                <div className="border-b border-white/10">
                  <button
                    onClick={() => setOpen(isOpen ? -1 : k)}
                    className="flex w-full items-center gap-5 py-6 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display text-xl font-bold text-sun-500">0{k + 1}</span>
                    <span className={`flex-1 font-display text-2xl font-semibold uppercase tracking-wide transition ${isOpen ? "text-white" : "text-white/75"}`}>{f.q}</span>
                    <span className={`grid h-9 w-9 shrink-0 place-items-center border transition duration-300 ${isOpen ? "rotate-[135deg] border-sun-500 bg-sun-500 text-white" : "border-white/25 text-white"}`}>
                      <Plus size={18} />
                    </span>
                  </button>
                  <div className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden">
                      <p className="pb-6 pl-12 pr-14 leading-relaxed text-white/60">{f.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
