// app/about/page.tsx
import Link from "next/link";
import PhotoSlot from "@/components/lton/PhotoSlot";
import { MAIN_CTA } from "@/components/road/booking";
import Band from "@/components/road/Band";
import Horizon from "@/components/road/Horizon";
import { photo } from "@/components/lton/photos";

// Fills itself once /public/photos/conor.jpg exists (see DESIGN.md).
const CONOR_PHOTO = photo("conor.jpg");

const CENTRES = [
  {
    name: "Dún Laoghaire",
    text: "Every route, every junction, every common slip-up: he knows the lot.",
  },
  {
    name: "Tallaght",
    text: "Tested out of Tallaght too. He knows the routes, the traffic patterns, and what the examiners are watching for.",
  },
  {
    name: "The old Churchtown centre",
    text: "He also worked at the old Churchtown test centre.",
  },
];

const HIGHLIGHTS = [
  "Patient, structured instruction",
  "Manual lessons in dual-control instructor car",
  "Specialist in EDT and pre-tests",
  "Flexible scheduling across South Dublin",
];

export default function About() {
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
  };

  return (
    <div className="r-page">
      <Band lines={["Meet", "Conor"]} wide>
        <p>
          Your RSA-approved ADI, and a former driving tester at Dún Laoghaire, Tallaght and
          the old Churchtown centre. He knows the routes inside out.
        </p>
      </Band>

      {/* ── Bio ─────────────────────────────────────────────────────────── */}
      <section className="r-section r-side" aria-labelledby="bio-title">
        <div className="r-side__head">
          {CONOR_PHOTO && (
            <PhotoSlot
              className="r-portrait"
              src={CONOR_PHOTO}
              alt="Conor, RSA-approved driving instructor"
              wants="Portrait of Conor, /public/photos/conor.jpg"
            />
          )}
          <h2 id="bio-title" className="r-h2">An ex-tester in the seat beside you.</h2>
        </div>

        <div className="r-story">
          <p>
            Conor is an Approved Driving Instructor (ADI) and a former RSA driving tester.
            Having worked in test centres across Tallaght, Dún Laoghaire and the old
            Churchtown centre, he knows exactly what examiners look for on the day.
          </p>
          <p>
            He pairs professional standards with a calm, supportive teaching style. Every
            lesson builds safe driving and gets you ready to perform under test conditions.
          </p>
          <p>
            Whether you&apos;re completing your EDT programme, taking pre-test lessons or
            coming back for a refresher, each lesson is shaped around your goals and your
            confidence.
          </p>
          <ul role="list">
            {HIGHLIGHTS.map((h) => <li key={h}>{h}</li>)}
          </ul>
          <div className="r-actions">
            <Link href={MAIN_CTA.href} className="r-btn r-btn--lg">{MAIN_CTA.label}</Link>
            <Link href="/prices" className="r-btn r-btn--line r-btn--lg">View prices</Link>
          </div>
        </div>
      </section>

      {/* ── Test centres ────────────────────────────────────────────────── */}
      <section className="r-cred" aria-labelledby="centres-title">
        <div className="r-cred__say">
          <h2 id="centres-title" className="r-h2">He used to conduct the test here.</h2>
        </div>
        <Horizon />
        <dl className="r-centres">
          {CENTRES.map((c) => (
            <div key={c.name}>
              <dt>{c.name}</dt>
              <dd>{c.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </div>
  );
}
