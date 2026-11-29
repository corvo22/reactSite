import './ControlBar.css';

export function ControlButton({ label, active = false, className = '', ...props }) {
  return (
    <button
      type="button"
      className={`control-button${active ? ' is-active' : ''} ${className}`.trim()}
      aria-current={active ? 'page' : undefined}
      {...props}
    >
      {label}
    </button>
  );
}

export default function ControlBar({ items, activeId }) {
  return (
    <nav className="control-bar" aria-label="Main display controls">
      {items.map((item) => (
        <ControlButton
          key={item.id}
          label={item.label}
          active={item.id === activeId}
          onClick={item.onClick}
        />
      ))}
    </nav>
  );
}
