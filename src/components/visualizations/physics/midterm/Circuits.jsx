import { useState } from 'react';
import { useLanguage } from '../../../../i18n/LanguageContext.jsx';
import { Lab, Slider, Choice, Label, Arrow, Curve, cyan, amber, quiet, ink, fmt, turn } from './Kit.jsx';

function StepResponse({ rc = false }) {
  const {t} = useLanguage();
  const [time,setTime] = useState(1);
  const [value,setValue] = useState(rc ? 50 : 300);
  // R = 1 kΩ in the RC circuit and 6 Ω in the RL circuit.
  const tauMs = rc ? value : value/6;
  const fraction = 1-Math.exp(-time);
  const result = rc ? 'V_C = '+fmt(12*fraction)+' V   ·   i = '+fmt(12*(1-fraction))+' mA' :
    'i = '+fmt(2*fraction,3)+' A   ·   U = '+fmt(.5*value*(2*fraction)**2)+' mJ';
  return <Lab title={rc ? t('Charging a capacitor','ชาร์จตัวเก็บประจุ') : t('Switching on an inductor','เริ่มจ่ายไฟให้ขดลวด')}
    result={'τ = '+(rc?'RC':'L/R')+' = '+fmt(tauMs)+' ms   ·   '+fmt(100*fraction,1)+'%\n'+result}
    note={rc ? t('At one τ the voltage reaches 63.2% of 12 V. Current falls as the capacitor charges.', 'ที่หนึ่ง τ แรงดันถึง 63.2% ของ 12 V ยิ่งตัวเก็บมีประจุมาก กระแสยิ่งลดลง') :
      t('At one τ the current reaches 63.2% of 2 A. Larger L takes longer to reach this point.', 'ที่หนึ่ง τ กระแสถึง 63.2% ของ 2 A เมื่อ L เพิ่มขึ้น ต้องใช้เวลานานขึ้นจึงถึงจุดนี้')}
    picture={<>
      <path stroke={ink} fill="none" strokeWidth="2" d="M92 37V19H72M36 19H20V51M20 61V93H92V77"/>
      <path stroke={ink} fill="none" strokeWidth="2" d="M20 19H36V12H72V26H36V19M72 19H92M6 51h28M12 61h16"/>
      <path stroke={cyan} fill="none" strokeWidth="2.6"
        d={rc ? 'M92 37V52M78 52H106M78 62H106M92 62V77' : 'M92 37a5 5 0 0 1 0 10a5 5 0 0 1 0 10a5 5 0 0 1 0 10a5 5 0 0 1 0 10'}/>
      <Label x={51} y={61} size={13}>12 V</Label>
      <Label x={56} y={121} size={14}>{rc?'1 kΩ':'6 Ω'}</Label>
      <Arrow x={69} y={93} dx={-30} color={amber}/>
      <Label x={55} y={85} color={amber} size={13}>i</Label>
      <Label x={55} y={147} color={cyan}>{rc?'C':'L'}</Label>
      <path d="M130 35V165H338M130 44H338" stroke={quiet} fill="none"/>
      <path d="M171 44V165" stroke={quiet} strokeDasharray="3 4"/>
      <Curve x={130} width={205} y={165} scale={121} f={p=>1-Math.exp(-5*p)}/>
      <circle cx={130+41*time} cy={165-121*fraction} r="5" fill={amber}/>
      <Label x={130} y={191}>0</Label><Label x={171} y={191}>τ</Label>
      <Label x={333} y={191}>5τ</Label>
      <Label x={130} y={25} anchor="start" color={cyan}>{rc?'V_C (V)':'i (A)'}</Label>
      <Label x={336} y={31} anchor="end">{rc?'12 V':'2 A'}</Label>
    </>}>
    <Slider name={rc ? t('Capacitance C','ความจุ C') : t('Inductance L','ความเหนี่ยวนำ L')}
      value={value} set={setValue} min={rc?10:60} max={rc?100:600} step={rc?10:60} unit={rc?'µF':'mH'}/>
    <Slider name={t('Time','เวลา')} min={0} max={5} step={.05} value={time} set={setTime} unit="ms" display={time+'τ = '+fmt(time*tauMs)}/>
  </Lab>;
}

export function RL() { return <StepResponse/>; }
export function Circuits() { return <StepResponse rc/>; }

export function AC() {
  const {t} = useLanguage();
  const [ratio,setRatio] = useState(1);
  const R = 6, L = .01, C = .0001;
  const f0 = 1/(turn*Math.sqrt(L*C)), f = f0*ratio, omega = turn*f;
  const xl = omega*L, xc = 1/(omega*C);
  const z = Math.hypot(R, xl-xc), angle = Math.atan2(xl-xc, R);
  const phase = ratio === 1 ? t('In phase. Current is maximal.', 'เฟสตรงกัน กระแสสูงสุด') :
    ratio < 1 ? t('Current leads voltage.', 'กระแสนำแรงดัน') : t('Current lags voltage.', 'กระแสตามแรงดัน');
  return <Lab title="R = 6 Ω · L = 10 mH · C = 100 µF"
    result={'XL = '+fmt(xl)+' Ω   ·   XC = '+fmt(xc)+' Ω\n|Z| = '+fmt(z)+' Ω   ·   φ = '+fmt(angle*360/turn,1)+'°\n12 V RMS   ·   '+fmt(12/z)+' A RMS   ·   '+fmt(144*R/z**2)+' W'}
    note={phase+t(' Curves are divided by their own peaks to compare phase.', ' กราฟแต่ละเส้นหารด้วยค่ายอดของตัวเองเพื่อเทียบเฟส')}
    picture={<>
      <Label x={87} y={27} color={cyan}>{t('Voltage','แรงดัน')} ━</Label>
      <Label x={265} y={27} color={amber}>{t('Current','กระแส')} ┄</Label>
      <path d="M32 46V166M183 46V166M334 46V166M32 106H334" stroke={quiet} opacity=".6"/>
      <Label x={15} y={57} size={13}>+1</Label><Label x={15} y={166} size={13}>−1</Label>
      <Curve y={106} scale={55} f={p=>Math.sin(p*turn)}/>
      <Curve y={106} scale={55} color={amber} dashed f={p=>Math.sin(p*turn-angle)}/>
      <Label x={32} y={190}>0</Label><Label x={183} y={190}>T/2</Label>
      <Label x={343} y={190} anchor="end">{fmt(1000/f)} ms</Label>
    </>}>
    <Slider name={t('Frequency','ความถี่')} min={.25} max={2} step={.01} value={ratio} set={setRatio} display={fmt(f)} unit="Hz"/>
    <Choice value={ratio} set={setRatio} options={[[.5,'½ f₀'],[1,'f₀ ≈ 159 Hz'],[2,'2 f₀']]}/>
  </Lab>;
}
