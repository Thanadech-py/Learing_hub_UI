import { useState } from 'react';
import { useLanguage } from '../../../../i18n/LanguageContext.jsx';
import { Lab, Slider, Choice, Label, Arrow, cyan, amber, quiet, fmt } from './Kit.jsx';

function Charge({ x, sign, y = 98 }) {
  const color = sign > 0 ? cyan : amber;
  return <>
    <circle cx={x} cy={y} r="18" fill={color} fillOpacity=".14" stroke={color} strokeWidth="2"/>
    <Label x={x} y={y+7} size={23} color={color}>{sign > 0 ? '+' : '−'}</Label>
  </>;
}

export function ChargeForce() {
  const { t } = useLanguage();
  const [r,setR] = useState(10);
  const [sign,setSign] = useState(1);
  const a = 180 - r*5.8, b = 360-a;
  const length = 34 * (10/r)**2;
  const force = 8.99e-3 / (r/100)**2;
  const note = sign > 0 ? t('Like charges repel. Double r from 10 to 20 cm to see one quarter of the force.', 'ประจุเหมือนกันผลักกัน ลองเพิ่ม r จาก 10 เป็น 20 cm จะเหลือแรงหนึ่งในสี่')
    : t('Opposite charges attract. Each force has the same magnitude and opposite direction.', 'ประจุต่างชนิดดึงดูดกัน แรงทั้งคู่มีขนาดเท่ากันและชี้สวนกัน');
  return <Lab title={t('Two point charges', 'แรงระหว่างประจุจุดสองตัว')} note={note}
    result={'F = 0.00899 / '+fmt(r/100)+'² = '+fmt(force,3)+' N'}
    picture={<>
      <Label x={180} y={23} size={14} color={amber}>{sign > 0 ? t('Repulsion','แรงผลัก') : t('Attraction','แรงดึงดูด')}</Label>
      <path d="M16 98H344" stroke={quiet} strokeDasharray="4 5"/>
      <Charge x={a} sign={1}/><Charge x={b} sign={sign}/>
      <Label x={a} y={56}>+1 µC</Label><Label x={b} y={56}>{sign > 0 ? '+' : '−'}1 µC</Label>
      <Arrow x={a-sign*21} y={98} dx={-sign*length} color={amber}/>
      <Arrow x={b+sign*21} y={98} dx={sign*length} color={amber}/>
      <path d={'M'+a+' 133v16m0 -8H'+b+'m0 -8v16'} stroke={quiet} fill="none"/>
      <Label x={180} y={174}>r = {r} cm</Label>
    </>}>
    <Choice options={[[1,'+ / +'],[-1,'+ / −']]} value={sign} set={setSign}/>
    <Slider name={t('Separation','ระยะห่าง')} min={10} max={20} unit="cm" value={r} set={setR}/>
  </Lab>;
}

function Probe({ potential = false }) {
  const { t } = useLanguage();
  const [x,setX] = useState(0);
  const [s,setS] = useState(-1);
  const a = (10+x)/100, b = (10-x)/100;
  const E = 8.99*(1/a**2-s/b**2), V = 8.99*(1/a+s/b);
  const px = 180+13*x;
  const note = x === 0 ? (s < 0
    ? t('At the midpoint the potentials cancel, but both field arrows point right.', 'กึ่งกลางมีศักย์หักล้างกัน แต่ลูกศรสนามทั้งคู่ชี้ไปทางขวา')
    : t('The two fields cancel here. The two positive potentials add.', 'สนามทั้งสองหักล้างกันที่นี่ แต่ศักย์บวกทั้งสองรวมกัน'))
    : t('The nearer charge contributes more. The arrow shows the net field direction at P.', 'ประจุที่ใกล้กว่ามีผลมากกว่า ลูกศรบอกทิศของสนามรวมที่ P');
  const resultE = 'Eₓ = '+fmt(E,1)+' N/C', resultV = 'V = '+fmt(V,1)+' V';
  return <Lab title={potential ? t('Potential and field at P','ศักย์และสนามที่ P') : t('Field at a movable probe','สนามที่จุดทดสอบเลื่อนได้')}
    note={note} result={potential ? resultV+'\n'+resultE : resultE+'\n'+resultV}
    picture={<>
      <path d="M50 102H310" stroke={quiet} strokeDasharray="3 4"/>
      <Charge x={50} y={102} sign={1}/><Charge x={310} y={102} sign={s}/>
      <Label x={50} y={144}>+1 nC</Label><Label x={310} y={144}>{s>0?'+':'−'}1 nC</Label>
      <Label x={50} y={169}>−10 cm</Label><Label x={310} y={169}>10 cm</Label>
      <circle cx={px} cy="102" r="5" fill={cyan}/>
      <Label x={px} y={130}>P</Label>
      <path d={'M'+px+' 55V95'} stroke={quiet} strokeDasharray="4 3"/>
      <Arrow x={px} y={55} dx={Math.sign(E)*63} color={amber}/>
      <Label x={px} y={37} color={amber}>{E ? 'E' : 'E = 0'}</Label>
    </>}>
    <Choice options={[[-1,'+ / −'],[1,'+ / +']]} value={s} set={setS}/>
    <Slider name={t('Probe position x','ตำแหน่งจุดทดสอบ x')} min={-6} max={6} unit="cm" value={x} set={setX}/>
  </Lab>;
}

export function Field() { return <Probe/>; }
export function Potential() { return <Probe potential/>; }

export function Capacitors() {
  const {t} = useLanguage();
  const [k,setK] = useState(2);
  const [on,setOn] = useState(true);
  const c = 2*k, v = on ? 6 : 6/k, q = on ? 12*k : 12;
  return <Lab title={t('Initial state · 2 µF at 6 V','เริ่มจาก 2 µF ที่ 6 V')}
    result={'C = '+c+' µF   ·   Q = '+q+' µC   ·   V = '+fmt(v)+' V\nU = ½ CV² = '+fmt(c*v*v/2)+' µJ'}
    note={on ? t('The source keeps V fixed and adds charge. Stored energy rises with κ.', 'แหล่งจ่ายคงแรงดันและเติมประจุ พลังงานที่สะสมจึงเพิ่มตาม κ') :
      t('Once isolated, Q stays fixed. Increasing κ lowers voltage and energy.', 'เมื่อแยกวงจรออก Q คงที่ ถ้าเพิ่ม κ แรงดันและพลังงานจะลดลง')}
    picture={<>
      <rect x="80" y="60" width="200" height="88" fill={cyan} opacity={k*.05}/>
      <path d="M80 57H280" stroke={cyan} strokeWidth="6"/>
      <path d="M80 151H280" stroke={amber} strokeWidth="6"/>
      {[100,260].map(x=><Arrow key={x} x={x} y={72} dx={0} dy={65*v/6}/>)}
      <Label x={180} y={111}>κ = {k}</Label>
      <Label x={180} y={39} color={cyan}>+{q} µC</Label>
      <Label x={180} y={181} color={amber}>−{q} µC</Label>
      <Label x={306} y={111}>E ↓</Label>
    </>}>
    <Choice options={[[true,t('Battery on','ต่อแบตเตอรี่')],[false,t('Isolated','ถอดแบตเตอรี่')]]} value={on} set={setOn}/>
    <Slider name={t('Relative permittivity','สภาพยอมสัมพัทธ์')} min={1} max={6} unit="κ" value={k} set={setK}/>
  </Lab>;
}
