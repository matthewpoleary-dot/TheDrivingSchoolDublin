// components/road/Band.tsx: the strip of road a page opens on, with its title painted across it.
// `wide` sets a short title on one full-width line on a computer
import Painted from "./Painted";

export default function Band({ lines, wide, children }: { lines: string[]; wide?: boolean; children?: React.ReactNode }) {
  return (
    <header className={wide ? "r-band r-band--wide" : "r-band"}>
      <div className="r-band__in">
        <Painted as="h1" lines={lines} />
        {children && <div className="r-band__say">{children}</div>}
      </div>
    </header>
  );
}
