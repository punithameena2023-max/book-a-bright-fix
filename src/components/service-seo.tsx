import { Link } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { categories } from "@/lib/catalog";
import { useLanguage, useT } from "@/lib/i18n";
import { serviceSeo } from "@/lib/seo";

/**
 * What the service covers and the questions people ask about it. Uses <details>
 * so the answers are in the page even while they are closed.
 */
export function ServiceAbout({ slug }: { slug: string }) {
  const t = useT();
  const { lang } = useLanguage();
  const seo = serviceSeo[slug];
  if (!seo) return null;

  return (
    <div className="paper about-service">
      <h2>{t("About this service")}</h2>
      <p>{t(seo.about)}</p>
      {lang === "en" && (
        <p className="about-tamil" lang="ta">
          {seo.tamil}
        </p>
      )}
      {seo.faqs.map(([question, answer]) => (
        <details key={question}>
          <summary>
            <h3>{t(question)}</h3>
            <ChevronDown size={18} aria-hidden="true" />
          </summary>
          <p>{t(answer)}</p>
        </details>
      ))}
    </div>
  );
}

/** Every service by the name people search for, each linking to its own page. */
export function ServiceDirectory() {
  const t = useT();
  const { lang } = useLanguage();

  return (
    <section className="home-block">
      <div className="container-site">
        <div className="block-head">
          <h2>{t("Find a local service in Aruppukottai")}</h2>
        </div>
        <ul className="directory">
          {categories.map((category) => {
            const seo = serviceSeo[category.slug];
            if (!seo) return null;
            return (
              <li key={category.slug}>
                <Link
                  to="/services/$category"
                  params={{ category: category.slug }}
                  className="sign-card"
                >
                  <strong>{t(seo.heading)}</strong>
                  {lang === "en" && <span lang="ta">{seo.tamil}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
