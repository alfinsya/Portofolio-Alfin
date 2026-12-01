import type { ReactNode } from "react";

type SectionHeadingProps = {
  number: string;
  label: string;
  lines: ReactNode[];
  note?: string;
};

export function SectionHeading({
  number,
  label,
  lines,
  note,
}: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <div className="section-label mono">
        <span>{number} /</span>
        {label}
      </div>
      <h2 data-mask>
        {lines.map((line, index) => (
          <span className="mask-line" key={index}>
            <span>{line}</span>
          </span>
        ))}
      </h2>
      {note && <span className="section-note mono">{note}</span>}
    </div>
  );
}
