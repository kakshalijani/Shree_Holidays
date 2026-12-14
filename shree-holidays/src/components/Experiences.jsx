import { useState } from "react";
import { Heart, Users, Mountain, Landmark, Palmtree, ArrowRight } from "lucide-react";
import { EXPERIENCES, waLink } from "../data";
import { SectionHead, Reveal, hd } from "../hooks";
import { Visual } from "./Scene";

const ICONS = { Heart, Users, Mountain, Landmark, Palmtree };

// Hover (or tap) a panel and it expands.
export default function Experiences() {
  const [active, setActive] = useState(0);
  return (
    <section id="experiences" className="relative bg-ocean-950 px-5 py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHead
          kicker="Travel your way"
          title="Journey beyond"
          accent="the ordinary"
          text="Hover over a panel to explore. Whether it’s a honeymoon, a family getaway or a spiritual yatra — we make it special."
        />
        <Reveal className="mt-14">
          <div className="flex h-[820px] flex-col gap-2 md:h-[600px] md:flex-row">
            {EXPERIENCES.map((e, i) => {
              const on = active === i;
              const Icon = ICONS[e.icon];
              return (
                <div
                  key={e.title}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => setActive(i)}
                  style={{ flex: on ? 5 : 1 }}
                  className="relative min-h-0 min-w-0 cursor-pointer overflow-hidden border border-white/10 transition-[flex] duration-700 ease-[cubic-bezier(.2,.8,.2,1)]"
                >
                  <Visual theme={e.theme} img={hd(e.img, 1400)} alt={e.title} className="h-full w-full" imgClassName={`transition duration-1000 ${on ? "scale-105" : "scale-100"}`} />
                  <div className={`absolute inset-0 transition duration-700 ${on ? "bg-gradient-to-t from-ocean-950/90 via-ocean-950/15 to-transparent" : "bg-ocean-950/60"}`} />
                  <span className="absolute left-5 top-4 font-display text-4xl font-bold text-white/35">0{i + 1}</span>
                  <div className="absolute inset-0 flex flex-col justify-end p-5 md:p-7">
                    <span className={`mb-3 h-12 w-12 place-items-center border border-white/40 text-sun-400 backdrop-blur ${on ? "grid" : "hidden md:grid"}`}>
                      <Icon size={22} />
                    </span>
                    <h3
                      className={`font-display font-bold uppercase tracking-wide text-white transition-all duration-500 ${
                        on ? "text-4xl md:text-5xl" : "text-xl md:rotate-180 md:text-2xl md:[writing-mode:vertical-rl]"
                      }`}
                    >
                      {e.title}
                    </h3>
                    <div className={`grid transition-all duration-500 ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                      <div className="overflow-hidden">
                        <span className="mt-3 block h-0.5 w-14 bg-sun-500" />
                        <p className="mt-3 max-w-sm text-white/75">{e.text}</p>
                        <a
                          href={waLink(`Hi Shree Holidays! I want a ${e.title} trip. Please suggest the best options.`)}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-5 inline-flex items-center gap-2 bg-sun-500 px-6 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-white transition hover:bg-sun-600"
                        >
                          Plan {e.title} trip <ArrowRight size={14} />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
