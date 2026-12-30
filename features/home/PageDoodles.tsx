import React, { useEffect, useState } from 'react';
import './pageDoodles.css';

// Faint pen doodles behind the home page, desktop only:
// - a long pen line down the left margin that ends in an arrow at the envelope,
// - a line down the right margin with a small sketch at each section,
// - two little doodles beside each section heading.
// They are still pictures. Where the browser supports scroll timelines, the whole
// layer drifts a little slower than the page (see pageDoodles.css).

const SECTIONS = ['skills', 'experience', 'work-with-me', 'projects', 'certifications', 'contact'];
const CANVAS_WIDTH = 1440;
const INK = '#1E2340';
const GREEN = '#11875A';

type Point = [number, number];

interface Layout {
  /** Left edge of a 1440px-wide drawing area centred on the page. */
  offsetX: number;
  height: number;
  /** Top of each section heading, in the same order as SECTIONS. */
  headings: number[];
  /** Where the left pen line ends: the envelope's left edge. */
  envelope: Point | null;
}

// A smooth curve through the points (Catmull-Rom turned into cubic Béziers).
const smoothPath = (points: Point[]) => {
  let d = `M${points[0][0]} ${points[0][1]}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const c1: Point = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Point = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C ${c1[0].toFixed(1)} ${c1[1].toFixed(1)}, ${c2[0].toFixed(1)} ${c2[1].toFixed(1)}, ${p2[0]} ${p2[1]}`;
  }
  return d;
};

// Two even strokes back from the line's end, turned the way the line arrives.
// Added to the same path as the line, so the head always sits exactly on its end.
const arrowHead = (tip: Point, from: Point, length = 11, spread = 0.5) => {
  const angle = Math.atan2(tip[1] - from[1], tip[0] - from[0]);
  const side = (turn: number) =>
    `${(tip[0] - length * Math.cos(angle + turn)).toFixed(1)} ${(tip[1] - length * Math.sin(angle + turn)).toFixed(1)}`;
  return ` M${side(spread)} L${tip[0]} ${tip[1]} L${side(-spread)}`;
};

const LeftPenLine: React.FC<{ headings: number[]; envelope: Point }> = ({ headings, envelope }) => {
  const margins = [70, 40, 62, 44, 64, 52];
  const points: Point[] = [[64, 500]];
  headings.slice(0, -1).forEach((top, i) => {
    points.push([i % 2 === 0 ? 48 : 58, top - 120]);
    points.push([margins[i % margins.length], top + 20]);
  });
  const [ex, ey] = envelope;
  points.push([60, ey]);
  // The last curve arrives at the envelope from this control point, so the arrowhead follows it.
  const arrive: Point = [ex - 44, ey + 14];
  // A long sweep when the envelope is far from the margin (English, German);
  // a short bend when it sits close to it (Arabic, where the layout is mirrored).
  const ending =
    ex > 320
      ? `C 70 ${ey + 40}, ${ex * 0.4} ${ey + 52}, ${ex * 0.68} ${ey + 46} S ${arrive[0]} ${arrive[1]}, ${ex} ${ey}`
      : `C 60 ${ey + 34}, ${arrive[0]} ${arrive[1]}, ${ex} ${ey}`;
  const d = `${smoothPath(points)} ${ending}${arrowHead([ex, ey], arrive)}`;

  return (
    <g stroke={GREEN} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" opacity="0.35">
      <path d={d} />
      {headings.slice(0, -1).map((top, i) => (
        <circle key={top} cx={margins[i % margins.length]} cy={top + 20} r="4" fill={GREEN} stroke="none" />
      ))}
    </g>
  );
};

// One sketch per section on the right margin: code, folder, plug, photo, page, envelope.
const sketchPaths = (x: number, y: number) => [
  `M${x - 8} ${y - 10} l-9 10 l9 10 M${x + 8} ${y - 10} l9 10 l-9 10 M${x + 3} ${y - 13} l-6 26`,
  `M${x - 16} ${y - 10} h10 l3 4 h19 v18 h-32 z M${x - 16} ${y - 2} h32`,
  `M${x - 9} ${y - 14} v-6 M${x + 9} ${y - 14} v-6 M${x - 15} ${y - 14} h30 v8 a15 15 0 0 1 -30 0 z M${x} ${y + 9} v8`,
  `M${x - 14} ${y - 12} h28 v22 h-28 z M${x - 10} ${y + 4} l7 -8 l6 6 l4 -4 l7 6`,
  `M${x - 11} ${y - 14} h22 v28 h-22 z M${x - 6} ${y - 6} h12 M${x - 6} ${y} h12 M${x - 6} ${y + 6} h8`,
  `M${x - 17} ${y - 11} h34 v22 h-34 z M${x - 17} ${y - 11} l17 13 l17 -13`,
];

const RightMarginLine: React.FC<{ headings: number[] }> = ({ headings }) => {
  const x = 1376;
  const marks = headings.map((top) => top + 70);
  const segment = (from: number, to: number) =>
    `M${x} ${from} C ${x - 10} ${from + (to - from) * 0.33}, ${x + 10} ${from + (to - from) * 0.66}, ${x} ${to}`;

  return (
    <g className="doodles-right" stroke={INK} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d={segment(marks[0] - 200, marks[0] - 24)} />
      {marks.slice(0, -1).map((y, i) => (
        <path key={y} d={segment(y + 26, marks[i + 1] - 26)} />
      ))}
      {marks.map((y, i) => (
        <path key={`sketch-${y}`} d={sketchPaths(x, y)[i % SECTIONS.length]} />
      ))}
    </g>
  );
};

const headingDoodle = (kind: number, x: number, y: number) => {
  switch (kind % 5) {
    case 0:
      return (
        <g>
          <circle cx={x} cy={y} r="9" />
          <circle cx={x + 30} cy={y - 8} r="5" />
          <circle cx={x + 52} cy={y + 4} r="3" />
          <path
            d={`M${x + 9} ${y - 2} L${x + 25} ${y - 7} M${x + 35} ${y - 6} L${x + 49} ${y + 3}`}
            strokeDasharray="2 3"
          />
        </g>
      );
    case 1:
      return <path d={`M${x} ${y} c 8 -8, 14 8, 22 0 s 14 8, 22 0 s 14 8, 22 0`} />;
    case 2:
      return (
        <path
          d={`M${x} ${y} C ${x + 20} ${y - 18}, ${x + 44} ${y - 14}, ${x + 58} ${y + 2} M${x + 50} ${y - 2} l8 4 l-1 -9`}
        />
      );
    case 3:
      return (
        <path
          d={`M${x} ${y} h26 v18 h-26 z M${x + 4} ${y + 6} h12 M${x + 4} ${y + 11} h16`}
          strokeDasharray="3 2.5"
        />
      );
    default:
      return (
        <g fill={INK} stroke="none">
          {[0, 1, 2, 3, 4].map((i) => (
            <circle key={i} cx={x + i * 9} cy={y + (i % 2) * 3} r="1.3" />
          ))}
        </g>
      );
  }
};

const HeadingDoodles: React.FC<{ headings: number[] }> = ({ headings }) => (
  <g className="doodles-headings" stroke={INK} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
    {headings.map((top, i) => (
      <React.Fragment key={top}>
        {headingDoodle(i, i % 2 === 0 ? 300 : 1080, top + 18)}
        {headingDoodle(i + 2, i % 2 === 0 ? 1090 : 290, top + 30)}
      </React.Fragment>
    ))}
  </g>
);

// Reads where the section headings and the envelope ended up, so the doodles line up with them.
const useDoodleLayout = (container: React.RefObject<HTMLElement | null>) => {
  const [layout, setLayout] = useState<Layout | null>(null);

  // useEffect, not useLayoutEffect: the page's ref is only attached once its children have mounted.
  useEffect(() => {
    const element = container.current;
    if (!element) return;

    const measure = () => {
      const box = element.getBoundingClientRect();
      const offsetX = (box.width - CANVAS_WIDTH) / 2;
      const headings = SECTIONS.map((id) => {
        const heading = element.querySelector(`#${id} .section-title`);
        return heading ? Math.round(heading.getBoundingClientRect().top - box.top) : 0;
      });
      const envelope = element.querySelector('.contact-envelope')?.getBoundingClientRect();
      setLayout({
        offsetX,
        height: Math.round(box.height),
        headings,
        envelope: envelope
          ? [
              Math.round(envelope.left - box.left - offsetX - 8),
              Math.round(envelope.top - box.top + envelope.height * 0.58),
            ]
          : null,
      });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [container]);

  return layout;
};

export const PageDoodles: React.FC<{ container: React.RefObject<HTMLElement | null> }> = ({ container }) => {
  const layout = useDoodleLayout(container);
  if (!layout || layout.headings.some((top) => top === 0)) return null;

  return (
    <div className="page-doodles" aria-hidden="true">
      <svg
        width={CANVAS_WIDTH}
        height={layout.height}
        viewBox={`0 0 ${CANVAS_WIDTH} ${layout.height}`}
        fill="none"
        style={{ left: layout.offsetX }}
      >
        {layout.envelope && <LeftPenLine headings={layout.headings} envelope={layout.envelope} />}
        <RightMarginLine headings={layout.headings} />
        <HeadingDoodles headings={layout.headings} />
      </svg>
    </div>
  );
};

export default PageDoodles;
