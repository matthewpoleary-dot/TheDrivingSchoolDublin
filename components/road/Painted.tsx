// components/road/Painted.tsx: words painted on the road. Road letters are laid tall so they
// read right from a driver's seat, so the type is stretched upwards. Lines are fixed by hand:
// the stretch is a transform, and the box height is worked out from the number of lines.
type Props = {
  as?: "h1" | "h2" | "p";
  id?: string;
  lines: string[];
  className?: string;
};

export default function Painted({ as: Tag = "p", id, lines, className = "" }: Props) {
  return (
    <Tag id={id} className={`r-paint ${className}`} style={{ "--lines": lines.length } as React.CSSProperties}>
      <span className="r-paint__in">
        {lines.map((l, i) => (
          <span key={l} className="r-paint__line">{l}{i < lines.length - 1 ? " " : ""}</span>
        ))}
      </span>
    </Tag>
  );
}
