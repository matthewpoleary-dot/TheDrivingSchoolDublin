// components/road/RedClose.tsx: the booking lane again, closing a page
import Link from "next/link";
import Painted from "./Painted";

export default function RedClose({ id, lines, children }: { id: string; lines: string[]; children?: React.ReactNode }) {
  return (
    <section className="r-lane" aria-labelledby={id}>
      <div className="r-lane__in">
        <Painted as="h2" id={id} lines={lines} />
        <div>
          {children}
          <Link href="/book" className="r-btn r-btn--white r-btn--lg">Book a lesson</Link>
        </div>
      </div>
    </section>
  );
}
