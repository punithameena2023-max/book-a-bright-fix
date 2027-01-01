import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useInView, type PanInfo } from "motion/react";
import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  Droplet,
  MapPin,
  Pause,
  Play,
  ShieldCheck,
} from "lucide-react";
import { categories } from "@/lib/catalog";
import { trustPoints } from "@/lib/content";
import { useT } from "@/lib/i18n";
import { EASE, Reveal, useCalm } from "@/components/motion";

const STEPS = [
  {
    title: "Choose what you need",
    text: "Pick a service and, where it applies, the size or vehicle you want.",
    bg: "#fff0bf",
    fg: "#17130d",
  },
  {
    title: "Say where and when",
    text: "Add the address, the date and any details a provider should know.",
    bg: "#ffc61a",
    fg: "#17130d",
  },
  {
    title: "We confirm it",
    text: "Our team reviews the request and assigns an approved local provider.",
    bg: "#1d46c4",
    fg: "#ffffff",
  },
  {
    title: "The quote comes before the work",
    text: "We agree the scope and price with you before the service. No payment is taken online.",
    bg: "#c92a1d",
    fg: "#ffffff",
  },
];

const PICKS = ["water", "travel", "tractor"].flatMap((slug) =>
  categories.filter((category) => category.slug === slug),
);

/** The booking as it looks on a phone, one screen for each step. */
function PhoneScreen({ step }: { step: number }) {
  const t = useT();
  const water = PICKS[0]!;
  const size = t("{n} Litres", { n: "3,000" });

  if (step === 0)
    return (
      <>
        <p className="phone-title">{t("Choose a service")}</p>
        {PICKS.map((category, index) => (
          <div className="phone-option" data-picked={index === 0} key={category.slug}>
            <img src={category.image} alt="" />
            <strong>{t(category.name)}</strong>
            {index === 0 && <CircleCheck size="1.5em" />}
          </div>
        ))}
        <span className="phone-button">{t("Start booking")}</span>
      </>
    );

  if (step === 1)
    return (
      <>
        <p className="phone-title">{t(water.name)}</p>
        <img className="phone-photo" src="/images/optimized/tanker-medium.webp" alt="" />
        {[
          { label: t("Tanker size"), value: size, Icon: Droplet },
          { label: t("Address"), value: t("Your street and door number"), Icon: MapPin },
          { label: t("Date"), value: t("The day you need it"), Icon: CalendarDays },
        ].map(({ label, value, Icon }) => (
          <div className="phone-field" key={label}>
            <Icon size="1.4em" />
            <span>
              <small>{label}</small>
              {value}
            </span>
          </div>
        ))}
        <span className="phone-button">{t("Send request")}</span>
      </>
    );

  if (step === 2)
    return (
      <>
        <motion.span
          className="phone-done"
          initial={{ scale: 0.4 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 220, damping: 14 }}
        >
          <Check size="3em" strokeWidth={3} />
        </motion.span>
        <p className="phone-title phone-centre">{t("Confirmed")}</p>
        <p className="phone-note">{t("An approved local provider is assigned")}</p>
        <div className="phone-option">
          <img src={water.image} alt="" />
          <strong>
            {t(water.name)}
            <small>{size}</small>
          </strong>
        </div>
      </>
    );

  return (
    <>
      <p className="phone-title">{t("Your booking")}</p>
      <ol className="phone-timeline">
        {[
          "Request sent",
          "Confirmed",
          "Quote shared with you",
          "Work starts only when you agree",
        ].map((label, index) => (
          <li key={label} data-done={index < 3}>
            <span>{index < 3 && <Check size="1em" strokeWidth={3.5} />}</span>
            {t(label)}
          </li>
        ))}
      </ol>
      <p className="phone-note">{t("No online payment")}</p>
    </>
  );
}

function JourneyDevice({ step }: { step: number }) {
  return (
    <div className="journey-device" aria-hidden="true">
      <div className="phone">
        <div className="phone-screen">
          <span className="phone-island" />
          <div className="phone-bar">
            <span className="brand-mark" />
            Quick Service
          </div>
          <div className="phone-view">
            <AnimatePresence initial={false}>
              <motion.div
                key={step}
                className="phone-page"
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-35%", opacity: 0 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                <PhoneScreen step={step} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
      {/* The tanker pulls up once everything is agreed */}
      <motion.img
        className="journey-ride"
        src="/images/street/tanker.webp"
        alt=""
        width={900}
        height={522}
        initial={false}
        animate={step === 3 ? { x: 0, opacity: 1 } : { x: -320, opacity: 0 }}
        transition={{ type: "spring", stiffness: 60, damping: 16 }}
      />
    </div>
  );
}

/** How long each step stays before the next one slides in. */
const STEP_MS = 4200;

/** The four steps, sliding in from the right one after another. */
export function Journey({ link = true }: { link?: boolean }) {
  const t = useT();
  const { calm } = useCalm();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  // a mouse resting on it, or keyboard focus inside, holds the current step
  const [held, setHeld] = useState(false);
  const running = playing && !held && inView && !calm;

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setStep((s) => (s + 1) % STEPS.length), STEP_MS);
    return () => window.clearTimeout(timer);
  }, [running, step]);

  const go = (next: number) => setStep((next + STEPS.length) % STEPS.length);

  function onPanEnd(_: PointerEvent, { offset }: PanInfo) {
    if (Math.abs(offset.x) < 40 || Math.abs(offset.x) < Math.abs(offset.y)) return;
    go(step + (offset.x < 0 ? 1 : -1));
  }

  /** -1 has just left to the left, 0 is showing, 1 is waiting on the right. */
  const place = (index: number) =>
    index === step ? 0 : index === (step + STEPS.length - 1) % STEPS.length ? -1 : 1;

  const current = STEPS[step]!;

  return (
    <section className="journey">
      <div className="container-site journey-head">
        <h2>{t("How a booking works")}</h2>
        {link && (
          <Link to="/how-it-works" className="btn">
            {t("How It Works")}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        )}
      </div>

      {calm ? (
        <ol className="journey-still container-site">
          {STEPS.map((item, index) => (
            <li key={item.title} style={{ background: item.bg, color: item.fg }}>
              <span className="journey-number">{index + 1}</span>
              <h3>{t(item.title)}</h3>
              <p>{t(item.text)}</p>
            </li>
          ))}
        </ol>
      ) : (
        <motion.div
          ref={ref}
          className="journey-stage"
          initial={false}
          animate={{ backgroundColor: current.bg, color: current.fg }}
          transition={{ duration: 0.45 }}
          onPanEnd={onPanEnd}
          onPointerEnter={(event) => event.pointerType === "mouse" && setHeld(true)}
          onPointerLeave={() => setHeld(false)}
          onFocus={(event) => event.target.matches(":focus-visible") && setHeld(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setHeld(false);
          }}
        >
          <div className="container-site journey-grid">
            <div className="journey-copy">
              <ol className="journey-steps">
                {STEPS.map((item, index) => (
                  <motion.li
                    key={item.title}
                    initial={false}
                    animate={{ x: `${place(index) * 110}%`, opacity: index === step ? 1 : 0 }}
                    transition={{ duration: 0.45, ease: EASE }}
                  >
                    <span className="journey-number">{index + 1}</span>
                    <h3>{t(item.title)}</h3>
                    <p>{t(item.text)}</p>
                  </motion.li>
                ))}
              </ol>
              <div className="journey-controls">
                <button type="button" aria-label={t("Previous step")} onClick={() => go(step - 1)}>
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>
                <div className="journey-dots">
                  {STEPS.map((item, index) => (
                    <button
                      type="button"
                      key={item.title}
                      aria-label={t("Step {n}", { n: index + 1 })}
                      aria-current={index === step ? "step" : undefined}
                      data-done={index <= step}
                      onClick={() => go(index)}
                    />
                  ))}
                </div>
                <button type="button" aria-label={t("Next step")} onClick={() => go(step + 1)}>
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label={t(playing ? "Pause steps" : "Play steps")}
                  onClick={() => setPlaying((value) => !value)}
                >
                  {playing ? (
                    <Pause size={18} aria-hidden="true" />
                  ) : (
                    <Play size={18} aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
            <JourneyDevice step={step} />
          </div>
        </motion.div>
      )}

      <ul className="journey-trust container-site">
        {trustPoints.map((point, index) => (
          <li key={point.title}>
            <Reveal delay={index * 0.08}>
              <ShieldCheck size={24} aria-hidden="true" />
              <h3>{t(point.title)}</h3>
              <p>{t(point.text)}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
