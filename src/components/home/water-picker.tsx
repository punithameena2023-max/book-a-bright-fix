import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useT } from "@/lib/i18n";
import { EASE, Reveal } from "@/components/motion";

/** Option names must match the water category in the catalogue. */
const SIZES = [1000, 2000, 3000, 5000, 7000, 10000];
/** The planning figure used in our own guide: a family of four, about 540 litres a day. */
const FAMILY_PER_DAY = 540;

const litres = (size: number) => size.toLocaleString("en-US");

/** Matches the tanker groups in the water catalogue. */
function tankerFor(size: number) {
  if (size <= 2000) return { file: "tanker-small", name: "Small Water Tanker" };
  if (size <= 6000) return { file: "tanker-medium", name: "Medium Water Tanker" };
  return { file: "tanker-large", name: "Large Water Tanker" };
}

export function WaterPicker() {
  const t = useT();
  const [size, setSize] = useState(3000);
  const tanker = tankerFor(size);
  const days = Math.max(1, Math.round(size / FAMILY_PER_DAY));

  return (
    <section className="picker">
      <div className="container-site picker-grid">
        <Reveal className="picker-art">
          <figure>
            {/* The tanker that carries the chosen size */}
            <div className="picker-photo">
              <AnimatePresence initial={false}>
                <motion.img
                  key={tanker.file}
                  src={`/images/optimized/${tanker.file}.webp`}
                  alt={t(tanker.name)}
                  width={960}
                  height={640}
                  loading="lazy"
                  initial={{ opacity: 0, x: -60, scale: 1.04 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                />
              </AnimatePresence>
            </div>
            <figcaption>{t(tanker.name)}</figcaption>
          </figure>
        </Reveal>

        <Reveal className="picker-panel" delay={0.1}>
          <h2>{t("How much water do you need?")}</h2>
          <div className="segments" role="group" aria-label={t("Tanker size in litres")}>
            {SIZES.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={option === size}
                onClick={() => setSize(option)}
              >
                {option === size && (
                  <motion.span
                    layoutId="segment"
                    className="segment-fill"
                    transition={{ duration: 0.35, ease: EASE }}
                  />
                )}
                <span>{litres(option)}</span>
              </button>
            ))}
          </div>

          <div className="picker-result">
            <p className="picker-amount" aria-live="polite">
              <span className="sr-only">{t("{n} Litres", { n: litres(size) })}</span>
              {/* Each digit flips into place like a price board */}
              <span className="digits" aria-hidden="true">
                <AnimatePresence mode="popLayout" initial={false}>
                  {litres(size)
                    .split("")
                    .map((char, index) => (
                      <motion.b
                        key={`${index}-${char}-${size}`}
                        data-comma={char === ","}
                        initial={{ rotateX: -90, opacity: 0 }}
                        animate={{ rotateX: 0, opacity: 1 }}
                        exit={{ rotateX: 90, opacity: 0 }}
                        transition={{ duration: 0.28, delay: index * 0.04 }}
                      >
                        {char}
                      </motion.b>
                    ))}
                </AnimatePresence>
              </span>
              <span aria-hidden="true">{t("litres")}</span>
            </p>
            <p>
              {t(
                "About {n} days for a family of four, at 540 litres a day. Order no more than your sump can hold.",
                {
                  n: days,
                },
              )}
            </p>
          </div>

          <div className="picker-actions">
            <Link
              to="/book/$category"
              params={{ category: "water" }}
              search={{ service: `${litres(size)} Litres` }}
              className="btn btn-solid"
            >
              {t("Book this tanker")}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link to="/services/$category" params={{ category: "water" }} className="btn">
              {t("All tanker sizes")}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
