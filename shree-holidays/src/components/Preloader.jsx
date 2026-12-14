import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plane } from "lucide-react";
import { BRAND } from "../data";

export default function Preloader() {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 1700);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="pre"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          className="fixed inset-0 z-[100] grid place-items-center bg-gradient-to-br from-ocean-950 via-ocean-900 to-ocean-950"
        >
          <div className="w-72 text-center">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="font-display text-4xl font-bold text-white"
            >
              {BRAND.name}
            </motion.p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.35em] text-gold-400">Packing your bags…</p>
            <div className="relative mt-10 h-px w-full bg-white/20">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                className="absolute inset-0 origin-left bg-gradient-to-r from-gold-400 to-sun-500"
              />
              <motion.span
                initial={{ left: "0%" }}
                animate={{ left: "100%" }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                className="absolute -top-3 -translate-x-1/2 text-gold-400"
              >
                <Plane size={24} className="rotate-45" fill="currentColor" />
              </motion.span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
