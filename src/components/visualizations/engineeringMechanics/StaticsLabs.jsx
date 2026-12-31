import { useState } from 'react';
import { useLanguage } from '../../../i18n/LanguageContext.jsx';
import './EngineeringMechanicsViz.css';

function projIso(x, y, z, cx = 290, cy = 195, scale = 34) {
  return [cx + (y - x) * Math.cos(Math.PI / 6) * scale, cy + (x + y) * Math.sin(Math.PI / 6) * scale - z * scale];
}

export function ParticleEquilibrium2DViz() {
  const { t } = useLanguage();
  const [weight, setWeight] = useState(160);
  const [runA, setRunA] = useState(3);
  const [riseB, setRiseB] = useState(4);

  const hyp = Math.hypot(runA, riseB) || 1;
  const uy = riseB / hyp;
  const ux = runA / hyp;
  const tension = weight / (2 * uy);
  const tx = tension * ux;
  const ty = tension * uy;
  const thetaDeg = (Math.atan2(riseB, runA) * 180) / Math.PI;

  const ox = 290;
  const oy = 175;
  const dx = Math.min(180, 120 * (runA / Math.max(runA, riseB)));
  const dy = Math.min(115, 120 * (riseB / Math.max(runA, riseB)));

  return (
    <div className="em-viz">
      <div className="em-viz__panel">
        <div className="em-viz__notice">
          <span className="em-viz__notice-dot" aria-hidden="true" />
          <span>
            {t(
              'Default matches symmetric 3-4-5 cables (−3,4)/5 and (3,4)/5 holding W = 160 N -> T₁ = T₂ = 100 N.',
              'ค่าเริ่มต้นตรงกับตัวอย่างสาย (-3,4)/5 และ (3,4)/5 รับน้ำหนัก W = 160 N -> T₁ = T₂ = 100 N'
            )}
          </span>
        </div>

        <div className="em-viz__chart-wrap">
          <svg className="em-viz__svg" viewBox="0 0 580 280" role="img" aria-label="2D particle equilibrium FBD">
            <defs>
              <marker id="emP1Arr" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto">
                <polygon points="0 0, 8 3.5, 0 7" fill="var(--accent)" />
              </marker>
              <marker id="emP1W" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto">
                <polygon points="0 0, 8 3.5, 0 7" fill="var(--negative)" />
              </marker>
            </defs>
            <line x1="60" y1={oy} x2="520" y2={oy} className="em-viz__axis" strokeDasharray="4 4" />
            <line x1={ox} y1="24" x2={ox} y2="262" className="em-viz__axis" strokeDasharray="4 4" />
            <line x1={ox - dx - 28} y1={oy - dy - 16} x2={ox + dx + 28} y2={oy - dy - 16} stroke="var(--text-muted)" strokeWidth="3" />
            <line x1={ox} y1={oy} x2={ox - dx} y2={oy - dy} stroke="var(--accent)" strokeWidth="3" markerEnd="url(#emP1Arr)" />
            <line x1={ox} y1={oy} x2={ox + dx} y2={oy - dy} stroke="var(--accent)" strokeWidth="3" markerEnd="url(#emP1Arr)" />
            <line x1={ox} y1={oy} x2={ox} y2={oy + 76} stroke="var(--negative)" strokeWidth="3.2" markerEnd="url(#emP1W)" />
            <circle cx={ox} cy={oy} r="7" fill="var(--surface)" stroke="var(--accent)" strokeWidth="2.5" />
            <text x={ox - dx - 18} y={oy - dy + 16} className="em-viz__label">T₁ = {tension.toFixed(1)} N</text>
            <text x={ox + dx - 68} y={oy - dy + 16} className="em-viz__label">T₂ = {tension.toFixed(1)} N</text>
            <text x={ox + 12} y={oy + 72} className="em-viz__label">W = {weight} N</text>
            <text x={ox + 12} y="34" className="em-viz__tick">+y</text>
            <text x="506" y={oy - 8} className="em-viz__tick">+x</text>
          </svg>
        </div>

        <div className="em-viz__controls-grid">
          <label className="em-viz__slider-row">
            <span>{t('Load W', 'น้ำหนัก W')}: <strong>{weight} N</strong></span>
            <input type="range" min="40" max="400" step="20" value={weight} onChange={(e) => setWeight(Number(e.target.value))} />
          </label>
          <label className="em-viz__slider-row">
            <span>{t('Horizontal run', 'ระยะราบ (run)')}: <strong>{runA}</strong></span>
            <input type="range" min="1" max="8" step="1" value={runA} onChange={(e) => setRunA(Number(e.target.value))} />
          </label>
          <label className="em-viz__slider-row">
            <span>{t('Vertical rise', 'ระยะตั้ง (rise)')}: <strong>{riseB}</strong></span>
            <input type="range" min="1" max="8" step="1" value={riseB} onChange={(e) => setRiseB(Number(e.target.value))} />
          </label>
        </div>

        <div className="em-viz__stats">
          <div className="em-viz__stat">
            <span className="em-viz__stat-label">{t('Cable tension T₁ = T₂', 'แรงตึงสาย T₁ = T₂')}</span>
            <span className="em-viz__stat-val em-viz__stat-val--accent">{tension.toFixed(2)} N</span>
          </div>
          <div className="em-viz__stat">
            <span className="em-viz__stat-label">{t('Angle atan2(rise, run)', 'มุม atan2(rise, run)')}</span>
            <span className="em-viz__stat-val">{thetaDeg.toFixed(2)}°</span>
          </div>
          <div className="em-viz__stat">
            <span className="em-viz__stat-label">Tx / Ty</span>
            <span className="em-viz__stat-val">±{tx.toFixed(1)} / +{ty.toFixed(1)} N</span>
          </div>
        </div>

        <div className="em-viz__formula-box">
          u₁ = ({(-ux).toFixed(3)}, {uy.toFixed(3)}), u₂ = ({ux.toFixed(3)}, {uy.toFixed(3)}) | ΣFx = (−{tx.toFixed(1)}) + ({tx.toFixed(1)}) = 0.0 N | ΣFy = 2({ty.toFixed(1)}) − {weight} = {(2 * ty - weight).toFixed(2)} N
        </div>
      </div>
    </div>
  );
}

export function Vector3DProjectionViz() {
  const { t } = useLanguage();
  const [dx, setDx] = useState(2);
  const [dy, setDy] = useState(-1);
  const [dz, setDz] = useState(2);
  const [mag, setMag] = useState(90);

  const norm = Math.hypot(dx, dy, dz) || 1;
  const ux = dx / norm;
  const uy = dy / norm;
  const uz = dz / norm;
  const fx = mag * ux;
  const fy = mag * uy;
  const fz = mag * uz;

  const [oX, oY] = projIso(0, 0, 0);
  const [xx, xy] = projIso(3, 0, 0);
  const [yx, yy] = projIso(0, 3, 0);
  const [zx, zy] = projIso(0, 0, 3);
  const [px, py] = projIso(dx, dy, dz);
  const [gx, gy] = projIso(dx, dy, 0);

  return (
    <div className="em-viz">
      <div className="em-viz__panel">
        <div className="em-viz__notice">
          <span className="em-viz__notice-dot" aria-hidden="true" />
          <span>
            {t(
              'Default: d = (2, −1, 2), ||d|| = 3, F = 90 N -> F = (60, −30, 60) N.',
              'ค่าเริ่มต้น: d = (2, −1, 2), ||d|| = 3, F = 90 N -> F = (60, −30, 60) N'
            )}
          </span>
        </div>

        <div className="em-viz__chart-wrap">
          <svg className="em-viz__svg" viewBox="0 0 580 300" role="img" aria-label="3D vector normalization and projection">
            <defs>
              <marker id="em3dArr" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto">
                <polygon points="0 0, 8 3.5, 0 7" fill="var(--accent)" />
              </marker>
            </defs>
            <line x1={oX} y1={oY} x2={xx} y2={xy} className="em-viz__axis" />
            <line x1={oX} y1={oY} x2={yx} y2={yy} className="em-viz__axis" />
            <line x1={oX} y1={oY} x2={zx} y2={zy} className="em-viz__axis" />
            <text x={xx - 14} y={xy + 14} className="em-viz__tick">+x</text>
            <text x={yx + 8} y={yy + 12} className="em-viz__tick">+y</text>
            <text x={zx - 6} y={zy - 8} className="em-viz__tick">+z</text>
            <line x1={oX} y1={oY} x2={gx} y2={gy} stroke="var(--text-muted)" strokeWidth="1.4" strokeDasharray="4 4" />
            <line x1={gx} y1={gy} x2={px} y2={py} stroke="var(--text-muted)" strokeWidth="1.4" strokeDasharray="4 4" />
            <line x1={oX} y1={oY} x2={px} y2={py} stroke="var(--accent)" strokeWidth="3.2" markerEnd="url(#em3dArr)" />
            <circle cx={oX} cy={oY} r="4" fill="var(--text)" />
            <text x={px + 10} y={py - 4} className="em-viz__label">
              F = ({fx.toFixed(0)}, {fy.toFixed(0)}, {fz.toFixed(0)}) N
            </text>
          </svg>
        </div>

        <div className="em-viz__controls-grid">
          <label className="em-viz__slider-row"><span>dx: <strong>{dx}</strong></span><input type="range" min="-3" max="3" step="1" value={dx} onChange={(e) => setDx(Number(e.target.value))} /></label>
          <label className="em-viz__slider-row"><span>dy: <strong>{dy}</strong></span><input type="range" min="-3" max="3" step="1" value={dy} onChange={(e) => setDy(Number(e.target.value))} /></label>
          <label className="em-viz__slider-row"><span>dz: <strong>{dz}</strong></span><input type="range" min="-3" max="3" step="1" value={dz} onChange={(e) => setDz(Number(e.target.value))} /></label>
          <label className="em-viz__slider-row"><span>|F|: <strong>{mag} N</strong></span><input type="range" min="30" max="180" step="15" value={mag} onChange={(e) => setMag(Number(e.target.value))} /></label>
        </div>

        <div className="em-viz__formula-box">
          ||d|| = {norm.toFixed(3)} | û = ({ux.toFixed(3)}, {uy.toFixed(3)}, {uz.toFixed(3)}) | F = |F| û = ({fx.toFixed(2)}, {fy.toFixed(2)}, {fz.toFixed(2)}) N
        </div>
      </div>
    </div>
  );
}

export function EquivalentSystemViz() {
  const { t } = useLanguage();
  const [view, setView] = useState('both');
  const [fx, setFx] = useState(40);
  const [fy, setFy] = useState(30);
  const [rx, setRx] = useState(0);
  const [ry, setRy] = useState(2);
  const [coupleC, setCoupleC] = useState(20);

  const mShift = rx * fy - ry * fx;
  const mTotal = mShift + coupleC;
  const ox = 150;
  const oy = 210;
  const sx = 50;
  const sy = 45;
  const px = ox + rx * sx;
  const py = oy - ry * sy;

  return (
    <div className="em-viz">
      <div className="em-viz__tabs" role="tablist" aria-label="Equivalent force-couple view">
        <button type="button" role="tab" aria-selected={view === 'both'} className={`em-viz__tab ${view === 'both' ? 'em-viz__tab--active' : ''}`} onClick={() => setView('both')}>
          {t('Compare Original vs At A', 'เทียบระบบเดิมกับระบบที่จุด A')}
        </button>
        <button type="button" role="tab" aria-selected={view === 'atA'} className={`em-viz__tab ${view === 'atA' ? 'em-viz__tab--active' : ''}`} onClick={() => setView('atA')}>
          {t('Equivalent at A Only', 'แสดงเฉพาะระบบสมมูลที่ A')}
        </button>
      </div>

      <div className="em-viz__panel">
        <div className="em-viz__chart-wrap">
          <svg className="em-viz__svg" viewBox="0 0 580 270" role="img" aria-label="Equivalent force-couple system at A">
            <defs>
              <marker id="emEqF" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto">
                <polygon points="0 0, 8 3.5, 0 7" fill="var(--accent)" />
              </marker>
              <marker id="emEqR" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto">
                <polygon points="0 0, 8 3.5, 0 7" fill="var(--positive)" />
              </marker>
            </defs>
            <line x1="60" y1={oy} x2="530" y2={oy} className="em-viz__axis" />
            <line x1={ox} y1="25" x2={ox} y2="250" className="em-viz__axis" />
            {view === 'both' && (
              <>
                <line x1={ox} y1={oy} x2={px} y2={py} stroke="var(--text-muted)" strokeWidth="2" strokeDasharray="5 4" />
                <line x1={px} y1={py} x2={px + fx * 1.8} y2={py - fy * 1.8} stroke="var(--accent)" strokeWidth="3" markerEnd="url(#emEqF)" />
                <circle cx={px} cy={py} r="5" fill="var(--accent)" />
                <text x={px + 10} y={py - 10} className="em-viz__label">F ({fx}, {fy}) N @ ({rx}, {ry}) m</text>
              </>
            )}
            <line x1={ox} y1={oy} x2={ox + fx * 1.8} y2={oy - fy * 1.8} stroke="var(--positive)" strokeWidth="3" markerEnd="url(#emEqR)" />
            <circle cx={ox} cy={oy} r="6" fill="var(--text)" />
            <path
              d={mTotal >= 0 ? `M ${ox + 34} ${oy} A 34 34 0 0 0 ${ox} ${oy - 34}` : `M ${ox + 34} ${oy} A 34 34 0 0 1 ${ox} ${oy + 34}`}
              fill="none"
              stroke={mTotal >= 0 ? 'var(--positive)' : 'var(--negative)'}
              strokeWidth="3"
            />
            <text x={ox - 12} y={oy + 22} className="em-viz__label">A (0,0)</text>
            <text x={ox + fx * 1.8 + 10} y={oy - fy * 1.8 + 4} className="em-viz__label">
              R = ({fx}, {fy}) N
            </text>
            <text x={355} y={42} className="em-viz__label">
              M_A = {mTotal >= 0 ? '+' : ''}{mTotal.toFixed(1)} N·m ({mTotal >= 0 ? 'CCW' : 'CW'})
            </text>
          </svg>
        </div>

        <div className="em-viz__controls-grid">
          <label className="em-viz__slider-row"><span>Fx: <strong>{fx} N</strong></span><input type="range" min="-60" max="80" step="10" value={fx} onChange={(e) => setFx(Number(e.target.value))} /></label>
          <label className="em-viz__slider-row"><span>Fy: <strong>{fy} N</strong></span><input type="range" min="-60" max="80" step="10" value={fy} onChange={(e) => setFy(Number(e.target.value))} /></label>
          <label className="em-viz__slider-row"><span>r_x: <strong>{rx} m</strong></span><input type="range" min="0" max="4" step="0.5" value={rx} onChange={(e) => setRx(Number(e.target.value))} /></label>
          <label className="em-viz__slider-row"><span>r_y: <strong>{ry} m</strong></span><input type="range" min="0" max="3" step="0.5" value={ry} onChange={(e) => setRy(Number(e.target.value))} /></label>
          <label className="em-viz__slider-row"><span>{t('Free couple C', 'คู่ควบอิสระ C')}: <strong>{coupleC} N·m</strong></span><input type="range" min="-60" max="60" step="10" value={coupleC} onChange={(e) => setCoupleC(Number(e.target.value))} /></label>
        </div>

        <div className="em-viz__formula-box">
          r × F = ({rx})({fy}) − ({ry})({fx}) = {mShift.toFixed(1)} N·m | M_A = r × F + C = {mShift.toFixed(1)} + ({coupleC}) = {mTotal.toFixed(1)} N·m ({mTotal >= 0 ? 'CCW' : 'CW'})
        </div>
      </div>
    </div>
  );
}

export function BeamSupportMatrixViz() {
  const { t } = useLanguage();
  const [spanL, setSpanL] = useState(6);
  const [loadP, setLoadP] = useState(90);
  const [posX, setPosX] = useState(2);

  const clampedX = Math.min(posX, spanL);
  const by = (loadP * clampedX) / spanL;
  const ay = loadP - by;
  const ax = 0;
  const xPx = 90 + (clampedX / spanL) * 400;

  return (
    <div className="em-viz">
      <div className="em-viz__panel">
        <div className="em-viz__notice">
          <span className="em-viz__notice-dot" aria-hidden="true" />
          <span>
            {t(
              'Default: 6 m beam, pin A + roller B, 90 N downward at x = 2 m -> Ay = 60 N, By = 30 N, Ax = 0 N.',
              'ค่าเริ่มต้น: คาน 6 m รองรับด้วย pin A + roller B รับแรงลง 90 N ที่ x = 2 m -> Ay = 60 N, By = 30 N, Ax = 0 N'
            )}
          </span>
        </div>

        <div className="em-viz__chart-wrap">
          <svg className="em-viz__svg" viewBox="0 0 580 230" role="img" aria-label="2D beam with pin and roller supports">
            <defs>
              <marker id="emBmP" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto">
                <polygon points="0 0, 8 3.5, 0 7" fill="var(--negative)" />
              </marker>
              <marker id="emBmR" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto">
                <polygon points="0 0, 8 3.5, 0 7" fill="var(--positive)" />
              </marker>
            </defs>
            <rect x="90" y="110" width="400" height="14" rx="3" fill="var(--surface-raised)" stroke="var(--border-strong)" strokeWidth="1.5" />
            <polygon points="90,124 78,144 102,144" fill="none" stroke="var(--accent)" strokeWidth="2" />
            <circle cx="490" cy="134" r="9" fill="none" stroke="var(--accent)" strokeWidth="2" />
            <line x1={xPx} y1="36" x2={xPx} y2="106" stroke="var(--negative)" strokeWidth="3.2" markerEnd="url(#emBmP)" />
            <text x={xPx - 36} y="26" className="em-viz__label">P = {loadP} N</text>
            <line x1="90" y1="196" x2="90" y2="148" stroke="var(--positive)" strokeWidth="3" markerEnd="url(#emBmR)" />
            <line x1="490" y1="196" x2="490" y2="148" stroke="var(--positive)" strokeWidth="3" markerEnd="url(#emBmR)" />
            <text x="64" y="214" className="em-viz__label">Ay = {ay.toFixed(1)} N</text>
            <text x="456" y="214" className="em-viz__label">By = {by.toFixed(1)} N</text>
            <text x={xPx - 20} y="160" className="em-viz__tick">x = {clampedX} m</text>
            <text x="478" y="160" className="em-viz__tick">L = {spanL} m</text>
          </svg>
        </div>

        <div className="em-viz__controls-grid">
          <label className="em-viz__slider-row"><span>{t('Span L', 'ความยาวคาน L')}: <strong>{spanL} m</strong></span><input type="range" min="4" max="10" step="1" value={spanL} onChange={(e) => setSpanL(Number(e.target.value))} /></label>
          <label className="em-viz__slider-row"><span>{t('Load P', 'แรงลง P')}: <strong>{loadP} N</strong></span><input type="range" min="30" max="180" step="15" value={loadP} onChange={(e) => setLoadP(Number(e.target.value))} /></label>
          <label className="em-viz__slider-row"><span>{t('Position x', 'ตำแหน่ง x')}: <strong>{clampedX} m</strong></span><input type="range" min="0" max={spanL} step="0.5" value={clampedX} onChange={(e) => setPosX(Number(e.target.value))} /></label>
        </div>

        <div className="em-viz__matrix-grid" aria-label="3x3 equilibrium matrix A x = b">
          <div className="em-viz__matrix em-viz__matrix--3x3">
            <span>1</span><span>0</span><span>0</span>
            <span>0</span><span>1</span><span>1</span>
            <span>0</span><span>0</span><span>{spanL}</span>
          </div>
          <span className="em-viz__matrix-op">·</span>
          <div className="em-viz__matrix em-viz__matrix--col em-viz__matrix--accent">
            <span>Ax = {ax}</span>
            <span>Ay = {ay.toFixed(1)}</span>
            <span>By = {by.toFixed(1)}</span>
          </div>
          <span className="em-viz__matrix-op">=</span>
          <div className="em-viz__matrix em-viz__matrix--col">
            <span>0</span>
            <span>{loadP}</span>
            <span>{(loadP * clampedX).toFixed(1)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Plate3SupportViz() {
  const { t } = useLanguage();
  const [weight, setWeight] = useState(120);
  const [px, setPx] = useState(1);
  const [py, setPy] = useState(1);

  // Supports at A(0,0), B(4,0), C(0,3)
  const rC = (weight * py) / 3;
  const rB = (weight * px) / 4;
  const rA = weight - rB - rC;
  const inside = rA >= 0 && rB >= 0 && rC >= 0;

  const toX = (x) => 110 + x * 85;
  const toY = (y) => 225 - y * 58;

  return (
    <div className="em-viz">
      <div className="em-viz__panel">
        <div className="em-viz__notice">
          <span className="em-viz__notice-dot" aria-hidden="true" />
          <span>
            {t(
              'Default: plate supports A(0,0), B(4,0), C(0,3) with 120 N downward at (1,1) -> (50, 30, 40) N.',
              'ค่าเริ่มต้น: แผ่นรองรับ A(0,0), B(4,0), C(0,3) แรงลง 120 N ที่ (1,1) -> ได้ (50, 30, 40) N'
            )}
          </span>
        </div>

        <div className="em-viz__chart-wrap">
          <svg className="em-viz__svg" viewBox="0 0 580 265" role="img" aria-label="3-point supported plate top view">
            <polygon
              points={`${toX(0)},${toY(0)} ${toX(4)},${toY(0)} ${toX(0)},${toY(3)}`}
              fill="color-mix(in srgb, var(--accent) 12%, var(--surface))"
              stroke="var(--accent)"
              strokeWidth="2.5"
            />
            <circle cx={toX(0)} cy={toY(0)} r="7" fill={rA >= 0 ? 'var(--positive)' : 'var(--negative)'} />
            <circle cx={toX(4)} cy={toY(0)} r="7" fill={rB >= 0 ? 'var(--positive)' : 'var(--negative)'} />
            <circle cx={toX(0)} cy={toY(3)} r="7" fill={rC >= 0 ? 'var(--positive)' : 'var(--negative)'} />
            <circle cx={toX(px)} cy={toY(py)} r="7" fill="var(--negative)" stroke="var(--surface)" strokeWidth="2" />
            <text x={toX(0) - 52} y={toY(0) + 22} className="em-viz__label">A: {rA.toFixed(1)} N</text>
            <text x={toX(4) - 24} y={toY(0) + 22} className="em-viz__label">B: {rB.toFixed(1)} N</text>
            <text x={toX(0) + 12} y={toY(3) + 4} className="em-viz__label">C: {rC.toFixed(1)} N</text>
            <text x={toX(px) + 12} y={toY(py) + 4} className="em-viz__label">W = {weight} N ({px}, {py})</text>
          </svg>
        </div>

        <div className="em-viz__controls-grid">
          <label className="em-viz__slider-row"><span>W: <strong>{weight} N</strong></span><input type="range" min="60" max="240" step="30" value={weight} onChange={(e) => setWeight(Number(e.target.value))} /></label>
          <label className="em-viz__slider-row"><span>x: <strong>{px} m</strong></span><input type="range" min="0" max="4" step="0.5" value={px} onChange={(e) => setPx(Number(e.target.value))} /></label>
          <label className="em-viz__slider-row"><span>y: <strong>{py} m</strong></span><input type="range" min="0" max="3" step="0.5" value={py} onChange={(e) => setPy(Number(e.target.value))} /></label>
        </div>

        <div className="em-viz__formula-box">
          rank(A) = 3, det(A) = −12 ≠ 0 | R_A = {rA.toFixed(1)} N, R_B = {rB.toFixed(1)} N, R_C = {rC.toFixed(1)} N | {inside ? t('All reactions positive (compression).', 'แรงปฏิกิริยาเป็นบวกทั้งหมด') : t('Warning: negative reaction — load is outside support triangle.', 'ระวัง: มีค่าติดลบ แรงอยู่นอกสามเหลี่ยมจุดรองรับ')}
        </div>
      </div>
    </div>
  );
}

export function TrussJointViz() {
  const { t } = useLanguage();
  const [loadP, setLoadP] = useState(120);
  const [heightH, setHeightH] = useState(3);
  const baseHalf = 4;
  const hyp = Math.hypot(baseHalf, heightH);
  // Symmetric truss: top joint carries downward P -> each inclined member is in compression
  const fComp = loadP / (2 * (heightH / hyp));
  const fBottomTie = fComp * (baseHalf / hyp);

  return (
    <div className="em-viz">
      <div className="em-viz__panel">
        <div className="em-viz__notice">
          <span className="em-viz__notice-dot" aria-hidden="true" />
          <span>
            {t(
              'Method of Joints on a symmetric triangle truss: top chords carry compression (C), bottom tie carries tension (T).',
              'วิธีจุดต่อ (Method of Joints) บนโครงถักสามเหลี่ยมสมมาตร: ด้านบนรับแรงอัด (C), ฐานล่างรับแรงดึง (T)'
            )}
          </span>
        </div>

        <div className="em-viz__chart-wrap">
          <svg className="em-viz__svg" viewBox="0 0 580 250" role="img" aria-label="Symmetric truss joint equilibrium">
            <defs>
              <marker id="emTrP" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto">
                <polygon points="0 0, 8 3.5, 0 7" fill="var(--negative)" />
              </marker>
            </defs>
            <line x1="120" y1="190" x2="460" y2="190" stroke="var(--positive)" strokeWidth="4.5" />
            <line x1="120" y1="190" x2="290" y2={190 - heightH * 30} stroke="var(--warning)" strokeWidth="4.5" />
            <line x1="460" y1="190" x2="290" y2={190 - heightH * 30} stroke="var(--warning)" strokeWidth="4.5" />
            <line x1="290" y1={190 - heightH * 30 - 50} x2="290" y2={190 - heightH * 30 - 6} stroke="var(--negative)" strokeWidth="3" markerEnd="url(#emTrP)" />
            <circle cx="120" cy="190" r="6" fill="var(--surface)" stroke="var(--text)" strokeWidth="2" />
            <circle cx="460" cy="190" r="6" fill="var(--surface)" stroke="var(--text)" strokeWidth="2" />
            <circle cx="290" cy={190 - heightH * 30} r="6" fill="var(--surface)" stroke="var(--accent)" strokeWidth="2.5" />
            <text x="298" y={190 - heightH * 30 - 30} className="em-viz__label">P = {loadP} N</text>
            <text x="128" y={180 - heightH * 15} className="em-viz__label">{fComp.toFixed(1)} N (C)</text>
            <text x="380" y={180 - heightH * 15} className="em-viz__label">{fComp.toFixed(1)} N (C)</text>
            <text x="235" y="216" className="em-viz__label">Tie: {fBottomTie.toFixed(1)} N (T)</text>
          </svg>
        </div>

        <div className="em-viz__controls-grid">
          <label className="em-viz__slider-row"><span>{t('Apex load P', 'แรงกดยอด P')}: <strong>{loadP} N</strong></span><input type="range" min="60" max="300" step="30" value={loadP} onChange={(e) => setLoadP(Number(e.target.value))} /></label>
          <label className="em-viz__slider-row"><span>{t('Height h', 'ความสูง h')}: <strong>{heightH} m</strong></span><input type="range" min="2" max="5" step="0.5" value={heightH} onChange={(e) => setHeightH(Number(e.target.value))} /></label>
        </div>

        <div className="em-viz__formula-box">
          R_A = R_B = {(loadP / 2).toFixed(1)} N | AB = BC = {fComp.toFixed(1)} N (Compression) | AC = {fBottomTie.toFixed(1)} N (Tension)
        </div>
      </div>
    </div>
  );
}
