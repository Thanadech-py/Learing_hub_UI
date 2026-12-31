import { useMemo, useState } from 'react';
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

// 01: Contours of z = x^2 + y^2
export function Ch01ContoursLab() {
  const { t } = useLanguage();
  const [k, setK] = useState(2);
  const r = Math.sqrt(k);
  const cx = 210, cy = 148, s = 54;
  const ox = 435, oy = 242, sx = 62, sy = 40;

  const parabolaPts = useMemo(() => {
    const arr = [];
    for (let x = 0; x <= 2.15; x += 0.05) {
      arr.push(`${(ox + x * sx).toFixed(1)},${(oy - x * x * sy).toFixed(1)}`);
    }
    return arr.join(' ');
  }, []);

  const slope = r > 0 ? 2 * r : 0;

  return (
    <>
      <div className="m2-lab__canvas-wrap">
        <svg viewBox="0 0 720 296" className="m2-lab__svg" aria-label="Interactive contour map of z = x^2 + y^2">
          <rect width="720" height="296" rx="10" fill="#f5f9fc" />
          {[-2, -1, 0, 1, 2].map((v) => (
            <g key={v}>
              <line x1={cx - 125} y1={cy + v * s} x2={cx + 125} y2={cy + v * s} stroke={GRID} />
              <line x1={cx + v * s} y1={cy - 125} x2={cx + v * s} y2={cy + 125} stroke={GRID} />
            </g>
          ))}
          {[1, 2, 3, 4].map((lvl) => (
            <circle key={lvl} cx={cx} cy={cy} r={Math.sqrt(lvl) * s} fill="none" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 4" />
          ))}
          <line x1={cx - 125} y1={cy} x2={cx + 132} y2={cy} stroke={INK} strokeWidth="1.8" />
          <line x1={cx} y1={cy + 125} x2={cx} y2={cy - 125} stroke={INK} strokeWidth="1.8" />
          <text x={cx + 140} y={cy + 5} fontSize="13" fontWeight="bold" fill={INK}>x</text>
          <text x={cx} y={cy - 131} fontSize="13" fontWeight="bold" fill={INK} textAnchor="middle">y</text>

          <circle cx={cx} cy={cy} r={r * s} fill="rgba(16,92,170,0.08)" stroke={BLUE} strokeWidth="3" />
          <line x1={cx} y1={cy} x2={cx + r * s} y2={cy} stroke={ORANGE} strokeWidth="3" />
          <circle cx={cx + r * s} cy={cy} r="6" fill={ORANGE} stroke="#fff" strokeWidth="1.8" />
          <text x={cx + r * s / 2} y={cy - 10} fontSize="12" fontWeight="bold" fill={ORANGE} textAnchor="middle" style={halo}>
            r = {r.toFixed(2)}
          </text>
          <text x={cx} y={283} fontSize="12.5" fontWeight="bold" fill={MUTED} textAnchor="middle">
            {t('Top view: z = x² + y² = k', 'มองด้านบน: เส้นระดับ x² + y² = k')}
          </text>

          {[1, 2, 3, 4].map((lvl) => (
            <g key={lvl}>
              <line x1={ox} y1={oy - lvl * sy} x2={ox + 215} y2={oy - lvl * sy} stroke={GRID} strokeDasharray="4 4" />
              <text x={ox - 8} y={oy - lvl * sy + 4} fontSize="11.5" fontWeight="bold" fill={MUTED} textAnchor="end">z={lvl}</text>
            </g>
          ))}
          <polyline points={parabolaPts} fill="none" stroke={BLUE} strokeWidth="3" />
          <line x1={ox - 8} y1={oy} x2={ox + 225} y2={oy} stroke={INK} strokeWidth="1.8" />
          <line x1={ox} y1={oy + 8} x2={ox} y2={oy - 185} stroke={INK} strokeWidth="1.8" />
          <line x1={ox} y1={oy - k * sy} x2={ox + r * sx} y2={oy - k * sy} stroke={ORANGE} strokeWidth="1.8" strokeDasharray="5 3" />
          <line x1={ox + r * sx} y1={oy - k * sy} x2={ox + r * sx} y2={oy} stroke={ORANGE} strokeWidth="1.8" strokeDasharray="5 3" />
          <circle cx={ox + r * sx} cy={oy - k * sy} r="6.5" fill={ORANGE} stroke="#fff" strokeWidth="1.8" />
          <text x={ox + 232} y={oy + 5} fontSize="13" fontWeight="bold" fill={INK}>x</text>
          <text x={ox} y={oy - 191} fontSize="13" fontWeight="bold" fill={INK} textAnchor="middle">z</text>
          <text x={ox + 105} y={283} fontSize="12.5" fontWeight="bold" fill={MUTED} textAnchor="middle">
            {t('Side slice y = 0 (z = x²)', 'หน้าตัด y = 0 (z = x²)')}
          </text>
        </svg>
      </div>
      <div className="m2-lab__controls">
        <Slider label={t('Contour height k', 'ความสูงเส้นระดับ k')} valueText={k.toFixed(2)} min={0} max={4} step={0.1} value={k} onChange={setK} />
        <div className="m2-lab__presets">
          {[0.5, 1, 2, 3, 4].map((v) => (
            <button key={v} type="button" className={`m2-lab__preset ${Math.abs(k - v) < 0.01 ? 'm2-lab__preset--active' : ''}`} onClick={() => setK(v)}>
              k = {v}
            </button>
          ))}
        </div>
      </div>
      <div className="m2-lab__stats">
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">{t('Radius r = √k', 'รัศมี r = √k')}</span><span className="m2-lab__stat-val m2-lab__stat-val--accent">{r.toFixed(3)}</span></div>
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">{t('Area πk', 'พื้นที่วง πk')}</span><span className="m2-lab__stat-val">{(Math.PI * k).toFixed(3)}</span></div>
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">{t('Slope ∂z/∂x at (r,0)', 'ความชัน ∂z/∂x ที่ (r,0)')}</span><span className="m2-lab__stat-val">{slope.toFixed(3)}</span></div>
      </div>
    </>
  );
}

// 02: Limit paths for f(x,y) = xy / (x^2 + y^2)
export function Ch02LimitsLab() {
  const { t } = useLanguage();
  const [m, setM] = useState(1);
  const [dist, setDist] = useState(0.8);
  const limitVal = m / (1 + m * m);
  const cx = 195, cy = 148, s = 92;
  const ang = Math.atan(m);
  const px = dist * Math.cos(ang), py = dist * Math.sin(ang);
  const ox = 425, oy = 148, pw = 240, ph = 85;
  const yVal = oy - limitVal * 2 * ph;

  return (
    <>
      <div className="m2-lab__canvas-wrap">
        <svg viewBox="0 0 720 292" className="m2-lab__svg" aria-label="Interactive limit path explorer">
          <rect width="720" height="292" rx="10" fill="#f5f9fc" />
          {[-1, -0.5, 0.5, 1].map((v) => (
            <g key={v}>
              <line x1={cx - 115} y1={cy + v * s} x2={cx + 115} y2={cy + v * s} stroke={GRID} />
              <line x1={cx + v * s} y1={cy - 115} x2={cx + v * s} y2={cy + 115} stroke={GRID} />
            </g>
          ))}
          <line x1={cx - 115} y1={cy} x2={cx + 122} y2={cy} stroke={BLUE} strokeWidth="2.5" />
          <line x1={cx} y1={cy + 115} x2={cx} y2={cy - 115} stroke={INK} strokeWidth="1.8" />
          <line x1={cx - 1.2 * s * Math.cos(ang)} y1={cy + 1.2 * s * Math.sin(ang)} x2={cx + 1.2 * s * Math.cos(ang)} y2={cy - 1.2 * s * Math.sin(ang)} stroke={ORANGE} strokeWidth="3" />
          <circle cx={cx} cy={cy} r="6.5" fill="#f5f9fc" stroke={INK} strokeWidth="2.2" />
          <circle cx={cx + px * s} cy={cy - py * s} r="6.5" fill={ORANGE} stroke="#fff" strokeWidth="1.8" />
          <text x={cx + 128} y={cy + 5} fontSize="12.5" fontWeight="bold" fill={BLUE}>x</text>
          <text x={cx} y={cy - 122} fontSize="12.5" fontWeight="bold" fill={INK} textAnchor="middle">y</text>
          <text x={cx} y={280} fontSize="12.5" fontWeight="bold" fill={MUTED} textAnchor="middle">
            {t(`Approach along y = ${m.toFixed(1)}x`, `เข้าหา (0,0) ตามเส้น y = ${m.toFixed(1)}x`)}
          </text>

          <line x1={ox} y1={oy - ph} x2={ox + pw} y2={oy - ph} stroke={GRID} strokeDasharray="4 4" />
          <line x1={ox} y1={oy + ph} x2={ox + pw} y2={oy + ph} stroke={GRID} strokeDasharray="4 4" />
          <line x1={ox} y1={oy} x2={ox + pw + 8} y2={oy} stroke={BLUE} strokeWidth="3" />
          <line x1={ox} y1={oy + ph + 10} x2={ox} y2={oy - ph - 14} stroke={INK} strokeWidth="1.8" />
          <line x1={ox + 6} y1={yVal} x2={ox + pw} y2={yVal} stroke={ORANGE} strokeWidth="3.2" />
          <circle cx={ox + (dist / 1.2) * pw} cy={yVal} r="6.5" fill={ORANGE} stroke="#fff" strokeWidth="1.8" />
          <circle cx={ox} cy={oy} r="5.5" fill="#f5f9fc" stroke={BLUE} strokeWidth="2.2" />
          <circle cx={ox} cy={yVal} r="5.5" fill="#f5f9fc" stroke={ORANGE} strokeWidth="2.2" />
          <text x={ox - 8} y={oy - ph + 4} fontSize="11.5" fontWeight="bold" fill={MUTED} textAnchor="end">+0.5</text>
          <text x={ox - 8} y={oy + 4} fontSize="11.5" fontWeight="bold" fill={BLUE} textAnchor="end">0</text>
          <text x={ox - 8} y={oy + ph + 4} fontSize="11.5" fontWeight="bold" fill={MUTED} textAnchor="end">−0.5</text>
          <text x={ox + pw / 2} y={oy - ph - 22} fontSize="12.5" fontWeight="bold" fill={INK} textAnchor="middle">f(x, y) = m / (1 + m²)</text>
          <text x={ox + pw / 2} y={280} fontSize="12.5" fontWeight="bold" fill={Math.abs(limitVal) > 0.01 ? ORANGE : TEAL} textAnchor="middle">
            {Math.abs(limitVal) > 0.01
              ? t(`Path gives ${limitVal.toFixed(3)} ≠ 0 (limit fails!)`, `เส้นนี้ได้ ${limitVal.toFixed(3)} ≠ 0 (ไม่มีลิมิต!)`)
              : t('Matches axis (0), still NOT enough to prove existence', 'ตรงกับแกน (0) แต่ยังไม่พอสรุปว่ามีลิมิต')}
          </text>
        </svg>
      </div>
      <div className="m2-lab__controls">
        <Slider label={t('Line slope m (y = mx)', 'ความชันเส้นทาง m (y = mx)')} valueText={m.toFixed(1)} min={-3} max={3} step={0.1} value={m} onChange={setM} />
        <Slider label={t('Distance r to origin', 'ระยะ r ถึงจุดกำเนิด')} valueText={dist.toFixed(2)} min={0.05} max={1.1} step={0.05} value={dist} onChange={setDist} />
      </div>
      <div className="m2-lab__presets">
        {[{ l: 'y = 0', v: 0 }, { l: 'y = 0.5x', v: 0.5 }, { l: 'y = x', v: 1 }, { l: 'y = −x', v: -1 }, { l: 'y = 2x', v: 2 }].map((p) => (
          <button key={p.l} type="button" className={`m2-lab__preset ${Math.abs(m - p.v) < 0.01 ? 'm2-lab__preset--active' : ''}`} onClick={() => setM(p.v)}>{p.l}</button>
        ))}
      </div>
      <div className="m2-lab__stats">
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">f(x, y) = xy/(x²+y²)</span><span className="m2-lab__stat-val m2-lab__stat-val--accent">{limitVal.toFixed(3)}</span></div>
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">{t('Axis y = 0 value', 'ค่าตามแกน y = 0')}</span><span className="m2-lab__stat-val">0.000</span></div>
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">{t('Difference', 'ส่วนต่างจากแกน')}</span><span className={`m2-lab__stat-val ${Math.abs(limitVal) > 0.01 ? 'm2-lab__stat-val--warn' : 'm2-lab__stat-val--ok'}`}>{Math.abs(limitVal).toFixed(3)}</span></div>
      </div>
    </>
  );
}

// 03: Partial derivative slices of z = x^2 + 2y^2
export function Ch03PartialsLab() {
  const { t } = useLanguage();
  const [a, setA] = useState(1);
  const [b, setB] = useState(1);
  const z0 = a * a + 2 * b * b;
  const fx = 2 * a;
  const fy = 4 * b;
  const sx = 68, sy = 20, oy = 240;

  const makeCurve = (fn) => {
    const pts = [];
    for (let u = -1.7; u <= 1.71; u += 0.08) {
      const zv = fn(u);
      if (zv <= 10.2) pts.push(`${(u * sx).toFixed(1)},${(oy - zv * sy).toFixed(1)}`);
    }
    return pts.join(' ');
  };

  return (
    <>
      <div className="m2-lab__canvas-wrap">
        <svg viewBox="0 0 720 292" className="m2-lab__svg" aria-label="Interactive partial derivative slices">
          <rect width="720" height="292" rx="10" fill="#f5f9fc" />
          {[
            { ox: 175, u0: a, slope: fx, col: BLUE, lbl: `y = ${b.toFixed(1)}:  z = x² + ${(2 * b * b).toFixed(2)}`, v: 'x', fn: (u) => u * u + 2 * b * b, desc: `fₓ = ${fx.toFixed(2)}` },
            { ox: 535, u0: b, slope: fy, col: ORANGE, lbl: `x = ${a.toFixed(1)}:  z = ${(a * a).toFixed(2)} + 2y²`, v: 'y', fn: (u) => a * a + 2 * u * u, desc: `fᵧ = ${fy.toFixed(2)}` },
          ].map((pl) => {
            const tx1 = pl.u0 - 0.8, tz1 = z0 - 0.8 * pl.slope;
            const tx2 = pl.u0 + 0.8, tz2 = z0 + 0.8 * pl.slope;
            return (
              <g key={pl.v}>
                {[2, 4, 6, 8].map((zv) => (
                  <line key={zv} x1={pl.ox - 125} y1={oy - zv * sy} x2={pl.ox + 125} y2={oy - zv * sy} stroke={GRID} />
                ))}
                <g transform={`translate(${pl.ox}, 0)`}>
                  <polyline points={makeCurve(pl.fn)} fill="none" stroke={pl.col} strokeWidth="3" />
                </g>
                <line x1={pl.ox + tx1 * sx} y1={oy - tz1 * sy} x2={pl.ox + tx2 * sx} y2={oy - tz2 * sy} stroke={TEAL} strokeWidth="2.5" strokeDasharray="6 4" />
                <line x1={pl.ox - 125} y1={oy} x2={pl.ox + 130} y2={oy} stroke={INK} strokeWidth="1.8" />
                <line x1={pl.ox} y1={oy + 8} x2={pl.ox} y2={oy - 205} stroke={INK} strokeWidth="1.8" />
                <circle cx={pl.ox + pl.u0 * sx} cy={oy - z0 * sy} r="6" fill={pl.col} stroke="#fff" strokeWidth="1.8" />
                <text x={pl.ox} y={24} fontSize="13.5" fontWeight="bold" fill={pl.col} textAnchor="middle">{pl.lbl}</text>
                <text x={pl.ox + 137} y={oy + 5} fontSize="13" fontWeight="bold" fill={INK}>{pl.v}</text>
                <text x={pl.ox} y={280} fontSize="13" fontWeight="bold" fill={TEAL} textAnchor="middle">{pl.desc}</text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="m2-lab__controls">
        <Slider label={t('Point x = a', 'จุด x = a')} valueText={a.toFixed(1)} min={-1.4} max={1.4} step={0.1} value={a} onChange={setA} />
        <Slider label={t('Point y = b', 'จุด y = b')} valueText={b.toFixed(1)} min={-1.4} max={1.4} step={0.1} value={b} onChange={setB} />
      </div>
      <div className="m2-lab__stats">
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">{t('Height z = a²+2b²', 'ความสูง z')}</span><span className="m2-lab__stat-val">{z0.toFixed(2)}</span></div>
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">fₓ = 2a</span><span className="m2-lab__stat-val" style={{ color: BLUE }}>{fx.toFixed(2)}</span></div>
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">fᵧ = 4b</span><span className="m2-lab__stat-val" style={{ color: ORANGE }}>{fy.toFixed(2)}</span></div>
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">{t('Steeper slice', 'แนวที่ชันกว่า')}</span><span className="m2-lab__stat-val m2-lab__stat-val--accent">{Math.abs(fx) === Math.abs(fy) ? 'Equal' : Math.abs(fy) > Math.abs(fx) ? 'y-slice' : 'x-slice'}</span></div>
      </div>
    </>
  );
}

// 04: Signed chain rule flow dT/dt = Tx dx/dt + Ty dy/dt
export function Ch04ChainRuleLab() {
  const { t } = useLanguage();
  const [tx, setTx] = useState(3);
  const [ty, setTy] = useState(-2);
  const [vx, setVx] = useState(2);
  const [vy, setVy] = useState(1.5);
  const px = tx * vx;
  const py = ty * vy;
  const total = px + py;

  const colFor = (v) => (v > 0.01 ? ORANGE : v < -0.01 ? BLUE : MUTED);

  return (
    <>
      <div className="m2-lab__canvas-wrap">
        <svg viewBox="0 0 720 264" className="m2-lab__svg" aria-label="Interactive chain rule rate diagram">
          <rect width="720" height="264" rx="10" fill="#f5f9fc" />
          <line x1="158" y1="108" x2="298" y2="68" stroke={colFor(vx)} strokeWidth="3.2" />
          <line x1="158" y1="136" x2="298" y2="178" stroke={colFor(vy)} strokeWidth="3.2" />
          <line x1="422" y1="68" x2="548" y2="108" stroke={colFor(px)} strokeWidth="3.5" />
          <line x1="422" y1="178" x2="548" y2="136" stroke={colFor(py)} strokeWidth="3.5" />

          <rect x="70" y="90" width="90" height="64" rx="12" fill="#d9ebfa" stroke={BLUE} strokeWidth="2.4" />
          <text x="115" y="120" fontSize="16" fontWeight="bold" fill={INK} textAnchor="middle">t</text>
          <text x="115" y="139" fontSize="11.5" fontWeight="bold" fill={MUTED} textAnchor="middle">time (s)</text>

          <rect x="298" y="34" width="124" height="62" rx="12" fill="#d2f0eb" stroke={TEAL} strokeWidth="2.4" />
          <text x="360" y="61" fontSize="15" fontWeight="bold" fill={INK} textAnchor="middle">x(t)</text>
          <text x="360" y="81" fontSize="12" fontWeight="bold" fill={colFor(px)} textAnchor="middle">{px >= 0 ? '+' : ''}{px.toFixed(1)} °C/s</text>

          <rect x="298" y="146" width="124" height="62" rx="12" fill="#d2f0eb" stroke={TEAL} strokeWidth="2.4" />
          <text x="360" y="173" fontSize="15" fontWeight="bold" fill={INK} textAnchor="middle">y(t)</text>
          <text x="360" y="193" fontSize="12" fontWeight="bold" fill={colFor(py)} textAnchor="middle">{py >= 0 ? '+' : ''}{py.toFixed(1)} °C/s</text>

          <rect x="548" y="84" width="120" height="74" rx="12" fill={total >= 0 ? '#fce3d5' : '#d9ebfa'} stroke={colFor(total)} strokeWidth="2.6" />
          <text x="608" y="116" fontSize="15" fontWeight="bold" fill={INK} textAnchor="middle">dT/dt</text>
          <text x="608" y="139" fontSize="14.5" fontWeight="bold" fill={colFor(total)} textAnchor="middle">{total >= 0 ? '+' : ''}{total.toFixed(1)} °C/s</text>

          <text x="220" y="70" fontSize="12.5" fontWeight="bold" fill={INK} textAnchor="middle" style={halo}>dx/dt = {vx.toFixed(1)}</text>
          <text x="220" y="182" fontSize="12.5" fontWeight="bold" fill={INK} textAnchor="middle" style={halo}>dy/dt = {vy.toFixed(1)}</text>
          <text x="492" y="70" fontSize="12.5" fontWeight="bold" fill={INK} textAnchor="middle" style={halo}>Tₓ = {tx.toFixed(1)}</text>
          <text x="492" y="182" fontSize="12.5" fontWeight="bold" fill={INK} textAnchor="middle" style={halo}>Tᵧ = {ty.toFixed(1)}</text>

          <text x="360" y="242" fontSize="13.5" fontWeight="bold" fill={colFor(total)} textAnchor="middle">
            {total > 0.01 ? t('Net warming', 'อุณหภูมิสุทธิเพิ่มขึ้น (ร้อนขึ้น)') : total < -0.01 ? t('Net cooling', 'อุณหภูมิสุทธิลดลง (เย็นลง)') : t('Instantaneously constant', 'อุณหภูมิคงที่ชั่วขณะ')}
          </text>
        </svg>
      </div>
      <div className="m2-lab__controls">
        <Slider label="Tₓ (°C/m)" valueText={tx.toFixed(1)} min={-5} max={5} step={0.5} value={tx} onChange={setTx} />
        <Slider label="Tᵧ (°C/m)" valueText={ty.toFixed(1)} min={-5} max={5} step={0.5} value={ty} onChange={setTy} />
        <Slider label="dx/dt (m/s)" valueText={vx.toFixed(1)} min={-4} max={4} step={0.5} value={vx} onChange={setVx} />
        <Slider label="dy/dt (m/s)" valueText={vy.toFixed(1)} min={-4} max={4} step={0.5} value={vy} onChange={setVy} />
      </div>
      <div className="m2-lab__stats">
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">Tₓ · dx/dt</span><span className="m2-lab__stat-val">{px.toFixed(2)} °C/s</span></div>
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">Tᵧ · dy/dt</span><span className="m2-lab__stat-val">{py.toFixed(2)} °C/s</span></div>
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">{t('Total dT/dt', 'อัตราเปลี่ยนสุทธิ')}</span><span className="m2-lab__stat-val m2-lab__stat-val--accent">{total.toFixed(2)} °C/s</span></div>
      </div>
    </>
  );
}

// 05: Quadratic form classifier z = A x^2 + 2 B x y + C y^2
export function Ch05SaddleLab() {
  const { t } = useLanguage();
  const [A, setA] = useState(1);
  const [B, setB] = useState(0);
  const [C, setC] = useState(-1);
  const fxx = 2 * A, fyy = 2 * C, fxy = 2 * B;
  const D = fxx * fyy - fxy * fxy;

  const status =
    D < -0.01
      ? { txt: t('Saddle Point (D < 0)', 'จุดอาน (D < 0)'), col: ORANGE }
      : D > 0.01
      ? fxx > 0
        ? { txt: t('Local Minimum (D > 0, fₓₓ > 0)', 'ต่ำสุดเฉพาะที่ (D > 0, fₓₓ > 0)'), col: TEAL }
        : { txt: t('Local Maximum (D > 0, fₓₓ < 0)', 'สูงสุดเฉพาะที่ (D > 0, fₓₓ < 0)'), col: BLUE }
      : { txt: t('Inconclusive (D = 0)', 'สรุปไม่ได้ (D = 0)'), col: PURPLE };

  const gridCells = useMemo(() => {
    const cells = [];
    const n = 22;
    const size = 200 / n;
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        const x = -2 + ((i + 0.5) / n) * 4;
        const y = 2 - ((j + 0.5) / n) * 4;
        const z = A * x * x + 2 * B * x * y + C * y * y;
        const clamped = Math.max(-1, Math.min(1, z / 6));
        const fill =
          clamped >= 0
            ? `rgba(0, 120, 109, ${0.08 + clamped * 0.65})`
            : `rgba(181, 74, 27, ${0.08 + Math.abs(clamped) * 0.65})`;
        cells.push(<rect key={`${i}-${j}`} x={470 + i * size} y={42 + j * size} width={size + 0.5} height={size + 0.5} fill={fill} />);
      }
    }
    return cells;
  }, [A, B, C]);

  const sliceCurve = (coeff, ox) => {
    const pts = [];
    for (let u = -1.6; u <= 1.61; u += 0.1) {
      const z = coeff * u * u;
      if (Math.abs(z) <= 3.6) pts.push(`${(ox + u * 52).toFixed(1)},${(148 - z * 28).toFixed(1)}`);
    }
    return pts.join(' ');
  };

  return (
    <>
      <div className="m2-lab__canvas-wrap">
        <svg viewBox="0 0 720 286" className="m2-lab__svg" aria-label="Interactive quadratic surface classifier">
          <rect width="720" height="286" rx="10" fill="#f5f9fc" />
          {[
            { ox: 130, coef: A, lbl: `y=0: z = ${A.toFixed(1)}x²`, v: 'x', col: TEAL },
            { ox: 345, coef: C, lbl: `x=0: z = ${C.toFixed(1)}y²`, v: 'y', col: ORANGE },
          ].map((pl) => (
            <g key={pl.v}>
              <line x1={pl.ox - 88} y1="148" x2={pl.ox + 92} y2="148" stroke={INK} strokeWidth="1.5" />
              <line x1={pl.ox} y1="246" x2={pl.ox} y2="48" stroke={INK} strokeWidth="1.5" />
              <polyline points={sliceCurve(pl.coef, pl.ox)} fill="none" stroke={pl.col} strokeWidth="3.2" />
              <circle cx={pl.ox} cy="148" r="5" fill={INK} />
              <text x={pl.ox} y="30" fontSize="13" fontWeight="bold" fill={pl.col} textAnchor="middle">{pl.lbl}</text>
              <text x={pl.ox} y="272" fontSize="12" fontWeight="bold" fill={MUTED} textAnchor="middle">{pl.v}-slice</text>
            </g>
          ))}
          <g>
            {gridCells}
            <rect x="470" y="42" width="200" height="200" fill="none" stroke={INK} strokeWidth="1.8" />
            <line x1="470" y1="142" x2="670" y2="142" stroke="#ffffff" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="570" y1="42" x2="570" y2="242" stroke="#ffffff" strokeWidth="1" strokeDasharray="3 3" />
            <circle cx="570" cy="142" r="4.5" fill={INK} stroke="#fff" strokeWidth="1.5" />
            <text x="570" y="30" fontSize="13" fontWeight="bold" fill={INK} textAnchor="middle">{t('Height map (+ teal / − orange)', 'แผนที่ความสูง (+ เขียว / − ส้ม)')}</text>
            <text x="570" y="272" fontSize="12.5" fontWeight="bold" fill={status.col} textAnchor="middle">{status.txt}</text>
          </g>
        </svg>
      </div>
      <div className="m2-lab__presets">
        {[
          { l: t('Saddle', 'จุดอาน'), a: 1, b: 0, c: -1 },
          { l: t('Local Min', 'ต่ำสุด'), a: 1, b: 0, c: 1 },
          { l: t('Local Max', 'สูงสุด'), a: -1, b: 0, c: -1 },
          { l: t('Cross-term Saddle', 'ไขว้จนเป็นอาน'), a: 1, b: 1.5, c: 1 },
          { l: 'D = 0', a: 1, b: 1, c: 1 },
        ].map((p) => (
          <button key={p.l} type="button" className="m2-lab__preset" onClick={() => { setA(p.a); setB(p.b); setC(p.c); }}>{p.l}</button>
        ))}
      </div>
      <div className="m2-lab__controls">
        <Slider label="A (x²)" valueText={A.toFixed(1)} min={-2} max={2} step={0.2} value={A} onChange={setA} />
        <Slider label="B (2Bxy)" valueText={B.toFixed(1)} min={-2} max={2} step={0.2} value={B} onChange={setB} />
        <Slider label="C (y²)" valueText={C.toFixed(1)} min={-2} max={2} step={0.2} value={C} onChange={setC} />
      </div>
      <div className="m2-lab__stats">
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">D = fₓₓfᵧᵧ − fₓᵧ²</span><span className="m2-lab__stat-val" style={{ color: status.col }}>{D.toFixed(2)}</span></div>
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">fₓₓ / fᵧᵧ</span><span className="m2-lab__stat-val">{fxx.toFixed(1)} / {fyy.toFixed(1)}</span></div>
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">{t('Classification', 'ผลการจำแนก')}</span><span className="m2-lab__stat-val" style={{ color: status.col }}>{status.txt}</span></div>
      </div>
    </>
  );
}

// 06: Nearest point in triangle x>=0, y>=0, x+y<=4
function projectToTriangle(px, py) {
  if (px >= 0 && py >= 0 && px + py <= 4) return { x: px, y: py, where: 'Interior' };
  const cands = [
    { x: Math.max(0, Math.min(4, px)), y: 0, where: 'Edge y = 0' },
    { x: 0, y: Math.max(0, Math.min(4, py)), where: 'Edge x = 0' },
  ];
  const t = Math.max(0, Math.min(1, (4 - py + px) / 8));
  const hx = 4 * t, hy = 4 * (1 - t);
  cands.push({ x: hx, y: hy, where: t === 0 ? 'Corner (0,4)' : t === 1 ? 'Corner (4,0)' : 'Edge x + y = 4' });
  let best = cands[0], bd = Infinity;
  for (const c of cands) {
    const d = (c.x - px) ** 2 + (c.y - py) ** 2;
    if (d < bd) { bd = d; best = c; }
  }
  if (best.x === 0 && best.y === 0) best.where = 'Corner (0,0)';
  return best;
}

export function Ch06OptimizationLab() {
  const { t } = useLanguage();
  const [px, setPx] = useState(3);
  const [py, setPy] = useState(2);
  const best = projectToTriangle(px, py);
  const dist = Math.hypot(best.x - px, best.y - py);
  const ox = 175, oy = 246, s = 50;

  return (
    <>
      <div className="m2-lab__canvas-wrap">
        <svg viewBox="0 0 720 292" className="m2-lab__svg" aria-label="Interactive constrained optimization on triangle">
          <rect width="720" height="292" rx="10" fill="#f5f9fc" />
          {[0, 1, 2, 3, 4, 5].map((v) => (
            <g key={v}>
              <line x1={ox} y1={oy - v * s} x2={ox + 5 * s} y2={oy - v * s} stroke={GRID} />
              <line x1={ox + v * s} y1={oy} x2={ox + v * s} y2={oy - 4.6 * s} stroke={GRID} />
            </g>
          ))}
          <polygon points={`${ox},${oy} ${ox + 4 * s},${oy} ${ox},${oy - 4 * s}`} fill="#d2f0eb" stroke={TEAL} strokeWidth="2.5" />
          <line x1={ox - 10} y1={oy} x2={ox + 5.1 * s} y2={oy} stroke={INK} strokeWidth="1.8" />
          <line x1={ox} y1={oy + 10} x2={ox} y2={oy - 4.6 * s} stroke={INK} strokeWidth="1.8" />
          {dist > 0.01 && (
            <circle cx={ox + px * s} cy={oy - py * s} r={dist * s} fill="none" stroke={ORANGE} strokeWidth="2" strokeDasharray="5 4" />
          )}
          <line x1={ox + px * s} y1={oy - py * s} x2={ox + best.x * s} y2={oy - best.y * s} stroke={ORANGE} strokeWidth="2.5" />
          <circle cx={ox + px * s} cy={oy - py * s} r="6.5" fill={BLUE} stroke="#fff" strokeWidth="1.8" />
          <circle cx={ox + best.x * s} cy={oy - best.y * s} r="6.5" fill={ORANGE} stroke="#fff" strokeWidth="1.8" />
          <text x={ox + px * s + 10} y={oy - py * s - 8} fontSize="12" fontWeight="bold" fill={BLUE} style={halo}>Target ({px.toFixed(1)}, {py.toFixed(1)})</text>
          <text x={ox + best.x * s - 10} y={oy - best.y * s + 18} fontSize="12" fontWeight="bold" fill={ORANGE} textAnchor="end" style={halo}>({best.x.toFixed(2)}, {best.y.toFixed(2)})</text>
          <text x={ox + 5.2 * s} y={oy + 5} fontSize="13" fontWeight="bold" fill={INK}>x</text>
          <text x={ox} y={oy - 4.7 * s} fontSize="13" fontWeight="bold" fill={INK} textAnchor="middle">y</text>

          <rect x="468" y="88" width="220" height="118" rx="10" fill="#fff" stroke={GRID} strokeWidth="1.8" />
          <text x="578" y="116" fontSize="13" fontWeight="bold" fill={TEAL} textAnchor="middle">{t('Active Constraint', 'ตำแหน่งจุดใกล้สุด')}</text>
          <text x="578" y="144" fontSize="15" fontWeight="bold" fill={INK} textAnchor="middle">{best.where}</text>
          <text x="578" y="176" fontSize="13.5" fontWeight="bold" fill={ORANGE} textAnchor="middle">d = {dist.toFixed(3)}</text>
        </svg>
      </div>
      <div className="m2-lab__controls">
        <Slider label="Target x" valueText={px.toFixed(1)} min={0} max={4.5} step={0.1} value={px} onChange={setPx} />
        <Slider label="Target y" valueText={py.toFixed(1)} min={0} max={4.5} step={0.1} value={py} onChange={setPy} />
      </div>
      <div className="m2-lab__presets">
        <button type="button" className="m2-lab__preset" onClick={() => { setPx(3); setPy(2); }}>(3, 2) → edge</button>
        <button type="button" className="m2-lab__preset" onClick={() => { setPx(4.5); setPy(0.2); }}>(4.5, 0.2) → corner</button>
        <button type="button" className="m2-lab__preset" onClick={() => { setPx(1.2); setPy(1.0); }}>(1.2, 1.0) → interior</button>
      </div>
      <div className="m2-lab__stats">
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">{t('Nearest (x*, y*)', 'จุดใกล้สุด')}</span><span className="m2-lab__stat-val m2-lab__stat-val--accent">({best.x.toFixed(2)}, {best.y.toFixed(2)})</span></div>
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">{t('Distance d', 'ระยะสั้นสุด d')}</span><span className="m2-lab__stat-val">{dist.toFixed(3)}</span></div>
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">{t('Case', 'กรณีที่เกิด')}</span><span className="m2-lab__stat-val">{best.where}</span></div>
      </div>
    </>
  );
}

// 07: Double integral strip sweep over 0<=x<=2, 0<=y<=2-x
export function Ch07DoubleIntegralLab() {
  const { t } = useLanguage();
  const [nStrips, setNStrips] = useState(8);
  const [activeIdx, setActiveIdx] = useState(2);
  const [order, setOrder] = useState('dydx');
  const safeIdx = Math.min(activeIdx, nStrips - 1);
  const ox = 160, oy = 244, s = 92;
  const dw = 2 / nStrips;

  let midSum = 0;
  const strips = [];
  for (let i = 0; i < nStrips; i++) {
    const u0 = i * dw;
    const um = u0 + dw / 2;
    const len = 2 - um;
    midSum += len * dw;
    const isAct = i === safeIdx;
    const fill = isAct ? ORANGE : TEAL;
    const op = isAct ? 0.72 : 0.25;
    if (order === 'dydx') {
      strips.push(<rect key={i} x={ox + u0 * s} y={oy - len * s} width={dw * s} height={len * s} fill={fill} fillOpacity={op} stroke={fill} strokeWidth={isAct ? 2 : 1} />);
    } else {
      strips.push(<rect key={i} x={ox} y={oy - (u0 + dw) * s} width={len * s} height={dw * s} fill={fill} fillOpacity={op} stroke={fill} strokeWidth={isAct ? 2 : 1} />);
    }
  }
  const activePos = safeIdx * dw + dw / 2;
  const activeLen = 2 - activePos;

  return (
    <>
      <div className="m2-lab__canvas-wrap">
        <svg viewBox="0 0 720 288" className="m2-lab__svg" aria-label="Interactive double integral strips">
          <rect width="720" height="288" rx="10" fill="#f5f9fc" />
          <polygon points={`${ox},${oy} ${ox + 2 * s},${oy} ${ox},${oy - 2 * s}`} fill="#d9ebfa" stroke={BLUE} strokeWidth="2.4" />
          {strips}
          <line x1={ox - 12} y1={oy} x2={ox + 2.3 * s} y2={oy} stroke={INK} strokeWidth="1.8" />
          <line x1={ox} y1={oy + 12} x2={ox} y2={oy - 2.2 * s} stroke={INK} strokeWidth="1.8" />
          <text x={ox + 1.0 * s} y={oy - 1.25 * s} fontSize="13.5" fontWeight="bold" fill={BLUE} style={halo}>x + y = 2</text>
          <text x={ox + 2.38 * s} y={oy + 5} fontSize="13" fontWeight="bold" fill={INK}>x</text>
          <text x={ox} y={oy - 2.3 * s} fontSize="13" fontWeight="bold" fill={INK} textAnchor="middle">y</text>

          <rect x="435" y="72" width="250" height="148" rx="10" fill="#fff" stroke={GRID} strokeWidth="1.8" />
          <text x="560" y="102" fontSize="13.5" fontWeight="bold" fill={INK} textAnchor="middle">{order === 'dydx' ? 'Order: dy dx (vertical)' : 'Order: dx dy (horizontal)'}</text>
          <text x="560" y="132" fontSize="13" fontWeight="bold" fill={ORANGE} textAnchor="middle">{order === 'dydx' ? `x = ${activePos.toFixed(2)} → height = ${activeLen.toFixed(2)}` : `y = ${activePos.toFixed(2)} → width = ${activeLen.toFixed(2)}`}</text>
          <text x="560" y="164" fontSize="13" fontWeight="bold" fill={TEAL} textAnchor="middle">Midpoint sum = {midSum.toFixed(4)}</text>
          <text x="560" y="192" fontSize="12.5" fontWeight="bold" fill={MUTED} textAnchor="middle">Exact area = 2.0000</text>
        </svg>
      </div>
      <div className="m2-lab__presets">
        <button type="button" className={`m2-lab__preset ${order === 'dydx' ? 'm2-lab__preset--active' : ''}`} onClick={() => setOrder('dydx')}>dy dx ({t('vertical', 'แนวตั้ง')})</button>
        <button type="button" className={`m2-lab__preset ${order === 'dxdy' ? 'm2-lab__preset--active' : ''}`} onClick={() => setOrder('dxdy')}>dx dy ({t('horizontal', 'แนวนอน')})</button>
      </div>
      <div className="m2-lab__controls">
        <Slider label={t('Number of strips N', 'จำนวนแถบ N')} valueText={String(nStrips)} min={2} max={24} step={1} value={nStrips} onChange={setNStrips} />
        <Slider label={t('Highlight strip #', 'แถบที่เลือก #')} valueText={String(safeIdx + 1)} min={0} max={nStrips - 1} step={1} value={safeIdx} onChange={setActiveIdx} />
      </div>
      <div className="m2-lab__stats">
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">{t('Active strip length', 'ความยาวแถบที่เลือก')}</span><span className="m2-lab__stat-val m2-lab__stat-val--accent">{activeLen.toFixed(3)}</span></div>
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">{t('Strip area', 'พื้นที่แถบนี้')}</span><span className="m2-lab__stat-val">{(activeLen * dw).toFixed(3)}</span></div>
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">{t('Total sum (exact = 2)', 'ผลรวม (จริง = 2)')}</span><span className="m2-lab__stat-val m2-lab__stat-val--ok">{midSum.toFixed(4)}</span></div>
      </div>
    </>
  );
}

// 08: Polar area patch scaling
export function Ch08PolarLab() {
  const { t } = useLanguage();
  const [r, setR] = useState(2.5);
  const [dTheta, setDTheta] = useState(0.5);
  const [dr, setDr] = useState(0.5);
  const cx = 175, cy = 248, s = 54;
  const t1 = 0.28, t2 = t1 + dTheta;

  const sectorPath = (ri, ro) => {
    const p1x = cx + ri * s * Math.cos(t1), p1y = cy - ri * s * Math.sin(t1);
    const p2x = cx + ro * s * Math.cos(t1), p2y = cy - ro * s * Math.sin(t1);
    const p3x = cx + ro * s * Math.cos(t2), p3y = cy - ro * s * Math.sin(t2);
    const p4x = cx + ri * s * Math.cos(t2), p4y = cy - ri * s * Math.sin(t2);
    return `M ${p1x.toFixed(1)} ${p1y.toFixed(1)} L ${p2x.toFixed(1)} ${p2y.toFixed(1)} A ${(ro * s).toFixed(1)} ${(ro * s).toFixed(1)} 0 0 0 ${p3x.toFixed(1)} ${p3y.toFixed(1)} L ${p4x.toFixed(1)} ${p4y.toFixed(1)} A ${(ri * s).toFixed(1)} ${(ri * s).toFixed(1)} 0 0 1 ${p1x.toFixed(1)} ${p1y.toFixed(1)} Z`;
  };

  const refArea = 0.5 * ((1 + dr) ** 2 - 1) * dTheta;
  const curArea = 0.5 * ((r + dr) ** 2 - r ** 2) * dTheta;
  const approxArea = r * dr * dTheta;

  return (
    <>
      <div className="m2-lab__canvas-wrap">
        <svg viewBox="0 0 720 292" className="m2-lab__svg" aria-label="Interactive polar patch area scaling">
          <rect width="720" height="292" rx="10" fill="#f5f9fc" />
          {[1, 2, 3, 4].map((rv) => (
            <path key={rv} d={`M ${cx + rv * s} ${cy} A ${rv * s} ${rv * s} 0 0 0 ${cx + rv * s * Math.cos(1.4)} ${cy - rv * s * Math.sin(1.4)}`} fill="none" stroke={GRID} />
          ))}
          <line x1={cx - 10} y1={cy} x2={cx + 235} y2={cy} stroke={INK} strokeWidth="1.8" />
          <line x1={cx} y1={cy + 10} x2={cx} y2={cy - 220} stroke={INK} strokeWidth="1.8" />
          <line x1={cx} y1={cy} x2={cx + 4.1 * s * Math.cos(t1)} y2={cy - 4.1 * s * Math.sin(t1)} stroke={MUTED} strokeDasharray="4 4" />
          <line x1={cx} y1={cy} x2={cx + 4.1 * s * Math.cos(t2)} y2={cy - 4.1 * s * Math.sin(t2)} stroke={MUTED} strokeDasharray="4 4" />
          <path d={sectorPath(1, 1 + dr)} fill="#d9ebfa" stroke={BLUE} strokeWidth="2.2" />
          <path d={sectorPath(r, r + dr)} fill="#fce3d5" stroke={ORANGE} strokeWidth="2.4" />
          <text x={cx + (1 + dr / 2) * s * Math.cos((t1 + t2) / 2)} y={cy - (1 + dr / 2) * s * Math.sin((t1 + t2) / 2) + 4} fontSize="11.5" fontWeight="bold" fill={BLUE} textAnchor="middle" style={halo}>ref</text>
          <text x={cx + (r + dr / 2) * s * Math.cos((t1 + t2) / 2)} y={cy - (r + dr / 2) * s * Math.sin((t1 + t2) / 2) + 4} fontSize="12" fontWeight="bold" fill={ORANGE} textAnchor="middle" style={halo}>A</text>

          <rect x="440" y="74" width="245" height="148" rx="10" fill="#fff" stroke={GRID} strokeWidth="1.8" />
          <text x="562" y="106" fontSize="13.5" fontWeight="bold" fill={INK} textAnchor="middle">{t('Outer vs Reference (r₀ = 1)', 'เทียบชิ้นนอกกับ r₀ = 1')}</text>
          <text x="562" y="138" fontSize="13" fontWeight="bold" fill={BLUE} textAnchor="middle">Ref area = {refArea.toFixed(3)}</text>
          <text x="562" y="166" fontSize="13" fontWeight="bold" fill={ORANGE} textAnchor="middle">Exact patch = {curArea.toFixed(3)}</text>
          <text x="562" y="196" fontSize="13" fontWeight="bold" fill={TEAL} textAnchor="middle">Ratio = {(curArea / refArea).toFixed(2)}×</text>
        </svg>
      </div>
      <div className="m2-lab__controls">
        <Slider label={t('Inner radius r', 'รัศมีใน r')} valueText={r.toFixed(2)} min={0.5} max={3.2} step={0.1} value={r} onChange={setR} />
        <Slider label="Δθ (rad)" valueText={dTheta.toFixed(2)} min={0.15} max={0.95} step={0.05} value={dTheta} onChange={setDTheta} />
        <Slider label="Δr" valueText={dr.toFixed(2)} min={0.2} max={0.8} step={0.05} value={dr} onChange={setDr} />
      </div>
      <div className="m2-lab__stats">
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">{t('Arc length r Δθ', 'ความยาวโค้ง r Δθ')}</span><span className="m2-lab__stat-val">{(r * dTheta).toFixed(3)}</span></div>
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">{t('Approx r Δr Δθ', 'ประมาณ r Δr Δθ')}</span><span className="m2-lab__stat-val">{approxArea.toFixed(3)}</span></div>
        <div className="m2-lab__stat"><span className="m2-lab__stat-label">{t('Exact patch area', 'พื้นที่จริง')}</span><span className="m2-lab__stat-val m2-lab__stat-val--accent">{curArea.toFixed(3)}</span></div>
      </div>
    </>
  );
}
