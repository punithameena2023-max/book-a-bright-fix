import { useT } from "@/lib/i18n";

/**
 * Photographs of Aruppukkottai. The name board was supplied for this site and
 * its photographer is not known. The others come from Wikimedia Commons, whose
 * licence requires the credit line below them (changes made: brightness,
 * colour, cropping and sharpness only).
 */
const COMMONS = "https://commons.wikimedia.org/wiki/";
const BY_SA_4 = {
  licence: "CC BY-SA 4.0",
  licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
};

type Credit = { author: string; page: string; licence: string; licenceUrl: string };

type Photo = {
  file: string;
  width: number;
  height: number;
  caption: string;
  alt: string;
  credit?: Credit;
};

const PHOTOS: Photo[] = [
  {
    file: "station-board",
    width: 1376,
    height: 1032,
    caption: "Railway station name board",
    alt: "Yellow Aruppukkottai railway station name board in Tamil, Hindi and English",
  },
  {
    file: "bus-stand",
    width: 1000,
    height: 750,
    caption: "New Bus Stand",
    alt: "The arch and buses at Aruppukkottai New Bus Stand",
    credit: { author: "Gowtham Sampath", page: "File:Aruppukkottai_New_Bus_Stand.jpg", ...BY_SA_4 },
  },
  {
    file: "karisal-fields",
    width: 1000,
    height: 750,
    caption: "Karisal fields nearby",
    alt: "A flock of sheep crossing dry farmland near Aruppukkottai",
    credit: { author: "வெங்கட்ராமன். தி", page: "File:Karisal_kadu,Aruppukottai.jpg", ...BY_SA_4 },
  },
];

const CREDITED = PHOTOS.flatMap(({ file, caption, credit }) =>
  credit ? [{ file, caption, ...credit }] : [],
);

export function TownPhotos() {
  const t = useT();
  return (
    <section className="town" id="our-town">
      <div className="container-site">
        <div className="block-head">
          <h2>{t("Right here in Aruppukkottai")}</h2>
          <p>{t("The town we work in, from the railway station to the fields around it.")}</p>
        </div>
        <ul className="town-grid">
          {PHOTOS.map((photo) => (
            <li key={photo.file}>
              <figure>
                <img
                  src={`/images/town/${photo.file}.webp`}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>{t(photo.caption)}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className="town-credits">
          {t("Photos from Wikimedia Commons, with colour and sharpness adjusted:")}{" "}
          {CREDITED.map((photo, index) => (
            <span key={photo.file}>
              {index > 0 && "; "}
              <a href={COMMONS + photo.page} target="_blank" rel="noopener noreferrer">
                {t(photo.caption)}
              </a>{" "}
              © {photo.author},{" "}
              <a href={photo.licenceUrl} target="_blank" rel="noopener noreferrer license">
                {photo.licence}
              </a>
            </span>
          ))}
          .
        </p>
      </div>
    </section>
  );
}
