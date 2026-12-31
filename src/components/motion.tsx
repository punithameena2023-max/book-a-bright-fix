import { createContext, useContext, useEffect, useState } from "react";
import { MotionConfig, motion, useReducedMotion } from "motion/react";
import { Pause, Play } from "lucide-react";
import { useT } from "@/lib/i18n";

const KEY = "qs-motion";

/** `calm` is true when the visitor paused motion or their device asks for less of it. */
const CalmContext = createContext({ calm: false, paused: false, toggle: () => {} });

export function useCalm() {
  return useContext(CalmContext);
}

export function CalmProvider({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  // Both are only known in the browser, so the server and first render agree.
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      setPaused(localStorage.getItem(KEY) === "paused");
    } catch {
      // Storage can be blocked; motion simply stays on.
    }
  }, []);

  const calm = mounted && (paused || Boolean(reduced));

  useEffect(() => {
    document.documentElement.toggleAttribute("data-calm", calm);
  }, [calm]);

  function toggle() {
    setPaused((value) => {
      try {
        localStorage.setItem(KEY, value ? "on" : "paused");
      } catch {
        // Ignore: the choice then lasts for this visit only.
      }
      return !value;
    });
  }

  return (
    <CalmContext.Provider value={{ calm, paused, toggle }}>
      <MotionConfig reducedMotion={paused ? "always" : "user"}>{children}</MotionConfig>
    </CalmContext.Provider>
  );
}

export function MotionToggle() {
  const t = useT();
  const { paused, toggle } = useCalm();
  return (
    <button type="button" className="motion-toggle" aria-pressed={paused} onClick={toggle}>
      {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
      {t(paused ? "Play motion" : "Pause motion")}
    </button>
  );
}

export const EASE = [0.2, 0.7, 0.2, 1] as const;

/** Rises into place the first time it scrolls into view. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.6, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}
