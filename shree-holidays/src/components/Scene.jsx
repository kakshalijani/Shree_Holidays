import { useId } from "react";
import { Img } from "../hooks";

/* Illustrated landscapes drawn in SVG. They sit behind every photo, so the
   site looks beautiful even if a photo is slow or fails to load. */

const PRESETS = {
  snow:      { kind: "peaks",  sky: ["#1b2a6b", "#5d7fd6", "#ffc9a3"], sun: "#fff1d0", l: ["#9db4ea", "#5b78c4", "#243575"] },
  backwater: { kind: "hills",  sky: ["#0b6b5e", "#3fbf9a", "#f6e7a1"], sun: "#fff7cf", l: ["#38a97f", "#1d7a5f", "#0c4a3c"] },
  desert:    { kind: "dunes",  sky: ["#b3261e", "#ff8a3d", "#ffe0a0"], sun: "#fff2c4", l: ["#f0a050", "#d1702b", "#8f3d17"] },
  sunset:    { kind: "waves",  sky: ["#ff5e62", "#ff9966", "#ffd8a8"], sun: "#fff6c8", l: ["#ff8f6b", "#d9566a", "#6b2a5e"] },
  ganga:     { kind: "waves",  sky: ["#7a2a0a", "#ff8a3d", "#ffd27a"], sun: "#fff0b8", l: ["#d97a2a", "#9c4a14", "#4a1a08"] },
  city:      { kind: "skyline", sky: ["#12063b", "#5b2a86", "#ff7a59"], sun: "#ffd1a8", l: ["#5a3490", "#2e1760", "#12082e"], stars: true },
  tropic:    { kind: "hills",  sky: ["#065f46", "#10b981", "#fef08a"], sun: "#fffbd0", l: ["#34d399", "#0f9f6e", "#064e3b"] },
  lagoon:    { kind: "waves",  sky: ["#0aa5c0", "#46d0d0", "#fff2c0"], sun: "#fffbe0", l: ["#7de3e0", "#22b8c4", "#0a6e86"] },
  dusk:      { kind: "skyline", sky: ["#0b1f4b", "#2a5bd7", "#9ad0ff"], sun: "#e8f3ff", l: ["#4f7bd9", "#2a4fa8", "#0f2a6b"], stars: true },
};

const LAYERS = {
  peaks: [
    "M0 330 L60 240 L110 300 L180 200 L250 290 L320 230 L400 310 V500 H0Z",
    "M0 385 L80 290 L140 350 L220 260 L300 360 L360 300 L400 350 V500 H0Z",
    "M0 435 L70 375 L150 425 L230 355 L310 420 L400 385 V500 H0Z",
  ],
  hills: [
    "M0 340 Q100 270 200 330 T400 310 V500 H0Z",
    "M0 395 Q110 330 220 390 T400 370 V500 H0Z",
    "M0 445 Q90 400 200 440 T400 430 V500 H0Z",
  ],
  dunes: [
    "M0 350 Q100 290 200 345 T400 320 V500 H0Z",
    "M0 400 Q120 350 240 400 T400 385 V500 H0Z",
    "M0 450 Q100 410 220 450 T400 440 V500 H0Z",
  ],
  waves: [
    "M0 370 Q50 350 100 370 T200 370 T300 370 T400 370 V500 H0Z",
    "M0 410 Q50 390 100 410 T200 410 T300 410 T400 410 V500 H0Z",
    "M0 455 Q50 435 100 455 T200 455 T300 455 T400 455 V500 H0Z",
  ],
  skyline: [
    "M0 500 V380 H30 V320 H65 V390 H90 V270 H125 V390 H150 V330 H185 V390 H205 V240 H240 V390 H265 V320 H300 V390 H320 V290 H350 V390 H375 V340 H400 V500Z",
    "M0 500 V420 H40 V360 H70 V430 H110 V340 H145 V430 H180 V380 H225 V430 H260 V350 H295 V430 H335 V390 H400 V500Z",
    "M0 500 V465 H60 V440 H120 V470 H190 V450 H260 V472 H330 V445 H400 V500Z",
  ],
};

const STARS = [[40, 60], [90, 120], [150, 40], [210, 90], [330, 50], [370, 110], [70, 200], [250, 30], [120, 170], [350, 190]];

export function Scene({ theme = "snow", className = "" }) {
  const id = useId().replace(/:/g, "");
  const p = PRESETS[theme] || PRESETS.snow;
  const layers = LAYERS[p.kind];
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`s${id}`} x1="0" y1="0" x2="0" y2="1">
          {p.sky.map((c, i) => (
            <stop key={i} offset={`${(i / (p.sky.length - 1)) * 100}%`} stopColor={c} />
          ))}
        </linearGradient>
        <radialGradient id={`g${id}`}>
          <stop offset="0%" stopColor={p.sun} stopOpacity="0.85" />
          <stop offset="100%" stopColor={p.sun} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="500" fill={`url(#s${id})`} />
      {p.stars &&
        STARS.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 1.8 : 1.1} fill="#fff" opacity="0.85" />
        ))}
      <circle cx="285" cy="175" r="120" fill={`url(#g${id})`} />
      <circle cx="285" cy="175" r="34" fill={p.sun} />
      {layers.map((d, i) => (
        <path key={i} d={d} fill={p.l[i]} />
      ))}
    </svg>
  );
}

// Illustrated scene + photo on top (photo hides itself if it fails).
export function Visual({ theme, img, alt = "", className = "", imgClassName = "", eager = false, children }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Scene theme={theme} className="absolute inset-0 h-full w-full" />
      {img && <Img src={img} alt={alt} eager={eager} className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`} />}
      {children}
    </div>
  );
}
