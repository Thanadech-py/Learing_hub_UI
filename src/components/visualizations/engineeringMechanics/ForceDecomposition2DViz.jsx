import { useState } from 'react';
import { useLanguage } from '../../../i18n/LanguageContext.jsx';
import './EngineeringMechanicsViz.css';

export default function ForceDecomposition2DViz() {
  const { t } = useLanguage();
  const [mode, setMode] = useState('ratio');
  const [forceMag, setForceMag] = useState(90);
  const [angleDeg, setAngleDeg] = useState(36.87);
  const [runA, setRunA] = useState(4);
  const [riseB, setRiseB] = useState(3);
  const [signX, setSignX] = useState(1);
  const [signY, setSignY] = useState(1);

  const hyp = Math.hypot(runA, riseB) || 1;
  const rad = (angleDeg * Math.PI) / 180;
  const fx = mode === 'angle' ? forceMag * Math.cos(rad) : signX * forceMag * (runA / hyp);
  const fy = mode === 'angle' ? forceMag * Math.sin(rad) : signY * forceMag * (riseB / hyp);
  const effAngle = (Math.atan2(fy, fx) * 180) / Math.PI;

  const ox = 290;
  const oy = 175;
  const scale = 1.05;
  const tx = ox + fx * scale;
  const ty = oy - fy * scale;

  const applyPreset = (f, a, b, sx, sy) => {
    setMode('ratio');
    setForceMag(f);
    setRunA(a);
    setRiseB(b);
    setSignX(sx);
    setSignY(sy);
    setAngleDeg(Number(((Math.atan2(sy * b, sx * a) * 180) / Math.PI).toFixed(2)));
  };

  return (
    <div className="em-viz">
      <div className="em-viz__tabs" role="tablist" aria-label="Force decomposition mode">
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'ratio'}
          className={`em-viz__tab ${mode === 'ratio' ? 'em-viz__tab--active' : ''}`}
          onClick={() => setMode('ratio')}
        >
          {t('Slope Triangle (3-4-5)', 'สามเหลี่ยมสัดส่วน (3-4-5)')}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'angle'}
          className={`em-viz__tab ${mode === 'angle' ? 'em-viz__tab--active' : ''}`}
          onClick={() => setMode('angle')}
        >
          {t('Angle (cos / sin)', 'มุมอ้างอิง (cos / sin)')}
        </button>
      </div>

      <div className="em-viz__panel">
        <div className="em-viz__notice">
          <span className="em-viz__notice-dot" aria-hidden="true" />
          <span>
            {t(
              'Illustrative vector model. Default preset matches F2 = 90 kN along a 3-4-5 up-right slope triangle (Fx = +72 kN, Fy = +54 kN).',
              'แบบจำลองตัวอย่าง: ค่าเริ่มต้นตรงกับ F2 = 90 kN ทิศขึ้น-ขวา ตามสามเหลี่ยม 3-4-5 (Fx = +72 kN, Fy = +54 kN)'
            )}
          </span>
        </div>

        <div className="em-viz__chart-wrap">
          <svg
            className="em-viz__svg"
            viewBox="0 0 580 320"
            role="img"
            aria-label="2D force vector decomposition diagram"
          >
            <defs>
              <marker id="emArrYellow" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto">
                <polygon points="0 0, 8 3.5, 0 7" fill="#facc15" />
              </marker>
              <marker id="emArrBlue" markerWidth="8" markerHeight="8" refX="6.5" refY="3.5" orient="auto">
                <polygon points="0 0, 7 3.5, 0 7" fill="#38bdf8" />
              </marker>
              <marker id="emArrGreen" markerWidth="8" markerHeight="8" refX="6.5" refY="3.5" orient="auto">
                <polygon points="0 0, 7 3.5, 0 7" fill="#4ade80" />
              </marker>
            </defs>

            {Array.from({ length: 11 }, (_, i) => (
              <line key={`vg${i}`} x1={40 + i * 50} y1="20" x2={40 + i * 50} y2="300" className="em-viz__grid" />
            ))}
            {Array.from({ length: 7 }, (_, i) => (
              <line key={`hg${i}`} x1="40" y1={25 + i * 50} x2="540" y2={25 + i * 50} className="em-viz__grid" />
            ))}

            <line x1="40" y1={oy} x2="545" y2={oy} className="em-viz__axis" />
            <line x1={ox} y1="300" x2={ox} y2="18" className="em-viz__axis" />
            <text x="530" y={oy - 8} className="em-viz__tick">+x</text>
            <text x={ox + 8} y="28" className="em-viz__tick">+y</text>

            <line x1={tx} y1={ty} x2={tx} y2={oy} stroke="rgba(74,222,128,0.4)" strokeDasharray="4 4" strokeWidth="1.3" />
            <line x1={tx} y1={ty} x2={ox} y2={ty} stroke="rgba(56,189,248,0.4)" strokeDasharray="4 4" strokeWidth="1.3" />

            <line x1={ox} y1={oy} x2={tx} y2={oy} stroke="#38bdf8" strokeWidth="3" markerEnd="url(#emArrBlue)" />
            <line x1={ox} y1={oy} x2={ox} y2={ty} stroke="#4ade80" strokeWidth="3" markerEnd="url(#emArrGreen)" />
            <line x1={ox} y1={oy} x2={tx} y2={ty} stroke="#facc15" strokeWidth="3.5" markerEnd="url(#emArrYellow)" />
            <circle cx={ox} cy={oy} r="4.5" fill="#e2e8f0" />

            <text x={ox + (tx - ox) * 0.52} y={oy + (fx >= 0 ? 18 : -10)} className="em-viz__label" fill="#38bdf8">
              Fx = {fx.toFixed(1)} kN
            </text>
            <text x={ox + (fx >= 0 ? -98 : 10)} y={oy + (ty - oy) * 0.55} className="em-viz__label" fill="#4ade80">
              Fy = {fy.toFixed(1)} kN
            </text>
            <text x={tx + (fx >= 0 ? 8 : -78)} y={ty + (fy >= 0 ? -8 : 16)} className="em-viz__label" fill="#facc15">
              F = {forceMag} kN
            </text>
          </svg>
        </div>

        <div className="em-viz__presets">
          <button
            type="button"
            className={`em-viz__preset-btn ${mode === 'ratio' && forceMag === 90 && runA === 4 && riseB === 3 && signX === 1 && signY === 1 ? 'em-viz__preset-btn--active' : ''}`}
            onClick={() => applyPreset(90, 4, 3, 1, 1)}
          >
            F2 = 90 kN (3-4-5 up-right)
          </button>
          <button type="button" className="em-viz__preset-btn" onClick={() => applyPreset(130, 5, 12, -1, 1)}>
            130 kN (5-12-13 up-left)
          </button>
          <button
            type="button"
            className="em-viz__preset-btn"
            onClick={() => {
              setMode('angle');
              setForceMag(100);
              setAngleDeg(30);
            }}
          >
            100 kN @ 30 deg
          </button>
        </div>

        <div className="em-viz__controls-grid">
          <label className="em-viz__slider-row">
            <span>{t('Force magnitude F', 'ขนาดแรง F')}: <strong>{forceMag} kN</strong></span>
            <input type="range" min="10" max="150" step="5" value={forceMag} onChange={(e) => setForceMag(+e.target.value)} />
          </label>

          {mode === 'angle' ? (
            <label className="em-viz__slider-row">
              <span>{t('Angle θ (from +x)', 'มุม θ (จาก +x)')}: <strong>{angleDeg.toFixed(1)}°</strong></span>
              <input type="range" min="-180" max="180" step="1" value={angleDeg} onChange={(e) => setAngleDeg(+e.target.value)} />
            </label>
          ) : (
            <>
              <label className="em-viz__slider-row">
                <span>{t('Horizontal run (a)', 'อัตราส่วนแนวนอน (a)')}: <strong>{runA}</strong></span>
                <input type="range" min="1" max="12" step="1" value={runA} onChange={(e) => setRunA(+e.target.value)} />
              </label>
              <label className="em-viz__slider-row">
                <span>{t('Vertical rise (b)', 'อัตราส่วนแนวตั้ง (b)')}: <strong>{riseB}</strong></span>
                <input type="range" min="1" max="12" step="1" value={riseB} onChange={(e) => setRiseB(+e.target.value)} />
              </label>
              <div className="em-viz__presets">
                <button type="button" className={`em-viz__preset-btn ${signX === 1 ? 'em-viz__preset-btn--active' : ''}`} onClick={() => setSignX(1)}>+x</button>
                <button type="button" className={`em-viz__preset-btn ${signX === -1 ? 'em-viz__preset-btn--active' : ''}`} onClick={() => setSignX(-1)}>−x</button>
                <button type="button" className={`em-viz__preset-btn ${signY === 1 ? 'em-viz__preset-btn--active' : ''}`} onClick={() => setSignY(1)}>+y</button>
                <button type="button" className={`em-viz__preset-btn ${signY === -1 ? 'em-viz__preset-btn--active' : ''}`} onClick={() => setSignY(-1)}>−y</button>
              </div>
            </>
          )}
        </div>

        <div className="em-viz__stats">
          <div className="em-viz__stat">
            <span className="em-viz__stat-label">Fx</span>
            <span className="em-viz__stat-val em-viz__stat-val--blue">{fx.toFixed(2)} kN</span>
          </div>
          <div className="em-viz__stat">
            <span className="em-viz__stat-label">Fy</span>
            <span className="em-viz__stat-val em-viz__stat-val--pos">{fy.toFixed(2)} kN</span>
          </div>
          <div className="em-viz__stat">
            <span className="em-viz__stat-label">√(Fx² + Fy²)</span>
            <span className="em-viz__stat-val em-viz__stat-val--accent">{Math.hypot(fx, fy).toFixed(2)} kN</span>
          </div>
          <div className="em-viz__stat">
            <span className="em-viz__stat-label">{t('Direction θ', 'ทิศทาง θ')}</span>
            <span className="em-viz__stat-val">{effAngle.toFixed(1)}°</span>
          </div>
        </div>

        <div className="em-viz__formula-box">
          {mode === 'ratio' ? (
            <>
              c = √({runA}² + {riseB}²) = {hyp.toFixed(3)}<br />
              Fx = {signX > 0 ? '+' : '−'}{forceMag} × ({runA}/{hyp.toFixed(2)}) = {fx.toFixed(2)} kN<br />
              Fy = {signY > 0 ? '+' : '−'}{forceMag} × ({riseB}/{hyp.toFixed(2)}) = {fy.toFixed(2)} kN
            </>
          ) : (
            <>
              Fx = {forceMag} × cos({angleDeg.toFixed(1)}°) = {fx.toFixed(2)} kN<br />
              Fy = {forceMag} × sin({angleDeg.toFixed(1)}°) = {fy.toFixed(2)} kN
            </>
          )}
        </div>
      </div>
    </div>
  );
}
