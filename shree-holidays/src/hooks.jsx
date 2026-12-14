import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

/* Ask Unsplash for a bigger / sharper version of a photo (HD).
   Your own photos in /public (e.g. "/kashmir.jpg") are used as they are. */
export function hd(url, w = 1600) {
  if (typeof url === "string" && url.includes("images.unsplash.com")) {
    return url.replace(/w=\d+/, `w=${w}`).replace(/q=\d+/, "q=85");
  }
  return url;
}

export function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen];
}

export function Reveal({ children, delay = 0, className = "", y = 40 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay: delay / 1000, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function CountUp({ value, suffix = "", decimals = 0 }) {
  const [ref, seen] = useInView(0.4);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return;
    const dur = 1800;
    const t0 = performance.now();
    let raf;
    const tick = (t) => {
      const p = Math.min((t - t0) / dur, 1);
      setN(value * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, value]);
  const shown = decimals ? n.toFixed(decimals) : Math.round(n).toLocaleString("en-IN");
  return (
    <span ref={ref}>
      {shown}
      {suffix}
    </span>
  );
}

// Photo that quietly disappears if it fails to load, revealing the illustrated scene behind it.
export function Img({ src, alt, className = "", eager = false }) {
  const [ok, setOk] = useState(true);
  if (!ok) return null;
  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      onError={() => setOk(false)}
      className={className}
    />
  );
}

/* Section heading: small eyebrow line, big condensed title, classic italic accent. */
export function SectionHead({ kicker, title, accent, text, center = true }) {
  return (
    <Reveal className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <span className={`flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.35em] text-sun-400 ${center ? "justify-center" : ""}`}>
        <span className="h-px w-10 bg-sun-500" />
        {kicker}
        {center && <span className="h-px w-10 bg-sun-500" />}
      </span>
      <h2 className="mt-5 font-display text-5xl font-bold uppercase leading-[0.95] tracking-wide text-white md:text-7xl">
        {title}{" "}
        <span className="font-serif text-[0.85em] font-semibold normal-case italic tracking-normal text-gradient">{accent}</span>
      </h2>
      {text && <p className="mt-5 text-base leading-relaxed text-white/60 md:text-lg">{text}</p>}
    </Reveal>
  );
}
