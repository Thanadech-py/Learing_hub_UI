import { createElement } from 'react';
import MechanicalPropertiesViz from './MechanicalPropertiesViz.jsx';
import MaterialsDiagramViz from './MaterialsDiagramViz.jsx';
import diagram02 from './diagrams/02.svg';
function Diagram02Viz() {
  return createElement(MaterialsDiagramViz, { svgUrl: diagram02, ...{"badgeEn": "Week 2 · Diagram 02", "badgeTh": "สัปดาห์ 2 · ภาพ 02", "titleEn": "Crystal Structures and Defects", "titleTh": "โครงสร้างผลึกและข้อบกพร่อง", "captionEn": "Count the shared corners once per cell. Coloured dots show the body centre or the six face centres, including hidden faces.", "captionTh": "นับเฉพาะส่วนที่เป็นของกล่องนี้ จุดสีแสดงกลางตัวหรือกลางหน้าทั้งหก รวมด้านที่อยู่ข้างหลัง", "formula": "N = corners/8 + faces/2 + interior"} });
}
import diagram03 from './diagrams/03.svg';
function Diagram03Viz() {
  return createElement(MaterialsDiagramViz, { svgUrl: diagram03, ...{"badgeEn": "Week 3 · Diagram 03", "badgeTh": "สัปดาห์ 3 · ภาพ 03", "titleEn": "Phase Diagrams and Iron Carbon", "titleTh": "แผนภาพเฟสและระบบเหล็กกับคาร์บอน", "captionEn": "A horizontal slice through a model α + β region. Endpoints are compositions, coloured lengths are lever arms. This is a binary example.", "captionTh": "ภาพตัดแนวนอนในเขต α + β ของระบบสมมติ ปลายเส้นคือองค์ประกอบ ความยาวแต่ละสีคือแขนคาน", "formula": "wα = (Cβ − C₀)/(Cβ − Cα)     •     wβ = 1 − wα"} });
}
import diagram04 from './diagrams/04.svg';
function Diagram04Viz() {
  return createElement(MaterialsDiagramViz, { svgUrl: diagram04, ...{"badgeEn": "Week 4 · Diagram 04", "badgeTh": "สัปดาห์ 4 · ภาพ 04", "titleEn": "Steelmaking and Ferrous Alloys", "titleTh": "การผลิตเหล็กและการเลือกชนิดเหล็ก", "captionEn": "Follow each feedstock to a common refining stage. BOF uses oxygen. EAF uses an electric arc.", "captionTh": "ไล่จากวัตถุดิบแต่ละทางไปยังขั้นปรับคุณภาพร่วมกัน BOF ใช้ออกซิเจน ส่วน EAF ใช้อาร์กไฟฟ้า", "formula": "wt% C = 100 × m(C) / m(total)"} });
}
import diagram05 from './diagrams/05.svg';
function Diagram05Viz() {
  return createElement(MaterialsDiagramViz, { svgUrl: diagram05, ...{"badgeEn": "Week 5 · Diagram 05", "badgeTh": "สัปดาห์ 5 · ภาพ 05", "titleEn": "Heat Treatment and Nonferrous Alloys", "titleTh": "การอบชุบและโลหะนอกกลุ่มเหล็ก", "captionEn": "Compare how steeply temperature falls. These conceptual paths are for reasoning about time, not furnace settings.", "captionTh": "เทียบความชันตอนอุณหภูมิลดลง ภาพใช้ทำความเข้าใจเวลาเท่านั้น ไม่มีค่าตั้งเตา", "formula": "m = ρV     •     ρ [g/cm³] × V [cm³] = m [g]"} });
}
import diagram06 from './diagrams/06.svg';
function Diagram06Viz() {
  return createElement(MaterialsDiagramViz, { svgUrl: diagram06, ...{"badgeEn": "Week 6 · Diagram 06", "badgeTh": "สัปดาห์ 6 · ภาพ 06", "titleEn": "Inspection and Corrosion", "titleTh": "การตรวจสอบและการกัดกร่อน", "captionEn": "The left flaw opens at the surface. The right reflector returns a pulse to the probe. The clock measures both legs.", "captionTh": "รอยทางซ้ายเปิดถึงผิว ส่วนตำหนิด้านขวาสะท้อนคลื่นกลับหัวตรวจ เวลาที่วัดรวมระยะไปและกลับ", "formula": "d = vt/2     •     1 μs = 0.000001 s"} });
}
import diagram07 from './diagrams/07.svg';
function Diagram07Viz() {
  return createElement(MaterialsDiagramViz, { svgUrl: diagram07, ...{"badgeEn": "Week 7 · Diagram 07", "badgeTh": "สัปดาห์ 7 · ภาพ 07", "titleEn": "Polymers Ceramics and Composites", "titleTh": "พอลิเมอร์ เซรามิก และวัสดุผสม", "captionEn": "Compare the load arrows with the fibre direction. A longitudinal estimate is valid only along the fibres under the stated assumptions.", "captionTh": "เทียบลูกศรแรงกับแนวเส้นใย สูตรตามแนวยาวใช้ได้เฉพาะแนวเส้นใยภายใต้สมมติฐานที่ให้", "formula": "E∥ = Vf Ef + (1 − Vf) Em"} });
}
import diagram08 from './diagrams/08.svg';
function Diagram08Viz() {
  return createElement(MaterialsDiagramViz, { svgUrl: diagram08, ...{"badgeEn": "Week 9 · Diagram 08", "badgeTh": "สัปดาห์ 9 · ภาพ 08", "titleEn": "Manufacturing Systems", "titleTh": "ระบบการผลิต", "captionEn": "Each station has one machine. The longest bar limits output after the line fills.", "captionTh": "แต่ละสถานีมีเครื่องเดียว แท่งที่ยาวที่สุดจำกัดกำลังผลิตเมื่อสายเดินเต็มแล้ว", "formula": "Capacity [parts/h] = 3,600 / cycle [s/part]"} });
}
import diagram09 from './diagrams/09.svg';
function Diagram09Viz() {
  return createElement(MaterialsDiagramViz, { svgUrl: diagram09, ...{"badgeEn": "Week 10 · Diagram 09", "badgeTh": "สัปดาห์ 10 · ภาพ 09", "titleEn": "Process Selection and FMEA", "titleTh": "การเลือกกระบวนการและ FMEA", "captionEn": "The intercept is the fixed cost. The steeper line spends more on each extra part. Both methods cost the same at the crossing.", "captionTh": "จุดตัดแกนตั้งคือต้นทุนคงที่ เส้นชันกว่าหมายถึงจ่ายเพิ่มต่อชิ้นมากกว่า จุดตัดสองเส้นมีต้นทุนเท่ากัน", "formula": "C = F + vQ     •     RPN = S × O × D"} });
}
import diagram10 from './diagrams/10.svg';
function Diagram10Viz() {
  return createElement(MaterialsDiagramViz, { svgUrl: diagram10, ...{"badgeEn": "Week 11 · Diagram 10", "badgeTh": "สัปดาห์ 11 · ภาพ 10", "titleEn": "Casting", "titleTh": "การหล่อโลหะ", "captionEn": "Follow the flow from the sprue to the cavity. The riser connects to the thicker region. A core leaves an internal opening.", "captionTh": "ตามทางจากรูเทเข้าโพรง หัวป้อนต่อกับส่วนหนา ไส้แบบทำให้เหลือช่องภายใน", "formula": "t = K(V/A)²     •     Yield = 100 × m(part)/m(poured)"} });
}
import diagram11 from './diagrams/11.svg';
function Diagram11Viz() {
  return createElement(MaterialsDiagramViz, { svgUrl: diagram11, ...{"badgeEn": "Week 12 · Diagram 11", "badgeTh": "สัปดาห์ 12 · ภาพ 11", "titleEn": "Bulk Metal Forming", "titleTh": "การขึ้นรูปโลหะก้อน", "captionEn": "The same shaded volume extends farther as the section shrinks. Compare the two cross-sectional areas before using the length formula.", "captionTh": "ปริมาตรเดิมยาวออกเมื่อหน้าตัดเล็กลง เปรียบเทียบพื้นที่หน้าตัดทั้งสองก่อนแทนสูตรความยาว", "formula": "A₀L₀ ≈ A₁L₁     •     r = (A₀ − A₁)/A₀"} });
}
import diagram12 from './diagrams/12.svg';
function Diagram12Viz() {
  return createElement(MaterialsDiagramViz, { svgUrl: diagram12, ...{"badgeEn": "Week 13 · Diagram 12", "badgeTh": "สัปดาห์ 13 · ภาพ 12", "titleEn": "Sheet Metal Forming", "titleTh": "การขึ้นรูปโลหะแผ่น", "captionEn": "The dashed arc follows the neutral layer. Measure straight lengths only up to the tangent points.", "captionTh": "เส้นประคือชั้นเป็นกลาง วัดช่วงตรงถึงจุดสัมผัสส่วนโค้งเท่านั้น", "formula": "BA = θ(rad) × (R + Kt)"} });
}
import diagram13 from './diagrams/13.svg';
function Diagram13Viz() {
  return createElement(MaterialsDiagramViz, { svgUrl: diagram13, ...{"badgeEn": "Week 14 · Diagram 13", "badgeTh": "สัปดาห์ 14 · ภาพ 13", "titleEn": "Polymer Processing and Additive Manufacturing", "titleTh": "การแปรรูปพอลิเมอร์และการผลิตแบบเติมเนื้อ", "captionEn": "A mould shapes the cavity in one cycle. A printer builds successive layers. Orientation affects interfaces and support needs.", "captionTh": "แม่พิมพ์กำหนดรูปในหนึ่งรอบ เครื่องพิมพ์สร้างทีละชั้น ทิศวางมีผลต่อรอยต่อและส่วนรองรับ", "formula": "N = ceil(H/h)     •     T ≈ N × t(layer) + t(setup)"} });
}
import diagram14 from './diagrams/14.svg';
function Diagram14Viz() {
  return createElement(MaterialsDiagramViz, { svgUrl: diagram14, ...{"badgeEn": "Week 15 · Diagram 14", "badgeTh": "สัปดาห์ 15 · ภาพ 14", "titleEn": "Machining I Turning and Drilling", "titleTh": "งานตัดเฉือน 1 การกลึงและการเจาะ", "captionEn": "Follow the circular motion for cutting speed and the straight axial arrow for feed. D is the diameter at the cut.", "captionTh": "ดูการหมุนเพื่อหาความเร็วตัด ดูลูกศรตรงตามแกนเพื่อหาอัตราป้อน D คือเส้นผ่านศูนย์กลางที่ตัด", "formula": "vc = πDn/1,000     •     vf = fn     •     t = L/vf"} });
}
import diagram15 from './diagrams/15.svg';
function Diagram15Viz() {
  return createElement(MaterialsDiagramViz, { svgUrl: diagram15, ...{"badgeEn": "Week 16 · Diagram 15", "badgeTh": "สัปดาห์ 16 · ภาพ 15", "titleEn": "Machining II Milling and Quality", "titleTh": "งานตัดเฉือน 2 การกัดและคุณภาพ", "captionEn": "Count the cutting edges around the circle. The rectangular strip represents travel across the work.", "captionTh": "นับคมตัดรอบวง แถบสี่เหลี่ยมแสดงแนวเดินผ่านชิ้นงาน", "formula": "vf = fz × z × n     •     MRR = ae × ap × vf"} });
}
import diagram16 from './diagrams/16.svg';
function Diagram16Viz() {
  return createElement(MaterialsDiagramViz, { svgUrl: diagram16, ...{"badgeEn": "Supplement · Diagram 16", "badgeTh": "บทเสริม (ไม่ระบุสัปดาห์) · ภาพ 16", "titleEn": "Joining Assembly and Coating", "titleTh": "การต่อชิ้นงาน การประกอบ และการเคลือบผิว", "captionEn": "The section shows a coated pin and bore. A radial layer changes diameter on two sides. The sketch exaggerates thickness.", "captionTh": "ภาพตัดแสดงเพลาและรูเคลือบ ชั้นตามรัศมีเปลี่ยนเส้นผ่านศูนย์กลางทั้งสองฝั่ง ภาพขยายความหนาให้เห็นชัด", "formula": "Clearance = D(bore) − D(pin) − 2t(bore) − 2t(pin)"} });
}
import diagram17 from './diagrams/17.svg';
function Diagram17Viz() {
  return createElement(MaterialsDiagramViz, { svgUrl: diagram17, ...{"badgeEn": "Review Case Study · Diagram 17", "badgeTh": "บทสรุปกรณีศึกษา (ไม่ระบุสัปดาห์) · ภาพ 17", "titleEn": "Capstone Robot Bracket", "titleTh": "บทสรุป ออกแบบขายึดเซนเซอร์", "captionEn": "Each gate needs evidence. Return to the earliest affected decision when a requirement fails.", "captionTh": "แต่ละจุดต้องมีหลักฐาน ถ้าไม่ผ่านให้ย้อนถึงขั้นแรกที่เกี่ยวข้องกับปัญหา", "formula": "Cost/good part = (F + v × starts) / good parts"} });
}

const mechanicsVizMap = {
  'mechanical-properties': MechanicalPropertiesViz,
  'metallurgy-crystal-structures': Diagram02Viz,
  'equilibrium-fe-c-diagrams': Diagram03Viz,
  'steel-making-and-steels': Diagram04Viz,
  'heat-treatment-nonferrous': Diagram05Viz,
  'ndt-and-corrosion': Diagram06Viz,
  'composites-ceramics-polymers': Diagram07Viz,
  'manufacturing-systems': Diagram08Viz,
  'process-selection-and-fmea': Diagram09Viz,
  'casting': Diagram10Viz,
  'bulk-metal-forming': Diagram11Viz,
  'sheet-metal-forming': Diagram12Viz,
  'polymer-processing-and-am': Diagram13Viz,
  'machining-turning-drilling': Diagram14Viz,
  'machining-milling-quality': Diagram15Viz,
  'joining-assembly-coating': Diagram16Viz,
  'capstone-robot-bracket': Diagram17Viz,
};

export function getMechanicsOfMaterialsVisualization(topicId) {
  return mechanicsVizMap[topicId] || null;
}

export default mechanicsVizMap;
