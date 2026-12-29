// app/not-found.tsx: unknown paths still return 404, inside the site layout
import Link from "next/link";
import LaneArrow from "@/components/road/LaneArrow";
import Painted from "@/components/road/Painted";
import { MAIN_CTA } from "@/components/road/booking";

export default function NotFound() {
  return (
    <section className="r-page r-lost">
      <LaneArrow turn />
      <div>
        <Painted as="h1" lines={["Wrong turn"]} />
        <p>This page could not be found.</p>
        <div className="r-actions">
          <Link href="/" className="r-btn r-btn--lg">Back to home</Link>
          <Link href={MAIN_CTA.href} className="r-btn r-btn--white r-btn--lg">{MAIN_CTA.label}</Link>
        </div>
      </div>
    </section>
  );
}
