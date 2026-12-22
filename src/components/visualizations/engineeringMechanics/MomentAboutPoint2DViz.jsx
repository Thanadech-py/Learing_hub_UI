import { useState } from 'react';
import { useLanguage } from '../../../i18n/LanguageContext.jsx';
import './EngineeringMechanicsViz.css';

export default function MomentAboutPoint2DViz() {
  const { t } = useLanguage();
  const [rx, setRx] = useState(6);
  const [ry, setRy] = useState(2);
  const [fx, setFx] = useState(72);
  const [fy, setFy] = useState(54);

  const mFromFy = rx * fy;
  const mFromFx = -ry * fx;
  const momentTotal = mFromFy + mFromFx;
  const fMag = Math.hypot(fx, fy);
  const dPerp = fMag > 0.001 ? Math.abs(momentTotal) / fMag : 0;

  const ox = 85;
  const oy = 235;
  const scaleX = 42;
  const scaleY = 30;
  const px = ox + rx * scaleX;
  const py = oy - ry * scaleY;

  const arrowScale = 0.85;
  const ftx = px + fx * arrowScale;
  const fty = py - fy * arrowScale;
  const isCCW = momentTotal >= 0;

  return (
    <div className="em-viz">
      <div className="em-viz__panel">
        <div className="em-viz__notice">
          <span className="em-viz__notice-dot" aria-hidden="true" />
          <span>
            {t(
              'Convention: CCW = positive (+), CW = negative (−). Default matches F2 = 90 kN (Fx = 72, Fy = 54) at r = (6, 2) m -> M_A = +180 kN·m (CCW).',
              'ข้อตกลงเครื่องหมาย: ทวนเข็ม (CCW) = บวก (+), ตามเข็ม (CW) = ลบ (−) ค่าเริ่มต้นคือ F2 = 90 kN ที่ r = (6, 2) m -> M_A = +180 kN·m (CCW)'
            )}
          </span>
        </div>

        <div className="em-viz__chart-wrap">
          <svg
            className="em-viz__svg"
            viewBox="0 0 580 310"
            role="img"
            aria-label="2D moment about pivot A diagram"
          >
            <defs>
              <marker id="emMArrYellow" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto">
                <polygon points="0 0, 8 3.5, 0 7" fill="#facc15" />
              </marker>
              <marker id="emMArrBlue" markerWidth="8" markerHeight="8" refX="6.5" refY="3.5" orient="auto">
                <polygon points="0 0, 7 3.5, 0 7" fill="#38bdf8" />
              </marker>
              <marker id="emMArrGreen" markerWidth="8" markerHeight="8" refX="6.5" refY="3.5" orient="auto">
                <polygon points="0 0, 7 3.5, 0 7" fill="#4ade80" />
              </marker>
              <marker id="emMArrArcPos" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                <polygon points="0 0, 6 3.5, 0 7" fill="#4ade80" />
              </marker>
              <marker id="emMArrArcNeg" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                <polygon points="0 0, 6 3.5, 0 7" fill="#f87171" />
              </marker>
            </defs>

            {Array.from({ length: 12 }, (_, i) => (
              <line key={`mvg${i}`} x1={ox + i * scaleX} y1="20" x2={ox + i * scaleX} y2="285" className="em-viz__grid" />
            ))}
            {Array.from({ length: 8 }, (_, i) => (
              <line key={`mhg${i}`} x1="40" y1={oy - i * scaleY + 30} x2="555" y2={oy - i * scaleY + 30} className="em-viz__grid" />
            ))}

            <line x1="40" y1={oy} x2="555" y2={oy} className="em-viz__axis" />
            <line x1={ox} y1="285" x2={ox} y2="20" className="em-viz__axis" />

            <path
              d={`M ${ox} ${oy} H ${px} V ${py}`}
              fill="none"
              stroke="rgba(226, 232, 240, 0.55)"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <line x1={ox} y1={oy} x2={px} y2={py} stroke="#a78bfa" strokeWidth="2.2" strokeDasharray="5 4" />

            {fMag > 0.1 && (
              <line
                x1={px - (fx / fMag) * 260}
                y1={py + (fy / fMag) * 260}
                x2={px + (fx / fMag) * 220}
                y2={py - (fy / fMag) * 220}
                stroke="rgba(250, 204, 21, 0.22)"
                strokeWidth="1.5"
                strokeDasharray="6 5"
              />
            )}

            <line x1={px} y1={py} x2={px + fx * arrowScale} y2={py} stroke="#38bdf8" strokeWidth="2.6" markerEnd="url(#emMArrBlue)" />
            <line x1={px} y1={py} x2={px} y2={py - fy * arrowScale} stroke="#4ade80" strokeWidth="2.6" markerEnd="url(#emMArrGreen)" />
            <line x1={px} y1={py} x2={ftx} y2={fty} stroke="#facc15" strokeWidth="3.2" markerEnd="url(#emMArrYellow)" />

            <circle cx={ox} cy={oy} r="7" fill="#facc15" stroke="#0b0e16" strokeWidth="2" />
            {Math.abs(momentTotal) > 0.1 && (
              <path
                d={
                  isCCW
                    ? `M ${ox + 26} ${oy} A 26 26 0 0 0 ${ox} ${oy - 26}`
                    : `M ${ox} ${oy - 26} A 26 26 0 0 1 ${ox + 26} ${oy}`
                }
                fill="none"
                stroke={isCCW ? '#4ade80' : '#f87171'}
                strokeWidth="2.5"
                markerEnd={isCCW ? 'url(#emMArrArcPos)' : 'url(#emMArrArcNeg)'}
              />
            )}
            <circle cx={px} cy={py} r="5" fill="#e2e8f0" stroke="#0b0e16" strokeWidth="1.5" />

            <text x={ox - 34} y={oy + 22} className="em-viz__label" fill="#facc15">A (0,0)</text>
            <text x={ox + (px - ox) / 2 - 22} y={oy + 18} className="em-viz__tick">rx = {rx} m</text>
            <text x={px + 8} y={oy - (oy - py) / 2 + 4} className="em-viz__tick">ry = {ry} m</text>
            <text x={ftx + (fx >= 0 ? 6 : -54)} y={fty - 6} className="em-viz__label" fill="#facc15">F</text>
            <text x={px + fx * arrowScale + (fx >= 0 ? 6 : -40)} y={py + 4} className="em-viz__tick" fill="#38bdf8">Fx</text>
            <text x={px + 6} y={py - fy * arrowScale - 4} className="em-viz__tick" fill="#4ade80">Fy</text>
            <text x={ox - 40} y={oy - 32} className="em-viz__label" fill={isCCW ? '#4ade80' : '#f87171'}>
              {isCCW ? 'CCW +' : 'CW −'}
            </text>
          </svg>
        </div>

        <div className="em-viz__presets">
          <button
            type="button"
            className={`em-viz__preset-btn ${rx === 6 && ry === 2 && fx === 72 && fy === 54 ? 'em-viz__preset-btn--active' : ''}`}
            onClick={() => {
              setRx(6);
              setRy(2);
              setFx(72);
              setFy(54);
            }}
          >
            F2 = 90 kN @ (6, 2) m (+180)
          </button>
          <button
            type="button"
            className="em-viz__preset-btn"
            onClick={() => {
              setRx(3);
              setRy(5);
              setFx(40);
              setFy(0);
            }}
          >
            {t('Horizontal Fx only @ (3, 5) m (−200)', 'เฉพาะ Fx แนวนอน @ (3, 5) m (−200)')}
          </button>
        </div>

        <div className="em-viz__controls-grid">
          <label className="em-viz__slider-row">
            <span>rx ({t('offset x', 'ระยะ x')}): <strong>{rx} m</strong></span>
            <input type="range" min="0" max="10" step="0.5" value={rx} onChange={(e) => setRx(+e.target.value)} />
          </label>
          <label className="em-viz__slider-row">
            <span>ry ({t('offset y', 'ระยะ y')}): <strong>{ry} m</strong></span>
            <input type="range" min="0" max="6" step="0.5" value={ry} onChange={(e) => setRy(+e.target.value)} />
          </label>
          <label className="em-viz__slider-row">
            <span>Fx: <strong>{fx} kN</strong></span>
            <input type="range" min="-100" max="120" step="2" value={fx} onChange={(e) => setFx(+e.target.value)} />
          </label>
          <label className="em-viz__slider-row">
            <span>Fy: <strong>{fy} kN</strong></span>
            <input type="range" min="-100" max="120" step="2" value={fy} onChange={(e) => setFy(+e.target.value)} />
          </label>
        </div>

        <div className="em-viz__stats">
          <div className="em-viz__stat">
            <span className="em-viz__stat-label">+rx · Fy ({t('Fy effect', 'ผลจาก Fy')})</span>
            <span className={`em-viz__stat-val ${mFromFy >= 0 ? 'em-viz__stat-val--pos' : 'em-viz__stat-val--neg'}`}>
              {mFromFy >= 0 ? '+' : ''}{mFromFy.toFixed(1)} kN·m
            </span>
          </div>
          <div className="em-viz__stat">
            <span className="em-viz__stat-label">−ry · Fx ({t('Fx effect', 'ผลจาก Fx')})</span>
            <span className={`em-viz__stat-val ${mFromFx >= 0 ? 'em-viz__stat-val--pos' : 'em-viz__stat-val--neg'}`}>
              {mFromFx >= 0 ? '+' : ''}{mFromFx.toFixed(1)} kN·m
            </span>
          </div>
          <div className="em-viz__stat">
            <span className="em-viz__stat-label">{t('Net Moment M_A', 'โมเมนต์ลัพธ์ M_A')}</span>
            <span className={`em-viz__stat-val ${isCCW ? 'em-viz__stat-val--pos' : 'em-viz__stat-val--neg'}`}>
              {momentTotal >= 0 ? '+' : ''}{momentTotal.toFixed(1)} kN·m ({isCCW ? 'CCW' : 'CW'})
            </span>
          </div>
          <div className="em-viz__stat">
            <span className="em-viz__stat-label">{t('Perpendicular arm d⊥', 'ระยะตั้งฉาก d⊥')}</span>
            <span className="em-viz__stat-val em-viz__stat-val--accent">{dPerp.toFixed(2)} m</span>
          </div>
        </div>

        <div className="em-viz__formula-box">
          M_A = rx·Fy − ry·Fx = ({rx})({fy}) − ({ry})({fx}) = ({mFromFy.toFixed(1)}) + ({mFromFx.toFixed(1)}) ={' '}
          <strong>{momentTotal >= 0 ? '+' : ''}{momentTotal.toFixed(1)} kN·m ({isCCW ? 'CCW +' : 'CW −'})</strong>
        </div>
      </div>
    </div>
  );
}
