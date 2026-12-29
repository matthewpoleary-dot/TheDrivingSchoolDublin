// components/road/booking.ts: one switch between a marketing site and online booking.
//
// Online booking is off unless NEXT_PUBLIC_ONLINE_BOOKING is "on" when the site is built.
// Off: no page mentions booking, every button leads to a way of contacting Conor, and
// middleware.ts closes the booking and admin routes.
import { SERVICES, type ServiceSlug } from "@/lib/pricing";

export const BOOKING_ON = process.env.NEXT_PUBLIC_ONLINE_BOOKING === "on";

/** The main button, wherever it appears. */
export const MAIN_CTA = BOOKING_ON
  ? { href: "/book", label: "Book a lesson" }
  : { href: "/contact", label: "Get in touch" };

const ASK_ABOUT: Record<ServiceSlug, string> = {
  standard: "a standard lesson",
  "pre-test": "a pre-test lesson",
  refresher: "a refresher lesson",
  "edt-6": "the 6 reduced EDT lessons",
  "edt-bundle": "the 12 EDT lessons",
  "edt-split": "the 12 EDT lessons in two payments",
  "car-hire": "car hire for my test",
  "car-hire-centre": "car hire at the test centre",
  "car-hire-local": "car hire for my test with pickup and drop-off",
  "car-hire-lesson": "car hire for my test with a pre-test lesson",
};

export const whatsApp = (message: string) => `https://wa.me/353860235666?text=${encodeURIComponent(message)}`;

/** Where choosing a service leads: the booking flow, or a WhatsApp message naming it. */
export const serviceHref = (slug: ServiceSlug) =>
  BOOKING_ON ? `/book?service=${slug}` : whatsApp(`Hi Conor, I'd like to ask about ${ASK_ABOUT[slug]}.`);

/** EDT in two payments, in cents. While booking is off this is the price the school already
    advertises: lessons 1 to 6 at the reduced rate, then the rest of the bundle. */
const split = SERVICES["edt-split"].pricePence;
const first = SERVICES["edt-6"].pricePence;
export const EDT_PAYMENTS: [number, number] = BOOKING_ON ? [split, split] : [first, SERVICES["edt-bundle"].pricePence - first];
