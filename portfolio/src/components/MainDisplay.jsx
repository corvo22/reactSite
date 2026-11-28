import { useEffect, useRef } from 'react';
import './MainDisplay.css';

export default function MainDisplay({ title, state, children }) {
  const bodyRef = useRef(null);
  // New content starts at the top rather than at the previous page's scroll offset.
  useEffect(() => {
    bodyRef.current.scrollTop = 0;
  }, [state]);

  return (
    <section className="main-display" aria-label="Main display">
      <header className="main-display__header">
        <p className="main-display__label">02 / Main display</p>
        <p className="main-display__state">{state}</p>
      </header>

      <div ref={bodyRef} className="main-display__body">
        <h1 className="hero">
          <span className="hero__first">KY</span>
          <span className="hero__last">McCORMICK</span>
        </h1>
        <p className="hero__descriptor">PERSONAL / TERMINAL</p>
        <div className="hero__rule" />

        <h2 className="main-display__prompt">&gt; {title}_</h2>
        <div className="main-display__content markdown">{children}</div>
        <div className="main-display__cursor" aria-hidden="true" />
      </div>

      <footer className="main-display__footer">
        <span>kymccormick.dev</span>
        <span>YOU&apos;RE GOING TO CARRY THAT WEIGHT</span>
      </footer>

      <div className="main-display__ticks" aria-hidden="true" />
    </section>
  );
}
