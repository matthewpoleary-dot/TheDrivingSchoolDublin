"use client";
// app/book/[token]/page.tsx: EDT package holder session booking
import { use, useState, useEffect } from "react";
import Link from "next/link";
import BookingCalendar, { type Slot } from "@/components/BookingCalendar";
import FlipPlate from "@/components/lton/FlipPlate";
import { EDT_SLOT_SERVICE_TYPE } from "@/lib/services";
import { niceDate, niceSlot } from "@/components/road/when";

type PackageData = {
  id: string;
  customer_name: string;
  customer_email: string;
  lessons_total: number;
  lessons_used: number;
  remaining: number;
  expires_at: string;
  expired: boolean;
  active_sessions: number;
  package_type?: string;
  second_instalment_paid?: boolean;
};

type Props = { params: Promise<{ token: string }> };

export default function EdtBookingPage({ params }: Props) {
  const { token } = use(params);

  const [pkg, setPkg] = useState<PackageData | null>(null);
  const [loadingPkg, setLoadingPkg] = useState(true);
  const [pkgError, setPkgError] = useState("");

  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null);
  const [booking, setBooking] = useState(false);
  const [bookError, setBookError] = useState("");
  const [booked, setBooked] = useState(false);
  const [bookedSlot, setBookedSlot] = useState<Slot | null>(null);
  const [payingSecond, setPayingSecond] = useState(false);
  const [secondError, setSecondError] = useState("");

  useEffect(() => {
    fetch(`/api/edt/${token}`)
      .then((r) => r.json())
      .then((data: PackageData & { error?: string }) => {
        if (data.error) setPkgError(data.error);
        else setPkg(data);
      })
      .catch(() => setPkgError("Failed to load package. Please try again."))
      .finally(() => setLoadingPkg(false));
  }, [token]);

  async function handleBook() {
    if (!selectedSlot) return;
    setBooking(true);
    setBookError("");

    try {
      const res = await fetch(`/api/edt/${token}/book`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slot_id: selectedSlot.id }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok || !data.ok) {
        throw new Error(data.error ?? "Booking failed");
      }

      setBookedSlot(selectedSlot);
      setBooked(true);
    } catch (e: unknown) {
      setBookError(e instanceof Error ? e.message : "Booking failed. Please try again.");
    } finally {
      setBooking(false);
    }
  }


  if (loadingPkg) {
    return (
      <div className="r-page r-result" data-centre role="status">
        <p className="r-body">Loading your package…</p>
      </div>
    );
  }

  if (pkgError || !pkg) {
    return (
      <div className="r-page r-result">
        <h1 className="r-h2">We can&apos;t open this link.</h1>
        <p className="r-notice r-notice--error" role="alert">{pkgError || "Package not found."}</p>
        <p style={{ marginTop: 18 }}>
          <Link href="/contact" className="r-link">Contact us for help</Link>
        </p>
      </div>
    );
  }

  if (pkg.expired) {
    return (
      <section className="r-page r-result">
        <div className="r-result__mark r-result__mark--warn" aria-hidden="true">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="11" stroke="currentColor" strokeWidth="3.5" />
            <path d="M16 10v7l4 3" stroke="currentColor" strokeWidth="3.5" />
          </svg>
        </div>
        <h1 className="r-h2">Package Expired</h1>
        <p className="r-lede">
          Hi {pkg.customer_name}, your {pkg.lessons_total}-lesson package expired on {niceDate(pkg.expires_at)}.
        </p>
        <p className="r-body" style={{ marginTop: 12 }}>
          You used {pkg.lessons_used} of {pkg.lessons_total} lessons.{" "}
          <Link href="/contact" className="r-link">Contact us</Link> to discuss an extension.
        </p>
      </section>
    );
  }

  const needsSecondInstalment =
    pkg.package_type === "split" &&
    pkg.lessons_used >= pkg.lessons_total &&
    !pkg.second_instalment_paid;

  async function handlePaySecondInstalment() {
    setPayingSecond(true);
    setSecondError("");
    try {
      const res = await fetch(`/api/edt/${token}/second-instalment`, { method: "POST" });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) throw new Error(data.error ?? "Failed to start payment");
      window.location.href = data.url;
    } catch (e: unknown) {
      setSecondError(e instanceof Error ? e.message : "Something went wrong. Please try again.");
      setPayingSecond(false);
    }
  }

  if (pkg.remaining === 0 && !needsSecondInstalment) {
    return (
      <section className="r-page r-result" data-centre>
        <FlipPlate />
        <h1 className="r-h2">All lessons booked</h1>
        <p className="r-lede">
          Hi {pkg.customer_name}, you&apos;ve booked all {pkg.lessons_total} of your EDT lessons.
        </p>
        <div className="r-result__actions">
          <Link href="/contact" className="r-btn r-btn--lg">Book additional lessons</Link>
        </div>
      </section>
    );
  }

  if (needsSecondInstalment) {
    return (
      <section className="r-page r-result" data-centre>
        <h1 className="r-h2">Ready for lessons 7 to 12?</h1>
        <p className="r-lede">
          Hi {pkg.customer_name}, you&apos;ve booked your first 6 EDT lessons.
          Pay the second instalment to unlock lessons 7 to 12.
        </p>
        <div className="r-result__actions">
          <button
            onClick={handlePaySecondInstalment}
            disabled={payingSecond}
            className="r-btn r-btn--lg"
          >
            {payingSecond ? "Redirecting to payment…" : "Pay for lessons 7 to 12"}
          </button>
        </div>
        {secondError && (
          <p className="r-notice r-notice--error" role="alert" style={{ marginTop: 16 }}>{secondError}</p>
        )}
      </section>
    );
  }

  if (booked && bookedSlot) {
    return (
      <section className="r-page r-result">
        <div className="r-result__mark r-result__mark--ok" aria-hidden="true">
          <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
            <path d="M6 18l7.5 7L28 9" stroke="currentColor" strokeWidth="4.5" />
          </svg>
        </div>
        <h1 className="r-h2">Session booked!</h1>
        <dl className="r-facts">
          <div>
            <dt>When</dt>
            <dd>{niceSlot(bookedSlot)}</dd>
          </div>
          <div><dt>Confirmation sent to</dt><dd>{pkg.customer_email}</dd></div>
          <div><dt>Lessons remaining</dt><dd>{pkg.remaining - 1} of {pkg.lessons_total}</dd></div>
        </dl>
        <div className="r-result__actions">
          <button
            onClick={() => {
              setBooked(false);
              setSelectedSlot(null);
              // Refresh package data
              setLoadingPkg(true);
              fetch(`/api/edt/${token}`)
                .then((r) => r.json())
                .then((data: PackageData) => setPkg(data))
                .finally(() => setLoadingPkg(false));
            }}
            className="r-btn r-btn--line r-btn--lg"
          >
            Book another session
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="r-page r-flow">
      <h1 className="r-h2">Book your next EDT session.</h1>
      <p className="r-lede">Hi {pkg.customer_name}, pick an available slot below.</p>

      {/* Package status: one centre-line dash per lesson, painted in once it's booked */}
      <div className="r-tally" aria-hidden="true">
        {Array.from({ length: pkg.lessons_total }, (_, i) => (
          <i key={i} data-done={i < pkg.lessons_used} />
        ))}
      </div>
      <div className="r-counters">
        <div className="is-key">
          <strong>{pkg.remaining}</strong>
          <span>lessons remaining</span>
        </div>
        <div>
          <strong>{pkg.lessons_used}</strong>
          <span>booked</span>
        </div>
        <div>
          <strong>{pkg.lessons_total}</strong>
          <span>total</span>
        </div>
        <div className="r-counters__wide">
          <span>package expires</span>
          <strong>{niceDate(pkg.expires_at)}</strong>
        </div>
      </div>

      {pkg.active_sessions >= 2 && (
        <div className="r-notice" role="status">
          <span>
            You already have {pkg.active_sessions} upcoming session{pkg.active_sessions > 1 ? "s" : ""} scheduled.
            Please attend a session before booking more.
          </span>
        </div>
      )}

      {pkg.active_sessions < 2 && (
        <div className="r-panel">
          <BookingCalendar serviceType={EDT_SLOT_SERVICE_TYPE} onSlotSelected={setSelectedSlot} />
        </div>
      )}

      {selectedSlot && pkg.active_sessions < 2 && (
        <div className="r-selected">
          <div>
            <p>Selected</p>
            <p>
              {niceSlot(selectedSlot)}
            </p>
          </div>
          <button
            onClick={handleBook}
            disabled={booking}
            className="r-btn"
          >
            {booking ? "Booking…" : "Confirm session"}
          </button>
        </div>
      )}

      {bookError && (
        <div className="r-notice r-notice--error" role="alert" style={{ marginTop: 16 }}>
          {bookError}
        </div>
      )}
    </section>
  );
}
