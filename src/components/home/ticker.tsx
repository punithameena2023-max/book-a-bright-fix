import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
} from "motion/react";
import { categories } from "@/lib/catalog";
import { ta } from "@/lib/ta";
import { useCalm } from "@/components/motion";

/** Each service in both of the town's everyday languages. */
const WORDS = categories.flatMap((category) => [
  { text: ta[category.name] ?? category.name, lang: "ta" },
  { text: category.name, lang: "en" },
]);

/**
 * A running signboard of services. It hurries along while the page is being
 * scrolled and turns round when the scroll turns round. Decorative: the same
 * services are listed properly further down.
 */
export function Ticker() {
  const { calm } = useCalm();
  const offset = useMotionValue(0);
  const direction = useRef(-1);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 300 });
  // The list is rendered twice, so wrapping at half its width is seamless.
  const x = useTransform(offset, (value) => `${wrap(-50, 0, value)}%`);

  useAnimationFrame((_, delta) => {
    if (calm) return;
    const speed = velocity.get();
    if (speed !== 0) direction.current = speed > 0 ? -1 : 1;
    const boost = 1 + Math.min(Math.abs(speed) / 250, 5);
    offset.set(offset.get() + direction.current * boost * Math.min(delta, 64) * 0.0007);
  });

  return (
    <div className="ticker" aria-hidden="true">
      <motion.div className="ticker-track" style={{ x }}>
        {[0, 1].map((copy) => (
          <ul key={copy}>
            {WORDS.map((word) => (
              <li key={`${word.lang}-${word.text}`} lang={word.lang}>
                {word.text}
              </li>
            ))}
          </ul>
        ))}
      </motion.div>
    </div>
  );
}
