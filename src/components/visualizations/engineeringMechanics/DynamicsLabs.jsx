import { useState } from 'react';
import { useLanguage } from '../../../i18n/LanguageContext.jsx';
import './EngineeringMechanicsViz.css';

export function ParticlePathViz() {
  const { t } = useLanguage();
  const [timeT, setTimeT] = useState(2);

  // Path: r(t) = (2t, 0.5 t^2)
  const rx = 2 * timeT;
  const ry = 0.5 * timeT * timeT;
  const vx = 2;
  const vy = timeT;
  const vMag = Math.hypot(vx, vy);
  const ax = 0;
  const ay = 1;
  const at = (vx * ax + vy * ay) / vMag;
  const aMag = Math.hypot(ax, ay);
  const an = Math.sqrt(Math.max(0, aMag * aMag - at * at));
  const rho = an > 0.001 ? (vMag * vMag) / an : 0;

  const toX = (x) => 70 + x * 52;
  const toY = (y) => 225 - y * 22;
  const pts = Array.from({ length: 41 }, (_, i) => {
    const tt = i * 0.1;
    return `${toX(2 * tt).toFixed(1)},${toY(0.5 * tt * tt).toFixed(1)}`;
  }).join(' ');

  return (
    <div className="em-viz">
      <div className="em-viz__panel">
        <div className="em-viz__notice">
          <span className="em-viz__notice-dot" aria-hidden="true" />
          <span>r(t) = (2t, 0.5 t²) m · v = (2, t) m/s · a = (0, 1) m/s²</span>
        </div>

        <div className="em-viz__chart-wrap">
          <svg className="em-viz__svg" viewBox="0 0 580 260" role="img" aria-label="Curved particle path with velocity and acceleration">
            <defs>
              <marker id="emKinV" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto">
                <polygon points="0 0, 8 3.5, 0 7" fill="var(--accent)" />
              </marker>
              <marker id="emKinA" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto">
                <polygon points="0 0, 8 3.5, 0 7" fill="var(--positive)" />
              </marker>
            </defs>
            <line x1="60" y1="225" x2="530" y2="225" className="em-viz__axis" />
            <line x1="70" y1="20" x2="70" y2="235" className="em-viz__axis" />
            <polyline points={pts} fill="none" stroke="var(--text-muted)" strokeWidth="2" strokeDasharray="4 4" />
            <line x1={toX(rx)} y1={toY(ry)} x2={toX(rx) + vx * 24} y2={toY(ry) - vy * 24} stroke="var(--accent)" strokeWidth="3" markerEnd="url(#emKinV)" />
            <line x1={toX(rx)} y1={toY(ry)} x2={toX(rx)} y2={toY(ry) - 52} stroke="var(--positive)" strokeWidth="3" markerEnd="url(#emKinA)" />
            <circle cx={toX(rx)} cy={toY(ry)} r="6" fill="var(--text)" />
            <text x={toX(rx) + vx * 24 + 8} y={toY(ry) - vy * 24 + 4} className="em-viz__label">v ({vMag.toFixed(2)} m/s)</text>
            <text x={toX(rx) + 8} y={toY(ry) - 48} className="em-viz__label">a = (0, 1)</text>
          </svg>
        </div>

        <div className="em-viz__controls-grid">
          <label className="em-viz__slider-row"><span>{t('Time t', 'เวลา t')}: <strong>{timeT.toFixed(1)} s</strong></span><input type="range" min="0" max="4" step="0.2" value={timeT} onChange={(e) => setTimeT(Number(e.target.value))} /></label>
        </div>

        <div className="em-viz__stats">
          <div className="em-viz__stat"><span className="em-viz__stat-label">a_t = (v·a)/|v|</span><span className="em-viz__stat-val em-viz__stat-val--accent">{at.toFixed(3)} m/s²</span></div>
          <div className="em-viz__stat"><span className="em-viz__stat-label">a_n = √(|a|² − a_t²)</span><span className="em-viz__stat-val em-viz__stat-val--pos">{an.toFixed(3)} m/s²</span></div>
          <div className="em-viz__stat"><span className="em-viz__stat-label">ρ = |v|² / a_n</span><span className="em-viz__stat-val">{rho.toFixed(2)} m</span></div>
        </div>
      </div>
    </div>
  );
}

export function RigidBodyPlaneViz() {
  const { t } = useLanguage();
  const [thetaDeg, setThetaDeg] = useState(30);
  const [omega, setOmega] = useState(3);
  const [alpha, setAlpha] = useState(2);
  const L = 2;

  const rad = (thetaDeg * Math.PI) / 180;
  const rx = L * Math.cos(rad);
  const ry = L * Math.sin(rad);
  // J = [[0, -1], [1, 0]] rotates +90 deg CCW
  const jrx = -ry;
  const jry = rx;
  const vBx = omega * jrx;
  const vBy = omega * jry;
  const aBx = alpha * jrx - omega * omega * rx;
  const aBy = alpha * jry - omega * omega * ry;

  const ox = 240;
  const oy = 185;
  const bx = ox + rx * 65;
  const by = oy - ry * 65;

  return (
    <div className="em-viz">
      <div className="em-viz__panel">
        <div className="em-viz__notice">
          <span className="em-viz__notice-dot" aria-hidden="true" />
          <span>{t('Bar AB (L = 2 m, A fixed): J = [[0,−1],[1,0]] rotates r by +90° CCW.', 'คาน AB (L = 2 m, จุด A ตรึง): เมทริกซ์ J หมุนเวกเตอร์ r ทวนเข็ม +90°')}</span>
        </div>

        <div className="em-viz__chart-wrap">
          <svg className="em-viz__svg" viewBox="0 0 580 270" role="img" aria-label="Planar rigid body velocity and acceleration with rotation matrix J">
            <defs>
              <marker id="emRbV" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto"><polygon points="0 0, 8 3.5, 0 7" fill="var(--accent)" /></marker>
              <marker id="emRbA" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto"><polygon points="0 0, 8 3.5, 0 7" fill="var(--negative)" /></marker>
            </defs>
            <line x1="60" y1={oy} x2="520" y2={oy} className="em-viz__axis" />
            <line x1={ox} y1="20" x2={ox} y2="250" className="em-viz__axis" />
            <line x1={ox} y1={oy} x2={bx} y2={by} stroke="var(--text)" strokeWidth="5" strokeLinecap="round" />
            <line x1={bx} y1={by} x2={bx + vBx * 12} y2={by - vBy * 12} stroke="var(--accent)" strokeWidth="3" markerEnd="url(#emRbV)" />
            <line x1={bx} y1={by} x2={bx + aBx * 4.5} y2={by - aBy * 4.5} stroke="var(--negative)" strokeWidth="2.6" markerEnd="url(#emRbA)" />
            <circle cx={ox} cy={oy} r="6" fill="var(--warning)" />
            <circle cx={bx} cy={by} r="6" fill="var(--accent)" />
            <text x={ox - 20} y={oy + 22} className="em-viz__label">A</text>
            <text x={bx + vBx * 12 + 8} y={by - vBy * 12} className="em-viz__label">v_B</text>
            <text x={bx + aBx * 4.5 + 8} y={by - aBy * 4.5} className="em-viz__label">a_B</text>
          </svg>
        </div>

        <div className="em-viz__controls-grid">
          <label className="em-viz__slider-row"><span>θ: <strong>{thetaDeg}°</strong></span><input type="range" min="0" max="90" step="15" value={thetaDeg} onChange={(e) => setThetaDeg(Number(e.target.value))} /></label>
          <label className="em-viz__slider-row"><span>ω: <strong>{omega} rad/s</strong></span><input type="range" min="-5" max="5" step="1" value={omega} onChange={(e) => setOmega(Number(e.target.value))} /></label>
          <label className="em-viz__slider-row"><span>α: <strong>{alpha} rad/s²</strong></span><input type="range" min="-4" max="4" step="1" value={alpha} onChange={(e) => setAlpha(Number(e.target.value))} /></label>
        </div>

        <div className="em-viz__formula-box">
          r = ({rx.toFixed(2)}, {ry.toFixed(2)}) m | J r = ({jrx.toFixed(2)}, {jry.toFixed(2)}) m | v_B = ({vBx.toFixed(2)}, {vBy.toFixed(2)}) m/s | a_B = ({aBx.toFixed(2)}, {aBy.toFixed(2)}) m/s²
        </div>
      </div>
    </div>
  );
}

export function PolarKineticsViz() {
  const { t } = useLanguage();
  const [mass, setMass] = useState(2);
  const [r, setR] = useState(1);
  const [rDot, setRDot] = useState(2);
  const [thDot, setThDot] = useState(3);
  const [thDDot, setThDDot] = useState(0);

  const aR = -r * thDot * thDot;
  const coriolis = 2 * rDot * thDot;
  const aTh = r * thDDot + coriolis;
  const fR = mass * aR;
  const fTh = mass * aTh;

  return (
    <div className="em-viz">
      <div className="em-viz__panel">
        <div className="em-viz__notice">
          <span className="em-viz__notice-dot" aria-hidden="true" />
          <span>{t('Watch the Coriolis term 2 ṙ θ̇ — it acts transversely whenever both ṙ and θ̇ are nonzero.', 'สังเกตพจน์ Coriolis 2 ṙ θ̇ ซึ่งเกิดในทิศตั้งฉากเมื่อทั้ง ṙ และ θ̇ ไม่เป็นศูนย์')}</span>
        </div>

        <div className="em-viz__chart-wrap">
          <svg className="em-viz__svg" viewBox="0 0 580 230" role="img" aria-label="Polar coordinates basis e_r and e_theta with Coriolis direction">
            <defs>
              <marker id="emPolR" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto"><polygon points="0 0, 8 3.5, 0 7" fill="var(--accent)" /></marker>
              <marker id="emPolT" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto"><polygon points="0 0, 8 3.5, 0 7" fill="var(--positive)" /></marker>
              <marker id="emPolC" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto"><polygon points="0 0, 8 3.5, 0 7" fill="var(--warning)" /></marker>
            </defs>
            <line x1="120" y1="185" x2="460" y2="185" className="em-viz__axis" />
            <line x1="160" y1="185" x2="365" y2="85" stroke="var(--text-muted)" strokeWidth="2" strokeDasharray="4 4" />
            <line x1="365" y1="85" x2="425" y2="56" stroke="var(--accent)" strokeWidth="3" markerEnd="url(#emPolR)" />
            <line x1="365" y1="85" x2="335" y2="25" stroke="var(--positive)" strokeWidth="3" markerEnd="url(#emPolT)" />
            <line x1="365" y1="85" x2="310" y2="55" stroke="var(--warning)" strokeWidth="2.5" strokeDasharray="3 3" markerEnd="url(#emPolC)" />
            <path d="M 225 185 A 65 65 0 0 0 218 156" fill="none" stroke="var(--text-muted)" strokeWidth="1.8" />
            <circle cx="160" cy="185" r="5" fill="var(--text)" />
            <circle cx="365" cy="85" r="7" fill="var(--accent)" stroke="var(--surface)" strokeWidth="2" />
            <text x="148" y="206" className="em-viz__label">O</text>
            <text x="234" y="172" className="em-viz__tick">θ</text>
            <text x="260" y="128" className="em-viz__tick">r = {r} m</text>
            <text x="432" y="58" className="em-viz__label">e_r (F_r = {fR.toFixed(0)} N)</text>
            <text x="342" y="26" className="em-viz__label">e_θ (F_θ = {fTh.toFixed(0)} N)</text>
            <text x="180" y="56" className="em-viz__tick">Coriolis 2 ṙ θ̇ = {coriolis.toFixed(1)} m/s²</text>
          </svg>
        </div>

        <div className="em-viz__controls-grid">
          <label className="em-viz__slider-row"><span>m: <strong>{mass} kg</strong></span><input type="range" min="1" max="5" step="0.5" value={mass} onChange={(e) => setMass(Number(e.target.value))} /></label>
          <label className="em-viz__slider-row"><span>r: <strong>{r} m</strong></span><input type="range" min="0.5" max="3" step="0.5" value={r} onChange={(e) => setR(Number(e.target.value))} /></label>
          <label className="em-viz__slider-row"><span>ṙ: <strong>{rDot} m/s</strong></span><input type="range" min="-3" max="3" step="0.5" value={rDot} onChange={(e) => setRDot(Number(e.target.value))} /></label>
          <label className="em-viz__slider-row"><span>θ̇: <strong>{thDot} rad/s</strong></span><input type="range" min="-4" max="4" step="1" value={thDot} onChange={(e) => setThDot(Number(e.target.value))} /></label>
          <label className="em-viz__slider-row"><span>θ̈: <strong>{thDDot} rad/s²</strong></span><input type="range" min="-3" max="3" step="1" value={thDDot} onChange={(e) => setThDDot(Number(e.target.value))} /></label>
        </div>

        <div className="em-viz__stats">
          <div className="em-viz__stat"><span className="em-viz__stat-label">a_r (r̈ = 0)</span><span className="em-viz__stat-val em-viz__stat-val--neg">{aR.toFixed(2)} m/s²</span></div>
          <div className="em-viz__stat"><span className="em-viz__stat-label">Coriolis 2 ṙ θ̇</span><span className="em-viz__stat-val em-viz__stat-val--accent">{coriolis.toFixed(2)} m/s²</span></div>
          <div className="em-viz__stat"><span className="em-viz__stat-label">F_r = m a_r</span><span className="em-viz__stat-val">{fR.toFixed(2)} N</span></div>
          <div className="em-viz__stat"><span className="em-viz__stat-label">F_θ = m a_θ</span><span className="em-viz__stat-val em-viz__stat-val--pos">{fTh.toFixed(2)} N</span></div>
        </div>

        <div className="em-viz__formula-box">
          a_θ = r θ̈ + 2 ṙ θ̇ = ({r})({thDDot}) + 2({rDot})({thDot}) = {aTh.toFixed(2)} m/s² | F_θ = ({mass})({aTh.toFixed(2)}) = {fTh.toFixed(2)} N
        </div>
      </div>
    </div>
  );
}

export function RollingDiskViz() {
  const { t } = useLanguage();
  const [shape, setShape] = useState('disk');
  const [thetaDeg, setThetaDeg] = useState(30);
  const [muS, setMuS] = useState(0.3);
  const mass = 2;
  const R = 0.5;
  const g = 9.81;

  const cFactor = shape === 'hoop' ? 1.0 : shape === 'sphere' ? 0.4 : 0.5;
  const rad = (thetaDeg * Math.PI) / 180;
  const aG = (g * Math.sin(rad)) / (1 + cFactor);
  const alpha = aG / R;
  const N = mass * g * Math.cos(rad);
  const fReq = mass * cFactor * aG;
  const fMax = muS * N;
  const noSlip = fReq <= fMax;

  return (
    <div className="em-viz">
      <div className="em-viz__tabs" role="tablist" aria-label="Rolling body shape">
        <button type="button" role="tab" aria-selected={shape === 'disk'} className={`em-viz__tab ${shape === 'disk' ? 'em-viz__tab--active' : ''}`} onClick={() => setShape('disk')}>
          {t('Solid disk (I = ½mR²)', 'แผ่นจานตัน (½mR²)')}
        </button>
        <button type="button" role="tab" aria-selected={shape === 'hoop'} className={`em-viz__tab ${shape === 'hoop' ? 'em-viz__tab--active' : ''}`} onClick={() => setShape('hoop')}>
          {t('Thin hoop (I = mR²)', 'ห่วงบาง (mR²)')}
        </button>
        <button type="button" role="tab" aria-selected={shape === 'sphere'} className={`em-viz__tab ${shape === 'sphere' ? 'em-viz__tab--active' : ''}`} onClick={() => setShape('sphere')}>
          {t('Solid sphere (I = ⅖mR²)', 'ทรงกลมตัน (⅖mR²)')}
        </button>
      </div>

      <div className="em-viz__panel">
        <div className="em-viz__chart-wrap">
          <svg className="em-viz__svg" viewBox="0 0 580 230" role="img" aria-label="Rolling body FBD on an incline">
            <defs>
              <marker id="emRlW" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto"><polygon points="0 0, 8 3.5, 0 7" fill="var(--negative)" /></marker>
              <marker id="emRlN" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto"><polygon points="0 0, 8 3.5, 0 7" fill="var(--positive)" /></marker>
              <marker id="emRlF" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto"><polygon points="0 0, 8 3.5, 0 7" fill="var(--warning)" /></marker>
            </defs>
            <line x1="80" y1="200" x2="510" y2="200" className="em-viz__axis" strokeDasharray="4 4" />
            <g transform={`translate(290 120) rotate(${thetaDeg * 0.55})`}>
              <line x1="-185" y1="42" x2="185" y2="42" stroke="var(--text-muted)" strokeWidth="4" />
              <circle cx="0" cy="0" r="40" fill="color-mix(in srgb, var(--accent) 14%, var(--surface))" stroke="var(--accent)" strokeWidth="3.5" />
              {shape === "hoop" && <circle cx="0" cy="0" r="30" fill="var(--bg)" stroke="var(--border-strong)" strokeWidth="1.5" />}
              <circle cx="0" cy="0" r="4" fill="var(--text)" />
              <line x1="0" y1="42" x2="0" y2="-48" stroke="var(--positive)" strokeWidth="2.8" markerEnd="url(#emRlN)" />
              <line x1="0" y1="42" x2="-62" y2="42" stroke="var(--warning)" strokeWidth="2.8" markerEnd="url(#emRlF)" />
              <text x="-76" y="64" className="em-viz__label">f_s = {fReq.toFixed(1)} N</text>
              <text x="8" y="-44" className="em-viz__label">N = {N.toFixed(1)} N</text>
            </g>
            <line x1="290" y1="120" x2="290" y2="192" stroke="var(--negative)" strokeWidth="3" markerEnd="url(#emRlW)" />
            <text x="298" y="182" className="em-viz__label">mg = {(mass * g).toFixed(1)} N</text>
            <text x="415" y="42" className="em-viz__label">θ = {thetaDeg}° · {noSlip ? "No slip" : "Slip!"}</text>
          </svg>
        </div>

        <div className="em-viz__controls-grid">
          <label className="em-viz__slider-row"><span>{t('Incline θ', 'มุมพื้นเอียง θ')}: <strong>{thetaDeg}°</strong></span><input type="range" min="10" max="60" step="5" value={thetaDeg} onChange={(e) => setThetaDeg(Number(e.target.value))} /></label>
          <label className="em-viz__slider-row"><span>μ_s: <strong>{muS.toFixed(2)}</strong></span><input type="range" min="0.05" max="0.6" step="0.05" value={muS} onChange={(e) => setMuS(Number(e.target.value))} /></label>
        </div>

        <div className="em-viz__stats">
          <div className="em-viz__stat"><span className="em-viz__stat-label">a_G</span><span className="em-viz__stat-val em-viz__stat-val--accent">{aG.toFixed(2)} m/s²</span></div>
          <div className="em-viz__stat"><span className="em-viz__stat-label">α = a_G / R</span><span className="em-viz__stat-val">{alpha.toFixed(2)} rad/s²</span></div>
          <div className="em-viz__stat"><span className="em-viz__stat-label">f_s required</span><span className="em-viz__stat-val">{fReq.toFixed(2)} N</span></div>
          <div className="em-viz__stat"><span className="em-viz__stat-label">μ_s N max</span><span className={`em-viz__stat-val ${noSlip ? 'em-viz__stat-val--pos' : 'em-viz__stat-val--neg'}`}>{fMax.toFixed(2)} N</span></div>
        </div>

        <div className="em-viz__formula-box">
          diag(m, m, I_G) [a_Gx, a_Gy, α]ᵀ = [ΣF_x, ΣF_y, ΣM_G]ᵀ · c = {cFactor} · {noSlip ? t('No-slip condition satisfied (f_s ≤ μ_s N).', 'กลิ้งไม่ไถลได้ (f_s ≤ μ_s N)') : t('Slipping! Required friction exceeds μ_s N.', 'เกิดการไถล! แรงเสียดทานไม่พอ')}
        </div>
      </div>
    </div>
  );
}
