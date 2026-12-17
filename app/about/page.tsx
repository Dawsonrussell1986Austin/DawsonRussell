import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Stamp } from "@/components/field-notes/Chrome";

export const metadata = {
  title: "About",
  description: "Dawson Russell, agency owner, builder, and creator based in Austin, Texas.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <article className="ticket short">
      <div className="order label"><span>About &amp; contact</span><span>Austin, TX</span></div>
      <h1>Hi, I’m Dawson.</h1>
      <div className="bio">
        <img src="/hub-v1/assets/dawson-russell.webp" alt="Dawson Russell" width="92" height="92" />
        <p>I run RaiseLaunch, build apps, and make films in Austin, Texas.</p>
      </div>
      <p>I use AI to get real work done and share what I learn in Field Notes.</p>
      <p>Husband. Dad of three. Always making something.</p>
      <a className="action" href="mailto:dawson@dawsonrussell.com">Email Dawson <ArrowUpRight aria-hidden="true" /></a>
      <Link className="line-link" href="/notes">Read the notes <ArrowRight aria-hidden="true" /></Link>
      <Stamp />
    </article>
  );
}
