import { useState } from 'react';
import { useLanguage } from '../../../i18n/LanguageContext.jsx';
import './EngineeringMechanicsViz.css';

export default function EquilibriumLinearAlgebraViz({ defaultTab = 'system' }) {
  const { t } = useLanguage();
  const [tab, setTab] = useState(defaultTab);
  const [shape, setShape] = useState('triangle');
  const [spanL, setSpanL] = useState(6);
  const [intensityW, setIntensityW] = useState(12);
  const [fx, setFx] = useState(72);
  const [fy, setFy] = useState(54);
  const [px, setPx] = useState(6);
  const [py, setPy] = useState(2);

  const fr = shape === 'triangle' ? 0.5 * intensityW * spanL : intensityW * spanL;
  const xBar = shape === 'triangle' ? (2 / 3) * spanL : 0.5 * spanL;
  const byDist = (fr * xBar) / spanL;
  const ayDist = fr - byDist;

  const mLoad = px * fy - py * fx;
  const b1 = -fx;
  const b2 = -fy;
  const b3 = -mLoad;
  const solAx = b1;
  const solBy = b3 / spanL;
  const solAy = b2 - solBy;
  const resNorm = Math.hypot(solAx - b1, solAy + solBy - b2, spanL * solBy - b3);

  return (
    <div className="em-viz">
      <div className="em-viz__tabs" role="tablist" aria-label="Equilibrium solver mode">
        <button type="button" role="tab" aria-selected={tab === 'system'} className={`em-viz__tab ${tab === 'system' ? 'em-viz__tab--active' : ''}`} onClick={() => setTab('system')}>
          {t('Linear System A x = b', 'ระบบสมการ A x = b')}
        </button>
        <button type="button" role="tab" aria-selected={tab === 'distributed'} className={`em-viz__tab ${tab === 'distributed' ? 'em-viz__tab--active' : ''}`} onClick={() => setTab('distributed')}>
          {t('Distributed Load & Centroid', 'โหลดกระจายและจุด Centroid')}
        </button>
      </div>

      {tab === 'system' ? (
        <div className="em-viz__panel">
          <div className="em-viz__notice">
            <span className="em-viz__notice-dot" aria-hidden="true" />
            <span>
              {t(
                'Pin A at (0, 0) and roller B at (L, 0). Equilibrium equations assemble directly into A x = b; negative values mean reactions oppose the assumed +x/+y direction.',
                'จุดหมุน Pin A ที่ (0, 0) และ Roller B ที่ (L, 0) สมการสมดุลจัดเป็นเมทริกซ์ A x = b ได้โดยตรง ค่าลบหมายถึงแรงปฏิกิริยามีทิศตรงข้ามกับแกนที่สมมติไว้'
              )}
            </span>
          </div>

          <div className="em-viz__matrix-grid" aria-label="Matrix equation A x = b">
            <div className="em-viz__matrix em-viz__matrix--3x3">
              <span>1</span><span>0</span><span>0</span>
              <span>0</span><span>1</span><span>1</span>
              <span>0</span><span>0</span><span>{spanL}</span>
            </div>
            <div className="em-viz__matrix em-viz__matrix--col em-viz__matrix--accent">
              <span>Ax</span>
              <span>Ay</span>
              <span>By</span>
            </div>
            <span className="em-viz__matrix-op">=</span>
            <div className="em-viz__matrix em-viz__matrix--col">
              <span>{b1.toFixed(0)}</span>
              <span>{b2.toFixed(0)}</span>
              <span>{b3.toFixed(0)}</span>
            </div>
          </div>

          <div className="em-viz__controls-grid">
            <label className="em-viz__slider-row"><span>{t('Beam span L', 'ความยาวคาน L')}: <strong>{spanL} m</strong></span><input type="range" min="2" max="10" step="1" value={spanL} onChange={(e) => setSpanL(+e.target.value)} /></label>
            <label className="em-viz__slider-row"><span>Fx: <strong>{fx} kN</strong></span><input type="range" min="-80" max="100" step="2" value={fx} onChange={(e) => setFx(+e.target.value)} /></label>
            <label className="em-viz__slider-row"><span>Fy: <strong>{fy} kN</strong></span><input type="range" min="-80" max="100" step="2" value={fy} onChange={(e) => setFy(+e.target.value)} /></label>
            <label className="em-viz__slider-row"><span>{t('Load x (px)', 'ตำแหน่ง x (px)')}: <strong>{px} m</strong></span><input type="range" min="0" max="10" step="0.5" value={px} onChange={(e) => setPx(+e.target.value)} /></label>
            <label className="em-viz__slider-row"><span>{t('Load y (py)', 'ตำแหน่ง y (py)')}: <strong>{py} m</strong></span><input type="range" min="0" max="5" step="0.5" value={py} onChange={(e) => setPy(+e.target.value)} /></label>
          </div>

          <div className="em-viz__stats">
            <div className="em-viz__stat"><span className="em-viz__stat-label">Ax</span><span className="em-viz__stat-val em-viz__stat-val--blue">{solAx.toFixed(2)} kN</span></div>
            <div className="em-viz__stat"><span className="em-viz__stat-label">Ay</span><span className="em-viz__stat-val em-viz__stat-val--pos">{solAy.toFixed(2)} kN</span></div>
            <div className="em-viz__stat"><span className="em-viz__stat-label">By</span><span className="em-viz__stat-val em-viz__stat-val--accent">{solBy.toFixed(2)} kN</span></div>
            <div className="em-viz__stat"><span className="em-viz__stat-label">Residual ||Ax − b||</span><span className="em-viz__stat-val em-viz__stat-val--pos">{resNorm.toExponential(1)}</span></div>
          </div>

          <div className="em-viz__formula-box">
            M_load = px·Fy − py·Fx = ({px})({fy}) − ({py})({fx}) = {mLoad.toFixed(1)} kN·m<br />
            By = −M_load / L = {b3.toFixed(1)} / {spanL} = <strong>{solBy.toFixed(2)} kN</strong> · Ay = −Fy − By = <strong>{solAy.toFixed(2)} kN</strong>
          </div>
        </div>
      ) : (
        <div className="em-viz__panel">
          <div className="em-viz__presets">
            <button type="button" className={`em-viz__preset-btn ${shape === 'rectangle' ? 'em-viz__preset-btn--active' : ''}`} onClick={() => setShape('rectangle')}>
              {t('Uniform (Rectangle)', 'โหลดสม่ำเสมอ (สี่เหลี่ยม)')}
            </button>
            <button type="button" className={`em-viz__preset-btn ${shape === 'triangle' ? 'em-viz__preset-btn--active' : ''}`} onClick={() => setShape('triangle')}>
              {t('Triangular (0 -> w0)', 'โหลดสามเหลี่ยม (0 -> w0)')}
            </button>
          </div>

          <div className="em-viz__chart-wrap">
            <svg className="em-viz__svg" viewBox="0 0 580 240" role="img" aria-label="Distributed load beam diagram">
              <defs>
                <marker id="emDArr" markerWidth="8" markerHeight="8" refX="6.5" refY="3.5" orient="auto">
                  <polygon points="0 0, 7 3.5, 0 7" fill="#facc15" />
                </marker>
                <marker id="emDUp" markerWidth="8" markerHeight="8" refX="6.5" refY="3.5" orient="auto">
                  <polygon points="0 0, 7 3.5, 0 7" fill="#4ade80" />
                </marker>
              </defs>

              {shape === 'rectangle' ? (
                <rect x="80" y="68" width="420" height="72" fill="rgba(56, 189, 248, 0.18)" stroke="#38bdf8" strokeWidth="2" />
              ) : (
                <polygon points="80,140 500,68 500,140" fill="rgba(56, 189, 248, 0.18)" stroke="#38bdf8" strokeWidth="2" />
              )}

              <line x1={80 + (xBar / spanL) * 420} y1="40" x2={80 + (xBar / spanL) * 420} y2="132" stroke="#facc15" strokeWidth="3.5" markerEnd="url(#emDArr)" />
              <text x={80 + (xBar / spanL) * 420 - 34} y="30" className="em-viz__label" fill="#facc15">
                FR = {fr.toFixed(1)} kN
              </text>

              <rect x="80" y="140" width="420" height="12" rx="3" fill="#475569" />
              <polygon points="80,152 68,176 92,176" fill="#94a3b8" />
              <circle cx="500" cy="164" r="11" fill="none" stroke="#94a3b8" strokeWidth="3" />

              <line x1="80" y1="216" x2="80" y2="180" stroke="#4ade80" strokeWidth="2.8" markerEnd="url(#emDUp)" />
              <line x1="500" y1="216" x2="500" y2="180" stroke="#4ade80" strokeWidth="2.8" markerEnd="url(#emDUp)" />
              <text x="48" y="232" className="em-viz__tick" fill="#4ade80">Ay = {ayDist.toFixed(1)} kN</text>
              <text x="462" y="232" className="em-viz__tick" fill="#4ade80">By = {byDist.toFixed(1)} kN</text>
              <text x={80 + (xBar / spanL) * 420 - 28} y="190" className="em-viz__tick">x̄ = {xBar.toFixed(2)} m</text>
            </svg>
          </div>

          <div className="em-viz__controls-grid">
            <label className="em-viz__slider-row"><span>{t('Beam length L', 'ความยาวคาน L')}: <strong>{spanL} m</strong></span><input type="range" min="2" max="12" step="1" value={spanL} onChange={(e) => setSpanL(+e.target.value)} /></label>
            <label className="em-viz__slider-row"><span>{t('Peak intensity w0', 'ความเข้มโหลด w0')}: <strong>{intensityW} kN/m</strong></span><input type="range" min="4" max="30" step="2" value={intensityW} onChange={(e) => setIntensityW(+e.target.value)} /></label>
          </div>

          <div className="em-viz__stats">
            <div className="em-viz__stat"><span className="em-viz__stat-label">FR ({t('Area', 'พื้นที่')})</span><span className="em-viz__stat-val em-viz__stat-val--accent">{fr.toFixed(1)} kN</span></div>
            <div className="em-viz__stat"><span className="em-viz__stat-label">Centroid x̄</span><span className="em-viz__stat-val em-viz__stat-val--blue">{xBar.toFixed(2)} m</span></div>
            <div className="em-viz__stat"><span className="em-viz__stat-label">Ay</span><span className="em-viz__stat-val em-viz__stat-val--pos">{ayDist.toFixed(1)} kN</span></div>
            <div className="em-viz__stat"><span className="em-viz__stat-label">By</span><span className="em-viz__stat-val em-viz__stat-val--pos">{byDist.toFixed(1)} kN</span></div>
          </div>
        </div>
      )}
    </div>
  );
}
