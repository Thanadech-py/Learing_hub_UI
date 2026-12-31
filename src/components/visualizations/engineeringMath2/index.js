import { createElement } from 'react';
import Math2LabWrapper from './Math2LabWrapper.jsx';
import { Ch01ContoursLab, Ch02LimitsLab, Ch03PartialsLab, Ch04ChainRuleLab, Ch05SaddleLab, Ch06OptimizationLab, Ch07DoubleIntegralLab, Ch08PolarLab } from './Math2InteractivePart1.jsx';
import { Ch09TripleIntegralLab, Ch10SphericalLab, Ch11SeriesLab, Ch12ConvergenceLab, Ch13TaylorLab, Ch14VectorsLab, Ch15LinePlaneLab } from './Math2InteractivePart2.jsx';
import graph01 from './diagrams/01.svg';
function Graph01Lab() {
  return createElement(Math2LabWrapper, { InteractiveComponent: Ch01ContoursLab, svgUrl: graph01, ...{"badgeEn": "Week 1 · Midterm · Lab 01", "badgeTh": "สัปดาห์ 1 · ก่อนกลางภาค · แล็บ 01", "titleEn": "Functions, surfaces and contours", "titleTh": "ฟังก์ชันหลายตัวแปร ผิวและเส้นระดับ", "captionEn": "Contours of z = x² + y² at heights 1, 2, 3 and 4. Follow the positive x-axis.", "captionTh": "เส้นระดับของ z = x² + y² ที่ความสูง 1, 2, 3 และ 4 ลองไล่ตามแกน x บวก", "formula": "z = x²+y² = k     ⇒     r = √k    (k ≥ 0)"} });
}
import graph02 from './diagrams/02.svg';
function Graph02Lab() {
  return createElement(Math2LabWrapper, { InteractiveComponent: Ch02LimitsLab, svgUrl: graph02, ...{"badgeEn": "Week 2 · Midterm · Lab 02", "badgeTh": "สัปดาห์ 2 · ก่อนกลางภาค · แล็บ 02", "titleEn": "Limits and continuity", "titleTh": "ลิมิตและความต่อเนื่อง", "captionEn": "For f = xy/(x²+y²), the axes give 0. The diagonal y = x gives 1/2 all the way in.", "captionTh": "สำหรับ f = xy/(x²+y²) เดินตามแกนไหนก็ได้ 0 แต่ตามเส้น y = x จะได้ 1/2 ตลอดทางก่อนถึงจุดกำเนิด", "formula": "0 ≤ |f − L| ≤ C rᵖ    (p > 0, C > 0)    ⇒    f → L"} });
}
import graph03 from './diagrams/03.svg';
function Graph03Lab() {
  return createElement(Math2LabWrapper, { InteractiveComponent: Ch03PartialsLab, svgUrl: graph03, ...{"badgeEn": "Week 3 · Midterm · Lab 03", "badgeTh": "สัปดาห์ 3 · ก่อนกลางภาค · แล็บ 03", "titleEn": "Partial derivatives", "titleTh": "อนุพันธ์ย่อย", "captionEn": "Two slices of z = x²+2y² at (1,1,3). The y slice is steeper at this point.", "captionTh": "รูปตัดสองแนวของ z = x²+2y² ผ่าน (1,1,3) แนว y ชันกว่า ณ จุดนี้", "formula": "fₓ(a,b) = lim [f(a+h,b) − f(a,b)] / h     (h → 0)"} });
}
import graph04 from './diagrams/04.svg';
function Graph04Lab() {
  return createElement(Math2LabWrapper, { InteractiveComponent: Ch04ChainRuleLab, svgUrl: graph04, ...{"badgeEn": "Week 4 · Midterm · Lab 04", "badgeTh": "สัปดาห์ 4 · ก่อนกลางภาค · แล็บ 04", "titleEn": "Chain rule and implicit differentiation", "titleTh": "กฎลูกโซ่และอนุพันธ์โดยปริยาย", "captionEn": "Both paths arrive at T. Each contributes a signed rate in °C/s.", "captionTh": "สองเส้นทางไปถึง T แต่ละทางให้อัตราพร้อมเครื่องหมายในหน่วย °C/s", "formula": "dT/dt = Tₓ dx/dt + Tᵧ dy/dt"} });
}
import graph05 from './diagrams/05.svg';
function Graph05Lab() {
  return createElement(Math2LabWrapper, { InteractiveComponent: Ch05SaddleLab, svgUrl: graph05, ...{"badgeEn": "Week 5 · Midterm · Lab 05", "badgeTh": "สัปดาห์ 5 · ก่อนกลางภาค · แล็บ 05", "titleEn": "Local extrema and saddle points", "titleTh": "จุดสุดขีดเฉพาะที่และจุดอาน", "captionEn": "At the origin, z = x²−y² bends upward on y = 0 and downward on x = 0.", "captionTh": "ที่จุดกำเนิด z = x²−y² โค้งขึ้นบน y = 0 และโค้งลงบน x = 0", "formula": "D = fₓₓ fᵧᵧ − (fₓᵧ)²"} });
}
import graph06 from './diagrams/06.svg';
function Graph06Lab() {
  return createElement(Math2LabWrapper, { InteractiveComponent: Ch06OptimizationLab, svgUrl: graph06, ...{"badgeEn": "Week 6 · Midterm · Lab 06", "badgeTh": "สัปดาห์ 6 · ก่อนกลางภาค · แล็บ 06", "titleEn": "Optimization under constraints", "titleTh": "การหาค่าที่เหมาะสมภายใต้ข้อจำกัด", "captionEn": "The nearest point to (3,2) in the triangle lies on x+y = 4.", "captionTh": "จุดในสามเหลี่ยมที่ใกล้ (3,2) ที่สุดอยู่บนขอบ x+y = 4", "formula": "∇f = λ ∇g     •     g = c     •     ∇g ≠ 0"} });
}
import graph07 from './diagrams/07.svg';
function Graph07Lab() {
  return createElement(Math2LabWrapper, { InteractiveComponent: Ch07DoubleIntegralLab, svgUrl: graph07, ...{"badgeEn": "Week 7 · Midterm · Lab 07", "badgeTh": "สัปดาห์ 7 · ก่อนกลางภาค · แล็บ 07", "titleEn": "Double integrals", "titleTh": "อินทิกรัลสองชั้น", "captionEn": "A vertical strip runs from y = 0 to y = 2−x. It shrinks as x increases.", "captionTh": "แถบแนวตั้งเริ่มจาก y = 0 ถึง y = 2−x ยิ่ง x เพิ่มแถบยิ่งสั้น", "formula": "M = ∬ ρ dA     •     0 ≤ x ≤ 2,  0 ≤ y ≤ 2−x     •     dA = dy dx"} });
}
import graph08 from './diagrams/08.svg';
function Graph08Lab() {
  return createElement(Math2LabWrapper, { InteractiveComponent: Ch08PolarLab, svgUrl: graph08, ...{"badgeEn": "Week 8 · Post-Midterm · Lab 08", "badgeTh": "สัปดาห์ 8 · หลังกลางภาค · แล็บ 08", "titleEn": "Polar coordinates and changes of variables", "titleTh": "พิกัดเชิงขั้วและการเปลี่ยนตัวแปร", "captionEn": "Equal radial and angular steps give larger patches at larger radii.", "captionTh": "เมื่อช่วงรัศมีและช่วงมุมเท่ากัน ชิ้นที่อยู่ไกลศูนย์กลางจะมีพื้นที่มากกว่า", "formula": "dA = r dr dθ      •      dA = |∂(x,y)/∂(u,v)| du dv"} });
}
import graph09 from './diagrams/09.svg';
function Graph09Lab() {
  return createElement(Math2LabWrapper, { InteractiveComponent: Ch09TripleIntegralLab, svgUrl: graph09, ...{"badgeEn": "Week 9 · Post-Midterm · Lab 09", "badgeTh": "สัปดาห์ 9 · หลังกลางภาค · แล็บ 09", "titleEn": "Triple integrals", "titleTh": "อินทิกรัลสามชั้น", "captionEn": "In the first octant, the plane x+y+z = 2 caps a triangular base.", "captionTh": "ในบริเวณที่พิกัดทั้งสามไม่ติดลบ ระนาบ x+y+z = 2 ทำหน้าที่เป็นเพดานเหนือฐานสามเหลี่ยม", "formula": "V = ∭ 1 dV     •     M = ∭ ρ dV     •     dV = dz dy dx"} });
}
import graph10 from './diagrams/10.svg';
function Graph10Lab() {
  return createElement(Math2LabWrapper, { InteractiveComponent: Ch10SphericalLab, svgUrl: graph10, ...{"badgeEn": "Week 10 · Post-Midterm · Lab 10", "badgeTh": "สัปดาห์ 10 · หลังกลางภาค · แล็บ 10", "titleEn": "Cylindrical and spherical coordinates", "titleTh": "พิกัดทรงกระบอกและทรงกลม", "captionEn": "A vertical section shows ρ as the hypotenuse and r as its horizontal projection.", "captionTh": "รูปตัดแนวตั้งแสดง ρ เป็นด้านตรงข้ามมุมฉาก และ r เป็นระยะฉายในแนวราบ", "formula": "dV = r dz dr dθ       •       dV = ρ² sin φ dρ dφ dθ"} });
}
import graph11 from './diagrams/11.svg';
function Graph11Lab() {
  return createElement(Math2LabWrapper, { InteractiveComponent: Ch11SeriesLab, svgUrl: graph11, ...{"badgeEn": "Week 11 · Post-Midterm · Lab 11", "badgeTh": "สัปดาห์ 11 · หลังกลางภาค · แล็บ 11", "titleEn": "Sequences and infinite series", "titleTh": "ลำดับและอนุกรมอนันต์", "captionEn": "Step sizes decrease while the accumulated distance rises toward 1 m.", "captionTh": "ระยะก้าวลดลง ส่วนระยะสะสมเพิ่มขึ้นเข้าใกล้ 1 เมตร", "formula": "Sₙ = a₁ + ⋯ + aₙ     •     S∞ = a₁/(1−r)    (|r| < 1)"} });
}
import graph12 from './diagrams/12.svg';
function Graph12Lab() {
  return createElement(Math2LabWrapper, { InteractiveComponent: Ch12ConvergenceLab, svgUrl: graph12, ...{"badgeEn": "Week 12 · Post-Midterm · Lab 12", "badgeTh": "สัปดาห์ 12 · หลังกลางภาค · แล็บ 12", "titleEn": "Choosing a convergence test", "titleTh": "การเลือกวิธีทดสอบการลู่เข้า", "captionEn": "Blocks double in length. The shaded lower rectangles have equal area 1/2.", "captionTh": "จำนวนพจน์ในกลุ่มเพิ่มเป็นสองเท่า สี่เหลี่ยมแรเงาที่รองอยู่ด้านล่างมีพื้นที่เท่ากันคือ 1/2", "formula": "L = lim |aₙ₊₁ / aₙ|      (n → ∞)"} });
}
import graph13 from './diagrams/13.svg';
function Graph13Lab() {
  return createElement(Math2LabWrapper, { InteractiveComponent: Ch13TaylorLab, svgUrl: graph13, ...{"badgeEn": "Week 13 · Post-Midterm · Lab 13", "badgeTh": "สัปดาห์ 13 · หลังกลางภาค · แล็บ 13", "titleEn": "Power series and Taylor approximation", "titleTh": "อนุกรมกำลังและการประมาณแบบเทย์เลอร์", "captionEn": "Compare sin x, x and x−x³/6 near zero. Angles are in radians.", "captionTh": "เปรียบเทียบ sin x, x และ x−x³/6 ใกล้ศูนย์ โดยวัดมุมเป็นเรเดียน", "formula": "Pₙ(x) = Σ f⁽ᵏ⁾(a) (x−a)ᵏ / k!     (k = 0,…,n)"} });
}
import graph14 from './diagrams/14.svg';
function Graph14Lab() {
  return createElement(Math2LabWrapper, { InteractiveComponent: Ch14VectorsLab, svgUrl: graph14, ...{"badgeEn": "Week 14 · Post-Midterm · Lab 14", "badgeTh": "สัปดาห์ 14 · หลังกลางภาค · แล็บ 14", "titleEn": "Vectors, dot products and cross products", "titleTh": "เวกเตอร์ ดอตและครอส", "captionEn": "The force (3,4) N splits into 3 N along a horizontal rail and 4 N normal to it.", "captionTh": "แรง (3,4) N แยกเป็นแรงตามรางแนวนอน 3 N และแรงตั้งฉากกับราง 4 N", "formula": "a·b = ‖a‖ ‖b‖ cos θ       •       ‖a×b‖ = ‖a‖ ‖b‖ sin θ"} });
}
import graph15 from './diagrams/15.svg';
function Graph15Lab() {
  return createElement(Math2LabWrapper, { InteractiveComponent: Ch15LinePlaneLab, svgUrl: graph15, ...{"badgeEn": "Week 15 · Post-Midterm · Lab 15", "badgeTh": "สัปดาห์ 15 · หลังกลางภาค · แล็บ 15", "titleEn": "Lines and planes in space", "titleTh": "เส้นตรงและระนาบในสามมิติ", "captionEn": "The ray rises 2 units for each horizontal unit and intersects z = 5 at t = 2.", "captionTh": "รังสีสูงขึ้น 2 หน่วยเมื่อเดินแนวราบ 1 หน่วย และตัดระนาบ z = 5 ที่ t = 2", "formula": "X = P + t d      •      n·(X−Q) = 0      •      t = n·(Q−P)/(n·d)     (n·d ≠ 0)"} });
}

const math2VizMap = {
  'functions-surfaces-contours': Graph01Lab,
  'limits-and-continuity': Graph02Lab,
  'partial-derivatives': Graph03Lab,
  'chain-rule-implicit': Graph04Lab,
  'local-extrema-saddle': Graph05Lab,
  'optimization-constraints': Graph06Lab,
  'double-integrals': Graph07Lab,
  'polar-change-of-variables': Graph08Lab,
  'triple-integrals': Graph09Lab,
  'cylindrical-spherical': Graph10Lab,
  'sequences-infinite-series': Graph11Lab,
  'convergence-tests': Graph12Lab,
  'power-series-taylor': Graph13Lab,
  'vectors-dot-cross': Graph14Lab,
  'lines-planes-3d': Graph15Lab,
};

export function getEngineeringMath2Visualization(topicId) {
  return math2VizMap[topicId] || null;
}

export default math2VizMap;
