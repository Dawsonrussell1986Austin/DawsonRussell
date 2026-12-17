import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Stamp } from "@/components/field-notes/Chrome";
import { caseStudies, filmPoster } from "@/lib/work";

export const metadata = {
  title: "Film archive",
  description: "Selected films and creative work by Dawson Russell.",
  alternates: { canonical: "/studio" },
};

export default function StudioPage() {
  return (
    <section className="ticket directory">
      <div className="order label"><span>Dawson Russell</span><span>Selected work</span></div>
      <h1>Film archive</h1>
      <p className="intro">Brand films, campaigns, and creative experiments.</p>
      <ol className="listings films">
        {caseStudies.map((work, i) => (
          <li key={work.slug}>
            <Link href={"/work/" + work.slug}>
              <span className="number label">{String(i + 1).padStart(2, "0")}</span>
              {work.inProduction ? (
                <span className="soon-thumb" aria-hidden="true">
                  <img src="/hub-v1/assets/mark.svg" alt="" width="36" height="36" />
                </span>
              ) : (
                <img className="frame" src={filmPoster(work, 360)} width="160" height="90" alt="" />
              )}
              <div>
                <h2>{work.title}</h2>
                <span className="credit">{work.client}{work.badge && " · " + work.badge}</span>
              </div>
              <ArrowRight aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ol>
      <Stamp />
    </section>
  );
}
