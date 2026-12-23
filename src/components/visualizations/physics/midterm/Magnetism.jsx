import { useState } from 'react';
import { useLanguage } from '../../../../i18n/LanguageContext.jsx';
import { Lab, Slider, Choice, Label, Arrow, Curve, cyan, amber, quiet, fmt, turn } from './Kit.jsx';

export function Wire() {
  const {t} = useLanguage();
  const [s,setS] = useState(1);
  const [r,setR] = useState(2);
  const radius = 29+10*r;
  return <Lab title={t('End view of a straight wire','มองตามแนวแกนลวดตรง')}
    result={'B = μ₀ (5 A) / (2π × '+fmt(r/100,3)+' m) = '+fmt(100/r)+' µT'}
    note={s > 0 ? t('Counterclockwise field. At P to the right, B points up.', 'สนามทวนเข็ม ที่จุด P ด้านขวา B ชี้ขึ้น') :
      t('Clockwise field. At P to the right, B points down.', 'สนามตามเข็ม ที่จุด P ด้านขวา B ชี้ลง')}
    picture={<>
      {[39,59,79].map(v=><circle key={v} cx="165" cy="104" r={v} fill="none" stroke={quiet} opacity=".45" strokeDasharray="4 4"/>)}
      <circle cx="165" cy="104" r={radius} stroke={cyan} fill="none"/>
      <circle cx="165" cy="104" r="19" stroke={amber} strokeWidth="2" fill="none"/>
      {s>0 ? <circle cx="165" cy="104" r="5" fill={amber}/> : <path d="M156 95l18 18m0 -18l-18 18" stroke={amber} strokeWidth="3"/>}
      <Label x={38} y={109} color={amber}>5 A</Label>
      <path d={'M188 104h'+(radius-23)} stroke={quiet}/>
      <circle cx={165+radius} cy="104" r="4" fill={cyan}/>
      <Arrow x={165+radius} y={104} dx={0} dy={-s*53}/>
      <Arrow x={165-radius} y={104} dx={0} dy={s*53}/>
      <Label x={186+radius} y={110}>P</Label>
      <Label x={186+radius} y={109-s*49} color={cyan}>B</Label>
    </>}>
    <Choice options={[[1,t('⊙ Out of page','⊙ ออกจากหน้า')],[-1,t('⊗ Into page','⊗ เข้าหน้า')]]} value={s} set={setS}/>
    <Slider name={t('Radius r','ระยะจากแกน r')} value={r} set={setR} min={1} max={6} step={0.5} unit="cm"/>
  </Lab>;
}

export function Lorentz() {
  const {t} = useLanguage();
  const [s,setS] = useState(1);
  const [v,setV] = useState(3);
  return <Lab title={t('B = 0.5 T into page · E = 0','B = 0.5 T เข้าหน้า · E = 0')}
    result={'Fᵧ = '+(s>0?'+':'−')+'2 µC × '+v+' m/s × 0.5 T = '+(s>0?'+':'−')+v+' µN'}
    note={s>0 ? t('The force points up. It is perpendicular to velocity.', 'แรงชี้ขึ้น ตั้งฉากกับความเร็ว') :
      t('The negative charge bends downward at the same speed.', 'ประจุลบเบนลง อัตราเร็วยังคงเดิม')}
    picture={<>
      {Array.from({length: 35},(_,i)=><path key={i} transform={'translate('+(30+i%7*50)+' '+(22+Math.floor(i/7)*41)+')'}
        d="M-4 -4L4 4M-4 4L4 -4" stroke={quiet} opacity=".45"/>)}
      <Arrow x={130} y={104} dx={40+18*v}/>
      <Label x={191+18*v} y={109} color={cyan}>v</Label>
      <Arrow x={130} y={104} dx={0} dy={-s*(18+10*v)} color={amber}/>
      <Label x={156} y={109-s*(18+10*v)} color={amber}>F</Label>
      <circle cx="130" cy="104" r="14" fill="var(--surface)" stroke={amber}/>
      <Label x={130} y={110} color={amber} size={19}>{s>0?'+':'−'}</Label>
    </>}>
    <Choice options={[[1,'+2 µC'],[-1,'−2 µC']]} value={s} set={setS}/>
    <Slider name={t('Speed','อัตราเร็ว')} value={v} set={setV} min={1} max={6} unit="m/s"/>
  </Lab>;
}

export function Induction() {
  const {t} = useLanguage();
  const [ms,setMs] = useState(250);
  const theta = turn*ms/1000;
  const phi = Math.cos(theta), emf = .05*turn*Math.sin(theta);
  const x = 32+302*ms/1000;
  const direction = Math.abs(emf)<1e-9 ? t('Zero slope, zero emf.', 'ความชันเป็นศูนย์ แรงเคลื่อนไฟฟ้าจึงเป็นศูนย์') :
    emf>0 ? t('Flux falls. Positive emf drives counterclockwise.', 'ฟลักซ์ลดลง แรงเคลื่อนไฟฟ้าบวกขับกระแสทวนเข็ม') :
    t('Flux rises. Negative emf drives clockwise.', 'ฟลักซ์เพิ่มขึ้น แรงเคลื่อนไฟฟ้าลบขับกระแสตามเข็ม');
  return <Lab title={t('50 turns · fixed loop, B oscillates at 1 Hz','ขดลวด 50 รอบ · วงนิ่ง สนามสลับ 1 Hz')}
    result={'Φ = '+fmt(phi,3)+' mWb\nε = −50 dΦ/dt = '+fmt(emf,3)+' V'}
    note={t('Positive normal toward you at t = 0. ', 'ที่ t = 0 เลือกแนวตั้งฉากบวกออกจากหน้า ')+direction}
    picture={<>
      <Label x={32} y={19} anchor="start" color={cyan}>Φ (mWb)</Label>
      <Label x={330} y={19} anchor="end" size={13} color={cyan}>±1 mWb</Label>
      <Label x={330} y={106} anchor="end" size={13} color={amber}>±0.314 V</Label>
      <Label x={32} y={106} anchor="start" color={amber}>ε (V)</Label>
      <path stroke={quiet} fill="none" d="M32 57H334 M32 144H334 M32 29v144 M183 29v144 M334 29v144" opacity=".55"/>
      <Curve f={p=>Math.cos(turn*p)} y={57} scale={28}/>
      <Curve f={p=>Math.sin(turn*p)} y={144} scale={28} color={amber}/>
      <path stroke="var(--text)" d={'M'+x+' 26V175'} strokeDasharray="3 3"/>
      <circle cx={x} cy={57-28*phi} r={4.5} fill={cyan}/>
      <circle cx={x} cy={144-28*Math.sin(theta)} r={4.5} fill={amber}/>
      <Label x={32} y={197}>0</Label><Label x={183} y={197}>0.5 s</Label><Label x={331} y={197}>1 s</Label>
    </>}>
    <Slider name={t('Time','เวลา')} value={ms} set={setMs} min={0} max={1000} step={10} unit="ms"/>
  </Lab>;
}
