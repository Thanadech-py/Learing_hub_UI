import { useState } from 'react';
import { useLanguage } from '../../../i18n/LanguageContext.jsx';

const INK = '#16334e';
const MUTED = '#637e98';
const GRID = '#dbe4ee';
const BLUE = '#105caa';
const TEAL = '#00786d';
const ORANGE = '#b54a1b';
const PURPLE = '#6d28d9';

const halo = { paintOrder: 'stroke', stroke: '#f5f9fc', strokeWidth: 3.2, strokeLinejoin: 'round' };

function Slider({ label, valueText, min, max, step, value, onChange }) {
  return (
    <label className="m2-lab__field">
      <div className="m2-lab__field-head">
        <span>{label}</span>
        <strong>{valueText}</strong>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
      />
    </label>
  );
}

// 09: Triple integral tetrahedron x + y + z <= c
export function Ch09TripleIntegralLab() {
  const { t } = useLanguage();
  const [c, setC] = useState(2);
  const [ux, setUx] = useState(0.25);
  const [uy, setUy] = useState(0.25);
  const sumU = ux + uy;
  const x = sumU > 0.9 ? (ux / sumU) * 0.9 * c : ux * c;
  const y = sumU > 0.9 ? (uy / sumU) * 0.9 * c : uy * c;
  const zTop = Math.max(0, c - x - y);
  const vol = (c ** 3) / 6;

  const proj = (px, py, pz) => [275 - px * 52 + py * 58, 212 + px * 24 + py * 20 - pz * 58];
  const O = proj(0, 0, 0), X = proj(c, 0, 0), Y = proj(0, c, 0), Z = proj(0, 0, c);
  const C0 = proj(x, y, 0), C1 = proj(x, y, zTop);

  return (
    <>
      <div className="m2-lab__canvas-wrap">
        <svg viewBox="0 0 720 292" className="m2-lab__svg" aria-label="Interactive tetrahedron triple integral">
          <rect width="720" height="292" rx="10" fill="#f5f9fc" />
          <line x1={O[0]} y1={O[1]} x2={proj(3.2, 0, 0)[0]} y2={proj(3.2, 0, 0)[1]} stroke={MUTED} strokeDasharray="4 4" />
          <line x1={O[0]} y1={O[1]} x2={proj(0, 3.2, 0)[0]} y2={proj(0, 3.2, 0)[1]} stroke={MUTED} strokeDasharray="4 4" />
          <line x1={O[0]} y1={O[1]} x2={proj(0, 0, 3.2)[0]} y2={proj(0, 0, 3.2)[1]} stroke={MUTED} strokeDasharray="4 4" />
          <polygon points={`${O[0]},${O[1]} ${X[0]},${X[1]} ${Y[0]},${Y[1]}`} fill="#d2f0eb" fillOpacity="0.7" stroke={TEAL} strokeWidth="2" />
          <polygon points={`${X[0]},${X[1]} ${Y[0]},${Y[1]} ${Z[0]},${Z[1]}`} fill="#d9ebfa" fillOpacity="0.58" stroke={BLUE} strokeWidth="2.4" />
          <line x1={C0[0]} y1={C0[1]} x2={C1[0]} y2={C1[1]} stroke={ORANGE} strokeWidth="5" />
          <circle cx={C0[0]} cy={C0[1]} r="4.5" fill={TEAL} />
          <circle cx={C1[0]} cy={C1[1]} r="5" fill={ORANGE} />
          <text x={X[0] - 8} y={X[1] + 18} fontSize="11.5" fontWeight="bold" fill={INK} textAnchor="middle" style={halo}>({c.toFixed(1)},0,0)</text>
          <text x={Y[0] + 8} y={Y[1] + 18} fontSize="11.5" fontWeight="bold" fill={INK} textAnchor="middle" style={halo}>(0,{c.toFixed(1)},0)</text>
          <text x={Z[0] - 10} y={Z[1] - 4} fontSize="11.5" fontWeight="bold" fill={INK} textAnchor="end" style={halo}>(0,0,{c.toFixed(1)})</text>

          <rect x="468" y="74" width="222" height="142" rx="10" fill="#fff" stroke={GRID} strokeWidth="1.8" />
          <text x="579" y="104" fontSize="13.5" fontWeight="bold" fill={BLUE} textAnchor="middle">x + y + z = {c.toFixed(1)}</text>
          <text x="579" y="136" fontSize="13" fontWeight="bold" fill={ORANGE} textAnchor="middle">dz height = {zTop.toFixed(2)}</text>
          <text x="579" y="166" fontSize="13" fontWeight="bold" fill={TEAL} textAnchor="middle">Volume = c³/6 = {vol.toFixed(3)}</text>
          <text x="579" y="194" fontSize="11.5" fontWeight="bold" fill={MUTED} textAnchor="middle">({x.toFixed(2)}, {y.toFixed(2)}, 0 → {zTop.toFixed(2)})</text>
        </svg>
      </div>
      <div className="m2-lab__controls">
        <Slider label={t('Plane intercept c', 'จุดตัดแกน c')} valueText={c.toFixed(1)} min={1} max={3} step={0.1} value={c} onChange={setC} />
        <Slider label={t('Column x / c', 'ตำแหน่งแกน x/c')} valueText={ux.toFixed(2)} min={0.05} max={0.85} step={0.05} value={ux} onChange={setUx} />
        <Slider label={t('Column y / c', 'ตำแหน่งแกน y/c')} valueText={uy.toFixed(2)} min={0.05} max={0.85} step={0.05} value={uy} onChange={setUy} />
      </div>
      <div className="m2-lab__stats">
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">{t('Ceiling z = c−x−y', 'เพดาน z')}</span><span className="m2-lab__stat-val m2-lab__stat-val--accent">{zTop.toFixed(3)}</span></div>
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">{t('Base area c²/2', 'พื้นที่ฐาน c²/2')}</span><span className="m2-lab__stat-val">{((c * c) / 2).toFixed(3)}</span></div>
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">{t('Volume c³/6', 'ปริมาตร c³/6')}</span><span className="m2-lab__stat-val m2-lab__stat-val--ok">{vol.toFixed(3)}</span></div>
      </div>
    </>
  );
}

// 10: Cylindrical & spherical right-triangle link
export function Ch10SphericalLab() {
  const { t } = useLanguage();
  const [rho, setRho] = useState(2.2);
  const [phiDeg, setPhiDeg] = useState(45);
  const phi = (phiDeg * Math.PI) / 180;
  const r = rho * Math.sin(phi);
  const z = rho * Math.cos(phi);
  const ox = 185, oy = 152, s = 56;
  const px = ox + r * s, py = oy - z * s;
  const jac = rho * rho * Math.sin(phi);

  return (
    <>
      <div className="m2-lab__canvas-wrap">
        <svg viewBox="0 0 720 296" className="m2-lab__svg" aria-label="Interactive spherical and cylindrical section">
          <rect width="720" height="296" rx="10" fill="#f5f9fc" />
          <circle cx={ox} cy={oy} r={rho * s} fill="none" stroke={GRID} strokeDasharray="4 4" strokeWidth="1.5" />
          <polygon points={`${ox},${oy} ${px},${oy} ${px},${py}`} fill="#d9ebfa" fillOpacity="0.6" />
          <line x1={ox - 10} y1={oy} x2={ox + 210} y2={oy} stroke={INK} strokeWidth="1.8" />
          <line x1={ox} y1={oy + 125} x2={ox} y2={oy - 130} stroke={INK} strokeWidth="1.8" />
          <line x1={ox} y1={oy} x2={px} y2={py} stroke={ORANGE} strokeWidth="3.4" />
          <line x1={px} y1={oy} x2={px} y2={py} stroke={TEAL} strokeWidth="2.6" strokeDasharray="6 4" />
          <line x1={ox} y1={oy} x2={px} y2={oy} stroke={BLUE} strokeWidth="3" />
          <path d={`M ${ox} ${oy - 38} A 38 38 0 0 1 ${ox + 38 * Math.sin(phi)} ${oy - 38 * Math.cos(phi)}`} fill="none" stroke={PURPLE} strokeWidth="2.4" />
          <circle cx={px} cy={py} r="6.5" fill={ORANGE} stroke="#fff" strokeWidth="1.8" />
          <text x={ox + 18} y={oy - 45} fontSize="12.5" fontWeight="bold" fill={PURPLE} style={halo}>φ={phiDeg}°</text>
          <text x={ox + r * s / 2} y={oy + (z >= 0 ? 18 : -10)} fontSize="12.5" fontWeight="bold" fill={BLUE} textAnchor="middle" style={halo}>r = {r.toFixed(2)}</text>
          <text x={px + 10} y={oy - z * s / 2 + 4} fontSize="12.5" fontWeight="bold" fill={TEAL} style={halo}>z = {z.toFixed(2)}</text>
          <text x={ox + 218} y={oy + 5} fontSize="13" fontWeight="bold" fill={INK}>r</text>
          <text x={ox} y={oy - 136} fontSize="13" fontWeight="bold" fill={INK} textAnchor="middle">z</text>

          <rect x="462" y="76" width="225" height="146" rx="10" fill="#fff" stroke={GRID} strokeWidth="1.8" />
          <text x="574" y="106" fontSize="13.5" fontWeight="bold" fill={INK} textAnchor="middle">{t('Spherical → Cylindrical', 'ทรงกลม → ทรงกระบอก')}</text>
          <text x="574" y="138" fontSize="13" fontWeight="bold" fill={BLUE} textAnchor="middle">r = ρ sin φ = {r.toFixed(3)}</text>
          <text x="574" y="166" fontSize="13" fontWeight="bold" fill={TEAL} textAnchor="middle">z = ρ cos φ = {z.toFixed(3)}</text>
          <text x="574" y="198" fontSize="13" fontWeight="bold" fill={ORANGE} textAnchor="middle">ρ² sin φ = {jac.toFixed(3)}</text>
        </svg>
      </div>
      <div className="m2-lab__controls">
        <Slider label={t('Spherical radius ρ', 'รัศมีทรงกลม ρ')} valueText={rho.toFixed(1)} min={0.5} max={2.3} step={0.1} value={rho} onChange={setRho} />
        <Slider label={t('Angle φ from +z (°)', 'มุม φ จากแกน +z (°)')} valueText={`${phiDeg}°`} min={0} max={180} step={5} value={phiDeg} onChange={setPhiDeg} />
      </div>
      <div className="m2-lab__stats">
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">r = ρ sin φ</span><span className="m2-lab__stat-val" style={{ color: BLUE }}>{r.toFixed(3)}</span></div>
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">z = ρ cos φ</span><span className="m2-lab__stat-val" style={{ color: TEAL }}>{z.toFixed(3)}</span></div>
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">ρ² sin φ</span><span className="m2-lab__stat-val m2-lab__stat-val--accent">{jac.toFixed(3)}</span></div>
      </div>
    </>
  );
}

// 11: Geometric series partial sums
export function Ch11SeriesLab() {
  const { t } = useLanguage();
  const [r, setR] = useState(0.5);
  const [n, setN] = useState(8);
  const a1 = 0.5;
  const sInf = a1 / (1 - r);
  const terms = [];
  let acc = 0;
  for (let k = 0; k < n; k++) {
    const tk = a1 * r ** k;
    acc += tk;
    terms.push({ k: k + 1, tk, sum: acc });
  }
  const ox = 65, oy = 218, gw = 610, gh = 148;
  const maxAbs = Math.max(1.1, Math.abs(sInf) * 1.15, ...terms.map((x) => Math.abs(x.sum)));
  const yScale = gh / maxAbs;
  const bw = Math.min(48, (gw - 20) / n - 8);
  const gap = (gw - 20 - bw * n) / Math.max(1, n - 1);
  const yInf = oy - sInf * yScale;

  return (
    <>
      <div className="m2-lab__canvas-wrap">
        <svg viewBox="0 0 720 282" className="m2-lab__svg" aria-label="Interactive geometric series partial sums">
          <rect width="720" height="282" rx="10" fill="#f5f9fc" />
          <line x1={ox} y1={yInf} x2={ox + gw} y2={yInf} stroke={ORANGE} strokeWidth="2.2" strokeDasharray="6 4" />
          <text x={ox + gw - 4} y={yInf - 8} fontSize="12" fontWeight="bold" fill={ORANGE} textAnchor="end" style={halo}>S∞ = {sInf.toFixed(3)}</text>
          {terms.map((it, idx) => {
            const x = ox + 10 + idx * (bw + (n > 1 ? gap : 0));
            const h = Math.abs(it.sum) * yScale;
            const y = it.sum >= 0 ? oy - h : oy;
            return (
              <g key={it.k}>
                <rect x={x} y={y} width={bw} height={Math.max(1, h)} rx="3" fill={it.sum >= 0 ? '#d9ebfa' : '#fce3d5'} stroke={it.sum >= 0 ? BLUE : ORANGE} strokeWidth="1.6" />
                <text x={x + bw / 2} y={oy + 18} fontSize="10.5" fontWeight="bold" fill={MUTED} textAnchor="middle">{it.k}</text>
              </g>
            );
          })}
          <line x1={ox} y1={oy} x2={ox + gw + 8} y2={oy} stroke={INK} strokeWidth="1.8" />
          <line x1={ox} y1={oy + 35} x2={ox} y2={36} stroke={INK} strokeWidth="1.8" />
          <text x="360" y="24" fontSize="13.5" fontWeight="bold" fill={INK} textAnchor="middle">{t('Partial sums Sₙ for a₁ = 0.5', 'ผลรวมย่อย Sₙ เมื่อ a₁ = 0.5')}</text>
          <text x="360" y="268" fontSize="12.5" fontWeight="bold" fill={TEAL} textAnchor="middle">{t('Error |S∞ − Sₙ| =', 'ความคลาดเคลื่อน |S∞ − Sₙ| =')} {Math.abs(sInf - acc).toFixed(4)}</text>
        </svg>
      </div>
      <div className="m2-lab__controls">
        <Slider label={t('Common ratio r', 'อัตราส่วนร่วม r')} valueText={r.toFixed(2)} min={-0.75} max={0.85} step={0.05} value={r} onChange={setR} />
        <Slider label={t('Terms N', 'จำนวนพจน์ N')} valueText={String(n)} min={1} max={14} step={1} value={n} onChange={setN} />
      </div>
      <div className="m2-lab__presets">
        <button type="button" className="m2-lab__preset" onClick={() => setR(0.5)}>r = 0.5 (1 m)</button>
        <button type="button" className="m2-lab__preset" onClick={() => setR(-0.5)}>r = −0.5 ({t('alternating', 'สลับเครื่องหมาย')})</button>
        <button type="button" className="m2-lab__preset" onClick={() => setR(0.8)}>r = 0.8 ({t('slow', 'ลู่เข้าช้า')})</button>
      </div>
      <div className="m2-lab__stats">
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">Sₙ</span><span className="m2-lab__stat-val">{acc.toFixed(4)}</span></div>
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">S∞ = 0.5/(1−r)</span><span className="m2-lab__stat-val m2-lab__stat-val--accent">{sInf.toFixed(4)}</span></div>
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">{t('Remaining gap', 'ส่วนที่เหลือ')}</span><span className="m2-lab__stat-val m2-lab__stat-val--ok">{Math.abs(sInf - acc).toFixed(4)}</span></div>
      </div>
    </>
  );
}

// 12: p-series convergence explorer sum 1 / n^p
export function Ch12ConvergenceLab() {
  const { t } = useLanguage();
  const [p, setP] = useState(1.0);
  const [N, setN] = useState(20);
  let sum = 0;
  const bars = [];
  for (let n = 1; n <= N; n++) {
    const val = 1 / n ** p;
    sum += val;
    bars.push({ n, val, hVal: 1 / n });
  }
  const ox = 65, oy = 242, gw = 610, gh = 175;
  const bw = gw / N;
  const conv = p > 1.001;

  return (
    <>
      <div className="m2-lab__canvas-wrap">
        <svg viewBox="0 0 720 286" className="m2-lab__svg" aria-label="Interactive p-series convergence test">
          <rect width="720" height="286" rx="10" fill="#f5f9fc" />
          {bars.map((b, i) => (
            <rect key={b.n} x={ox + i * bw + 1} y={oy - b.val * gh} width={Math.max(2, bw - 2)} height={b.val * gh} fill={conv ? '#d2f0eb' : '#fce3d5'} stroke={conv ? TEAL : ORANGE} strokeWidth="1.2" />
          ))}
          <polyline points={bars.map((b, i) => `${(ox + (i + 0.5) * bw).toFixed(1)},${(oy - b.hVal * gh).toFixed(1)}`).join(' ')} fill="none" stroke={BLUE} strokeWidth="2.2" strokeDasharray="5 4" />
          <line x1={ox} y1={oy} x2={ox + gw + 8} y2={oy} stroke={INK} strokeWidth="1.8" />
          <line x1={ox} y1={oy + 8} x2={ox} y2={38} stroke={INK} strokeWidth="1.8" />
          <text x="360" y="24" fontSize="13.5" fontWeight="bold" fill={INK} textAnchor="middle">1/nᵖ  vs  dashed harmonic 1/n (p = 1)</text>
          <text x="360" y="272" fontSize="13" fontWeight="bold" fill={conv ? TEAL : ORANGE} textAnchor="middle">
            {conv ? t(`p = ${p.toFixed(2)} > 1 → CONVERGES`, `p = ${p.toFixed(2)} > 1 → ลู่เข้า (Converges)`) : t(`p = ${p.toFixed(2)} ≤ 1 → DIVERGES`, `p = ${p.toFixed(2)} ≤ 1 → ลู่ออก (Diverges)`)}
          </text>
        </svg>
      </div>
      <div className="m2-lab__presets">
        <button type="button" className="m2-lab__preset" onClick={() => setP(0.5)}>p = 0.5</button>
        <button type="button" className="m2-lab__preset" onClick={() => setP(1)}>p = 1 (Harmonic)</button>
        <button type="button" className="m2-lab__preset" onClick={() => setP(2)}>p = 2 (π²/6 ≈ 1.645)</button>
      </div>
      <div className="m2-lab__controls">
        <Slider label={t('Exponent p', 'เลขชี้กำลัง p')} valueText={p.toFixed(2)} min={0.4} max={2.5} step={0.05} value={p} onChange={setP} />
        <Slider label={t('Terms shown N', 'จำนวนพจน์ N')} valueText={String(N)} min={8} max={40} step={2} value={N} onChange={setN} />
      </div>
      <div className="m2-lab__stats">
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">Sₙ ({N} terms)</span><span className="m2-lab__stat-val">{sum.toFixed(4)}</span></div>
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">{t('Last term 1/Nᵖ', 'พจน์สุดท้าย')}</span><span className="m2-lab__stat-val">{(1 / N ** p).toFixed(4)}</span></div>
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">{t('Verdict', 'สรุป')}</span><span className={`m2-lab__stat-val ${conv ? 'm2-lab__stat-val--ok' : 'm2-lab__stat-val--warn'}`}>{conv ? 'Converges' : 'Diverges'}</span></div>
      </div>
    </>
  );
}

// 13: Taylor polynomial for sin(x)
function taylorSin(x, deg) {
  let sum = 0;
  let fact = 1;
  for (let k = 0; k <= deg; k++) {
    if (k > 0) fact *= k;
    if (k % 2 === 1) {
      const sign = ((k - 1) / 2) % 2 === 0 ? 1 : -1;
      sum += sign * (x ** k) / fact;
    }
  }
  return sum;
}

export function Ch13TaylorLab() {
  const { t } = useLanguage();
  const [deg, setDeg] = useState(3);
  const [xp, setXp] = useState(1.2);
  const ox = 360, oy = 148, sx = 86, sy = 76;
  const trueY = Math.sin(xp);
  const approxY = taylorSin(xp, deg);
  const err = Math.abs(trueY - approxY);

  const curvePts = (fn) => {
    const arr = [];
    for (let x = -3.6; x <= 3.61; x += 0.08) {
      const y = fn(x);
      if (Math.abs(y) <= 1.55) arr.push(`${(ox + x * sx).toFixed(1)},${(oy - y * sy).toFixed(1)}`);
    }
    return arr.join(' ');
  };

  return (
    <>
      <div className="m2-lab__canvas-wrap">
        <svg viewBox="0 0 720 286" className="m2-lab__svg" aria-label="Interactive Taylor approximation of sin(x)">
          <rect width="720" height="286" rx="10" fill="#f5f9fc" />
          {[-3, -2, -1, 1, 2, 3].map((v) => <line key={v} x1={ox + v * sx} y1="30" x2={ox + v * sx} y2="262" stroke={GRID} />)}
          {[-1, 1].map((v) => <line key={v} x1="48" y1={oy - v * sy} x2="672" y2={oy - v * sy} stroke={GRID} />)}
          <polyline points={curvePts((x) => taylorSin(x, deg))} fill="none" stroke={ORANGE} strokeWidth="2.8" strokeDasharray="8 4" />
          <polyline points={curvePts(Math.sin)} fill="none" stroke={BLUE} strokeWidth="3.2" />
          <line x1="42" y1={oy} x2="678" y2={oy} stroke={INK} strokeWidth="1.8" />
          <line x1={ox} y1="266" x2={ox} y2="24" stroke={INK} strokeWidth="1.8" />
          {Math.abs(approxY) <= 1.55 && (
            <line x1={ox + xp * sx} y1={oy - trueY * sy} x2={ox + xp * sx} y2={oy - approxY * sy} stroke={TEAL} strokeWidth="3" />
          )}
          <circle cx={ox + xp * sx} cy={oy - trueY * sy} r="5.5" fill={BLUE} stroke="#fff" strokeWidth="1.6" />
          {Math.abs(approxY) <= 1.55 && (
            <circle cx={ox + xp * sx} cy={oy - approxY * sy} r="5.5" fill={ORANGE} stroke="#fff" strokeWidth="1.6" />
          )}
          <text x="68" y="48" fontSize="12.5" fontWeight="bold" fill={BLUE} style={halo}>— sin(x)</text>
          <text x="68" y="68" fontSize="12.5" fontWeight="bold" fill={ORANGE} style={halo}>-- P{deg}(x)</text>
          <text x="360" y="280" fontSize="12.5" fontWeight="bold" fill={MUTED} textAnchor="middle">x = {xp.toFixed(2)} rad   •   |sin x − P{deg}(x)| = {err.toFixed(5)}</text>
        </svg>
      </div>
      <div className="m2-lab__presets">
        {[1, 3, 5, 7, 9].map((d) => (
          <button key={d} type="button" className={`m2-lab__preset ${deg === d ? 'm2-lab__preset--active' : ''}`} onClick={() => setDeg(d)}>P{d}(x)</button>
        ))}
      </div>
      <div className="m2-lab__controls">
        <Slider label={t('Probe angle x (rad)', 'มุมทดสอบ x (rad)')} valueText={`${xp.toFixed(2)} rad`} min={-3.2} max={3.2} step={0.1} value={xp} onChange={setXp} />
      </div>
      <div className="m2-lab__stats">
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">sin(x)</span><span className="m2-lab__stat-val" style={{ color: BLUE }}>{trueY.toFixed(5)}</span></div>
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">P{deg}(x)</span><span className="m2-lab__stat-val" style={{ color: ORANGE }}>{approxY.toFixed(5)}</span></div>
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">{t('Absolute error', 'ความคลาดเคลื่อน')}</span><span className="m2-lab__stat-val m2-lab__stat-val--accent">{err.toFixed(5)}</span></div>
      </div>
    </>
  );
}

// 14: Force projection onto rotated rail
export function Ch14VectorsLab() {
  const { t } = useLanguage();
  const [fx, setFx] = useState(3);
  const [fy, setFy] = useState(4);
  const [alphaDeg, setAlphaDeg] = useState(0);
  const alpha = (alphaDeg * Math.PI) / 180;
  const ux = Math.cos(alpha), uy = Math.sin(alpha);
  const dot = fx * ux + fy * uy;
  const cross = fx * uy - fy * ux; // magnitude = |cross|
  const norm = Math.hypot(fx, fy);
  const projX = dot * ux, projY = dot * uy;
  const ox = 250, oy = 185, s = 30;

  return (
    <>
      <div className="m2-lab__canvas-wrap">
        <svg viewBox="0 0 720 292" className="m2-lab__svg" aria-label="Interactive vector projection onto rail">
          <rect width="720" height="292" rx="10" fill="#f5f9fc" />
          <line x1={ox - 160 * ux} y1={oy + 160 * uy} x2={ox + 175 * ux} y2={oy - 175 * uy} stroke="#cbd5e1" strokeWidth="10" strokeLinecap="round" />
          <line x1={ox + projX * s} y1={oy - projY * s} x2={ox + fx * s} y2={oy - fy * s} stroke={TEAL} strokeWidth="2.4" strokeDasharray="5 4" />
          <line x1={ox} y1={oy} x2={ox + projX * s} y2={oy - projY * s} stroke={BLUE} strokeWidth="4.2" />
          <line x1={ox} y1={oy} x2={ox + fx * s} y2={oy - fy * s} stroke={ORANGE} strokeWidth="4" />
          <circle cx={ox} cy={oy} r="5" fill={INK} />
          <circle cx={ox + fx * s} cy={oy - fy * s} r="5.5" fill={ORANGE} stroke="#fff" strokeWidth="1.5" />
          <circle cx={ox + projX * s} cy={oy - projY * s} r="4.5" fill={BLUE} stroke="#fff" strokeWidth="1.5" />
          <text x={ox + fx * s + 10} y={oy - fy * s - 4} fontSize="12.5" fontWeight="bold" fill={ORANGE} style={halo}>F=({fx.toFixed(1)}, {fy.toFixed(1)})</text>

          <rect x="468" y="76" width="222" height="142" rx="10" fill="#fff" stroke={GRID} strokeWidth="1.8" />
          <text x="579" y="106" fontSize="13.5" fontWeight="bold" fill={INK} textAnchor="middle">{t('Components on rail', 'องค์ประกอบบนราง')}</text>
          <text x="579" y="138" fontSize="13" fontWeight="bold" fill={BLUE} textAnchor="middle">F · u = {dot.toFixed(2)} N</text>
          <text x="579" y="166" fontSize="13" fontWeight="bold" fill={TEAL} textAnchor="middle">‖F × u‖ = {Math.abs(cross).toFixed(2)} N</text>
          <text x="579" y="196" fontSize="12.5" fontWeight="bold" fill={MUTED} textAnchor="middle">‖F‖ = {norm.toFixed(2)} N</text>
        </svg>
      </div>
      <div className="m2-lab__controls">
        <Slider label="Fₓ (N)" valueText={fx.toFixed(1)} min={-4} max={5} step={0.5} value={fx} onChange={setFx} />
        <Slider label="Fᵧ (N)" valueText={fy.toFixed(1)} min={-4} max={5} step={0.5} value={fy} onChange={setFy} />
        <Slider label={t('Rail angle α (°)', 'มุมราง α (°)')} valueText={`${alphaDeg}°`} min={-60} max={60} step={5} value={alphaDeg} onChange={setAlphaDeg} />
      </div>
      <div className="m2-lab__stats">
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">{t('Parallel (F · u)', 'ตามแนวราง')}</span><span className="m2-lab__stat-val" style={{ color: BLUE }}>{dot.toFixed(2)} N</span></div>
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">{t('Normal ‖F × u‖', 'ตั้งฉากราง')}</span><span className="m2-lab__stat-val" style={{ color: TEAL }}>{Math.abs(cross).toFixed(2)} N</span></div>
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">‖F‖</span><span className="m2-lab__stat-val m2-lab__stat-val--accent">{norm.toFixed(2)} N</span></div>
      </div>
    </>
  );
}

// 15: Line-plane intersection X(t) = (t, 0, 1 + dz*t) hitting z = z0
export function Ch15LinePlaneLab() {
  const { t } = useLanguage();
  const [paramT, setParamT] = useState(2);
  const [z0, setZ0] = useState(5);
  const [dz, setDz] = useState(2);
  const tHit = (z0 - 1) / dz;
  const curZ = 1 + dz * paramT;
  const ox = 135, oy = 248, sx = 118, sz = 32;
  const planeY = oy - z0 * sz;
  const px = ox + paramT * sx, py = oy - curZ * sz;
  const hx = ox + tHit * sx, hy = planeY;

  return (
    <>
      <div className="m2-lab__canvas-wrap">
        <svg viewBox="0 0 720 292" className="m2-lab__svg" aria-label="Interactive ray-plane intersection">
          <rect width="720" height="292" rx="10" fill="#f5f9fc" />
          {[1, 2, 3, 4, 5, 6].map((zv) => (
            <g key={zv}>
              <line x1={ox} y1={oy - zv * sz} x2="565" y2={oy - zv * sz} stroke={GRID} />
              <text x={ox - 10} y={oy - zv * sz + 4} fontSize="11" fontWeight="bold" fill={MUTED} textAnchor="end">z={zv}</text>
            </g>
          ))}
          <polygon points={`95,${planeY + 8} 540,${planeY + 8} 580,${planeY - 14} 135,${planeY - 14}`} fill="#d2f0eb" fillOpacity="0.72" stroke={TEAL} strokeWidth="2.2" />
          <text x="586" y={planeY - 6} fontSize="12.5" fontWeight="bold" fill={TEAL} style={halo}>z = {z0.toFixed(1)}</text>
          <line x1={ox - 10} y1={oy} x2="565" y2={oy} stroke={INK} strokeWidth="1.8" />
          <line x1={ox} y1={oy + 10} x2={ox} y2="28" stroke={INK} strokeWidth="1.8" />
          <line x1={ox} y1={oy - sz} x2={ox + 3.4 * sx} y2={oy - (1 + dz * 3.4) * sz} stroke={ORANGE} strokeWidth="2.8" />
          {tHit >= 0 && tHit <= 3.6 && (
            <>
              <circle cx={hx} cy={hy} r="6.5" fill={TEAL} stroke="#fff" strokeWidth="1.8" />
              <text x={hx + 10} y={hy + 22} fontSize="12" fontWeight="bold" fill={TEAL} style={halo}>hit t* = {tHit.toFixed(2)}</text>
            </>
          )}
          <circle cx={px} cy={Math.max(24, Math.min(252, py))} r="7" fill={ORANGE} stroke="#fff" strokeWidth="2" />
          <text x={px + 10} y={Math.max(36, Math.min(246, py - 8))} fontSize="12" fontWeight="bold" fill={ORANGE} style={halo}>t={paramT.toFixed(2)}, z={curZ.toFixed(2)}</text>
          <text x="360" y="280" fontSize="12.5" fontWeight="bold" fill={Math.abs(curZ - z0) < 0.08 ? TEAL : MUTED} textAnchor="middle">
            {Math.abs(curZ - z0) < 0.08 ? t('Point lies on the plane!', 'จุดอยู่บนระนาบพอดี!') : curZ < z0 ? t('Below plane', 'อยู่ใต้ระนาบ') : t('Above plane', 'อยู่เหนือระนาบ')}
          </text>
        </svg>
      </div>
      <div className="m2-lab__controls">
        <Slider label={t('Parameter t', 'พารามิเตอร์ t')} valueText={paramT.toFixed(2)} min={0} max={3.4} step={0.1} value={paramT} onChange={setParamT} />
        <Slider label={t('Plane height z₀', 'ระดับระนาบ z₀')} valueText={z0.toFixed(1)} min={2} max={6} step={0.5} value={z0} onChange={setZ0} />
        <Slider label={t('Rise rate dz/dt', 'อัตราขึ้น dz/dt')} valueText={dz.toFixed(1)} min={0.5} max={3} step={0.25} value={dz} onChange={setDz} />
      </div>
      <div className="m2-lab__stats">
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">{t('Current z(t)', 'ความสูง z(t)')}</span><span className="m2-lab__stat-val">{curZ.toFixed(2)}</span></div>
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">{t('Exact hit t*', 'จุดตัด t*')}</span><span className="m2-lab__stat-val m2-lab__stat-val--accent">{tHit.toFixed(2)}</span></div>
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">{t('Gap z(t) − z₀', 'ระยะต่างจากระนาบ')}</span><span className={`m2-lab__stat-val ${Math.abs(curZ - z0) < 0.08 ? 'm2-lab__stat-val--ok' : ''}`}>{(curZ - z0).toFixed(2)}</span></div>
      </div>
    </>
  );
}
