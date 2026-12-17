import Link from "next/link";
import { Header, Footer } from "@/components/field-notes/Chrome";

const links = [
  { label: "RaiseLaunch", href: "https://raiselaunch.com", external: true },
  { label: "DryRun", href: "https://apps.apple.com/us/app/dry-run-alcohol-free-days/id6789925355", external: true },
  { label: "LifeJournal", href: "https://www.getlifejournal.app", external: true },
  { label: "The Baby Jesus AI Video Battle", href: "https://makestuffwithai.com/blog/ai-nativity-video-test", external: true },
  { label: "Films & work", href: "/studio", external: false },
  { label: "Field Notes", href: "/notes", external: false },
];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true" focusable="false">
      <path d="M2 10 10 2M4 2h6v6" fill="none" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <div className="field-site">
      <div className="fn-shell">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "Person", "@id": "https://www.dawsonrussell.com/#person", name: "Dawson Russell",
              url: "https://www.dawsonrussell.com/", image: "https://www.dawsonrussell.com/headshot.jpg",
              description: "Agency owner, app builder and filmmaker in Austin, Texas.",
              worksFor: { "@type": "Organization", name: "RaiseLaunch", url: "https://raiselaunch.com/" },
              sameAs: ["https://www.linkedin.com/in/dawsonrussell"] },
            { "@type": "WebSite", "@id": "https://www.dawsonrussell.com/#website",
              url: "https://www.dawsonrussell.com/", name: "Dawson Russell",
              publisher: { "@id": "https://www.dawsonrussell.com/#person" } }
          ]
        }) }} />
        <Header />
        <main className="minimal-home" id="main">
          <h1>I make things.</h1>
          <p className="home-intro">
            I run RaiseLaunch, build apps, and make films in Austin, Texas.
          </p>
          <div className="home-links">
            <h2>Explore</h2>
            <ul>
              {links.map(({ label, href, external }) => (
                <li key={label}>
                  {external ? (
                    <a href={href} target="_blank" rel="noopener noreferrer">
                      <span>{label}</span><ArrowIcon />
                    </a>
                  ) : (
                    <Link href={href}>
                      <span>{label}</span><ArrowIcon />
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <p className="home-contact">
            Have something in mind? <a href="mailto:dawson@dawsonrussell.com">Email me.</a>
          </p>
        </main>
        <Footer />
      </div>
    </div>
  );
}
