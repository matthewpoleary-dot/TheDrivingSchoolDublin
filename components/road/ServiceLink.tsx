// components/road/ServiceLink.tsx: a price you can press. Opens booking, or WhatsApp while booking is off
import Link from "next/link";
import type { ServiceSlug } from "@/lib/pricing";
import { BOOKING_ON, serviceHref } from "./booking";

export default function ServiceLink({ slug, className, children }: { slug: ServiceSlug; className?: string; children: React.ReactNode }) {
  const href = serviceHref(slug);
  if (BOOKING_ON) return <Link href={href} className={className}>{children}</Link>;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only">Ask on WhatsApp</span>
    </a>
  );
}
