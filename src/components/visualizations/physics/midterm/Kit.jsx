import './lab.css';

export const cyan = 'var(--accent)';
export const amber = 'var(--em-gold)';
export const ink = 'var(--text)';
export const quiet = 'var(--text-muted)';
export const fmt = (x, digits = 2) => Number(x.toFixed(digits));
export const turn = 2 * Math.PI;

export function Lab({ title, picture, result, note, children }) {
  return (
    <div className="em-lab">
      <figure>
        <figcaption>{title}</figcaption>
        <svg viewBox="0 0 360 208" role="img" aria-label={title + '. ' + note}>
          {picture}
        </svg>
      </figure>
      <div className="em-controls">
        {children}
        <output aria-live="polite">{result}</output>
        <p>{note}</p>
      </div>
    </div>
  );
}

export function Slider({ name, value, set, min, max, step = 1, unit, display = value }) {
  return (
    <label>
      <span>{name} <b>{display} {unit}</b></span>
      <input type="range" aria-label={name} aria-valuetext={display + ' ' + unit}
        min={min} max={max} step={step} value={value} onChange={e => set(Number(e.target.value))} />
    </label>
  );
}

export function Choice({ options, value, set }) {
  return <div className="em-choice">{options.map(([v, text]) =>
    <button key={String(v)} type="button" aria-pressed={value === v} onClick={() => set(v)}>{text}</button>
  )}</div>;
}

export function Label({ x, y, children, color = ink, size = 15, anchor = 'middle' }) {
  return <text x={x} y={y} fontSize={size} fill={color} textAnchor={anchor}>{children}</text>;
}

export function Arrow({ x, y, dx, dy = 0, color = cyan }) {
  const length = Math.hypot(dx, dy);
  if (length < 0.01) return null;
  const head = Math.min(10, length / 2);
  return <g transform={'translate('+x+' '+y+') rotate('+Math.atan2(dy,dx)*360/turn+')'}>
    <path d={'M0 0 H'+(length-head/2)} stroke={color} strokeWidth="2.8" />
    <path d={'M'+length+' 0 l-'+head+' -5 v10 z'} fill={color} />
  </g>;
}

export function Curve({ f, y, scale, color = cyan, dashed = false, x = 32, width = 302 }) {
  const points = Array.from({ length: 181 }, (_, i) => {
    const t = i / 180;
    return [fmt(x+width*t), fmt(y-scale*f(t))].join(',');
  }).join(' ');
  return <polyline points={points} stroke={color} strokeWidth="2.5" fill="none" strokeDasharray={dashed ? '6 4' : undefined} />;
}
