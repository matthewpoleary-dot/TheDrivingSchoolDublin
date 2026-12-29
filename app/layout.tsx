// app/layout.tsx
import "./globals.css";
import "./lton.css";
import "./road.css";
import Link from "next/link";
import { Bricolage_Grotesque, Geist, Overpass } from "next/font/google";
import MorphingNav from "@/components/MorphingNav";
import { BOOKING_ON } from "@/components/road/booking";

// The site: drawn from the lettering on road signs.
const road = Overpass({
  subsets: ["latin"],
  variable: "--font-road",
  display: "swap",
});

// Display: a confident grotesque with optical sizes, close in spirit to the heavy logo.
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  variable: "--font-display",
  display: "swap",
});

// Text: a quiet, very legible sans for body copy, forms and the admin tool.
const text = Geist({
  subsets: ["latin"],
  variable: "--font-text",
  display: "swap",
});

export const metadata = {
  title: "The Driving School Dublin",
  description:
    "Professional driving lessons in Dublin. RSA-approved ADI, manual & automatic, EDT packages, pre-test sessions. Flexible scheduling. Get in touch today.",
  openGraph: {
    title: "The Driving School Dublin | Professional Driving Lessons",
    description:
      "RSA-approved ADI providing professional driving lessons across Dublin. Manual & automatic, EDT packages, pre-test sessions.",
    url: "https://thedrivingschooldublin.com",
    siteName: "The Driving School Dublin",
    locale: "en_IE",
    type: "website",
  },
};

const FOOTER_COLUMNS = [
  {
    label: "Lessons",
    links: [
      { label: "Prices", href: "/prices" },
      ...(BOOKING_ON ? [{ label: "Book a lesson", href: "/book" }] : []),
      { label: "Reviews", href: "/#reviews" },
    ],
  },
  {
    label: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    label: "Contact",
    links: [
      { label: "+353 86 0235 666", href: "tel:+353860235666" },
      { label: "Email", href: "mailto:thedrivingschooldublin@gmail.com" },
      { label: "WhatsApp", href: "https://wa.me/353860235666" },
    ],
  },
  {
    label: "Hours",
    links: [{ label: "Mon to Sat, 8am to 6pm", href: "/contact" }],
  },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${road.variable} ${display.variable} ${text.variable}`}>
      <body className="min-h-screen antialiased">

        {/* ── Morphing nav ─────────────────────────────────────────────────── */}
        <MorphingNav />

        {/* ── Main content ─────────────────────────────────────────────────── */}
        <main className="l-main">
          {children}
        </main>

        {/* ── Footer ───────────────────────────────────────────────────────── */}
        <footer className="r-footer">
          <div className="r-footer__inner">
            <div className="r-footer__brand">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/Logo.jpg" alt="The Driving School Dublin" width={148} height={148} />
              <p>
                RSA-approved ADI. Manual and automatic lessons across Dublin.
                EDT programmes, pre-test sessions and car hire.
              </p>
            </div>

            {FOOTER_COLUMNS.map((col) => (
              <div key={col.label} className="r-footer__col">
                <h2>{col.label}</h2>
                <ul role="list">
                  {col.links.map((l) => (
                    <li key={l.href + l.label}>
                      <Link href={l.href}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <p className="r-footer__base">
              © {new Date().getFullYear()} The Driving School Dublin. RSA-approved Approved Driving Instructor, Dublin, Ireland.
            </p>
          </div>
        </footer>

      </body>
    </html>
  );
}
