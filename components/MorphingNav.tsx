"use client";
// components/MorphingNav.tsx: a flat full-width bar that becomes a floating sign plate on scroll.
// Where a page opens on the road, it starts transparent. Phones get a menu button.
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MAIN_CTA } from "@/components/road/booking";
import Wordmark from "@/components/road/Wordmark";

const SCROLL_THRESHOLD = 8;

// Pages that open on a strip of road, which the bar sits on until you scroll
const BANDED = ["/prices", "/about", "/reviews", "/contact"];

const LINKS = [
  { href: "/prices", label: "Prices" },
  { href: "/#process", label: "How it works" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/about", label: "About Conor" },
  { href: "/contact", label: "Contact" },
];

export default function MorphingNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        setScrolled(window.scrollY > SCROLL_THRESHOLD);
        frame = 0;
      });
    };
    // Initialize correctly on mount (in case we land mid-page)
    setScrolled(window.scrollY > SCROLL_THRESHOLD);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  // Escape or a tap outside closes the menu
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <header ref={header} className="r-nav" data-scrolled={scrolled} data-open={open} data-on-road={pathname === "/" ? "home" : BANDED.includes(pathname) ? "band" : undefined}>
      <nav className="r-nav__shell" aria-label="Main">
        <Link href="/" className="r-nav__home" aria-label="The Driving School Dublin, Home">
          <Wordmark />
        </Link>

        <div className="r-nav__links" id="site-menu">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="r-nav__link" onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
        </div>

        {!pathname.startsWith(MAIN_CTA.href) && <Link href={MAIN_CTA.href} className="r-btn r-nav__book">{MAIN_CTA.label}</Link>}
        <button
          ref={toggle}
          type="button"
          className="r-nav__toggle"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>
    </header>
  );
}
