import { useLayoutEffect, useRef } from 'react';
import RINGS from './ringData.js';
import entryPlate from '../../assets/intro/entry-plate.svg';
import leader17 from '../../assets/intro/leader-17.svg';
import leader20 from '../../assets/intro/leader-20.svg';
import titlePlate from '../../assets/intro/title-plate.svg';
import titleRule from '../../assets/intro/title-rule.svg';
import titleBracket from '../../assets/intro/title-bracket.svg';
import footerBlock from '../../assets/intro/footer-block.svg';
import './Intro.css';

// Figma frame "Desktop - 1" is 1440x1024; everything scales uniformly to fit the window.
const FRAME_W = 1440;
const FRAME_H = 1024;

function useFitScale() {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const el = ref.current;
    const update = () => {
      const scale = Math.min(window.innerWidth / FRAME_W, window.innerHeight / FRAME_H);
      el.style.setProperty('--intro-scale', scale);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  return ref;
}

function Rings() {
  return RINGS.map((ring) => (
    <div
      key={ring.id}
      className="ring"
      style={{ left: ring.x, top: ring.y, width: ring.w, height: ring.h, '--tx': `${ring.tx}px`, '--ty': `${ring.ty}px` }}
    >
      <div className="ring__plane" style={{ transformOrigin: `${ring.ox}px ${ring.oy}px`, '--o': ring.opacity }}>
        {ring.layers.map((layer, i) => (
          <svg
            key={i}
            className={`ring__layer ring__layer--${ring.dir}`}
            width={ring.w}
            height={ring.h}
            viewBox={`0 0 ${ring.w} ${ring.h}`}
            style={{ transformOrigin: `${layer.px}px ${layer.py}px` }}
          >
            {layer.paths.map(([dx, dy, d], j) => (
              <path key={j} transform={`translate(${dx} ${dy})`} d={d} />
            ))}
          </svg>
        ))}
      </div>
    </div>
  ));
}

const TITLE = 'Breaching ... ...';

function BreachingTitle() {
  // Figma animates each non-space character in from the left; only the dots are mid-
  // reveal during the loop, so they get their own keyframes (see Intro.css).
  let dot = 0;
  return (
    <p className="intro__title" aria-label={TITLE}>
      {[...TITLE].map((ch, i) => (
        <span key={i} aria-hidden="true" className={ch === '.' ? `intro__dot intro__dot--${dot++}` : undefined}>
          {ch}
        </span>
      ))}
    </p>
  );
}

export default function Intro({ onEnter }) {
  const ref = useFitScale();
  return (
    <div ref={ref} className="intro">
      {/* Corner pieces stay anchored to the window corners. */}
      <div className="intro__corner intro__corner--top-left" aria-hidden="true">
        <img src={leader20} alt="" width="301.181" height="83.1299" style={{ left: 10, top: 10 }} />
        <img src={leader17} alt="" width="350.665" height="54.8701" className="intro__leader-17" />
      </div>

      <div className="intro__corner intro__corner--top-right">
        <img src={titlePlate} alt="" aria-hidden="true" width="325.306" height="83.4162" style={{ left: 0, top: 0 }} />
        <img src={titleBracket} alt="" aria-hidden="true" width="36.4167" height="47.75" style={{ left: 8.39, top: 11.5 }} />
        <img src={titleRule} alt="" aria-hidden="true" width="116.917" height="8.66669" style={{ left: 183.01, top: 67.96 }} />
        <BreachingTitle />
        <p className="intro__subtitle">|hacking in now|</p>
      </div>

      <div className="intro__corner intro__corner--bottom-left" aria-hidden="true">
        <img src={footerBlock} alt="" width="260" height="148" style={{ left: 0, top: 0 }} />
      </div>

      {/* Ring assembly and entry button, centred. */}
      <div className="intro__stage">
        <div className="intro__rings" aria-hidden="true">
          <Rings />
        </div>
        <button type="button" className="intro__enter" onClick={onEnter} autoFocus>
          <img src={entryPlate} alt="" width="404.202" height="118.917" />
          <span>Enter Website</span>
        </button>
      </div>
    </div>
  );
}
