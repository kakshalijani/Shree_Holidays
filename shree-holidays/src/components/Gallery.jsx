import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, Clock, Images,
  MapPin, MessageCircle, Star, X,
} from "lucide-react";
import { DESTINATIONS, PACKAGES, fmt, waLink } from "../data";
import { SectionHead, hd } from "../hooks";
import { Visual } from "./Scene";

/* ====================================================================
   GALLERY  —  3 steps
   1. Home page shows a photo BOOK of destinations — scroll and the pages turn
   2. Click a destination  -> all its packages + a photo book
   3. Click a package      -> full-screen viewer with many photos

   Destinations and packages come from src/data.js (nothing to copy twice).

   HOW TO ADD YOUR OWN PHOTOS (best quality, easiest):
   Put photos in the  public/gallery/<destination>/  folder and name them
   1.jpg, 2.jpg, 3.jpg ... (up to 12).  Example:
        public/gallery/kashmir/1.jpg
        public/gallery/kashmir/2.jpg
        public/gallery/goa/1.jpg
   Use lowercase folder names (kashmir, kerala, rajasthan, goa, manali,
   varanasi, dubai, bali, maldives, thailand, singapore).
   Photos that are missing or broken are hidden automatically.

   A single package can also have its own photos — in src/data.js add to
   that package:   gallery: ["/gallery/my-tour-1.jpg", "/gallery/my-tour-2.jpg"],
   ==================================================================== */

const TABS = ["All", "India", "International", "Spiritual"];
const MAX_OWN = 12; // looks for 1.jpg ... 12.jpg in each destination folder

// words that connect a package to a destination (add more if you like)
const ALIASES = {
  Manali: ["manali", "ladakh", "leh", "spiti", "shimla"],
  Varanasi: ["varanasi", "kashi", "ayodhya", "prayagraj"],
  Rajasthan: ["rajasthan", "jaipur", "udaipur", "jodhpur", "jaisalmer"],
  Kerala: ["kerala", "munnar", "alleppey", "thekkady"],
  Dubai: ["dubai", "abu dhabi"],
  Kashmir: ["kashmir", "srinagar", "gulmarg", "pahalgam"],
};

const un = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=85`;

// extra online photos (used only if they load; your own photos always come first)
const EXTRA = {
  Kashmir: ["photo-1597074866923-dc0589150358", "photo-1566837945700-30057527ade0", "photo-1595815771614-ade9d652a65d"],
  Kerala: ["photo-1593693397690-362cb9666fc2", "photo-1573843981267-be1999ff37cd", "photo-1609340531246-56ee6d6a7d1c"],
  Rajasthan: ["photo-1599661046289-e31897846e41", "photo-1524230507669-5ff97982bb5e", "photo-1477587458883-47145ed94245"],
  Goa: ["photo-1587922546307-776227941871", "photo-1560179707-f14e90ef3623", "photo-1512343879784-a960bf40e7f2"],
  Manali: ["photo-1605649487212-47bdab064df7", "photo-1593181629936-11c609b8db9b", "photo-1626621341517-bbf3d9990a23"],
  Varanasi: ["photo-1561361058-c24cecae35ca", "photo-1571536802807-30451e3955d8", "photo-1561361513-2d000a50f0dc"],
  Dubai: ["photo-1518684079-3c830dcef090", "photo-1582672060674-bc2bd808a8b5", "photo-1546412414-8035e1776c9a"],
  Bali: ["photo-1518548419970-58e3b4079ab2", "photo-1555400038-63f5ba517a47", "photo-1573790387438-4da905039392"],
  Maldives: ["photo-1540202404-a2f29016b523", "photo-1439066615861-d1af74d74000", "photo-1573843981267-be1999ff37cd"],
  Thailand: ["photo-1552465011-b4e21bf6e79a", "photo-1506665531195-3566af2b4dfa", "photo-1537956965359-7573183d1f57"],
  Singapore: ["photo-1496939376851-89342e90adcd", "photo-1508964942454-1a56651d54ac", "photo-1565967511849-76a60a516170"],
};

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const own = (name) => Array.from({ length: MAX_OWN }, (_, k) => `/gallery/${slug(name)}/${k + 1}.jpg`);
const uniq = (a) => [...new Set(a.filter(Boolean))];

/* ---------- keep only the photos that really load ---------- */
const checks = new Map();
const canLoad = (url) => {
  if (!checks.has(url))
    checks.set(
      url,
      new Promise((res) => {
        const im = new Image();
        im.onload = () => res(true);
        im.onerror = () => res(false);
        im.src = url;
      })
    );
  return checks.get(url);
};
function useWorkingPhotos(urls, on = true) {
  const key = urls.join("|");
  const [out, setOut] = useState({ key: "", list: [] });
  useEffect(() => {
    if (!on) return;
    let live = true;
    Promise.all(urls.map(canLoad)).then((ok) => live && setOut({ key, list: urls.filter((_, i) => ok[i]) }));
    return () => { live = false; };
  }, [key, on]);
  return { photos: out.key === key ? out.list : [], ready: out.key === key };
}

/* ---------- build the destination groups from data.js ---------- */
const matches = (p, name) => {
  const text = `${p.title} ${p.place}`.toLowerCase();
  return (ALIASES[name] || [name.toLowerCase()]).some((w) => text.includes(w));
};
function buildGroups() {
  const used = new Set();
  const groups = DESTINATIONS.map((d) => {
    const pkgs = PACKAGES.filter((p) => matches(p, d.name));
    pkgs.forEach((p) => used.add(p.title));
    return {
      ...d,
      pkgs,
      candidates: uniq([...own(d.name), d.img, ...(EXTRA[d.name] || []).map(un)]),
    };
  });
  const rest = PACKAGES.filter((p) => !used.has(p.title));
  if (rest.length)
    groups.push({
      name: "More Tours", tag: "India", theme: rest[0].theme, note: "Our newest journeys", from: Math.min(...rest.map((p) => p.price)),
      img: rest[0].img, pkgs: rest, candidates: uniq([rest[0].img, ...rest.flatMap((p) => p.gallery || [])]),
    });
  return groups;
}

/* ====================== SCROLL BOOK ======================
   Scroll with the mouse (or swipe up on a phone) and the pages of the
   book turn by themselves. One photo runs across both pages.
   item = { key, img, theme, badge, title, sub }                       */
const SCROLL_PER_PAGE = 60; // screen-height % of scrolling needed to turn one page
const LEFT_STACK = 4; // page edges visible on the left of the book
const RIGHT_STACK = 3; // page edges visible on the right of the book

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const faceStyle = { backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" };

/* one photo across both pages: each page shows its own half */
function HalfPhoto({ p, side }) {
  return (
    <>
      <div className={`absolute top-0 h-full w-[200%] ${side === "left" ? "left-0" : "right-0"}`}>
        <Visual theme={p.theme} img={hd(p.img, 2000)} alt={p.title} className="h-full w-full" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/10" />
    </>
  );
}

/* left page: left half of the photo + title */
function PhotoPage({ p }) {
  const longest = Math.max(...p.title.split(" ").map((w) => w.length));
  return (
    <div className="relative h-full w-full overflow-hidden rounded-l-2xl bg-ocean-950">
      <HalfPhoto p={p} side="left" />
      {p.badge && (
        <span className="absolute left-0 top-[3cqw] max-w-[90%] bg-sun-500 px-[2cqw] py-[0.8cqw] text-[clamp(8px,1.3cqw,11px)] font-bold uppercase tracking-[0.15em] text-white">
          {p.badge}
        </span>
      )}
      <div className="absolute inset-x-0 bottom-0 p-[3cqw]">
        <h3
          className="font-display font-bold uppercase leading-[0.95] text-white [overflow-wrap:anywhere]"
          style={{ fontSize: `clamp(16px, ${Math.min(6.5, 56 / longest)}cqw, 60px)` }}
        >
          {p.title}
        </h3>
        {p.sub && (
          <p className="mt-[1cqw] flex items-start gap-1 text-[clamp(9px,1.6cqw,14px)] font-semibold uppercase tracking-[0.1em] text-white/80">
            <MapPin size={12} className="mt-0.5 shrink-0 text-sun-400" /> {p.sub}
          </p>
        )}
      </div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-[8%] bg-gradient-to-l from-black/30 to-transparent" />
    </div>
  );
}

/* right page: right half of the photo + details written by `detail` */
function DetailPage({ p, number, detail }) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-r-2xl bg-ocean-950 text-white">
      <HalfPhoto p={p} side="right" />
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/45 to-black/65" />
      <div className="pointer-events-none absolute inset-y-0 left-0 w-[8%] bg-gradient-to-r from-black/30 to-transparent" />
      <div className="relative flex h-full flex-col p-[3cqw] [text-shadow:0_1px_4px_rgba(0,0,0,0.9)]">{detail(p, number)}</div>
    </div>
  );
}

/* one turning sheet: front = details of page i, back = photo of page i + 1 */
function Leaf({ i, total, pos, front, back, detail }) {
  const turn = useTransform(pos, (v) => clamp(v - i, 0, 1));
  const rotateY = useTransform(turn, (t) => t * -180);
  const zIndex = useTransform(turn, (t) => (t <= 0 ? total - i : t >= 1 ? i + 1 : total + 1));
  const shade = useTransform(turn, [0, 0.5, 1], [0, 0.5, 0]);

  return (
    <motion.div
      className="absolute left-1/2 top-0 h-full w-1/2"
      style={{ rotateY, zIndex, transformOrigin: "left center", transformStyle: "preserve-3d" }}
    >
      <div className="absolute inset-0" style={{ ...faceStyle, transform: "rotateY(0deg)" }}>
        <DetailPage p={front} number={i + 1} detail={detail} />
        <motion.div style={{ opacity: shade }} className="absolute inset-0 rounded-r-2xl bg-black" />
      </div>
      <div className="absolute inset-0" style={{ ...faceStyle, transform: "rotateY(180deg)" }}>
        <PhotoPage p={back} />
        <motion.div style={{ opacity: shade }} className="absolute inset-0 rounded-l-2xl bg-black" />
      </div>
    </motion.div>
  );
}

function ScrollBook({ list, detail, actions }) {
  const [index, setIndex] = useState(0);
  const ref = useRef(null); // the tall scrolling area
  const strip = useRef(null); // the row of thumbnails
  const start = useRef(null); // where a tap / swipe began

  const n = list.length;
  const last = n - 1;
  const current = clamp(index, 0, last);
  const cur = list[current];

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // scroll progress -> page number (with a short rest on every spread)
  const rawPos = useTransform(scrollYProgress, (p) => {
    const v = p * last;
    const base = Math.floor(v);
    return base + clamp((v - base - 0.12) / 0.76, 0, 1);
  });
  const pos = useSpring(rawPos, { stiffness: 120, damping: 26, mass: 0.5 });
  const bar = useTransform(scrollYProgress, [0, 1], [0.04, 1]);

  useMotionValueEvent(pos, "change", (v) => setIndex(Math.round(v)));

  // keep the open page's thumbnail in view (moves only the row, not the page)
  useEffect(() => {
    const row = strip.current;
    const item = row && row.children[current];
    if (item) row.scrollTo({ left: item.offsetLeft - (row.clientWidth - item.offsetWidth) / 2, behavior: "smooth" });
  }, [current]);

  const goTo = (k) => {
    const p = last ? clamp(k, 0, last) / last : 0;
    const top = window.scrollY + ref.current.getBoundingClientRect().top;
    const travel = ref.current.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + p * travel, behavior: "smooth" });
  };

  // swipe left / right, or tap a page
  const onPointerDown = (e) => {
    start.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e) => {
    if (!start.current) return;
    const dx = e.clientX - start.current.x;
    const dy = e.clientY - start.current.y;
    start.current = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) return goTo(current + (dx < 0 ? 1 : -1));
    if (Math.abs(dx) < 10 && Math.abs(dy) < 10) {
      const box = e.currentTarget.getBoundingClientRect();
      goTo(current + (e.clientX > box.left + box.width / 2 ? 1 : -1));
    }
  };

  const leftCount = Math.min(LEFT_STACK, current);
  const rightCount = Math.min(RIGHT_STACK, last - current);
  const arrow = "grid h-10 w-10 place-items-center border border-white/25 text-white transition hover:border-sun-500 hover:bg-sun-500";

  return (
    <div ref={ref} className="mt-10" style={{ height: `calc(100svh + ${last * SCROLL_PER_PAGE}vh)` }}>
      <div className="sticky top-0 flex h-[100svh] flex-col pb-3 pt-20 [justify-content:safe_center]">
        {/* the book */}
        <div className="flex justify-center [--step:clamp(3px,2vw,30px)]">
          <div
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onDragStart={(e) => e.preventDefault()}
            className="relative shrink-0 aspect-[1/1.05] w-[max(260px,min(calc(100vw_-_var(--step)*7_-_28px),520px,calc((100svh_-_340px)*0.95)))] cursor-pointer select-none md:aspect-[1.45] md:w-[max(480px,min(calc(100vw_-_var(--step)*7_-_48px),980px,calc((100svh_-_270px)*1.45)))] lg:aspect-[1.9] lg:w-[max(640px,min(calc(100vw_-_var(--step)*7_-_48px),1200px,calc((100svh_-_240px)*1.9)))]"
            style={{
              left: `calc(var(--step) * ${(LEFT_STACK - RIGHT_STACK) / 2})`,
              containerType: "inline-size",
              perspective: "2200px",
              touchAction: "pan-y",
            }}
          >
            {/* earlier pages, peeking out on the left (farthest first) */}
            {Array.from({ length: leftCount }, (_, j) => {
              const k = leftCount - j;
              const p = list[current - k];
              return (
                <div
                  key={p.key}
                  className="absolute w-[30%] overflow-hidden rounded-l-2xl border-l border-white/30 shadow-[-6px_0_14px_rgba(0,0,0,0.4)]"
                  style={{ left: `calc(var(--step) * ${-k})`, top: `${k * 2.2}%`, bottom: `${k * 2.2}%` }}
                >
                  <Visual theme={p.theme} img={hd(p.img, 600)} alt="" className="h-full w-full" />
                  <div className="absolute inset-0 bg-ocean-950" style={{ opacity: k * 0.1 }} />
                </div>
              );
            })}

            {/* coming pages, paper edges on the right */}
            {Array.from({ length: rightCount }, (_, j) => {
              const k = rightCount - j;
              return (
                <div
                  key={k}
                  className="absolute w-[30%] rounded-r-2xl bg-[#e9e4d8] shadow-[6px_0_14px_rgba(0,0,0,0.35)]"
                  style={{ right: `calc(var(--step) * ${-k})`, top: `${k * 2.2}%`, bottom: `${k * 2.2}%` }}
                />
              );
            })}

            {/* bottom pages: first photo and last details */}
            <div className="absolute left-0 top-0 h-full w-1/2 shadow-2xl">
              <PhotoPage p={list[0]} />
            </div>
            <div className="absolute left-1/2 top-0 h-full w-1/2 shadow-2xl">
              <DetailPage p={list[last]} number={n} detail={detail} />
            </div>

            {list.slice(0, -1).map((p, i) => (
              <Leaf key={p.key} i={i} total={n} pos={pos} front={p} back={list[i + 1]} detail={detail} />
            ))}
          </div>
        </div>

        {/* buttons for the open page */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <div className="flex items-center gap-3">
            <button aria-label="Previous page" onClick={() => goTo(current - 1)} className={arrow}>
              <ChevronLeft size={18} />
            </button>
            <p className="font-display text-lg font-bold tracking-widest text-white/60">
              <span className="text-white">{String(current + 1).padStart(2, "0")}</span> / {String(n).padStart(2, "0")}
            </p>
            <button aria-label="Next page" onClick={() => goTo(current + 1)} className={arrow}>
              <ChevronRight size={18} />
            </button>
          </div>
          <div className="flex items-center gap-2">{actions(cur, current)}</div>
        </div>

        {/* thumbnails: jump to any page */}
        <div ref={strip} className="relative mt-3 flex shrink-0 gap-2 overflow-x-auto [justify-content:safe_center] [scrollbar-width:none]">
          {list.map((p, i) => (
            <button
              key={p.key}
              aria-label={p.title}
              title={p.title}
              onClick={() => goTo(i)}
              className={`shrink-0 border-2 transition ${i === current ? "border-sun-500" : "border-transparent opacity-50 hover:opacity-100"}`}
            >
              <Visual theme={p.theme} img={hd(p.img, 300)} alt="" className="h-11 w-16" />
            </button>
          ))}
        </div>

        <div className="mt-3 h-px shrink-0 bg-white/15">
          <motion.div style={{ scaleX: bar }} className="h-[3px] origin-left -translate-y-px bg-sun-500" />
        </div>
      </div>
    </div>
  );
}

/* ====================== FULL-SCREEN PHOTO VIEWER ====================== */
function Viewer({ data, onClose }) {
  const { title, kicker, theme, pkg, group } = data;
  const wanted = useMemo(
    () => uniq([...(pkg ? [...(pkg.gallery || []), pkg.img] : []), ...group.candidates].map((u) => hd(u, 1400))),
    [data]
  );
  const { photos, ready } = useWorkingPhotos(wanted);
  const [[idx, dir], setPos] = useState([data.start || 0, 0]);
  const n = photos.length;
  const go = (d) => n > 1 && setPos(([i]) => [(i + d + n) % n, d]);

  useEffect(() => {
    const key = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", key);
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", key);
      document.body.style.overflow = old;
    };
  }, [n]);

  // photo that was clicked should open first
  useEffect(() => {
    if (ready && data.startUrl) {
      const k = photos.indexOf(hd(data.startUrl, 1400));
      if (k > 0) setPos([k, 0]);
    }
  }, [ready]);

  const info = pkg || group;
  const price = pkg ? pkg.price : group.from;
  const msg = pkg
    ? `Hi Shree Holidays! I saw the photos of "${pkg.title}" (${pkg.days}). Please share the itinerary & best price.`
    : `Hi Shree Holidays! I saw the ${group.name} gallery. Please suggest the best package & price.`;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} photos`}
      className="fixed inset-0 z-[150] flex flex-col bg-ocean-950/97 backdrop-blur-xl md:flex-row"
    >
      {/* ---- photos ---- */}
      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-6">
          <div className="min-w-0">
            <p className="truncate text-[10px] font-bold uppercase tracking-[0.3em] text-sun-400">{kicker}</p>
            <p className="truncate font-display text-xl font-bold uppercase tracking-wide text-white md:text-2xl">{title}</p>
          </div>
          <div className="flex items-center gap-3">
            {n > 0 && (
              <p className="whitespace-nowrap font-display text-lg font-bold tracking-widest text-white/60">
                <span className="text-white">{String(idx + 1).padStart(2, "0")}</span> / {String(n).padStart(2, "0")}
              </p>
            )}
            <button aria-label="Close" onClick={onClose} className="grid h-11 w-11 place-items-center border border-white/30 text-white transition hover:border-sun-500 hover:bg-sun-500 md:hidden">
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="relative min-h-0 flex-1 overflow-hidden">
          {!ready && <div className="absolute inset-0 grid place-items-center text-xs font-bold uppercase tracking-[0.3em] text-white/50">Loading photos…</div>}
          {ready && n === 0 && <Visual theme={theme} className="absolute inset-0 h-full w-full" />}
          <AnimatePresence initial={false} custom={dir} mode="popLayout">
            {n > 0 && (
              <motion.div
                key={photos[idx]}
                custom={dir}
                variants={{
                  enter: (d) => ({ x: d >= 0 ? 90 : -90, opacity: 0, scale: 0.97 }),
                  center: { x: 0, opacity: 1, scale: 1 },
                  exit: (d) => ({ x: d >= 0 ? -90 : 90, opacity: 0, scale: 0.97 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                drag={n > 1 ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.35}
                onDragEnd={(_, i) => {
                  if (i.offset.x < -70) go(1);
                  else if (i.offset.x > 70) go(-1);
                }}
                className="absolute inset-0 flex cursor-grab items-center justify-center p-2 active:cursor-grabbing md:p-6"
              >
                <img src={photos[idx]} alt={`${title} photo ${idx + 1}`} draggable={false} className="max-h-full max-w-full select-none object-contain shadow-2xl shadow-black/60" />
              </motion.div>
            )}
          </AnimatePresence>

          {n > 1 && (
            <>
              <button aria-label="Previous photo" onClick={() => go(-1)} className="absolute left-3 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center border border-white/30 bg-ocean-950/50 text-white backdrop-blur transition hover:border-sun-500 hover:bg-sun-500 md:left-6">
                <ChevronLeft size={22} />
              </button>
              <button aria-label="Next photo" onClick={() => go(1)} className="absolute right-3 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center border border-white/30 bg-ocean-950/50 text-white backdrop-blur transition hover:border-sun-500 hover:bg-sun-500 md:right-6">
                <ChevronRight size={22} />
              </button>
            </>
          )}
        </div>

        {/* thumbnails */}
        {n > 1 && (
          <div className="flex gap-2 overflow-x-auto px-4 py-3 [scrollbar-width:thin] md:px-6">
            {photos.map((src, k) => (
              <button
                key={src}
                aria-label={`Photo ${k + 1}`}
                onClick={() => setPos([k, k > idx ? 1 : -1])}
                className={`relative h-16 w-24 shrink-0 overflow-hidden border-2 transition ${k === idx ? "border-sun-500" : "border-transparent opacity-55 hover:opacity-100"}`}
              >
                <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ---- details ---- */}
      <aside className="max-h-[42vh] shrink-0 overflow-y-auto border-t border-white/10 bg-ocean-900/80 p-5 md:max-h-none md:w-[380px] md:border-l md:border-t-0 md:p-7">
        <button aria-label="Close" onClick={onClose} className="mb-5 hidden items-center gap-2 border border-white/30 px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white transition hover:border-sun-500 hover:bg-sun-500 md:flex">
          <X size={16} /> Close
        </button>
        <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-sun-400">{pkg ? pkg.badge : group.tag}</p>
        <h3 className="mt-2 font-display text-4xl font-bold uppercase leading-[0.95] tracking-wide text-white">{pkg ? pkg.title : group.name}</h3>
        <p className="mt-2 flex items-center gap-1.5 text-sm text-white/65">
          <MapPin size={14} className="shrink-0 text-sun-400" /> {pkg ? pkg.place : group.note}
        </p>
        {pkg && (
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold text-white/85">
            <span className="flex items-center gap-1.5 border border-white/20 px-3 py-1.5"><Clock size={13} className="text-gold-400" /> {pkg.days}</span>
            <span className="flex items-center gap-1.5 border border-white/20 px-3 py-1.5"><Star size={13} className="text-gold-400" fill="currentColor" /> {pkg.rating}</span>
          </div>
        )}
        {pkg && (
          <ul className="mt-5 grid gap-2 text-sm text-white/80">
            {pkg.inc.map((x) => (
              <li key={x} className="flex items-start gap-2"><Check size={15} className="mt-0.5 shrink-0 text-gold-400" /> {x}</li>
            ))}
          </ul>
        )}
        <div className="mt-6 border-t border-dashed border-white/20 pt-5">
          {pkg && <p className="text-xs text-white/40 line-through">{fmt(pkg.old)}</p>}
          <p className="font-display text-5xl font-bold text-white">
            {pkg ? "" : <span className="mr-2 text-sm font-bold uppercase tracking-[0.2em] text-white/50">from</span>}
            {fmt(price)} <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/45">/ person</span>
          </p>
          <a href={waLink(msg)} target="_blank" rel="noreferrer" className="mt-4 flex items-center justify-center gap-2 bg-sun-500 px-6 py-4 text-[12px] font-bold uppercase tracking-[0.2em] text-white transition hover:bg-sun-600">
            <MessageCircle size={16} /> Enquire on WhatsApp
          </a>
          <a href="#planner" onClick={onClose} className="mt-2 flex items-center justify-center gap-2 border border-white/30 px-6 py-3.5 text-[12px] font-bold uppercase tracking-[0.2em] text-white transition hover:bg-white/10">
            Customise this trip
          </a>
        </div>
        {n > 1 && <p className="mt-5 text-[11px] uppercase tracking-[0.2em] text-white/40">Swipe, drag or use ← → keys</p>}
      </aside>
    </motion.div>
  );
}

/* ============================== SECTION ============================== */
export default function Gallery() {
  const groups = useMemo(buildGroups, []);
  const [tab, setTab] = useState("All");
  const [openName, setOpenName] = useState(null); // destination being viewed
  const [viewer, setViewer] = useState(null);
  const top = useRef(null);

  const group = groups.find((g) => g.name === openName);
  const shown = tab === "All" ? groups : groups.filter((g) => g.tag === tab);
  const { photos: wall, ready: wallReady } = useWorkingPhotos(group ? group.candidates.map((u) => hd(u, 1400)) : [], !!group);

  const jump = () => top.current && top.current.scrollIntoView({ behavior: "smooth", block: "start" });
  const openGroup = (name) => {
    setOpenName(name);
    setTimeout(jump, 60);
  };
  const back = () => {
    setOpenName(null);
    setTimeout(jump, 60);
  };

  return (
    <section id="gallery" className="stars relative overflow-clip bg-ocean-950 px-5 py-28">
      <div className="absolute -right-40 top-10 h-96 w-96 animate-float-slow rounded-full bg-sun-500/10 blur-[120px]" />
      <div className="absolute -left-40 bottom-10 h-96 w-96 animate-float rounded-full bg-dusk-500/20 blur-[120px]" />

      <div ref={top} className="relative mx-auto max-w-7xl scroll-mt-24">
        <AnimatePresence mode="wait" initial={false}>
          {!group ? (
            /* ------------------------ STEP 1 : home gallery ------------------------ */
            <motion.div key="home" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5 }}>
              <SectionHead
                kicker="Travel gallery"
                title="Moments from"
                accent="around the world"
                text="Scroll to turn the pages, then open a place to see its tours and photos."
              />

              <div className="mt-10 flex flex-wrap justify-center gap-2">
                {TABS.map((t) => (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className={`px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.18em] transition ${
                      tab === t ? "bg-sun-500 text-white" : "border border-white/15 text-white/65 hover:border-white/40 hover:text-white"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <ScrollBook
                key={shown.map((g) => g.name).join("|")}
                list={shown.map((g) => ({ key: g.name, img: g.img, theme: g.theme, badge: g.tag, title: g.name, sub: g.note, g }))}
                detail={(p, number) => (
                  <>
                    <div className="flex flex-wrap items-center gap-x-[2cqw] gap-y-1 text-[clamp(9px,1.6cqw,13px)] font-bold">
                      <span className="flex items-center gap-1"><Images size={12} className="text-sun-500" /> {p.g.pkgs.length} {p.g.pkgs.length === 1 ? "tour" : "tours"}</span>
                      <span className="uppercase tracking-[0.15em] text-white/75">{p.g.tag}</span>
                    </div>
                    <ul className="mt-[2.5cqw] min-h-0 flex-1 space-y-[1cqw] overflow-hidden border-t border-dashed border-white/40 pt-[2.5cqw] text-[clamp(10px,1.8cqw,16px)] leading-tight">
                      {p.g.pkgs.slice(0, 4).map((t) => (
                        <li key={t.title} className="flex items-start justify-between gap-2">
                          <span className="flex items-start gap-1.5"><Check size={13} className="mt-px shrink-0 text-sun-500" /> {t.title}</span>
                          <span className="shrink-0 font-bold text-gold-400">{fmt(t.price)}</span>
                        </li>
                      ))}
                      {p.g.pkgs.length === 0 && <li className="text-white/80">Custom trips on request</li>}
                    </ul>
                    <div className="border-t border-dashed border-white/40 pt-[1.5cqw]">
                      <p className="text-[clamp(9px,1.5cqw,13px)] text-white/70">packages from</p>
                      <p className="font-display text-[clamp(20px,5.5cqw,52px)] font-bold leading-tight">{fmt(p.g.from)}</p>
                      <div className="flex items-end justify-between gap-2 text-[clamp(8px,1.2cqw,11px)] font-bold uppercase tracking-[0.15em] text-white/70">
                        <span>per person</span>
                        <span>{String(number).padStart(2, "0")}</span>
                      </div>
                    </div>
                  </>
                )}
                actions={(p) => (
                  <>
                    <button
                      onClick={() => openGroup(p.g.name)}
                      className="flex h-10 items-center gap-2 whitespace-nowrap bg-sun-500 px-4 text-[11px] font-bold uppercase tracking-[0.15em] text-white transition hover:bg-sun-600"
                    >
                      <Images size={15} /> Open gallery <ArrowUpRight size={14} />
                    </button>
                    <a
                      href={waLink(`Hi Shree Holidays! Please share the best ${p.g.name} package & price.`)}
                      target="_blank"
                      rel="noreferrer"
                      className="flex h-10 items-center gap-2 border border-white/40 px-4 text-[11px] font-bold uppercase tracking-[0.15em] text-white transition hover:bg-white/10"
                    >
                      <MessageCircle size={15} /> Enquire
                    </a>
                  </>
                )}
              />
            </motion.div>
          ) : (
            /* ------------------- STEP 2 : one destination ------------------- */
            <motion.div key={group.name} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5 }}>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <button onClick={back} className="flex items-center gap-2 border border-white/30 px-5 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-white transition hover:border-sun-500 hover:bg-sun-500">
                  <ArrowLeft size={16} /> All galleries
                </button>
                <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/45">Gallery / <span className="text-white">{group.name}</span></p>
              </div>

              {/* switch destination quickly */}
              <div className="mt-5 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:thin]">
                {groups.map((g) => (
                  <button
                    key={g.name}
                    onClick={() => openGroup(g.name)}
                    className={`shrink-0 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] transition ${
                      g.name === group.name ? "bg-white text-ocean-950" : "border border-white/15 text-white/60 hover:border-white/40 hover:text-white"
                    }`}
                  >
                    {g.name}
                  </button>
                ))}
              </div>

              {/* banner */}
              <div className="relative mt-5 h-[300px] overflow-hidden border border-white/10 md:h-[380px]">
                <motion.div initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 6, ease: "easeOut" }} className="absolute inset-0">
                  <Visual theme={group.theme} img={hd(group.img, 1800)} alt={group.name} className="h-full w-full" />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-ocean-950 via-ocean-950/30 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-ocean-950/70 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-5 p-6 md:p-10">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-sun-400">{group.tag} · {group.note}</p>
                    <h2 className="font-display text-6xl font-bold uppercase leading-[0.9] tracking-wide text-white md:text-8xl">{group.name}</h2>
                    <p className="mt-3 text-sm text-white/75">
                      {group.pkgs.length} {group.pkgs.length === 1 ? "tour" : "tours"} · packages from <span className="font-bold text-gold-400">{fmt(group.from)}</span>
                    </p>
                  </div>
                  <a
                    href={waLink(`Hi Shree Holidays! Please share the best ${group.name} package & price.`)}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 bg-sun-500 px-7 py-4 text-[12px] font-bold uppercase tracking-[0.2em] text-white transition hover:bg-sun-600"
                  >
                    <MessageCircle size={16} /> Ask about {group.name}
                  </a>
                </div>
              </div>

              {/* packages of this place */}
              <div className="mt-14 flex items-end justify-between gap-4 border-b border-white/10 pb-4">
                <h3 className="font-display text-4xl font-bold uppercase tracking-wide text-white md:text-5xl">
                  {group.name} <span className="font-serif font-normal normal-case italic text-sun-400">packages</span>
                </h3>
                <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-white/45">Tap a package to see photos</p>
              </div>

              {group.pkgs.length > 0 ? (
                <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {group.pkgs.map((p, i) => (
                    <motion.button
                      key={p.title}
                      initial={{ opacity: 0, y: 40 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                      onClick={() => setViewer({ title: p.title, kicker: `${group.name} · photos`, theme: p.theme, pkg: p, group })}
                      className="group relative overflow-hidden border border-white/10 bg-ocean-900/70 text-left transition-colors duration-500 hover:border-sun-500/60"
                    >
                      <span className="absolute left-0 top-0 z-20 h-[2px] w-0 bg-sun-500 transition-all duration-700 group-hover:w-full" />
                      <Visual theme={p.theme} img={hd(p.img, 1100)} alt={p.title} className="h-60" imgClassName="transition duration-1000 group-hover:scale-110">
                        <div className="absolute inset-0 bg-gradient-to-t from-ocean-950 via-transparent to-transparent" />
                        <span className="absolute left-0 top-5 bg-sun-500 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-white">
                          {p.isNew ? "✦ New · " : ""}{p.badge}
                        </span>
                        <span className="absolute bottom-4 right-4 flex items-center gap-2 border border-white/40 bg-ocean-950/55 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur transition group-hover:border-sun-500 group-hover:bg-sun-500">
                          <Images size={14} /> View photos
                        </span>
                      </Visual>
                      <div className="p-5">
                        <h4 className="font-display text-3xl font-bold uppercase leading-none tracking-wide text-white">{p.title}</h4>
                        <p className="mt-2 flex items-center gap-1.5 text-sm text-white/60"><MapPin size={14} className="text-sun-400" /> {p.place}</p>
                        <div className="mt-4 flex items-end justify-between border-t border-white/10 pt-4">
                          <p className="flex items-center gap-3 text-xs font-semibold text-white/70">
                            <span className="flex items-center gap-1.5"><Clock size={13} className="text-gold-400" /> {p.days}</span>
                            <span className="flex items-center gap-1.5"><Star size={13} className="text-gold-400" fill="currentColor" /> {p.rating}</span>
                          </p>
                          <p className="font-display text-3xl font-bold text-white">{fmt(p.price)}</p>
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              ) : (
                <div className="mt-8 border border-dashed border-white/20 py-14 text-center">
                  <p className="font-display text-3xl font-bold uppercase text-white">No ready-made package for {group.name} yet</p>
                  <p className="mt-2 text-white/55">Tell us your dates and budget — we will design one for you.</p>
                  <a href={waLink(`Hi Shree Holidays! Please plan a ${group.name} trip for me.`)} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 bg-sun-500 px-7 py-4 text-[12px] font-bold uppercase tracking-[0.2em] text-white hover:bg-sun-600">
                    <MessageCircle size={16} /> Plan my {group.name} trip
                  </a>
                </div>
              )}

              {/* photo wall */}
              {wallReady && wall.length > 0 && (
                <>
                  <div className="mt-16 flex items-end justify-between gap-4 border-b border-white/10 pb-4">
                    <h3 className="font-display text-4xl font-bold uppercase tracking-wide text-white md:text-5xl">
                      Photo <span className="font-serif font-normal normal-case italic text-sun-400">book</span>
                    </h3>
                    <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-white/45">{wall.length} photos</p>
                  </div>
                  <ScrollBook
                    key={`${group.name}-${wall.length}`}
                    list={wall.map((src, k) => ({ key: src, img: src, theme: group.theme, badge: group.name, title: `Photo ${k + 1}`, sub: group.name }))}
                    detail={(p, number) => (
                      <>
                        <p className="text-[clamp(9px,1.6cqw,13px)] font-bold uppercase tracking-[0.15em] text-white/80">{group.name} · photo book</p>
                        <div className="flex-1" />
                        <div className="border-t border-dashed border-white/40 pt-[1.5cqw]">
                          <p className="font-display text-[clamp(20px,5.5cqw,52px)] font-bold uppercase leading-tight">{String(number).padStart(2, "0")} <span className="text-white/60">/ {String(wall.length).padStart(2, "0")}</span></p>
                          <p className="text-[clamp(8px,1.2cqw,11px)] font-bold uppercase tracking-[0.15em] text-white/70">Tap “Full screen” to see it big</p>
                        </div>
                      </>
                    )}
                    actions={(p) => (
                      <>
                        <button
                          onClick={() => setViewer({ title: group.name, kicker: "Photo book", theme: group.theme, group, startUrl: hd(p.img, 1400) })}
                          className="flex h-10 items-center gap-2 whitespace-nowrap bg-sun-500 px-4 text-[11px] font-bold uppercase tracking-[0.15em] text-white transition hover:bg-sun-600"
                        >
                          <Images size={15} /> Full screen
                        </button>
                        <a
                          href={waLink(`Hi Shree Holidays! I loved the ${group.name} photos. Please share the best package & price.`)}
                          target="_blank"
                          rel="noreferrer"
                          className="flex h-10 items-center gap-2 border border-white/40 px-4 text-[11px] font-bold uppercase tracking-[0.15em] text-white transition hover:bg-white/10"
                        >
                          <MessageCircle size={15} /> Enquire
                        </a>
                      </>
                    )}
                  />
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>{viewer && <Viewer key="viewer" data={viewer} onClose={() => setViewer(null)} />}</AnimatePresence>
    </section>
  );
}