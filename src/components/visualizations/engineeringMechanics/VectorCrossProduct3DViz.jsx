import { useState } from 'react';
import { useLanguage } from '../../../i18n/LanguageContext.jsx';
import './EngineeringMechanicsViz.css';

function projIso(x, y, z, cx = 290, cy = 195, scale = 16) {
  const sx = cx + (y - x) * Math.cos(Math.PI / 6) * scale;
  const sy = cy + (x + y) * Math.sin(Math.PI / 6) * scale - z * scale;
  return [sx, sy];
}

export default function VectorCrossProduct3DViz() {
  const { t } = useLanguage();
  const [tab, setTab] = useState('cross');
  const [rx, setRx] = useState(6);
  const [ry, setRy] = useState(2);
  const [rz, setRz] = useState(0);
  const [fx, setFx] = useState(72);
  const [fy, setFy] = useState(54);
  const [fz, setFz] = useState(0);
  const [ux, setUx] = useState(0);
  const [uy, setUy] = useState(0);
  const [uz, setUz] = useState(1);

  const rMag = Math.hypot(rx, ry, rz) || 1;
  const fMag = Math.hypot(fx, fy, fz) || 1;
  const uMag = Math.hypot(ux, uy, uz) || 1;
  const uHat = [ux / uMag, uy / uMag, uz / uMag];

  const dot = rx * fx + ry * fy + rz * fz;
  const cosTheta = Math.max(-1, Math.min(1, dot / (rMag * fMag)));
  const thetaDeg = (Math.acos(cosTheta) * 180) / Math.PI;

  const mx = ry * fz - rz * fy;
  const my = -(rx * fz - rz * fx);
  const mz = rx * fy - ry * fx;
  const mMag = Math.hypot(mx, my, mz);
  const mu = uHat[0] * mx + uHat[1] * my + uHat[2] * mz;

  const [oX, oY] = projIso(0, 0, 0);
  const [xEndX, xEndY] = projIso(7, 0, 0);
  const [yEndX, yEndY] = projIso(0, 7, 0);
  const [zEndX, zEndY] = projIso(0, 0, 6);

  const rVisScale = rMag > 0.01 ? 5 / Math.max(rMag, 5) : 1;
  const fVisScale = fMag > 0.01 ? 4.8 / fMag : 1;
  const mVisScale = mMag > 0.01 ? 5.2 / mMag : 1;

  const [rEndX, rEndY] = projIso(rx * rVisScale, ry * rVisScale, rz * rVisScale);
  const [fEndX, fEndY] = projIso(fx * fVisScale, fy * fVisScale, fz * fVisScale);
  const [mEndX, mEndY] = projIso(mx * mVisScale, my * mVisScale, mz * mVisScale);
  const [uEndX, uEndY] = projIso(uHat[0] * 4.2, uHat[1] * 4.2, uHat[2] * 4.2);

  return (
    <div className="em-viz">
      <div className="em-viz__tabs" role="tablist" aria-label="3D vector tools">
        <button type="button" role="tab" aria-selected={tab === 'cross'} className={`em-viz__tab ${tab === 'cross' ? 'em-viz__tab--active' : ''}`} onClick={() => setTab('cross')}>
          {t('Cross Product r × F', 'ผลคูณไขว้ r × F')}
        </button>
        <button type="button" role="tab" aria-selected={tab === 'dot'} className={`em-viz__tab ${tab === 'dot' ? 'em-viz__tab--active' : ''}`} onClick={() => setTab('dot')}>
          {t('Unit Vector & Dot', 'Unit Vector และ Dot')}
        </button>
        <button type="button" role="tab" aria-selected={tab === 'axis'} className={`em-viz__tab ${tab === 'axis' ? 'em-viz__tab--active' : ''}`} onClick={() => setTab('axis')}>
          {t('Moment About Axis u', 'โมเมนต์รอบแกน u')}
        </button>
      </div>

      <div className="em-viz__panel">
        <div className="em-viz__chart-wrap">
          <svg className="em-viz__svg" viewBox="0 0 580 310" role="img" aria-label="3D isometric vector projection">
            <defs>
              <marker id="em3Yellow" markerWidth="8" markerHeight="8" refX="6.5" refY="3.5" orient="auto">
                <polygon points="0 0, 7 3.5, 0 7" fill="#facc15" />
              </marker>
              <marker id="em3Purple" markerWidth="8" markerHeight="8" refX="6.5" refY="3.5" orient="auto">
                <polygon points="0 0, 7 3.5, 0 7" fill="#a78bfa" />
              </marker>
              <marker id="em3Green" markerWidth="8" markerHeight="8" refX="6.5" refY="3.5" orient="auto">
                <polygon points="0 0, 7 3.5, 0 7" fill="#4ade80" />
              </marker>
              <marker id="em3Blue" markerWidth="8" markerHeight="8" refX="6.5" refY="3.5" orient="auto">
                <polygon points="0 0, 7 3.5, 0 7" fill="#38bdf8" />
              </marker>
            </defs>

            <line x1={oX} y1={oY} x2={xEndX} y2={xEndY} className="em-viz__axis" />
            <line x1={oX} y1={oY} x2={yEndX} y2={yEndY} className="em-viz__axis" />
            <line x1={oX} y1={oY} x2={zEndX} y2={zEndY} className="em-viz__axis" />
            <text x={xEndX - 18} y={xEndY + 14} className="em-viz__tick">+x</text>
            <text x={yEndX + 6} y={yEndY + 14} className="em-viz__tick">+y</text>
            <text x={zEndX + 8} y={zEndY + 4} className="em-viz__tick">+z</text>

            <line x1={oX} y1={oY} x2={rEndX} y2={rEndY} stroke="#a78bfa" strokeWidth="3" markerEnd="url(#em3Purple)" />
            <line x1={oX} y1={oY} x2={fEndX} y2={fEndY} stroke="#38bdf8" strokeWidth="3" markerEnd="url(#em3Blue)" />
            {tab !== 'dot' && mMag > 0.01 && (
              <line x1={oX} y1={oY} x2={mEndX} y2={mEndY} stroke="#facc15" strokeWidth="3.2" markerEnd="url(#em3Yellow)" />
            )}
            {tab === 'axis' && (
              <line x1={oX} y1={oY} x2={uEndX} y2={uEndY} stroke="#4ade80" strokeWidth="2.8" strokeDasharray="5 3" markerEnd="url(#em3Green)" />
            )}
            <circle cx={oX} cy={oY} r="4.5" fill="#e2e8f0" />

            <text x={rEndX - 20} y={rEndY - 8} className="em-viz__label" fill="#a78bfa">r</text>
            <text x={fEndX + 8} y={fEndY - 6} className="em-viz__label" fill="#38bdf8">F</text>
            {tab !== 'dot' && mMag > 0.01 && (
              <text x={mEndX + 8} y={mEndY - 4} className="em-viz__label" fill="#facc15">M = r×F</text>
            )}
            {tab === 'axis' && (
              <text x={uEndX + 8} y={uEndY + 4} className="em-viz__label" fill="#4ade80">û</text>
            )}
          </svg>
        </div>

        <div className="em-viz__presets">
          <button type="button" className="em-viz__preset-btn" onClick={() => { setRx(6); setRy(2); setRz(0); setFx(72); setFy(54); setFz(0); setUx(0); setUy(0); setUz(1); }}>
            2D F2 Check: (0, 0, +180)
          </button>
          <button type="button" className="em-viz__preset-btn" onClick={() => { setRx(2); setRy(3); setRz(1); setFx(10); setFy(-20); setFz(30); setUx(1); setUy(1); setUz(0); }}>
            {t('3D Spatial Preset', 'ตัวอย่าง 3 มิติ')}
          </button>
        </div>

        <div className="em-viz__controls-grid">
          <label className="em-viz__slider-row"><span>rx: <strong>{rx} m</strong></span><input type="range" min="-6" max="8" step="0.5" value={rx} onChange={(e) => setRx(+e.target.value)} /></label>
          <label className="em-viz__slider-row"><span>ry: <strong>{ry} m</strong></span><input type="range" min="-6" max="8" step="0.5" value={ry} onChange={(e) => setRy(+e.target.value)} /></label>
          <label className="em-viz__slider-row"><span>rz: <strong>{rz} m</strong></span><input type="range" min="-6" max="6" step="0.5" value={rz} onChange={(e) => setRz(+e.target.value)} /></label>
          <label className="em-viz__slider-row"><span>Fx: <strong>{fx} kN</strong></span><input type="range" min="-80" max="90" step="2" value={fx} onChange={(e) => setFx(+e.target.value)} /></label>
          <label className="em-viz__slider-row"><span>Fy: <strong>{fy} kN</strong></span><input type="range" min="-80" max="90" step="2" value={fy} onChange={(e) => setFy(+e.target.value)} /></label>
          <label className="em-viz__slider-row"><span>Fz: <strong>{fz} kN</strong></span><input type="range" min="-80" max="90" step="2" value={fz} onChange={(e) => setFz(+e.target.value)} /></label>
          {tab === 'axis' && (
            <>
              <label className="em-viz__slider-row"><span>ux: <strong>{ux}</strong></span><input type="range" min="-1" max="1" step="0.5" value={ux} onChange={(e) => setUx(+e.target.value)} /></label>
              <label className="em-viz__slider-row"><span>uy: <strong>{uy}</strong></span><input type="range" min="-1" max="1" step="0.5" value={uy} onChange={(e) => setUy(+e.target.value)} /></label>
              <label className="em-viz__slider-row"><span>uz: <strong>{uz}</strong></span><input type="range" min="-1" max="1" step="0.5" value={uz} onChange={(e) => setUz(+e.target.value)} /></label>
            </>
          )}
        </div>

        <div className="em-viz__stats">
          <div className="em-viz__stat">
            <span className="em-viz__stat-label">||r||</span>
            <span className="em-viz__stat-val">{rMag.toFixed(2)} m</span>
          </div>
          <div className="em-viz__stat">
            <span className="em-viz__stat-label">||F||</span>
            <span className="em-viz__stat-val em-viz__stat-val--blue">{fMag.toFixed(2)} kN</span>
          </div>
          <div className="em-viz__stat">
            <span className="em-viz__stat-label">{tab === 'dot' ? 'Angle θ' : '||r × F||'}</span>
            <span className="em-viz__stat-val em-viz__stat-val--accent">
              {tab === 'dot' ? `${thetaDeg.toFixed(1)}°` : `${mMag.toFixed(1)} kN·m`}
            </span>
          </div>
          <div className="em-viz__stat">
            <span className="em-viz__stat-label">{tab === 'axis' ? 'Mu = û · (r × F)' : 'r · F'}</span>
            <span className={`em-viz__stat-val ${(tab === 'axis' ? mu : dot) >= 0 ? 'em-viz__stat-val--pos' : 'em-viz__stat-val--neg'}`}>
              {(tab === 'axis' ? mu : dot).toFixed(1)} {tab === 'axis' ? 'kN·m' : ''}
            </span>
          </div>
        </div>

        <div className="em-viz__formula-box">
          {tab === 'cross' && (
            <>
              r × F = ({ry}·{fz} − {rz}·{fy})i − ({rx}·{fz} − {rz}·{fx})j + ({rx}·{fy} − {ry}·{fx})k<br />
              = <strong>({mx.toFixed(1)}, {my.toFixed(1)}, {mz.toFixed(1)}) kN·m</strong>
            </>
          )}
          {tab === 'dot' && (
            <>
              e_r = r / ||r|| = ({(rx / rMag).toFixed(3)}, {(ry / rMag).toFixed(3)}, {(rz / rMag).toFixed(3)})<br />
              r · F = {dot.toFixed(1)} · θ = arccos({cosTheta.toFixed(3)}) = <strong>{thetaDeg.toFixed(1)}°</strong>
            </>
          )}
          {tab === 'axis' && (
            <>
              û = ({uHat[0].toFixed(3)}, {uHat[1].toFixed(3)}, {uHat[2].toFixed(3)}) · (normalized ||û|| = 1)<br />
              M_u = û · ({mx.toFixed(1)}, {my.toFixed(1)}, {mz.toFixed(1)}) = <strong>{mu.toFixed(2)} kN·m</strong>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
