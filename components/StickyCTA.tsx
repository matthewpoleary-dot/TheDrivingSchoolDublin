"use client";
// components/StickyCTA.tsx: bottom action bar on phones, slides up once the first screen is passed
import { useState, useEffect } from "react";
import Link from "next/link";
import { Chat, Mail, Phone } from "@/components/lton/Icons";
import { BOOKING_ON, whatsApp } from "@/components/road/booking";

const WHATSAPP_HREF = whatsApp("Hi! I'd like to arrange a driving lesson.");

export default function StickyCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="r-bar bar-enter" style={{ willChange: "transform" }}>
      {BOOKING_ON ? (
        <>
          <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="r-bar__side">
            <Chat size={20} />WhatsApp
          </a>
          <Link href="/book" className="r-btn">Book a lesson</Link>
        </>
      ) : (
        <>
          <a href="tel:+353860235666" className="r-bar__side"><Phone size={20} />Call</a>
          <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="r-btn">WhatsApp</a>
        </>
      )}
      <Link href="/contact" className="r-bar__side">
        <Mail size={20} />Contact
      </Link>
    </div>
  );
}
