import { useState, useEffect, useRef } from 'react';
import {
  useIsometric3D,
  IsometricToolbar,
  project3D,
  draw3DGrid,
  draw3DAxes,
  draw3DVector,
  draw3DParallelepiped,
  drawOrientationGizmo,
} from '../linearAlgebra/viz3dUtils.jsx';
import { SliderControl, MetricBadge, PlaybackBar } from './VizControls.jsx';

/**
 * Interactive 3D Isometric Visualizer for every Physics and Mathematics topic & sub-topic.
 * Gives every 2D visualization a bespoke 3D Isometric counterpart with
 * full mouse orbit, camera presets (Isometric, Top, Front, Side), and live parameter sliders.
 */
export default function Universal3DViz({ subjectId, topicId, subTopicId }) {
  const activeKey = subTopicId && subTopicId !== 'foundations' ? subTopicId : topicId;

  const {
    canvasRef,
    camera,
    setPreset,
    baseScale,
    centerOffset,
  } = useIsometric3D('Isometric', { baseScale: 52, centerOffset: { x: 0, y: 18 } });

  const [paramA, setParamA] = useState(2.2);
  const [paramB, setParamB] = useState(1.4);
  const [slices, setSlices] = useState(16);
  const [isPlaying, setIsPlaying] = useState(true);
  const [simSpeed, setSimSpeed] = useState(1);
  const [phase, setPhase] = useState(0);

  const animRef = useRef(null);
  const lastTimeRef = useRef(null);

  useEffect(() => {
    if (!isPlaying) {
      lastTimeRef.current = null;
      return;
    }
    const tick = (ts) => {
      if (lastTimeRef.current != null) {
        const dt = Math.min(0.05, ((ts - lastTimeRef.current) / 1000) * simSpeed);
        setPhase((p) => (p + dt * 1.6) % (Math.PI * 20));
      }
      lastTimeRef.current = ts;
      animRef.current = requestAnimationFrame(tick);
    };
    animRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animRef.current);
  }, [isPlaying, simSpeed]);

  // Configure labels and metrics per topic
  const getSceneMeta = () => {
    if (subjectId === 'physics') {
      switch (activeKey) {
        case 'kinematics':
          return {
            title: '3D Projectile Trajectory & Velocity Decomposition',
            tag: 'r(t) = [v₀ₓt, v₀ᵧt, z₀ + v₀₂t − ½gt²]',
            sliderALabel: 'Launch Speed Scale (v₀)',
            sliderBLabel: 'Launch Elevation / Azimuth',
            metrics: [
              { label: 'Speed Scale', value: (paramA * 10).toFixed(1), unit: 'm/s', highlight: true },
              { label: 'Apex Height (z_max)', value: (paramB * 1.4).toFixed(2), unit: 'm' },
              { label: 'Horizontal Range', value: (paramA * 2.6).toFixed(2), unit: 'm' },
            ],
          };
        case 'newtons-laws':
          return {
            title: '3D Inclined Wedge & Free-Body Force Vectors',
            tag: '∑F = ma in 3D Space',
            sliderALabel: 'Ramp Angle / Slope',
            sliderBLabel: 'Block Mass Scale',
            metrics: [
              { label: 'Incline Angle θ', value: (paramA * 14).toFixed(1), unit: '°' },
              { label: 'Normal Force ||N||', value: (paramB * 9.8 * Math.cos(paramA * 0.24)).toFixed(1), unit: 'N', highlight: true },
              { label: 'Down-Ramp mg sinθ', value: (paramB * 9.8 * Math.sin(paramA * 0.24)).toFixed(1), unit: 'N' },
            ],
          };
        case 'circular-motion':
        case 'circular-motion-and-gravitation':
          return {
            title: '3D Orbital & Conical Pendulum Dynamics',
            tag: 'F_c = mv²/r, L = r × p',
            sliderALabel: 'Orbital Radius (r)',
            sliderBLabel: 'Angular Velocity (ω)',
            metrics: [
              { label: 'Orbit Radius r', value: paramA.toFixed(2), unit: 'm' },
              { label: 'Centripetal a_c', value: (paramA * paramB * paramB).toFixed(2), unit: 'm/s²', highlight: true },
              { label: 'Angular Momentum L_z', value: (paramA * paramA * paramB).toFixed(2), unit: 'kg·m²/s' },
            ],
          };
        case 'waves':
        case 'wave-foundations':
          return {
            title: '3D Transverse & Electromagnetic Wave Propagation',
            tag: 'y(x,t) = A sin(kx − ωt), z(x,t) ⊥ y',
            sliderALabel: 'Wave Amplitude (A)',
            sliderBLabel: 'Wave Number / Harmonics (k)',
            metrics: [
              { label: 'Amplitude A', value: paramA.toFixed(2), unit: 'm', highlight: true },
              { label: 'Harmonic Mode', value: `n = ${Math.max(1, Math.round(paramB * 2))}`, unit: '' },
              { label: 'Wavelength λ', value: (6 / Math.max(1, Math.round(paramB * 2))).toFixed(2), unit: 'm' },
            ],
          };
        case 'sound-waves':
          return {
            title: '3D Acoustic Resonance Tube & Pressure Wavefronts',
            tag: 'ΔP(x,t) = ΔP_max sin(kx) cos(ωt)',
            sliderALabel: 'Pressure Amplitude (ΔP)',
            sliderBLabel: 'Harmonic Mode (n)',
            metrics: [
              { label: 'Harmonic Mode', value: `n = ${Math.max(1, Math.round(paramB * 2))}`, unit: '', highlight: true },
              { label: 'Sound Level', value: Math.round(65 + paramA * 15), unit: 'dB' },
              { label: 'Wave Speed v', value: '343', unit: 'm/s' },
            ],
          };
        case 'fluid-mechanics':
          return {
            title: '3D Venturi Pipe Constriction & Bernoulli Pressure Columns',
            tag: 'P₁ + ½ρv₁² = P₂ + ½ρv₂²',
            sliderALabel: 'Inlet Radius R₁',
            sliderBLabel: 'Throat Constriction Ratio',
            metrics: [
              { label: 'Inlet Radius R₁', value: (paramA * 0.65).toFixed(2), unit: 'm' },
              { label: 'Throat Speed Boost', value: `${(1 + paramB * 0.9).toFixed(2)}×`, unit: 'v₁', highlight: true },
              { label: 'Flow Rate Q = A·v', value: (Math.PI * Math.pow(paramA * 0.65, 2) * 2.2).toFixed(2), unit: 'm³/s' },
            ],
          };
        case 'thermodynamics':
        default:
          return {
            title: '3D Ideal Gas Piston Cylinder & Kinetic Particles',
            tag: 'PV = nRT (3D Molecular Motion)',
            sliderALabel: 'Piston Volume Height',
            sliderBLabel: 'Temperature / Speed (T)',
            metrics: [
              { label: 'Cylinder Volume V', value: (paramA * 12).toFixed(1), unit: 'L', highlight: true },
              { label: 'Temperature T', value: Math.round(paramB * 250), unit: 'K' },
              { label: 'Pressure P ∝ T/V', value: ((paramB * 2.5) / Math.max(0.5, paramA)).toFixed(2), unit: 'atm' },
            ],
          };
      }
    }

    // Mathematics Topics & Integration Sub-Topics
    switch (activeKey) {
      case 'derivatives':
        return {
          title: '3D Tangent Plane & Gradient Vector ∇f(x₀, y₀)',
          tag: 'z − z₀ = fₓ(x − x₀) + fᵧ(y − y₀)',
          sliderALabel: 'Paraboloid Steepness (a)',
          sliderBLabel: 'Evaluation Point Orbit Radius',
          metrics: [
            { label: 'Steepness a', value: paramA.toFixed(2), unit: '' },
            { label: '||∇f(x₀,y₀)||', value: (paramA * paramB * 1.15).toFixed(2), unit: 'slope', highlight: true },
            { label: 'Tangent Plane', value: 'Active', unit: '3D Patch' },
          ],
        };
      case 'volume-solids-revolution':
        return {
          title: '3D Solid of Revolution — Disk & Washer Slicing',
          tag: 'V = ∫ π [R(x)² − r(x)²] dx',
          sliderALabel: 'Outer Profile Scale R(x)',
          sliderBLabel: 'Inner Hollow Radius r(x)',
          metrics: [
            { label: 'Revolved Disks (n)', value: slices, unit: 'disks', highlight: true },
            { label: 'Outer Scale R', value: paramA.toFixed(2), unit: '' },
            { label: 'Est. Volume V', value: (Math.PI * paramA * paramA * 3.8).toFixed(2), unit: 'u³' },
          ],
        };
      case 'arc-length-surface-area':
        return {
          title: '3D Surface of Revolution — Frustum Ribbons & Arc Length',
          tag: 'S = ∫ 2π f(x) √(1 + [f′(x)]²) dx',
          sliderALabel: 'Profile Bulge Scale',
          sliderBLabel: 'Neck Offset Radius',
          metrics: [
            { label: 'Frustum Bands (n)', value: slices, unit: 'bands', highlight: true },
            { label: 'Arc Length L', value: (5.2 * (1 + 0.14 * paramA)).toFixed(2), unit: 'u' },
            { label: 'Surface Area S', value: (2 * Math.PI * paramA * 4.4).toFixed(2), unit: 'u²' },
          ],
        };
      default:
        return {
          title: '3D Calculus Surface View',
          tag: '3D Parameter Lab',
          sliderALabel: 'Scale Parameter (a)',
          sliderBLabel: 'Shape Parameter (b)',
          metrics: [
            { label: 'Parameter a', value: paramA.toFixed(2), highlight: true },
            { label: 'Parameter b', value: paramB.toFixed(2) },
          ],
        };
    }
  };

  const meta = getSceneMeta();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    ctx.fillStyle = '#080d1a';
    ctx.fillRect(0, 0, width, height);

    draw3DGrid(ctx, camera, width, height, {
      range: 4,
      baseScale,
      centerOffset,
      showCube: true,
      cubeRange: 3,
    });
    draw3DAxes(ctx, camera, width, height, {
      axisLength: 3.8,
      baseScale,
      centerOffset,
      labels: { x: 'X', y: 'Y', z: 'Z' },
    });

    const proj = (pt) => project3D(pt, camera, width, height, baseScale, centerOffset);

    if (subjectId === 'physics') {
      if (activeKey === 'kinematics') {
        // 3D Parabolic Trajectory + moving projectile + 3D velocity vector
        const tNorm = (phase * 0.25) % 1;
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let i = 0; i <= 60; i++) {
          const s = i / 60;
          const x = -2.8 + s * 5.6;
          const y = -1.5 + s * 3.0 * (paramB / 2);
          const z = 4 * paramB * 1.1 * s * (1 - s);
          const p = proj([x, y, z]);
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();

        // Ground shadow
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        const pStart = proj([-2.8, -1.5, 0]);
        const pEnd = proj([2.8, -1.5 + 3.0 * (paramB / 2), 0]);
        ctx.moveTo(pStart.x, pStart.y);
        ctx.lineTo(pEnd.x, pEnd.y);
        ctx.stroke();
        ctx.setLineDash([]);

        const bx = -2.8 + tNorm * 5.6;
        const by = -1.5 + tNorm * 3.0 * (paramB / 2);
        const bz = 4 * paramB * 1.1 * tNorm * (1 - tNorm);
        const vz = paramB * 1.1 * (1 - 2 * tNorm) * 1.5;

        draw3DVector(ctx, camera, width, height, [bx + 1.1, by + 0.5, bz + vz], {
          from: [bx, by, bz],
          color: '#4ade80',
          label: 'v(t)',
          baseScale,
          centerOffset,
        });
        const pBall = proj([bx, by, bz]);
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.arc(pBall.x, pBall.y, 8.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (activeKey === 'newtons-laws') {
        // 3D Inclined Wedge + Free-Body Force Vectors
        const hRamp = Math.min(2.8, paramA * 0.9);
        const pA = proj([-2.5, -1.2, 0]);
        const pB = proj([2.5, -1.2, 0]);
        const pC = proj([-2.5, -1.2, hRamp]);
        const pD = proj([-2.5, 1.2, 0]);
        const pE = proj([2.5, 1.2, 0]);
        const pF = proj([-2.5, 1.2, hRamp]);

        ctx.fillStyle = 'rgba(56, 189, 248, 0.16)';
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(pA.x, pA.y);
        ctx.lineTo(pB.x, pB.y);
        ctx.lineTo(pE.x, pE.y);
        ctx.lineTo(pF.x, pF.y);
        ctx.lineTo(pC.x, pC.y);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(pC.x, pC.y);
        ctx.lineTo(pB.x, pB.y);
        ctx.moveTo(pF.x, pF.y);
        ctx.lineTo(pD.x, pD.y);
        ctx.stroke();

        // Block at midpoint of ramp
        const bx = 0;
        const by = 0;
        const bz = hRamp * 0.5 + 0.2;
        const slopeAng = Math.atan2(hRamp, 5.0);
        draw3DVector(ctx, camera, width, height, [bx, by, bz - 1.5], {
          from: [bx, by, bz],
          color: '#f43f5e',
          label: 'mg',
          baseScale,
          centerOffset,
        });
        draw3DVector(
          ctx,
          camera,
          width,
          height,
          [bx + 1.4 * Math.sin(slopeAng), by, bz + 1.4 * Math.cos(slopeAng)],
          {
            from: [bx, by, bz],
            color: '#4ade80',
            label: 'Normal N',
            baseScale,
            centerOffset,
          }
        );
        draw3DVector(
          ctx,
          camera,
          width,
          height,
          [bx - 1.2 * Math.cos(slopeAng), by, bz + 1.2 * Math.sin(slopeAng)],
          {
            from: [bx, by, bz],
            color: '#facc15',
            label: 'Friction f_k',
            baseScale,
            centerOffset,
          }
        );
      } else if (
        activeKey === 'circular-motion' ||
        activeKey === 'circular-motion-and-gravitation'
      ) {
        // 3D Conical Pendulum & Orbital Dynamics with Centripetal F_c and Angular Momentum L = r × p
        const R = Math.min(2.9, paramA * 1.05);
        const apex = [0, 0, 2.7];
        const ang = phase * paramB;
        const bob = [R * Math.cos(ang), R * Math.sin(ang), 0.35];

        // Orbit circle in z = 0.35 plane
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        for (let i = 0; i <= 72; i++) {
          const t = (i / 72) * Math.PI * 2;
          const p = proj([R * Math.cos(t), R * Math.sin(t), 0.35]);
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();

        // Conical tether string from apex to bob
        const pApex = proj(apex);
        const pBob = proj(bob);
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(pApex.x, pApex.y);
        ctx.lineTo(pBob.x, pBob.y);
        ctx.stroke();

        // Centripetal Force F_c pointing to center (0,0,0.35)
        draw3DVector(ctx, camera, width, height, [0, 0, 0.35], {
          from: bob,
          color: '#f43f5e',
          label: 'F_c (Centripetal)',
          baseScale,
          centerOffset,
        });

        // Tangential Velocity v
        draw3DVector(
          ctx,
          camera,
          width,
          height,
          [bob[0] - 1.3 * Math.sin(ang), bob[1] + 1.3 * Math.cos(ang), 0.35],
          { from: bob, color: '#4ade80', label: 'v_t', baseScale, centerOffset }
        );

        // Axial Angular Momentum Vector L = r × p
        draw3DVector(ctx, camera, width, height, [0, 0, 2.5], {
          from: [0, 0, 0],
          color: '#a855f7',
          label: 'L = r × p',
          baseScale,
          centerOffset,
        });

        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.arc(pBob.x, pBob.y, 9.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (activeKey === 'waves' || activeKey === 'wave-foundations') {
        // Orthogonal 3D Transverse + Electromagnetic Coupled Wave (Y & Z planes along X)
        const amp = Math.min(1.6, paramA * 0.65);
        const kMode = Math.max(1, Math.round(paramB * 1.8));
        const nPts = 90;

        // Vertical Z-Wave (Electric / Transverse mode 1)
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let i = 0; i <= nPts; i++) {
          const u = i / nPts;
          const x = -3.2 + u * 6.4;
          const z = amp * Math.sin(kMode * x - phase * 2);
          const p = proj([x, 0, z]);
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();

        // Orthogonal Y-Wave (Magnetic / Transverse mode 2)
        ctx.strokeStyle = '#f43f5e';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        for (let i = 0; i <= nPts; i++) {
          const u = i / nPts;
          const x = -3.2 + u * 6.4;
          const y = amp * Math.sin(kMode * x - phase * 2);
          const p = proj([x, y, 0]);
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();

        // Amplitude vectors along X
        for (let i = 0; i <= 24; i++) {
          const u = i / 24;
          const x = -3.0 + u * 6.0;
          const val = amp * Math.sin(kMode * x - phase * 2);
          const p0 = proj([x, 0, 0]);
          const pZ = proj([x, 0, val]);
          const pY = proj([x, val, 0]);
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(pZ.x, pZ.y);
          ctx.stroke();

          ctx.strokeStyle = 'rgba(244, 63, 94, 0.35)';
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(pY.x, pY.y);
          ctx.stroke();
        }
      } else if (activeKey === 'sound-waves') {
        // 3D Cylindrical Acoustic Resonance Tube + Compression/Rarefaction Rings
        const nRings = 22;
        const harm = Math.max(1, Math.round(paramB * 2));
        const R = 1.25;
        for (let i = 0; i <= nRings; i++) {
          const u = i / nRings;
          const xBase = -3.0 + u * 6.0;
          const disp = 0.28 * paramA * Math.sin(u * harm * Math.PI) * Math.cos(phase * 2.2);
          const x = xBase + disp;
          const pressure = Math.abs(Math.cos(u * harm * Math.PI) * Math.cos(phase * 2.2));

          ctx.strokeStyle =
            pressure > 0.65
              ? 'rgba(250, 204, 21, 0.85)'
              : 'rgba(56, 189, 248, 0.42)';
          ctx.lineWidth = pressure > 0.65 ? 2.4 : 1.3;
          ctx.beginPath();
          for (let j = 0; j <= 28; j++) {
            const th = (j / 28) * Math.PI * 2;
            const p = proj([x, R * Math.cos(th), R * Math.sin(th)]);
            if (j === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          }
          ctx.stroke();
        }
      } else if (activeKey === 'fluid-mechanics') {
        // 3D Venturi Constricted Pipe + Streamline Particles + Pressure Manometer Columns
        const nRings = 18;
        const rProfile = (x) => {
          const rInlet = Math.min(1.5, paramA * 0.58);
          const constrict = Math.min(0.65, paramB * 0.22);
          return Math.max(0.38, rInlet * (1 - constrict * Math.exp(-0.65 * x * x)));
        };

        for (let i = 0; i <= nRings; i++) {
          const x = -3.0 + (i / nRings) * 6.0;
          const R = rProfile(x);
          ctx.strokeStyle = Math.abs(x) < 0.4 ? '#facc15' : 'rgba(56, 189, 248, 0.45)';
          ctx.lineWidth = Math.abs(x) < 0.4 ? 2.4 : 1.3;
          ctx.beginPath();
          for (let j = 0; j <= 28; j++) {
            const th = (j / 28) * Math.PI * 2;
            const p = proj([x, R * Math.cos(th), R * Math.sin(th)]);
            if (j === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          }
          ctx.stroke();
        }

        // Flowing fluid particles accelerating through throat
        for (let k = 0; k < 12; k++) {
          const u = ((phase * 0.28 + k / 12) % 1);
          const x = -3.0 + u * 6.0;
          const R = rProfile(x) * 0.5;
          const ang = k * 1.7;
          const pt = proj([x, R * Math.cos(ang), R * Math.sin(ang)]);
          ctx.fillStyle = Math.abs(x) < 0.8 ? '#4ade80' : '#38bdf8';
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 5, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        // Thermodynamics: 3D Ideal Gas Cylinder + Moving Piston + 3D Bouncing Gas Molecules
        const hPiston = Math.min(2.8, Math.max(0.9, paramA * 0.95));
        const R = 1.65;

        // Cylinder base & piston cap rings
        [-0.6, hPiston].forEach((zLevel, idx) => {
          ctx.fillStyle = idx === 1 ? 'rgba(245, 158, 11, 0.28)' : 'rgba(56, 189, 248, 0.14)';
          ctx.strokeStyle = idx === 1 ? '#f59e0b' : '#38bdf8';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          for (let j = 0; j <= 36; j++) {
            const th = (j / 36) * Math.PI * 2;
            const p = proj([R * Math.cos(th), R * Math.sin(th), zLevel]);
            if (j === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        });

        // Vertical cylinder walls
        for (let j = 0; j < 8; j++) {
          const th = (j / 8) * Math.PI * 2;
          const pBot = proj([R * Math.cos(th), R * Math.sin(th), -0.6]);
          const pTop = proj([R * Math.cos(th), R * Math.sin(th), hPiston]);
          ctx.strokeStyle = 'rgba(148, 163, 184, 0.3)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(pBot.x, pBot.y);
          ctx.lineTo(pTop.x, pTop.y);
          ctx.stroke();
        }

        // 3D Kinetic Gas Molecules
        for (let m = 0; m < 16; m++) {
          const spd = paramB * 1.4;
          const rM = R * 0.72 * Math.sin(m * 2.1 + phase * spd * 0.7);
          const ang = m * 1.3 + phase * spd * 0.5;
          const zM =
            -0.4 +
            (hPiston + 0.2) * (0.5 + 0.45 * Math.sin(m * 3.7 + phase * spd * 1.1));
          const pM = proj([rM * Math.cos(ang), rM * Math.sin(ang), zM]);
          ctx.fillStyle = paramB > 1.8 ? '#f43f5e' : '#38bdf8';
          ctx.beginPath();
          ctx.arc(pM.x, pM.y, 5.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else {
      // =======================================================================
      // MATHEMATICS & INTEGRATION SUB-TOPICS (BESPOKE 3D VISUALIZATIONS)
      // =======================================================================
      if (activeKey === 'derivatives') {
        // 3D Paraboloid z = f(x,y) + Moving Tangent Plane + Gradient / Normal Vector
        const steep = paramA * 0.22;
        const evalZ = (x, y) => 2.2 - steep * (x * x + y * y);
        const gridN = 10;
        for (let ix = -gridN / 2; ix < gridN / 2; ix++) {
          for (let iy = -gridN / 2; iy < gridN / 2; iy++) {
            const x0 = (ix / (gridN / 2)) * 2.5;
            const y0 = (iy / (gridN / 2)) * 2.5;
            const x1 = ((ix + 1) / (gridN / 2)) * 2.5;
            const y1 = ((iy + 1) / (gridN / 2)) * 2.5;
            const p00 = proj([x0, y0, evalZ(x0, y0)]);
            const p10 = proj([x1, y0, evalZ(x1, y0)]);
            const p11 = proj([x1, y1, evalZ(x1, y1)]);
            const p01 = proj([x0, y1, evalZ(x0, y1)]);
            ctx.fillStyle = 'rgba(56, 189, 248, 0.1)';
            ctx.strokeStyle = 'rgba(56, 189, 248, 0.42)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p00.x, p00.y);
            ctx.lineTo(p10.x, p10.y);
            ctx.lineTo(p11.x, p11.y);
            ctx.lineTo(p01.x, p01.y);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          }
        }

        // Orbiting tangent point (x0, y0, z0)
        const rOrbit = Math.min(1.6, paramB * 0.65);
        const x0 = rOrbit * Math.cos(phase * 0.6);
        const y0 = rOrbit * Math.sin(phase * 0.6);
        const z0 = evalZ(x0, y0);
        const fx = -2 * steep * x0;
        const fy = -2 * steep * y0;
        const d = 0.9;

        const corners = [
          [x0 - d, y0 - d, z0 + fx * -d + fy * -d],
          [x0 + d, y0 - d, z0 + fx * d + fy * -d],
          [x0 + d, y0 + d, z0 + fx * d + fy * d],
          [x0 - d, y0 + d, z0 + fx * -d + fy * d],
        ].map(proj);

        ctx.fillStyle = 'rgba(250, 204, 21, 0.28)';
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(corners[0].x, corners[0].y);
        corners.slice(1).forEach((c) => ctx.lineTo(c.x, c.y));
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        draw3DVector(ctx, camera, width, height, [x0 - fx * 1.2, y0 - fy * 1.2, z0 + 1.1], {
          from: [x0, y0, z0],
          color: '#4ade80',
          label: 'Normal / ∇f',
          baseScale,
          centerOffset,
        });
      } else if (
        activeKey === 'volume-solids-revolution' ||
        activeKey === 'arc-length-surface-area'
      ) {
        // 3D Solid / Surface of Revolution / Gabriel's Horn around X-axis
        const nRings = Math.max(6, Math.min(24, slices));
        for (let i = 0; i <= nRings; i++) {
          const u = i / nRings;
          const x = -2.6 + u * 5.2;
          const radius = 0.45 + 0.65 * paramA * Math.sin(u * Math.PI) + 0.25 * paramB;
          ctx.strokeStyle =
            i === Math.floor(nRings / 2) ? '#facc15' : 'rgba(56, 189, 248, 0.5)';
          ctx.lineWidth = i === Math.floor(nRings / 2) ? 2.6 : 1.3;
          ctx.beginPath();
          for (let j = 0; j <= 32; j++) {
            const theta = (j / 32) * Math.PI * 2;
            const y = radius * Math.cos(theta);
            const z = radius * Math.sin(theta);
            const p = proj([x, y, z]);
            if (j === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          }
          ctx.stroke();
        }
      }
    }

        drawOrientationGizmo(ctx, camera, width);
  }, [subjectId, activeKey, camera, paramA, paramB, slices, phase, baseScale, centerOffset]);

  return (
    <div className="viz-container">
      <header className="viz-header">
        <div className="viz-header__title-block">
          <h3 className="viz-header__title">{meta.title}</h3>
          <span className="viz-header__tag">{meta.tag}</span>
        </div>
      </header>

      <div className="viz-metrics-bar">
        {meta.metrics.map((m, idx) => (
          <MetricBadge
            key={idx}
            label={m.label}
            value={m.value}
            unit={m.unit}
            highlight={m.highlight}
          />
        ))}
      </div>

      <div className="viz-canvas-area" style={{ height: '500px' }}>
        <IsometricToolbar
          camera={camera}
          setPreset={setPreset}
          hintText="Drag anywhere on the 3D canvas to orbit pitch & yaw • Use Isometric / Top / Front / Side buttons • Scroll to zoom"
        />
        <canvas ref={canvasRef} width={920} height={500} />
      </div>

      <div className="viz-controls-panel">
        <div className="viz-sliders-grid">
          <SliderControl
            label={meta.sliderALabel}
            value={paramA}
            min={0.6}
            max={3.4}
            step={0.1}
            unit=""
            onChange={setParamA}
          />
          <SliderControl
            label={meta.sliderBLabel}
            value={paramB}
            min={0.5}
            max={3.0}
            step={0.1}
            unit=""
            onChange={setParamB}
          />
          {subjectId === 'mathematics' && (
            <SliderControl
              label="3D Slices / Mesh Resolution (n)"
              value={slices}
              min={4}
              max={24}
              step={2}
              unit=" slices"
              onChange={setSlices}
            />
          )}
        </div>

        <PlaybackBar
          isPlaying={isPlaying}
          onTogglePlay={() => setIsPlaying((p) => !p)}
          onReset={() => setPhase(0)}
          speed={simSpeed}
          onSpeedChange={setSimSpeed}
        />
      </div>
    </div>
  );
}
