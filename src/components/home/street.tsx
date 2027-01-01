import { useState, type CSSProperties } from "react";
import { useNavigate } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { categories } from "@/lib/catalog";
import { useT } from "@/lib/i18n";

/** Where each blank signboard is on the painting, in percent: left, top, width, height. */
const SIGNS = [
  { tamil: "தண்ணீர்", english: "Water", box: [2.7, 32.1, 13.4, 8.7], light: true },
  { tamil: "மளிகை", english: "Grocery", box: [18.7, 34, 14.9, 9.6], light: false },
  { tamil: "டிராவல்ஸ்", english: "Travels", box: [34.7, 32.1, 11.9, 10.2], light: false },
  { tamil: "ஸ்டூடியோ", english: "Studio", box: [47.5, 34, 12.8, 9.6], light: false },
  { tamil: "திருமண மண்டபம்", english: "Wedding Hall", box: [64.3, 24.5, 17.8, 11.4], light: true },
  { tamil: "டிராக்டர்", english: "Tractor", box: [85.4, 29.2, 13.8, 10.1], light: true },
];

/** Picture size, then each wheel rim as centre x, centre y and radius, in percent. */
const PICTURES = {
  tanker: {
    size: [479, 226],
    wheels: [
      [19.62, 81.86, 6.14],
      [79.33, 81.42, 6.14],
    ],
  },
  car: {
    size: [402, 171],
    wheels: [
      [19.9, 80.12, 7.45],
      [81.09, 80.12, 7.45],
    ],
  },
  goods: {
    size: [311, 172],
    wheels: [
      [20.26, 83.14, 6.37],
      [76.21, 83.14, 6.37],
    ],
  },
  auto: {
    size: [339, 220],
    wheels: [
      [15.93, 86.82, 5.6],
      [91.45, 85.91, 4.9],
    ],
  },
  tractor: {
    size: [383, 253],
    wheels: [
      [21.67, 67.59, 13.86],
      [83.81, 80.24, 8.93],
    ],
  },
} as const;

/**
 * Two lanes, keeping left: the far one runs to the right, the near one to the left.
 * `width` and `park` (the place it waits when motion is paused) are percent of the street.
 */
const TRAFFIC = [
  { name: "tanker", lane: "far", width: 23.5, delay: 0, park: 6, turn: 1.3 },
  { name: "goods", lane: "far", width: 15, delay: -10, park: 40, turn: 1 },
  { name: "tractor", lane: "far", width: 13.5, delay: -20, park: 74, turn: 1.6 },
  { name: "auto", lane: "near", width: 13, delay: -4, park: 23, turn: 0.8 },
  { name: "car", lane: "near", width: 20, delay: -15, park: 52, turn: 0.9 },
] as const;

/** One painted vehicle, its wheels turning. */
function Ride({ name, turn }: { name: keyof typeof PICTURES; turn: number }) {
  const { size, wheels } = PICTURES[name];
  const picture = {
    src: `/images/street/ride-${name}.webp`,
    alt: "",
    width: size[0],
    height: size[1],
  };
  return (
    <div className="ride">
      <img {...picture} />
      {/* a copy of each rim, cut out as a circle so that it can turn */}
      {wheels.map(([x, y, r]) => (
        <img
          {...picture}
          key={x}
          className="wheel"
          style={{
            clipPath: `circle(${r}% at ${x}% ${y}%)`,
            transformOrigin: `${x}% ${y}%`,
            animationDuration: `${turn}s`,
          }}
        />
      ))}
    </div>
  );
}

/** `size` is its share of the road's width; `park` is where it waits when motion is paused. */
const PARADE = [
  { name: "tanker", size: 27, delay: 0, park: 1, turn: 1.1 },
  { name: "auto", size: 18, delay: -4, park: 31, turn: 0.8 },
  { name: "car", size: 23, delay: -8, park: 52, turn: 0.9 },
  { name: "tractor", size: 20, delay: -12, park: 78, turn: 1.4 },
] as const;

/** Our vehicles passing under the town's name, right to left. */
export function HeroRoad() {
  return (
    <div className="hero-road" aria-hidden="true">
      {PARADE.map(({ name, size, delay, park, turn }) => (
        <div
          key={name}
          className="drive"
          style={{ "--size": size, "--park": park, animationDelay: `${delay}s` } as CSSProperties}
        >
          <Ride name={name} turn={turn} />
        </div>
      ))}
    </div>
  );
}

/** A painted street of the kind we serve, with traffic going both ways. */
export function Street() {
  const t = useT();
  const navigate = useNavigate();
  const [slug, setSlug] = useState(categories[0]!.slug);

  return (
    <section className="street">
      <div className="container-site street-head">
        <h2>{t("Where should we send it?")}</h2>
        <form
          className="street-card"
          onSubmit={(event) => {
            event.preventDefault();
            void navigate({
              to: "/book/$category",
              params: { category: slug },
              search: { service: "" },
            });
          }}
        >
          <label htmlFor="street-service">{t("Choose what you need")}</label>
          <div>
            <select
              id="street-service"
              value={slug}
              onChange={(event) => setSlug(event.target.value)}
            >
              {categories.map((category) => (
                <option key={category.slug} value={category.slug}>
                  {t(category.name)}
                </option>
              ))}
            </select>
            <button type="submit" className="btn btn-solid">
              {t("Start booking")}
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
          <p>{t("You give the address on the next step, and we confirm we can reach it.")}</p>
        </form>
      </div>

      <div className="street-scene" aria-hidden="true">
        <div className="street-stage">
          <img
            className="street-back"
            src="/images/street/scene.webp"
            alt=""
            width={1344}
            height={576}
            loading="lazy"
            decoding="async"
          />
          {SIGNS.map(({ tamil, english, box: [left, top, width, height], light }) => (
            <span
              key={english}
              className="shop-sign"
              data-light={light}
              style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }}
            >
              <b lang="ta">{tamil}</b>
              <small lang="en">{english}</small>
            </span>
          ))}
          {TRAFFIC.map(({ name, lane, width, delay, park, turn }) => (
            <div
              key={name}
              className={`drive drive-${lane}`}
              style={
                {
                  width: `${width}%`,
                  animationDelay: `${delay}s`,
                  "--park": park,
                } as CSSProperties
              }
            >
              <Ride name={name} turn={turn} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
