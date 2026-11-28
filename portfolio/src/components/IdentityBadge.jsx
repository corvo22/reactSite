import avatar from '../assets/identity/dnd-char.png';
import bracket from '../assets/identity/bracket.svg';
import signalBar from '../assets/identity/signal-bar.svg';
import signalBlock from '../assets/identity/signal-block.svg';
import signalTick3 from '../assets/identity/signal-tick-3.svg';
import signalTick2 from '../assets/identity/signal-tick-2.svg';
import signalTick1 from '../assets/identity/signal-tick-1.svg';
import connector from '../assets/identity/connector.svg';
import connectorArc from '../assets/identity/connector-arc.svg';
import './IdentityBadge.css';

// Fixed-size composition from the Figma frame; positions are relative to the badge's
// top-left (canvas x=32, y=29). Each entry: [src, left, top, width, height].
const DECORATIONS = [
  [bracket, 10, 3, 253.999, 254.153],
  [connector, 9, 271, 302, 30],
  [connectorArc, 311, 285, 10, 19],
  [signalBar, 10, 275, 67, 5],
  [signalBlock, 81, 275, 4, 5],
  [signalBlock, 88, 275, 4, 5],
  [signalTick3, 96, 275, 3, 5],
  [signalTick3, 101, 275, 3, 5],
  [signalTick3, 107, 275, 3, 5],
  [signalTick2, 113, 275, 2, 5],
  [signalTick1, 119, 275, 1, 5],
  [signalTick1, 125, 275, 1, 5],
];

export default function IdentityBadge() {
  return (
    <div className="identity-badge">
      <img
        className="identity-badge__avatar"
        src={avatar}
        alt="My current DnD character, an elf paladin"
      />
      {DECORATIONS.map(([src, left, top, width, height], i) => (
        <img
          key={i}
          className="identity-badge__decoration"
          src={src}
          alt=""
          aria-hidden="true"
          width={width}
          height={height}
          style={{ left, top }}
        />
      ))}
      <p className="identity-badge__label">KY McCORMICK</p>
    </div>
  );
}
