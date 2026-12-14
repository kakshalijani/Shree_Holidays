import { useState } from "react";
import { Send, Phone, Mail, Clock, MapPin } from "lucide-react";
import { BRAND, DESTINATIONS, waLink } from "../data";
import { Reveal } from "../hooks";

const STYLES = ["Honeymoon", "Family", "Friends", "Adventure", "Pilgrimage", "Corporate"];

export default function Planner() {
  const [f, setF] = useState({
    name: "", phone: "", dest: "", days: "5", budget: "", style: "Family", note: "",
  });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const msg =
      `Hello Shree Holidays! Please plan a trip for me.\n\n` +
      `Name: ${f.name}\nPhone: ${f.phone}\nDestination: ${f.dest || "Suggest me"}\n` +
      `Days: ${f.days}\nBudget/person: ${f.budget || "Flexible"}\nTrip type: ${f.style}\n` +
      `Notes: ${f.note || "-"}`;
    window.open(waLink(msg), "_blank");
  };

  const input =
    "w-full border border-white/15 bg-white/5 px-4 py-3.5 text-sm font-medium text-white outline-none transition placeholder:text-white/35 focus:border-sun-500 focus:bg-white/10 [&>option]:text-ocean-950";

  return (
    <section id="planner" className="relative bg-ocean-950 px-5 py-28">
      <div className="stars grain relative mx-auto grid max-w-7xl overflow-hidden border border-white/10 bg-gradient-to-br from-ocean-900 via-dusk-900 to-[#1e3a8a] lg:grid-cols-5">
        <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-sun-500/20 blur-[100px]" />

        <div className="relative p-8 text-white md:p-12 lg:col-span-2">
          <span className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.35em] text-sun-400">
            <span className="h-px w-10 bg-sun-500" /> Free trip planner
          </span>
          <h2 className="mt-5 font-display text-5xl font-bold uppercase leading-[0.95] tracking-wide md:text-6xl">
            Tell us your dream.{" "}
            <span className="font-serif text-[0.85em] font-semibold normal-case italic tracking-normal text-gradient">We’ll plan it.</span>
          </h2>
          <p className="mt-5 text-white/65">
            Share a few details and get a personalised itinerary & quote on WhatsApp within a few hours — completely free, no obligation.
          </p>
          <ul className="mt-10 space-y-5 border-t border-white/10 pt-8 text-sm">
            <li className="flex items-center gap-4"><Phone className="text-sun-400" size={18} /> {BRAND.phone}</li>
            <li className="flex items-center gap-4"><Mail className="text-sun-400" size={18} /> {BRAND.email}</li>
            <li className="flex items-center gap-4"><Clock className="text-sun-400" size={18} /> {BRAND.hours}</li>
            <li className="flex items-center gap-4"><MapPin className="text-sun-400" size={18} /> {BRAND.address}</li>
          </ul>
        </div>

        <Reveal className="relative border-t border-white/10 bg-ocean-950/50 p-8 backdrop-blur md:p-12 lg:col-span-3 lg:border-l lg:border-t-0">
          <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
            <input required placeholder="Your name" value={f.name} onChange={set("name")} className={input} />
            <input required type="tel" placeholder="Mobile number" value={f.phone} onChange={set("phone")} className={input} />
            <select value={f.dest} onChange={set("dest")} className={input}>
              <option value="">Destination (or suggest me)</option>
              {DESTINATIONS.map((d) => <option key={d.name}>{d.name}</option>)}
            </select>
            <select value={f.days} onChange={set("days")} className={input}>
              {["3", "4", "5", "6", "7", "8-10", "10+"].map((d) => <option key={d} value={d}>{d} days</option>)}
            </select>
            <input placeholder="Budget per person (₹)" value={f.budget} onChange={set("budget")} className={`${input} sm:col-span-2`} />

            <div className="sm:col-span-2">
              <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.3em] text-white/50">Trip type</p>
              <div className="flex flex-wrap gap-2">
                {STYLES.map((s) => (
                  <button
                    type="button"
                    key={s}
                    onClick={() => setF({ ...f, style: s })}
                    className={`px-4 py-2 text-[12px] font-bold uppercase tracking-[0.15em] transition ${
                      f.style === s ? "bg-sun-500 text-white" : "border border-white/20 text-white/70 hover:border-sun-500 hover:text-white"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <textarea
              rows={3}
              placeholder="Anything special? (dates, hotel type, occasion…)"
              value={f.note}
              onChange={set("note")}
              className={`${input} sm:col-span-2`}
            />
            <button
              type="submit"
              className="flex items-center justify-center gap-3 bg-sun-500 px-8 py-4 text-[12px] font-bold uppercase tracking-[0.2em] text-white transition hover:bg-sun-600 sm:col-span-2"
            >
              <Send size={16} /> Send my plan on WhatsApp
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
