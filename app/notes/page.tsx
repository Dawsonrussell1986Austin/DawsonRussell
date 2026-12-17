import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Stamp } from "@/components/field-notes/Chrome";
import { notes } from "@/lib/notes";

export const metadata = {
  title: "Field Notes",
  description: "Practical notes on AI, agency work, and creating things.",
  alternates: { canonical: "/notes" },
};

export default function Notes() {
  return (
    <section className="ticket directory">
      <div className="order label"><span>Dawson Russell</span><span>The notebook</span></div>
      <h1>Field notes</h1>
      <p className="intro">What I tried. What worked. What I’d use again.</p>
      <ol className="listings notes">
        {notes.map((n, i) => (
          <li key={n.slug}>
            <Link href={"/notes/" + n.slug}>
              <span className="number label">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <span className="label">{n.category}</span>
                <h2>{n.title}</h2>
                <p>{n.lede}</p>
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
