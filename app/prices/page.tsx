// app/prices/page.tsx
import Link from "next/link";
import FAQ from "@/components/FAQ";
import { BOOKING_ON, EDT_PAYMENTS } from "@/components/road/booking";
import ServiceLink from "@/components/road/ServiceLink";
import Band from "@/components/road/Band";
import RedClose from "@/components/road/RedClose";
import { SERVICES, formatPrice, type ServiceSlug } from "@/lib/pricing";

type PriceRow = {
  title: string;
  description: string;
  price: string;
  unit: string;
  service: ServiceSlug;
  tag?: string;
  note?: string;
};

const p = (slug: ServiceSlug) => formatPrice(SERVICES[slug].pricePence);

const [first, second] = EDT_PAYMENTS.map(formatPrice);

const PRIMARY: PriceRow[] = [
  {
    title: "Standard Lesson",
    description: "One-to-one tuition in a fully-equipped dual-control car. Mon to Fri.",
    price: p("standard"),
    unit: "per hour",
    service: "standard",
    note: "Evening and weekend lessons on request, limited availability.",
  },
  {
    title: "Pre-Test Lesson",
    description: "Mock test route, manoeuvres, and examiner feedback. Mon to Fri.",
    price: p("pre-test"),
    unit: "per session",
    service: "pre-test",
    note: "Weekend sessions on request.",
  },
  {
    title: "Refresher Lessons",
    description: "For licensed drivers returning to the wheel after a break.",
    price: p("refresher"),
    unit: "per hour",
    service: "refresher",
  },
];

const EDT_OPTIONS: PriceRow[] = [
  {
    title: "6 Reduced EDT Lessons",
    description: "The reduced EDT package. Six structured hours covering the syllabus.",
    price: p("edt-6"),
    unit: "6 lessons",
    service: "edt-6",
  },
  {
    title: "EDT Bundle, 12 lessons",
    description: `Full EDT programme paid up front. ${BOOKING_ON ? "Personal booking link emailed instantly. " : ""}Valid 12 months.`,
    price: p("edt-bundle"),
    unit: `${formatPrice(Math.round(SERVICES["edt-bundle"].pricePence / 12))} / hour`,
    service: "edt-bundle",
    tag: "Best value",
  },
  {
    title: "EDT Bundle, split payment",
    description: BOOKING_ON
      ? `Pay ${p("edt-split")} now for lessons 1 to 6. Pay ${p("edt-split")} again before lessons 7 to 12.`
      : `Pay ${first} on the first lesson and ${second} on the 7th.`,
    price: BOOKING_ON ? `${p("edt-split")} × 2` : `${first} + ${second}`,
    unit: `${formatPrice(EDT_PAYMENTS[0] + EDT_PAYMENTS[1])} total`,
    service: "edt-split",
  },
];

const CAR_HIRE: PriceRow[] = [
  {
    title: "At the test centre",
    description: "Meet at the test centre. Roadworthy, fully insured car. Arrive early, paperwork checked.",
    price: p("car-hire-centre"),
    unit: "test day",
    service: "car-hire-centre",
  },
  {
    title: "Local pickup and drop-off",
    description: "We collect you and drop you back. Roadworthy, fully insured car. Mon to Fri tests.",
    price: p("car-hire-local"),
    unit: "test day",
    service: "car-hire-local",
  },
  {
    title: "Car hire plus pre-test lesson",
    description: "A pre-test lesson the morning of, then the car for your test. The best preparation.",
    price: p("car-hire-lesson"),
    unit: "test day",
    service: "car-hire-lesson",
  },
];

function Group({ id, title, intro, rows }: { id: string; title: string; intro?: string; rows: PriceRow[] }) {
  return (
    <section id={id} className="r-table__group" aria-labelledby={`${id}-title`}>
      <div className="r-table__head">
        <h2 id={`${id}-title`} className="r-h3">{title}</h2>
        {intro && <p>{intro}</p>}
      </div>
      <ul role="list">
        {rows.map((row) => (
          <li key={row.service}>
            <ServiceLink slug={row.service} className="r-table__row r-table__row--full">
              <span className="r-table__name">
                <span className="r-table__title">{row.title}{row.tag && <em className="r-tag">{row.tag}</em>}</span>
                <small>{row.description}</small>
                {row.note && <small>{row.note}</small>}
              </span>
              <span className="r-table__price">{row.price}<small>{row.unit}</small></span>
              <span className="r-table__go">{BOOKING_ON ? "Book this" : "Ask about this"}</span>
            </ServiceLink>
          </li>
        ))}
      </ul>
    </section>
  );
}

export const metadata = {
  title: "Prices | The Driving School Dublin",
  description:
    "Transparent pricing for driving lessons in Dublin. Standard lessons, EDT packages, pre-test sessions, and car hire.",
};

export default function PricesPage() {
  return (
    <div className="r-page">
      <Band lines={["Every price,", "up front"]}>
        <p>Clear hourly rates and package deals. {BOOKING_ON ? "Pick one and pay securely online." : "Pick one to ask Conor about it."}</p>
        <nav className="r-jump" aria-label="Jump to">
          <a href="#lessons">Lessons</a>
          <a href="#edt">EDT programmes</a>
          <a href="#car-hire">Car hire</a>
          <a href="#faq">FAQ</a>
        </nav>
      </Band>

      <div className="r-section r-table">
        <Group id="lessons" title="Lessons" rows={PRIMARY} />
        <Group
          id="edt"
          title="Essential Driver Training"
          intro="The 12-lesson EDT programme is mandatory for new learner drivers in Ireland. We also offer the reduced 6-lesson option for eligible drivers."
          rows={EDT_OPTIONS}
        />
        <Group
          id="car-hire"
          title="Car hire for your test"
          intro="Roadworthy, fully insured car. Three options to suit you. Mon to Fri tests, Saturday on request."
          rows={CAR_HIRE}
        />
        <p className="r-table__foot">
          Prices include VAT where applicable. Questions?{" "}
          <Link href="/contact" className="r-link">Get in touch</Link>.
        </p>
      </div>

      <div id="faq" className="r-ruled">
        <FAQ />
      </div>

      <RedClose id="close-title" lines={["Ready to", BOOKING_ON ? "book?" : "start?"]}>
        <p>{BOOKING_ON ? "Pick your lesson, choose a slot, pay securely online." : "Tell Conor what you need and when suits you."}</p>
      </RedClose>
    </div>
  );
}
