import { useState } from "react";
import { Mail, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { business } from "@/lib/business";
import { useT } from "@/lib/i18n";
import { Reveal } from "@/components/motion";

/** Address and contact details, with a map that only loads when asked for. */
export function Visit() {
  const t = useT();
  const [showMap, setShowMap] = useState(false);
  const query = encodeURIComponent(business.address || `${business.locality}, ${business.region}`);

  return (
    <section className="visit">
      <div className="container-site visit-grid">
        <Reveal>
          <h2>{t("Where to find us")}</h2>
          {business.address && (
            <p className="visit-address">
              <MapPin size={22} aria-hidden="true" />
              {business.address}
            </p>
          )}
          <ul className="visit-lines">
            <li>
              <Phone size={18} aria-hidden="true" />
              <a href={business.phoneHref}>{business.phone}</a>
            </li>
            <li>
              <MessageCircle size={18} aria-hidden="true" />
              <a href={business.whatsappUrl} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </li>
            {business.email && (
              <li>
                <Mail size={18} aria-hidden="true" />
                <a href={`mailto:${business.email}`}>{business.email}</a>
              </li>
            )}
          </ul>
          <p>
            {t(
              "We are starting in Aruppukkottai town. If you are a little way outside, call and we will tell you honestly whether we can reach you.",
            )}
          </p>
          {business.serviceAreas.length > 0 && (
            <ul className="area-chips">
              {business.serviceAreas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          )}
        </Reveal>

        <Reveal className="visit-board" delay={0.1}>
          {showMap ? (
            <iframe
              title={t("Map of Aruppukkottai")}
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://www.google.com/maps?q=${query}&output=embed`}
            />
          ) : (
            <>
              <p className="visit-board-ta" lang="ta">
                அருப்புக்கோட்டை
              </p>
              <p className="visit-board-en" lang="en">
                Aruppukkottai
              </p>
              <div>
                <a
                  className="btn btn-ink"
                  href={`https://www.google.com/maps/search/?api=1&query=${query}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Navigation size={17} aria-hidden="true" />
                  {t("Get directions")}
                </a>
                <button type="button" className="btn" onClick={() => setShowMap(true)}>
                  {t("Show map")}
                </button>
              </div>
            </>
          )}
        </Reveal>
      </div>
    </section>
  );
}
