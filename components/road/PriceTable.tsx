// components/road/PriceTable.tsx: every bookable service with its price, grouped the way
// learners ask for them. Prices and lesson lengths come from lib/pricing.
import { BOOKING_ON, EDT_PAYMENTS } from "./booking";
import ServiceLink from "./ServiceLink";
import { SERVICES, formatPrice, type ServiceSlug } from "@/lib/pricing";

const price = (slug: ServiceSlug) => formatPrice(SERVICES[slug].pricePence);

const twoPayments = BOOKING_ON ? `${price("edt-split")} × 2` : EDT_PAYMENTS.map(formatPrice).join(" + ");

const GROUPS: { name: string; note: string; rows: { slug: ServiceSlug; name: string; detail: string; price?: string }[] }[] = [
  {
    name: "Lessons",
    note: "Manual in Conor's dual-control car, or automatic in your own.",
    rows: [
      { slug: "standard", name: "Standard lesson", detail: "60 minutes, one-to-one" },
      { slug: "pre-test", name: "Pre-test lesson", detail: "Mock route, manoeuvres and examiner feedback" },
      { slug: "refresher", name: "Refresher lesson", detail: "For licensed drivers coming back to it" },
    ],
  },
  {
    name: "EDT",
    note: "The 12-lesson programme new learners in Ireland have to complete.",
    rows: [
      { slug: "edt-bundle", name: "All 12 lessons", detail: BOOKING_ON ? "Paid once, booked one at a time" : "One payment for the full programme" },
      { slug: "edt-split", name: "All 12, in two payments", detail: `${formatPrice(EDT_PAYMENTS[0] + EDT_PAYMENTS[1])} in total`, price: twoPayments },
      { slug: "edt-6", name: "6 reduced lessons", detail: "For eligible drivers" },
    ],
  },
  {
    name: "Car for your test",
    note: "Roadworthy and fully insured. Tests from Monday to Friday, Saturday on request.",
    rows: [
      { slug: "car-hire-centre", name: "At the test centre", detail: "Meet there, paperwork checked" },
      { slug: "car-hire-local", name: "Pickup and drop-off", detail: "Collected locally and dropped back" },
      { slug: "car-hire-lesson", name: "With a pre-test lesson", detail: "A lesson that day, then the car" },
    ],
  },
];

export default function PriceTable() {
  return (
    <div className="r-table">
      {GROUPS.map((g) => (
        <section key={g.name} className="r-table__group" aria-label={g.name}>
          <div className="r-table__head">
            <h3>{g.name}</h3>
            <p>{g.note}</p>
          </div>
          <ul role="list">
            {g.rows.map((r) => (
              <li key={r.slug}>
                <ServiceLink slug={r.slug} className="r-table__row">
                  <span className="r-table__name">{r.name}<small>{r.detail}</small></span>
                  <span className="r-table__price">{r.price ?? price(r.slug)}</span>
                </ServiceLink>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
