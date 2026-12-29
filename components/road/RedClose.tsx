// components/road/RedClose.tsx: the booking lane again, closing a page
import Link from "next/link";
import { MAIN_CTA } from "./booking";
import Painted from "./Painted";

export default function RedClose({ id, lines, children }: { id: string; lines: string[]; children?: React.ReactNode }) {
  return (
    <section className="r-lane" aria-labelledby={id}>
      <div className="r-lane__in">
        <Painted as="h2" id={id} lines={lines} />
        <div>
          {children}
          <Link href={MAIN_CTA.href} className="r-btn r-btn--white r-btn--lg">{MAIN_CTA.label}</Link>
        </div>
      </div>
    </section>
  );
}
