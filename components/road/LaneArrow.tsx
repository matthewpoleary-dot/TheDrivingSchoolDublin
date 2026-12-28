// components/road/LaneArrow.tsx: the arrows painted in a traffic lane. Straight on goes
// into the booking flow; turning off goes to a page with more to choose from first.
export default function LaneArrow({ turn = false, className = "" }: { turn?: boolean; className?: string }) {
  return (
    <svg className={`r-arrow ${className}`} viewBox="0 0 40 64" aria-hidden="true">
      <path
        fill="currentColor"
        d={turn
          ? "M40 19 23 4v9h-9A12 12 0 0 0 2 25v39h12V29a4 4 0 0 1 4-4h5v9z"
          : "M20 0 38 27H26v37H14V27H2z"}
      />
    </svg>
  );
}
