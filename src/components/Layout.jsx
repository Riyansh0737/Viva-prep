import { useEffect, useRef } from 'react';



export function ProgressBar({ percent, isLight }) {
  let color = 'rgba(255,255,255,0.75)';
  if (isLight) {
    color = 'rgba(0,0,0,0.5)';
  }
  return <div id="progress" style={{ width: percent + '%', background: color }} />;
}

export function NavDots({ count, current, isLight, onSelect }) {
  const dots = [];

  for (let i = 0; i < count; i++) {
    const active = i === current;

    let background = '';
    let border = '';
    if (isLight) {
      background = active ? 'rgba(0,0,0,0.9)' : 'rgba(0,0,0,0.25)';
      border = 'rgba(0,0,0,0.55)';
    } else {
      background = active ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.35)';
      border = 'rgba(255,255,255,0.65)';
    }

    dots.push(
      <div
        key={i}
        className={active ? 'dot active' : 'dot'}
        onClick={() => onSelect(i)}
        style={{ background: background, borderColor: border }}
      />
    );
  }

  return <div id="nav-dots">{dots}</div>;
}

export function ThemeButton({ darkMode, isLight, onToggle }) {
  const textColor = isLight ? '#000' : '#fff';
  const borderColor = isLight ? 'rgba(0,0,0,0.3)' : 'rgba(255,255,255,0.2)';

  return (
    <button
      id="theme-btn"
      className="visible"
      data-tip="Toggle light/dark mode"
      onClick={onToggle}
      style={{ color: textColor, borderColor: borderColor }}
    >
      {darkMode ? '☀️' : '🌙'}
    </button>
  );
}

export function UserBadge({ email, isLight, onLogout }) {
  // take the part before the @
  const name = email.split('@')[0];
  const color = isLight ? '#000' : '#fff';

  return (
    <div id="user-badge" className="visible" style={{ color: color }}>
      <div className="user-avatar">{name.slice(0, 2).toUpperCase()}</div>
      <span id="user-name" style={{ opacity: 0.6 }}>{name}</span>
      <button id="logout-btn" style={{ color: color }} onClick={onLogout}>log out</button>
    </div>
  );
}

// shows the data-tip text when the mouse is over an element that has it
export function Tooltip() {
  const tipRef = useRef(null);

  useEffect(() => {
    function onMouseMove(e) {
      const tip = tipRef.current;
      const target = e.target.closest('[data-tip]');

      if (target) {
        tip.textContent = target.dataset.tip;
        tip.style.opacity = 1;
        tip.style.top = e.clientY - 40 + 'px';
        tip.style.left = e.clientX + 12 + 'px';
      } else {
        tip.style.opacity = 0;
      }
    }

    document.addEventListener('mousemove', onMouseMove);
    return () => document.removeEventListener('mousemove', onMouseMove);
  }, []);

  return <div id="tooltip" ref={tipRef} />;
}
