import Link from "next/link";
import { ArrowLeft, ArrowRight, X } from "lucide-react";

export function Header() {
  // Use document links to enter the separate interactive portfolio, including its menu.
  return (
    <header className="room-header">
      <a className="skip-content" href="#main">Skip to content</a>
      <a className="identity label" href="/#menu" aria-label="Dawson Russell, open full menu">
        <img width="38" height="38" src="/hub-v1/assets/mark.svg" alt="" />
        <span>Dawson Russell</span> <span className="menu-label">Menu</span>
      </a>
      <a className="back-belt" href="/">
        Back to belt <X aria-hidden="true" size={33} strokeWidth={1.35} />
      </a>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="room-footer">
      <a href="/">© {new Date().getFullYear()} Dawson Russell</a>
      <nav aria-label="Footer navigation">
        <Link href="/studio">Film archive</Link>
        <Link href="/notes">Field notes</Link>
        <Link href="/about">About</Link>
        <a href="mailto:dawson@dawsonrussell.com">Email</a>
        <a href="https://x.com/DawsonRussell" target="_blank" rel="noopener noreferrer">X</a>
        <a href="/privacy">Privacy</a>
      </nav>
    </footer>
  );
}

export function Stamp() {
  return (
    <div className="stamp label" aria-hidden="true">
      <img width="38" height="38" src="/hub-v1/assets/mark.svg" alt="" />
      <span>Dawson Russell<br />Austin, TX</span>
    </div>
  );
}

export function Pager({ prev, next, kind }: { prev: string; next: string; kind: string }) {
  return (
    <nav className="pager label" aria-label={kind + " navigation"}>
      <Link href={prev} aria-label={"Previous " + kind}>
        <ArrowLeft aria-hidden="true" /> Prev
      </Link>
      <Link href={next}>Next {kind} <ArrowRight aria-hidden="true" /></Link>
    </nav>
  );
}
