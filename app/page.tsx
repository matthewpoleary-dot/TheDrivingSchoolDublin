// app/page.tsx
import Link from "next/link";
import StickyCTA from "@/components/StickyCTA";
import ReviewCarousel from "@/components/ReviewCarousel";
import RotatingWord from "@/components/RotatingWord";
import FlipPlate from "@/components/lton/FlipPlate";
import { Star } from "@/components/lton/Icons";
import Horizon from "@/components/road/Horizon";
import LaneArrow from "@/components/road/LaneArrow";
import Painted from "@/components/road/Painted";
import PriceTable from "@/components/road/PriceTable";
import ServiceLink from "@/components/road/ServiceLink";
import { BOOKING_ON, MAIN_CTA } from "@/components/road/booking";
import { SERVICES, formatPrice, type ServiceSlug } from "@/lib/pricing";

export const metadata = {
  title: "Driving Lessons Dublin | RSA-Approved ADI | The Driving School Dublin",
  description:
    "Professional driving lessons across Dublin. RSA-approved ADI, manual & automatic, EDT packages, pre-test sessions. Flexible scheduling. Get in touch today.",
};

const GOOGLE_REVIEWS_URL = "https://share.google/Gz174ck7VeSpDSx5L";

const LANE: { slug?: ServiceSlug; name: string; detail: string; price: string }[] = [
  { slug: "edt-bundle", name: "All 12 EDT lessons", detail: BOOKING_ON ? "Paid once, booked as you go" : "One payment for all of EDT", price: formatPrice(SERVICES["edt-bundle"].pricePence) },
  { slug: "pre-test", name: "Pre-test lesson", detail: "Mock test route", price: formatPrice(SERVICES["pre-test"].pricePence) },
  { slug: "standard", name: "One lesson", detail: "60 minutes", price: formatPrice(SERVICES.standard.pricePence) },
  { name: "Car for your test", detail: "Three options", price: formatPrice(SERVICES["car-hire-centre"].pricePence) },
];

const STEPS = BOOKING_ON ? [
  { title: "Pick your lesson", desc: "A standard hour, all of EDT, a pre-test lesson, or a car for test day." },
  { title: "Pick a time", desc: "Every open slot is on the live calendar. Choose the one that suits you." },
  { title: "Pay and you're booked", desc: "Pay securely online and your confirmation arrives by email." },
] : [
  { title: "Pick your lesson", desc: "A standard hour, all of EDT, a pre-test lesson, or a car for test day." },
  { title: "Message Conor", desc: "WhatsApp is quickest. You can also call, email or use the contact form." },
  { title: "Agree a time", desc: "Tell Conor when suits you and settle on a day and time together." },
];

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "The Driving School Dublin",
    url: "https://thedrivingschooldublin.com",
    telephone: "+353860235666",
    email: "thedrivingschooldublin@gmail.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dublin",
      addressCountry: "IE",
    },
    areaServed: { "@type": "City", name: "Dublin" },
    priceRange: "€€",
    openingHours: "Mo-Sa 08:00-18:00",
  };

  return (
    <div className="r-page">
      {/* ── The road: who he is on the left, the lessons in the red lane ── */}
      <section className="r-hero" aria-labelledby="hero-title">
        <div className="r-hero__lane">
          <Painted as="h1" id="hero-title" lines={["Taught by", "a former", "tester"]} />
          <div className="r-hero__say">
            <p>
              <strong>Conor worked as an RSA driving tester</strong> at Dún Laoghaire, Tallaght
              and the old Churchtown centre. Now he&apos;s your instructor.
            </p>
            <p className="r-hero__pass">
              <span className="sr-only">Pass your test confidently, calmly, stress-free.</span>
              <span aria-hidden="true">
                Pass your test <RotatingWord words={["confidently.", "calmly.", "stress-free."]} intervalMs={2600} />
              </span>
            </p>
            <a className="r-rating" href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer">
              5.0
              <span className="r-stars" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((i) => <Star key={i} size={19} />)}
              </span>
              <span className="r-rating__src">64 Google reviews</span>
            </a>
          </div>
        </div>

        <div className="r-hero__book">
          <Painted as="h2" lines={[BOOKING_ON ? "Book" : "Lessons"]} />
          <ul role="list">
            {LANE.map((l) => {
              const inside = (
                <>
                  <LaneArrow turn={!l.slug} />
                  <span className="r-hero__name">{l.name}<small>{l.detail}</small></span>
                  <span className="r-hero__price">{!l.slug && <small>from </small>}{l.price}</span>
                </>
              );
              return (
                <li key={l.name}>
                  {l.slug ? <ServiceLink slug={l.slug}>{inside}</ServiceLink> : <Link href="/prices#car-hire">{inside}</Link>}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ── Prices ─────────────────────────────────────────────────────────── */}
      <section id="pricing" className="r-section" aria-labelledby="pricing-title">
        <div className="r-section__head">
          <h2 id="pricing-title" className="r-h2">Every lesson, every price.</h2>
          <p>{BOOKING_ON ? "Choose one to see open times" : "Choose one to ask Conor about it on WhatsApp"}, Monday to Saturday, 8am to 6pm. No hidden fees.</p>
        </div>
        <PriceTable />
      </section>

      {/* ── Test centres ───────────────────────────────────────────────────── */}
      <section className="r-cred" aria-labelledby="cred-title">
        <div className="r-cred__say">
          <h2 id="cred-title" className="r-h2">He used to conduct the test here.</h2>
          <p>
            Now he&apos;s an RSA-approved instructor, and he prepares you for it.{" "}
            <Link href="/about" className="r-link">More about Conor</Link>
          </p>
        </div>
        <Horizon />
      </section>

      {/* ── Process ────────────────────────────────────────────────────────── */}
      <section id="process" className="r-steps" aria-labelledby="process-title">
        <h2 id="process-title" className="r-h2">{BOOKING_ON ? "Booked in three steps." : "Three steps to your first lesson."}</h2>
        <ol role="list">
          {STEPS.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ── Reviews ────────────────────────────────────────────────────────── */}
      <section id="reviews" className="r-section r-said" aria-labelledby="reviews-title">
        <div>
          <span className="r-stars" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((i) => <Star key={i} size={30} />)}
          </span>
          <h2 id="reviews-title" className="r-h3">Rated 5.0 from 64 Google reviews</h2>
        </div>
        <ReviewCarousel />
      </section>

      {/* ── L to N ─────────────────────────────────────────────────────────── */}
      <section className="r-close" aria-labelledby="close-title">
        <FlipPlate />
        <div>
          <Painted as="h2" id="close-title" lines={["Next plate: N"]} />
          <p>{BOOKING_ON ? "Pick a time on the live calendar and pay online." : "Message, call or email Conor to get started."}</p>
          <Link href={MAIN_CTA.href} className="r-btn r-btn--lg">{MAIN_CTA.label}</Link>
        </div>
      </section>

      {/* Sticky mobile bottom bar */}
      <StickyCTA />

      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </div>
  );
}
