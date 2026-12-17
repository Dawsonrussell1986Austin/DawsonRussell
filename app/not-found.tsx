import { ArrowUpRight } from "lucide-react";
import { Stamp } from "@/components/field-notes/Chrome";

export default function NotFound() {
  return (
    <section className="ticket short">
      <div className="order label">404</div>
      <h1>Page not found.</h1>
      <p>Pick a plate from the menu or head back to the belt.</p>
      <a className="action" href="/#menu">Full menu <ArrowUpRight aria-hidden="true" /></a>
      <Stamp />
    </section>
  );
}
