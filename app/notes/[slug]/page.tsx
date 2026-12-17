import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Pager, Stamp } from "@/components/field-notes/Chrome";
import { Signup } from "@/components/field-notes/Signup";
import { notes } from "@/lib/notes";

export const dynamicParams = false;

export function generateStaticParams() {
  return notes.map((n) => ({ slug: n.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const n = notes.find((n) => n.slug === slug);
  return {
    title: n?.title,
    description: n?.lede,
    openGraph: { type: "article", title: n?.title, description: n?.lede, url: "/notes/" + slug, images: ["/headshot.jpg"] },
    twitter: { card: "summary_large_image", title: n?.title, description: n?.lede, images: ["/headshot.jpg"] },
    alternates: { canonical: "/notes/" + slug },
  };
}
export default async function Note({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const n = notes.find((n) => n.slug === slug);
  if (!n) notFound();
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: n.title,
    description: n.lede,
    articleSection: n.category,
    author: { "@type": "Person", name: "Dawson Russell", url: "https://www.dawsonrussell.com/" },
    publisher: { "@type": "Person", name: "Dawson Russell", url: "https://www.dawsonrussell.com/" },
    mainEntityOfPage: { "@type": "WebPage", "@id": "https://www.dawsonrussell.com/notes/" + slug },
    url: "https://www.dawsonrussell.com/notes/" + slug,
  };
  const index = notes.indexOf(n);
  const href = (step: number) => "/notes/" + notes[(index + step + notes.length) % notes.length].slug;
  return (
    <article className="ticket reading">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c") }} />
      <div className="order label">
        <Link href="/notes"><ArrowLeft aria-hidden="true" /> Field notes</Link>
        <span>{n.category}</span>
      </div>
      <h1>{n.title}</h1>
      <p className="lede">{n.lede}</p>
      {n.paragraphs.map((t) => <p key={t}>{t}</p>)}
      <Pager prev={href(-1)} next={href(1)} kind="note" />
      <section className="article-signup">
        <h2>More notes from the work.</h2>
        <Signup />
      </section>
      <Stamp />
    </article>
  );
}
