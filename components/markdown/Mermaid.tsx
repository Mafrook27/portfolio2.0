import React, { useEffect, useRef, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { CodeBlock } from './CodeBlock';
import { ZoomView } from './ZoomView';

let renderCounter = 0;

// The site's light colours, so a diagram looks like part of the page.
const themeVariables = {
  background: '#fffcf6',
  fontFamily: 'Sora, system-ui, sans-serif',
  fontSize: '14px',
  primaryColor: '#e4f3ec',
  primaryBorderColor: '#11875a',
  primaryTextColor: '#1e2340',
  secondaryColor: '#fbe4ec',
  secondaryBorderColor: '#db4b7f',
  secondaryTextColor: '#1e2340',
  tertiaryColor: '#f3eee9',
  tertiaryBorderColor: '#c9c2b8',
  tertiaryTextColor: '#1e2340',
  lineColor: '#5b6178',
  textColor: '#1e2340',
  noteBkgColor: '#f6de9e',
  noteBorderColor: '#d9b85a',
  noteTextColor: '#1e2340',
  clusterBkg: '#f3eee9',
  clusterBorder: '#c9c2b8',
  edgeLabelBackground: '#fffcf6',
  actorBkg: '#e4f3ec',
  actorBorder: '#11875a',
  signalColor: '#1e2340',
  labelBoxBkgColor: '#e4f3ec',
};

const naturalWidth = (svg: string) => {
  const viewBox = /viewBox="[\d.\s-]*?\s([\d.]+)\s[\d.]+"/.exec(svg);
  return viewBox ? Number(viewBox[1]) : 0;
};

// Renders a ```mermaid fenced block as an SVG diagram. The mermaid library
// (~large) is imported lazily so it never weighs down the initial bundle.
// A diagram too wide to read in the post gets an "Open bigger" button.
export const Mermaid: React.FC<{ chart: string }> = ({ chart }) => {
  const [svg, setSvg] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const [tooSmall, setTooSmall] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    setFailed(false);
    setSvg(null);

    import('mermaid')
      .then(async ({ default: mermaid }) => {
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'strict',
          theme: 'base',
          themeVariables,
          suppressErrorRendering: true,
          fontFamily: themeVariables.fontFamily,
        });
        // A broken diagram shows as its text, never as mermaid's error picture.
        if (!(await mermaid.parse(chart, { suppressErrors: true }))) throw new Error('bad diagram');
        const { svg: rendered } = await mermaid.render(`mermaid-${renderCounter++}`, chart);
        if (active) setSvg(rendered);
      })
      .catch(() => {
        if (active) setFailed(true);
      });

    return () => {
      active = false;
    };
  }, [chart]);

  useEffect(() => {
    const box = boxRef.current;
    if (!svg || !box) return;
    const width = naturalWidth(svg);
    const check = () => setTooSmall(width > 0 && width > box.clientWidth * 1.2);
    check();
    const observer = new ResizeObserver(check);
    observer.observe(box);
    return () => observer.disconnect();
  }, [svg]);

  if (failed) return <CodeBlock code={chart} language="mermaid" />;

  return (
    <div className="md-mermaid my-6 rounded-lg border border-line bg-card" dir="ltr">
      <div ref={boxRef} className="p-4">
        {svg ? (
          <div
            className="flex justify-center [&_svg]:max-w-full [&_svg]:h-auto"
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        ) : (
          <div className="flex items-center justify-center py-10 text-[10px] font-mono uppercase tracking-widest text-ink-soft/60 animate-pulse">
            Rendering diagram…
          </div>
        )}
      </div>

      {svg && tooSmall && (
        <button
          type="button"
          onClick={() => setZoomed(true)}
          className="flex min-h-10 w-full items-center justify-center gap-1.5 border-t border-line text-[10px] font-bold uppercase tracking-widest text-ink-soft transition-colors hover:text-clay"
        >
          <Maximize2 size={12} /> Open bigger
        </button>
      )}

      {zoomed && svg && (
        <ZoomView label="Diagram" onClose={() => setZoomed(false)}>
          <div
            className="mx-auto [&_svg]:!max-w-none [&_svg]:h-auto"
            style={{ width: naturalWidth(svg) || undefined }}
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        </ZoomView>
      )}
    </div>
  );
};

export default Mermaid;
