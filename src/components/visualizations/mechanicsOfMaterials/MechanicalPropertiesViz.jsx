import { useMemo, useState } from 'react';
import { useLanguage } from '../../../i18n/LanguageContext.jsx';
import MaterialsDiagramViz from './MaterialsDiagramViz.jsx';
import diagram01 from './diagrams/01.svg';
import './MechanicalPropertiesViz.css';

// Illustrative curve points ONLY (NOT measured experimental data)
// Units: strain in %, stress in MPa
const ILLUSTRATIVE_POINTS = [
  { strainPct: 0, stress: 0, label: 'Origin' },
  { strainPct: 0.1, stress: 200, label: 'Elastic' },
  { strainPct: 0.2, stress: 400, label: 'Yield / Elastic Limit' },
  { strainPct: 0.3, stress: 420, label: 'Early Plastic' },
  { strainPct: 0.4, stress: 470, label: 'Strain Hardening' },
  { strainPct: 0.5, stress: 540, label: 'Strain Hardening' },
  { strainPct: 0.6, stress: 600, label: 'UTS (Peak)' },
  { strainPct: 0.7, stress: 550, label: 'Necking' },
  { strainPct: 0.75, stress: 500, label: 'Fracture' },
];

// Initial linear slope: 400 MPa / 0.002 = 200,000 MPa = 200 GPa (illustrative)
const ELASTIC_MODULUS_GPA = 200;
const ELASTIC_SLOPE_MPA_PER_PCT = 2000; // 200 MPa per 0.1%
const MAX_STRAIN_PCT = 0.75;
const MAX_STRESS_MPA = 660;

function interpolateStress(strainPct) {
  const s = Math.max(0, Math.min(MAX_STRAIN_PCT, strainPct));
  for (let i = 0; i < ILLUSTRATIVE_POINTS.length - 1; i++) {
    const a = ILLUSTRATIVE_POINTS[i];
    const b = ILLUSTRATIVE_POINTS[i + 1];
    if (s >= a.strainPct && s <= b.strainPct) {
      const ratio = (s - a.strainPct) / (b.strainPct - a.strainPct || 1);
      return a.stress + ratio * (b.stress - a.stress);
    }
  }
  return ILLUSTRATIVE_POINTS[ILLUSTRATIVE_POINTS.length - 1].stress;
}

function areaUpToStrain(strainPct) {
  // Trapezoidal integration returning MJ/m^3 (= MPa * strain fraction)
  const target = Math.max(0, Math.min(MAX_STRAIN_PCT, strainPct));
  let area = 0;
  for (let i = 0; i < ILLUSTRATIVE_POINTS.length - 1; i++) {
    const a = ILLUSTRATIVE_POINTS[i];
    const b = ILLUSTRATIVE_POINTS[i + 1];
    if (target <= a.strainPct) break;
    const endX = Math.min(target, b.strainPct);
    const endY = interpolateStress(endX);
    const dxFraction = (endX - a.strainPct) / 100;
    area += 0.5 * (a.stress + endY) * dxFraction;
    if (target <= b.strainPct) break;
  }
  return area;
}

function getRegime(strainPct, t) {
  if (strainPct <= 0.2) return { key: 'elastic', text: t('Linear Elastic', 'ช่วงยืดหยุ่น (Elastic)') };
  if (strainPct < 0.6) return { key: 'plastic', text: t('Plastic / Strain Hardening', 'ช่วงเสียรูปถาวร (Plastic)') };
  if (strainPct === 0.6) return { key: 'uts', text: t('UTS (Peak Stress)', 'จุด UTS (ความเค้นสูงสุด)') };
  if (strainPct < 0.75) return { key: 'necking', text: t('Necking Region', 'ช่วงคอดตัว (Necking)') };
  return { key: 'fracture', text: t('Fracture', 'จุดแตกหัก (Fracture)') };
}

export default function MechanicalPropertiesViz() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('curve');

  // Tab 1: Curve explorer state
  const [strainPct, setStrainPct] = useState(0.45);
  const [showRecovery, setShowRecovery] = useState(true);

  // Tab 2: Engineering vs True calculator state
  const [forceKN, setForceKN] = useState(40);
  const [area0Mm2, setArea0Mm2] = useState(100);
  const [length0Mm, setLength0Mm] = useState(100);
  const [deltaLMm, setDeltaLMm] = useState(12);
  const [areaIMm2, setAreaIMm2] = useState(86);
  const [safetyFactor, setSafetyFactor] = useState(2.0);
  const [loadingMode, setLoadingMode] = useState('tension');

  // SVG chart geometry (responsive via viewBox)
  const W = 680;
  const H = 310;
  const pad = { top: 24, right: 28, bottom: 44, left: 60 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  const toX = (sPct) => pad.left + (sPct / MAX_STRAIN_PCT) * plotW;
  const toY = (sig) => pad.top + plotH - (sig / MAX_STRESS_MPA) * plotH;

  const currentStress = useMemo(() => interpolateStress(strainPct), [strainPct]);
  const areaSoFar = useMemo(() => areaUpToStrain(strainPct), [strainPct]);
  const totalToughness = useMemo(() => areaUpToStrain(MAX_STRAIN_PCT), []);
  const regime = getRegime(strainPct, t);

  const elasticRecoveredStrainPct = currentStress / ELASTIC_SLOPE_MPA_PER_PCT;
  const permanentStrainPct = Math.max(0, strainPct - elasticRecoveredStrainPct);

  const curvePath = useMemo(() => {
    return ILLUSTRATIVE_POINTS.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${toX(p.strainPct).toFixed(1)} ${toY(p.stress).toFixed(1)}`).join(' ');
  }, []);

  const shadedPath = useMemo(() => {
    const pts = ILLUSTRATIVE_POINTS.filter((p) => p.strainPct < strainPct);
    const segments = [`M ${toX(0).toFixed(1)} ${toY(0).toFixed(1)}`];
    pts.forEach((p) => segments.push(`L ${toX(p.strainPct).toFixed(1)} ${toY(p.stress).toFixed(1)}`));
    segments.push(`L ${toX(strainPct).toFixed(1)} ${toY(currentStress).toFixed(1)}`);
    segments.push(`L ${toX(strainPct).toFixed(1)} ${toY(0).toFixed(1)}`);
    segments.push('Z');
    return segments.join(' ');
  }, [strainPct, currentStress]);

  // Engineering vs True calculations
  const engStressMPa = (forceKN * 1000) / Math.max(1, area0Mm2);
  const engStrain = deltaLMm / Math.max(1, length0Mm);
  const lengthIMm = length0Mm + deltaLMm;
  const trueStressMPa = (forceKN * 1000) / Math.max(1, areaIMm2);
  const trueStrain = Math.log(Math.max(1e-6, lengthIMm / Math.max(1, length0Mm)));
  const allowableMPa = 600 / Math.max(1, safetyFactor); // illustrative UTS_ref = 600 MPa

  const loadingModes = [
    {
      id: 'tension',
      label: t('Tension', 'แรงดึง'),
      desc: t('Pulling outward; specimen elongates and narrows.', 'ดึงออกตามแกน ชิ้นงานยาวขึ้นและแคบลง'),
    },
    {
      id: 'compression',
      label: t('Compression', 'แรงอัด'),
      desc: t('Pushing inward; specimen shortens and widens.', 'กดเข้าตามแกน ชิ้นงานสั้นลงและป่องออก'),
    },
    {
      id: 'shear',
      label: t('Shear', 'แรงเฉือน'),
      desc: t('Opposing parallel forces causing angular distortion.', 'แรงสวนทางขนานระนาบ ทำให้เกิดมุมเอียง'),
    },
    {
      id: 'torsion',
      label: t('Torsion', 'แรงบิด'),
      desc: t('Twisting torque rotating cross-sections around the axis.', 'โมเมนต์บิดทำให้หน้าตัดหมุนรอบแกน'),
    },
  ];

  const activeModeObj = loadingModes.find((m) => m.id === loadingMode) || loadingModes[0];

  return (
    <div className="mm-viz">
      <div className="mm-viz__tabs" role="tablist" aria-label={t('Mechanical properties lab mode', 'โหมดห้องทดลองสมบัติเชิงกล')}>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'curve'}
          className={`mm-viz__tab ${activeTab === 'curve' ? 'mm-viz__tab--active' : ''}`}
          onClick={() => setActiveTab('curve')}
        >
          {t('Stress–Strain Curve Explorer', 'สำรวจกราฟ Stress–Strain')}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'calc'}
          className={`mm-viz__tab ${activeTab === 'calc' ? 'mm-viz__tab--active' : ''}`}
          onClick={() => setActiveTab('calc')}
        >
          {t('Engineering vs True & Loading Modes', 'เทียบค่าจริง & โหมดการรับแรง')}
        </button>
      </div>

      {activeTab === 'curve' ? (
        <div className="mm-viz__panel">
          <div className="mm-viz__notice">
            <span className="mm-viz__notice-dot" aria-hidden="true" />
            <span>
              {t(
                'Illustrative curve, not measured data (assumed points for shape explanation only).',
                'ข้อมูลสมมติเพื่ออธิบายทรงกราฟเท่านั้น ไม่ใช่ผลทดลองจริง (illustrative, not measured data)'
              )}
            </span>
          </div>

          <div className="mm-viz__chart-wrap">
            <svg viewBox={`0 0 ${W} ${H}`} className="mm-viz__svg" role="img" aria-label={t('Illustrative engineering stress-strain curve', 'กราฟความเค้น-ความเครียดตัวอย่าง')}>
              {/* Region shading */}
              <rect x={toX(0)} y={pad.top} width={toX(0.2) - toX(0)} height={plotH} className="mm-viz__region-elastic" />
              <rect x={toX(0.6)} y={pad.top} width={toX(0.75) - toX(0.6)} height={plotH} className="mm-viz__region-necking" />

              {/* Horizontal grid */}
              {[0, 150, 300, 450, 600].map((v) => (
                <g key={v}>
                  <line x1={pad.left} y1={toY(v)} x2={W - pad.right} y2={toY(v)} className="mm-viz__grid" />
                  <text x={pad.left - 10} y={toY(v) + 4} textAnchor="end" className="mm-viz__tick">
                    {v}
                  </text>
                </g>
              ))}

              {/* Vertical grid */}
              {[0, 0.2, 0.4, 0.6, 0.75].map((s) => (
                <g key={s}>
                  <line x1={toX(s)} y1={pad.top} x2={toX(s)} y2={pad.top + plotH} className="mm-viz__grid" />
                  <text x={toX(s)} y={pad.top + plotH + 18} textAnchor="middle" className="mm-viz__tick">
                    {s.toFixed(s === 0.75 ? 2 : 1)}%
                  </text>
                </g>
              ))}

              {/* Toughness area up to current strain */}
              <path d={shadedPath} className="mm-viz__area" />

              {/* Axes */}
              <line x1={pad.left} y1={pad.top} x2={pad.left} y2={pad.top + plotH} className="mm-viz__axis" />
              <line x1={pad.left} y1={pad.top + plotH} x2={W - pad.right} y2={pad.top + plotH} className="mm-viz__axis" />

              {/* Curve */}
              <path d={curvePath} className="mm-viz__curve" />

              {/* Illustrative data points */}
              {ILLUSTRATIVE_POINTS.map((p) => (
                <circle
                  key={p.strainPct}
                  cx={toX(p.strainPct)}
                  cy={toY(p.stress)}
                  r="3.2"
                  className="mm-viz__pt"
                />
              ))}

              {/* Elastic recovery unloading line */}
              {showRecovery && strainPct > 0 && (
                <>
                  <line
                    x1={toX(strainPct)}
                    y1={toY(currentStress)}
                    x2={toX(permanentStrainPct)}
                    y2={toY(0)}
                    className="mm-viz__unload"
                  />
                  <circle cx={toX(permanentStrainPct)} cy={toY(0)} r="4.5" className="mm-viz__perm-pt" />
                  <text
                    x={toX(permanentStrainPct)}
                    y={toY(0) - 9}
                    textAnchor={permanentStrainPct < 0.12 ? 'start' : 'middle'}
                    className="mm-viz__label-perm"
                  >
                    {t(`ε_perm ${permanentStrainPct.toFixed(2)}%`, `ถาวร ${permanentStrainPct.toFixed(2)}%`)}
                  </text>
                </>
              )}

              {/* Active point */}
              <line x1={toX(strainPct)} y1={toY(currentStress)} x2={toX(strainPct)} y2={toY(0)} className="mm-viz__cursor-line" />
              <circle cx={toX(strainPct)} cy={toY(currentStress)} r="6" className="mm-viz__active-pt" />

              {/* Region annotations */}
              <text x={(toX(0) + toX(0.2)) / 2} y={pad.top + 14} textAnchor="middle" className="mm-viz__region-label">
                Elastic
              </text>
              <text x={(toX(0.2) + toX(0.6)) / 2} y={pad.top + 14} textAnchor="middle" className="mm-viz__region-label">
                Plastic
              </text>
              <text x={(toX(0.6) + toX(0.75)) / 2} y={pad.top + 14} textAnchor="middle" className="mm-viz__region-label">
                Necking
              </text>
              <text x={toX(0.6)} y={toY(600) - 10} textAnchor="middle" className="mm-viz__peak-label">
                UTS (600)
              </text>

              {/* Axis labels */}
              <text x={(pad.left + W - pad.right) / 2} y={H - 8} textAnchor="middle" className="mm-viz__axis-label">
                {t('Engineering Strain ε (%)', 'ความเครียดวิศวกรรม ε (%)')}
              </text>
              <text
                x="16"
                y={(pad.top + pad.top + plotH) / 2}
                textAnchor="middle"
                transform={`rotate(-90 16 ${(pad.top + pad.top + plotH) / 2})`}
                className="mm-viz__axis-label"
              >
                {t('Stress σ (MPa)', 'ความเค้น σ (MPa)')}
              </text>
            </svg>
          </div>

          <div className="mm-viz__controls">
            <label className="mm-viz__slider-row">
              <span>{t('Strain Cursor (ε)', 'เลื่อนตำแหน่งความเครียด (ε)')}: <strong>{strainPct.toFixed(2)}%</strong></span>
              <input
                type="range"
                min="0"
                max={MAX_STRAIN_PCT}
                step="0.01"
                value={strainPct}
                onChange={(e) => setStrainPct(Number(e.target.value))}
              />
            </label>

            <div className="mm-viz__presets">
              {[
                { label: t('Elastic (0.1%)', 'Elastic (0.1%)'), v: 0.1 },
                { label: t('Yield (0.2%)', 'Yield (0.2%)'), v: 0.2 },
                { label: t('UTS (0.6%)', 'UTS (0.6%)'), v: 0.6 },
                { label: t('Fracture (0.75%)', 'แตกหัก (0.75%)'), v: 0.75 },
              ].map((preset) => (
                <button
                  key={preset.v}
                  type="button"
                  className="mm-viz__preset-btn"
                  onClick={() => setStrainPct(preset.v)}
                >
                  {preset.label}
                </button>
              ))}

              <label className="mm-viz__check">
                <input
                  type="checkbox"
                  checked={showRecovery}
                  onChange={(e) => setShowRecovery(e.target.checked)}
                />
                <span>{t('Show Elastic Recovery', 'แสดงการคืนตัว (Unload)')}</span>
              </label>
            </div>
          </div>

          <div className="mm-viz__stats">
            <div className="mm-viz__stat">
              <span className="mm-viz__stat-label">{t('Regime', 'ช่วงพฤติกรรม')}</span>
              <span className="mm-viz__stat-val mm-viz__stat-val--accent">{regime.text}</span>
            </div>
            <div className="mm-viz__stat">
              <span className="mm-viz__stat-label">{t('Stress σ', 'ความเค้น σ')}</span>
              <span className="mm-viz__stat-val">{currentStress.toFixed(1)} MPa</span>
            </div>
            <div className="mm-viz__stat">
              <span className="mm-viz__stat-label">{t('Area (Energy)', 'พื้นที่ใต้กราฟ')}</span>
              <span className="mm-viz__stat-val">
                {areaSoFar.toFixed(2)} / {totalToughness.toFixed(2)} MJ/m³
              </span>
            </div>
            <div className="mm-viz__stat">
              <span className="mm-viz__stat-label">{t('Permanent ε (unloaded)', 'ความเครียดถาวร')}</span>
              <span className="mm-viz__stat-val">
                {permanentStrainPct.toFixed(2)}% ({t(`E=${ELASTIC_MODULUS_GPA} GPa`, `E=${ELASTIC_MODULUS_GPA} GPa`)})
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="mm-viz__panel">
          <div className="mm-viz__calc-grid">
            <label className="mm-viz__slider-row">
              <span>{t('Axial Force F', 'แรงตามแกน F')}: <strong>{forceKN} kN</strong></span>
              <input type="range" min="1" max="120" step="1" value={forceKN} onChange={(e) => setForceKN(Number(e.target.value))} />
            </label>
            <label className="mm-viz__slider-row">
              <span>{t('Original Area A₀', 'พื้นที่เริ่มต้น A₀')}: <strong>{area0Mm2} mm²</strong></span>
              <input type="range" min="20" max="300" step="5" value={area0Mm2} onChange={(e) => setArea0Mm2(Number(e.target.value))} />
            </label>
            <label className="mm-viz__slider-row">
              <span>{t('Instantaneous Area Aᵢ', 'พื้นที่ขณะนั้น Aᵢ')}: <strong>{areaIMm2} mm²</strong></span>
              <input type="range" min="20" max="300" step="2" value={areaIMm2} onChange={(e) => setAreaIMm2(Number(e.target.value))} />
            </label>
            <label className="mm-viz__slider-row">
              <span>{t('Original Length L₀', 'ความยาวเริ่มต้น L₀')}: <strong>{length0Mm} mm</strong></span>
              <input type="range" min="50" max="300" step="10" value={length0Mm} onChange={(e) => setLength0Mm(Number(e.target.value))} />
            </label>
            <label className="mm-viz__slider-row">
              <span>{t('Elongation ΔL', 'ระยะยืด ΔL')}: <strong>{deltaLMm} mm</strong></span>
              <input type="range" min="0" max="60" step="1" value={deltaLMm} onChange={(e) => setDeltaLMm(Number(e.target.value))} />
            </label>
            <label className="mm-viz__slider-row">
              <span>{t('Safety Factor n', 'ค่าความปลอดภัย n')}: <strong>{safetyFactor.toFixed(1)}</strong></span>
              <input type="range" min="1.0" max="5.0" step="0.1" value={safetyFactor} onChange={(e) => setSafetyFactor(Number(e.target.value))} />
            </label>
          </div>

          <div className="mm-viz__stats">
            <div className="mm-viz__stat">
              <span className="mm-viz__stat-label">Engineering σ = F/A₀</span>
              <span className="mm-viz__stat-val">{engStressMPa.toFixed(1)} MPa</span>
            </div>
            <div className="mm-viz__stat">
              <span className="mm-viz__stat-label">True σ_T = F/Aᵢ</span>
              <span className="mm-viz__stat-val mm-viz__stat-val--accent">{trueStressMPa.toFixed(1)} MPa</span>
            </div>
            <div className="mm-viz__stat">
              <span className="mm-viz__stat-label">Engineering ε = ΔL/L₀</span>
              <span className="mm-viz__stat-val">{(engStrain * 100).toFixed(2)}%</span>
            </div>
            <div className="mm-viz__stat">
              <span className="mm-viz__stat-label">True ε_T = ln(Lᵢ/L₀)</span>
              <span className="mm-viz__stat-val mm-viz__stat-val--accent">{(trueStrain * 100).toFixed(2)}%</span>
            </div>
            <div className="mm-viz__stat">
              <span className="mm-viz__stat-label">{t('Allowable (ref 600 MPa / n)', 'ความเค้นยอมให้ (อ้างอิง 600/n)')}</span>
              <span className="mm-viz__stat-val">{allowableMPa.toFixed(1)} MPa</span>
            </div>
          </div>

          <div className="mm-viz__modes">
            <div className="mm-viz__mode-btns">
              {loadingModes.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className={`mm-viz__preset-btn ${loadingMode === m.id ? 'mm-viz__preset-btn--active' : ''}`}
                  onClick={() => setLoadingMode(m.id)}
                >
                  {m.label}
                </button>
              ))}
            </div>
            <div className="mm-viz__mode-display">
              <svg viewBox="0 0 260 92" className="mm-viz__mode-svg" aria-hidden="true">
                {loadingMode === 'tension' && (
                  <>
                    <rect x="75" y="30" width="110" height="32" rx="3" fill="rgba(244,114,182,0.22)" stroke="#f472b6" strokeWidth="2" />
                    <line x1="65" y1="46" x2="22" y2="46" stroke="#38bdf8" strokeWidth="3" />
                    <polygon points="18,46 30,39 30,53" fill="#38bdf8" />
                    <line x1="195" y1="46" x2="238" y2="46" stroke="#38bdf8" strokeWidth="3" />
                    <polygon points="242,46 230,39 230,53" fill="#38bdf8" />
                  </>
                )}
                {loadingMode === 'compression' && (
                  <>
                    <rect x="85" y="24" width="90" height="44" rx="3" fill="rgba(244,114,182,0.22)" stroke="#f472b6" strokeWidth="2" />
                    <line x1="20" y1="46" x2="72" y2="46" stroke="#fb923c" strokeWidth="3" />
                    <polygon points="78,46 66,39 66,53" fill="#fb923c" />
                    <line x1="240" y1="46" x2="188" y2="46" stroke="#fb923c" strokeWidth="3" />
                    <polygon points="182,46 194,39 194,53" fill="#fb923c" />
                  </>
                )}
                {loadingMode === 'shear' && (
                  <>
                    <polygon points="90,26 185,26 165,68 70,68" fill="rgba(244,114,182,0.22)" stroke="#f472b6" strokeWidth="2" />
                    <line x1="192" y1="26" x2="235" y2="26" stroke="#34d399" strokeWidth="3" />
                    <polygon points="240,26 228,20 228,32" fill="#34d399" />
                    <line x1="63" y1="68" x2="25" y2="68" stroke="#34d399" strokeWidth="3" />
                    <polygon points="20,68 32,62 32,74" fill="#34d399" />
                  </>
                )}
                {loadingMode === 'torsion' && (
                  <>
                    <rect x="65" y="30" width="130" height="32" rx="10" fill="rgba(244,114,182,0.22)" stroke="#f472b6" strokeWidth="2" />
                    <line x1="40" y1="46" x2="220" y2="46" stroke="#94a3b8" strokeDasharray="4 4" strokeWidth="1.5" />
                    <path d="M 190 18 A 18 28 0 0 1 190 74" fill="none" stroke="#a78bfa" strokeWidth="3" />
                    <polygon points="190,14 182,24 196,24" fill="#a78bfa" />
                  </>
                )}
              </svg>
              <p className="mm-viz__mode-desc">
                <strong>{activeModeObj.label}:</strong> {activeModeObj.desc}
              </p>
            </div>
          </div>
        </div>
      )}
      <MaterialsDiagramViz
        compact
        svgUrl={diagram01}
        alt="Mechanical Properties"
        badgeEn="Week 1 · Diagram 01"
        badgeTh="สัปดาห์ 1 · ภาพ 01"
        titleEn="Mechanical Properties"
        titleTh="สมบัติเชิงกล"
        captionEn="Read from left to right. Y is yield, U is UTS and F is fracture. The initial strain scale is expanded for clarity."
        captionTh="อ่านจากซ้ายไปขวา Y คือคราก U คือจุดสูงสุด F คือขาด รูปนี้ขยายช่วงต้นแกนนอนเพื่อให้เห็นจุดคราก"
        formula="σ = F/A₀     •     ε = ΔL/L₀     •     σ = Eε"
      />
    </div>
  );
}
