import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { Pager, Stamp } from "@/components/field-notes/Chrome";
import { caseStudies, getCaseStudy, filmPoster } from "@/lib/work";
import { CaseStudyHeroMux } from "@/components/CaseStudyHeroMux";

export const dynamicParams = false;

export async function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) return {};
  return {
    title: c.title + " — " + c.client,
    description: c.excerpt,
    twitter: {card: "summary_large_image", title: c.title + " — " + c.client, description: c.excerpt, images: ["/api/og?slug=" + c.slug]},
    openGraph: {
      url: "/work/" + slug,
      title: c.title + " — " + c.client,
      description: c.excerpt,
      images: ["/api/og?slug=" + c.slug],
    },
    alternates: { canonical: "/work/" + slug },
  };
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = getCaseStudy(slug);
  if (!work) notFound();

  const index = caseStudies.indexOf(work);
  const total = caseStudies.length;
  const number = (n: number) => String(n).padStart(2, "0");
  const href = (step: number) => "/work/" + caseStudies[(index + step + total) % total].slug;
  return (
    <article className={work.inProduction ? "upcoming" : "screening"}>
      {!work.inProduction && (
        <figure className="screen">
          <div className="projector">
            {work.muxPlaybackId ? (
              <CaseStudyHeroMux playbackId={work.muxPlaybackId} title={work.title} poster={filmPoster(work)} />
            ) : (
              <video controls playsInline preload="metadata" poster={work.poster} aria-label={work.title}>
                <source src={work.heroVideo} type="video/mp4" />
              </video>
            )}
          </div>
          <figcaption className="label"><span>{work.client}</span><span>{work.year}</span></figcaption>
        </figure>
      )}
      <div className="ticket">
        <div className="order label">
          <span>Film {number(index + 1)} / {number(total)}</span>
          <span>{work.client}{work.inProduction && " · " + work.year}</span>
        </div>
        <h1>{work.title}</h1>
        {work.badge && <div className="label badge">{work.badge}</div>}
        <p>{work.excerpt}</p>
        <Link className="action" href="/studio">Film archive <ArrowRight aria-hidden="true" /></Link>
        <Pager prev={href(-1)} next={href(1)} kind="film" />
        <Stamp />
      </div>
    </article>
  );
}
