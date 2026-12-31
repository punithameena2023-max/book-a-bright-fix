import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { Truck } from "lucide-react";

/** A red line under the header with a small lorry that drives it as the page scrolls. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });
  const left = useTransform(progress, (value) => `${value * 100}%`);
  // Parked out of sight until there is somewhere to drive
  const opacity = useTransform(progress, [0, 0.01], [0, 1]);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <motion.span className="scroll-progress-line" style={{ scaleX: progress }} />
      <motion.span className="scroll-progress-lorry" style={{ left, opacity }}>
        <Truck size={18} strokeWidth={2.4} />
      </motion.span>
    </div>
  );
}
