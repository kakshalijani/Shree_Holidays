import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { Compass, Wallet, ShieldCheck, Headphones, Hotel, Heart } from "lucide-react";
import { WHY, STATS } from "../data";
import { Reveal, SectionHead, CountUp } from "../hooks";

const ICONS = { Compass, Wallet, ShieldCheck, Headphones, Hotel, Heart };

// Card with a spotlight that follows the cursor.
function Spot({ children, className = "" }) {
  const x = useMotionValue(-300);
  const y = useMotionValue(-300);
  const bg = useMotionTemplate`radial-gradient(260px circle at ${x}px ${y}px, rgba(143,220,255,0.22), transparent 70%)`;
  return (
    <div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
      onMouseLeave={() => {
        x.set(-300);
        y.set(-300);
      }}
      className={`group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/5 backdrop-blur transition duration-500 hover:border-gold-400/40 ${className}`}
    >
      <motion.div style={{ background: bg }} className="pointer-events-none absolute inset-0" />
      <div className="relative h-full">{children}</div>
    </div>
  );
}

export default function WhyUs() {
  const featured = WHY[0];
  const rest = WHY.slice(1);
  return (
    <section id="why" className="grain relative overflow-hidden bg-ocean-950 px-5 py-28">
      <div className="absolute -top-32 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 animate-float-slow rounded-full bg-sun-500/25 blur-[130px]" />
      <div className="absolute -bottom-40 right-0 h-96 w-96 animate-float rounded-full bg-ocean-400/20 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHead
          light
          kicker="Why Shree Holidays"
          title="Travel is personal. So is"
          accent="our service."
          text="We’re not a faceless booking site. We’re a team that lives and breathes travel."
        />

        <div className="mt-16 grid gap-5 md:grid-cols-4 md:grid-rows-3">
          <Reveal className="md:col-span-2 md:row-span-2">
            <Spot className="h-full min-h-[360px]">
              <div className="flex h-full flex-col justify-between p-8">
                <div>
                  <span className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-gold-400 to-sun-500 text-ocean-950">
                    <Compass size={30} />
                  </span>
                  <h3 className="mt-6 font-display text-3xl font-bold text-white">{featured.title}</h3>
                  <p className="mt-3 max-w-md text-lg leading-relaxed text-white/65">{featured.text}</p>
                </div>
                <div className="mt-8 grid grid-cols-2 gap-4">
                  {STATS.slice(0, 2).map((s) => (
                    <div key={s.label} className="rounded-2xl bg-white/5 p-4">
                      <p className="font-display text-4xl font-extrabold text-gradient">
                        <CountUp value={s.value} suffix={s.suffix} />
                      </p>
                      <p className="text-xs font-semibold uppercase tracking-wider text-white/50">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Spot>
          </Reveal>

          {rest.map((w, i) => {
            const Icon = ICONS[w.icon];
            const wide = i === 3;
            return (
              <Reveal key={w.title} delay={(i + 1) * 90} className={wide ? "md:col-span-2" : ""}>
                <Spot className="h-full">
                  <div className="p-7">
                    <motion.span
                      whileHover={{ rotate: 12, scale: 1.1 }}
                      className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-gold-400 to-sun-500 text-ocean-950"
                    >
                      <Icon size={22} />
                    </motion.span>
                    <h3 className="mt-5 font-display text-xl font-bold text-white">{w.title}</h3>
                    <p className="mt-2 leading-relaxed text-white/65">{w.text}</p>
                  </div>
                </Spot>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}