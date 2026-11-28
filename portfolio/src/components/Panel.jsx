import { useLayoutEffect, useRef, useState } from 'react';
import './Panel.css';

// Panel outlines rebuilt from the Figma vectors so they stretch to any height.
// Width is fixed (332px). Coordinates come from the exported SVGs; y values near the
// bottom edge are expressed as h - n so corner geometry stays exact as height changes.
const FRAMES = {
  aux: (h) => ({
    outline: [[0, 0], [0, h - 42.78], [50.2, h], [332, h], [332, h - 213.04], [319.44, h - 223.71],
      [319.44, 115.2], [328.45, 107.53], [328.45, 43.62], [277.79, 0.45]],
    interior: [[59.17, h - 11.06], [15.13, h - 48.59], [15.13, 13.58], [274.88, 13.58], [314.66, 47.48],
      [314.66, 103.33], [306.43, 110.37], [306.43, h - 217.09], [321.24, h - 204.47], [321.24, h - 11.06]],
    accentLines: [
      [[0, h - 66.97], [0, h - 42.78], [50.2, h], [70.92, h]],
      [[0, 45.53], [0, 235.17]],
      [[93.54, 0], [179.47, 0]],
    ],
    accentShapes: [],
  }),
  sideband: (h) => ({
    outline: [[100.27, 0], [9.05, 104.11], [9.05, h - 45.1], [30.06, h - 21.11], [163.06, h - 21.11],
      [181.55, h], [332, h], [332, 0]],
    interior: [[106.65, 15.95], [22.86, 111.62], [22.86, h - 57.11], [39.92, h - 37.59], [169.83, h - 37.59],
      [189.05, h - 15.63], [318.19, h - 15.63], [318.19, 18.2]],
    accentLines: [
      [[332, 207.34], [332, 386.01]],
      [[33.19, 76.55], [9.05, 104.11], [9.05, 158.09]],
    ],
    accentShapes: [
      [[167.93, h], [9.05, h], [9.05, h - 24.78], [24.25, h - 7.42], [159, h - 7.42]],
      [[9.05, 324.7], [0, 335.04], [0, h - 198.06], [8.01, h - 188.87]],
    ],
  }),
};

const toPoints = (pts) => pts.map(([x, y]) => `${x},${y}`).join(' ');

function useElementHeight() {
  const ref = useRef(null);
  const [height, setHeight] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    setHeight(el.offsetHeight);
    const observer = new ResizeObserver(() => setHeight(el.offsetHeight));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return [ref, height];
}

function FrameOutline({ variant, height }) {
  if (!height) return null;
  const frame = FRAMES[variant](height);
  return (
    <svg
      className="panel__frame"
      width="332"
      height={height}
      viewBox={`0 0 332 ${height}`}
      aria-hidden="true"
    >
      <polygon points={toPoints(frame.interior)} className="panel__interior" />
      <polygon points={toPoints(frame.outline)} className="panel__outline" />
      {frame.accentLines.map((pts, i) => (
        <polyline key={i} points={toPoints(pts)} className="panel__accent-line" />
      ))}
      {frame.accentShapes.map((pts, i) => (
        <polygon key={i} points={toPoints(pts)} className="panel__accent-shape" />
      ))}
    </svg>
  );
}

export default function Panel({ variant, index, label, meta, children }) {
  const [ref, height] = useElementHeight();
  return (
    <section ref={ref} className={`panel panel--${variant}`} aria-label={label}>
      <FrameOutline variant={variant} height={height} />
      <h2 className="panel__label">{index} / {label}</h2>
      {variant === 'aux' && <div className="panel__rule panel__rule--header" />}
      {meta && <p className="panel__meta">{meta}</p>}
      <div className="panel__body">{children}</div>
      <div className="panel__rule panel__rule--footer" />
    </section>
  );
}
