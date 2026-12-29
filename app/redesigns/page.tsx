import { ArrowUpRight } from "lucide-react";
import { Stamp } from "@/components/field-notes/Chrome";
import { redesigns } from "@/lib/redesigns";

export const metadata = {
  title: "Redesigns",
  description: "Websites Dawson Russell remade for people and places he loves.",
  alternates: { canonical: "/redesigns" },
  // The redesigns themselves stay out of search, so their index does too.
  robots: { index: false, follow: false },
};

export default function RedesignsPage() {
  return (
    <section className="ticket directory">
      <div className="order label"><span>Dawson Russell</span><span>Before &amp; after</span></div>
      <h1>Redesigns</h1>
      <p className="intro">When I love what someone makes, I like to remake their website to match.</p>
      <ol className="listings sites">
        {redesigns.map((site) => (
          <li key={site.id}>
            <a href={site.url} target="_blank" rel="noopener noreferrer">
              <img className="frame" src={`/redesigns/${site.id}.webp`} width="640" height="360" alt="" />
              <div>
                <h2>{site.name}</h2>
                <span className="credit">{site.line}</span>
              </div>
              <ArrowUpRight aria-hidden="true" />
            </a>
          </li>
        ))}
      </ol>
      <p className="credit">These are my versions, not the official sites.</p>
      <Stamp />
    </section>
  );
}
