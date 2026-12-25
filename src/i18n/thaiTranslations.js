import { THAI_PHYSICS_TOPICS, THAI_MATH_TOPICS } from './thaiTopicsPhysicsMath.js';
import { THAI_LINEAR_ALGEBRA_TOPICS, THAI_COMPROG_TOPICS } from './thaiTopicsLaComProg.js';
import { THAI_EQUATIONS_PHYSICS_PART1 } from './thaiEquationsPhysicsPart1.js';
import { THAI_EQUATIONS_PHYSICS_PART2 } from './thaiEquationsPhysicsPart2.js';
import { THAI_EQUATIONS_MATH } from './thaiEquationsMath.js';
import { THAI_EQUATIONS_LA, THAI_EQUATIONS_COMPROG } from './thaiEquationsLaComProg.js';
import {
  THAI_MECHANICS_OF_MATERIALS_TOPICS,
  THAI_EQUATIONS_MECHANICS_OF_MATERIALS,
} from './thaiMechanicsOfMaterials.js';

import { thaiPhysicsMidterm } from './thaiPhysicsMidterm.js';
import { THAI_ENGINEERING_MECHANICS_TOPICS } from './thaiEngineeringMechanics.js';

export const THAI_SUBJECT_META = {
  physics: {
    title: 'ฟิสิกส์ (Physics)',
    description:
      'สำรวจกลศาสตร์ การเคลื่อนที่ แรง พลังงาน คลื่น ของไหล และอุณหพลศาสตร์ พร้อมการจำลองโต้ตอบ 2D และ 3D',
    topics: {
      'charge-force': {
        title: 'ประจุและแรงไฟฟ้า',
        description: 'การอนุรักษ์ประจุ กฎของคูลอมบ์ การแปรผันกำลังสองผกผัน และการรวมเวกเตอร์แรง',
      },
      'electric-field': {
        title: 'สนามไฟฟ้าและฟลักซ์',
        description: 'การซ้อนทับสนามไฟฟ้า ทิศทางตามประจุทดสอบบวก และกฎของเกาส์สำหรับแหล่งสมมาตร',
      },
      potential: {
        title: 'ศักย์และพลังงานไฟฟ้า',
        description: 'ศักย์ไฟฟ้าแบบสเกลาร์ กึ่งกลางคู่ประจุ งานจากสนาม และพลังงานศักย์ไฟฟ้า',
      },
      capacitors: {
        title: 'ตัวเก็บประจุและไดอิเล็กทริก',
        description: 'ความจุ การใส่ไดอิเล็กทริกเมื่อต่อ/ถอดแบตเตอรี่ การต่ออนุกรม–ขนาน และพลังงานสะสม',
      },
      'magnetic-field': {
        title: 'สนามแม่เหล็ก',
        description: 'สนามแม่เหล็กรอบลวดตรงยาว วงลวดกลม และโซเลนอยด์ พร้อมกฎมือขวา',
      },
      'lorentz-force': {
        title: 'แรงลอเรนซ์',
        description: 'แรงต่อประจุเคลื่อนที่ q(E + v × B) รัศมีวงกลมในสนามสม่ำเสมอ และแรงบนลวดตัวนำ',
      },
      induction: {
        title: 'ฟาราเดย์และเลนซ์',
        description: 'ฟลักซ์แม่เหล็ก กฎฟาราเดย์ ε = −N dΦ/dt กฎของเลนซ์ และกราฟเทียบฟลักซ์กับแรงเคลื่อนไฟฟ้า',
      },
      inductance: {
        title: 'ความเหนี่ยวนำและวงจร RL',
        description: 'ความเหนี่ยวนำตัวเอง พลังงานในขดลวด และผลตอบสนองวงจร RL ด้วยค่าคงตัวเวลา τ = L/R',
      },
      'alternating-current': {
        title: 'ไฟฟ้ากระแสสลับและเรโซแนนซ์',
        description: 'ค่ายอดและ RMS รีแอกแตนซ์ XL/XC อิมพีแดนซ์ RLC อนุกรม กำลังเฉลี่ย และเรโซแนนซ์',
      },
      'basic-circuits': {
        title: 'วงจรพื้นฐานและ RC',
        description: 'กฎของโอห์ม กำลังไฟฟ้า KCL/KVL ตัวแบ่งแรงดัน การชาร์จ RC (τ = RC) และไดโอดอุดมคติ',
      },
      'units-and-measurement': {
        title: 'พื้นฐานฟิสิกส์และหน่วยวัด (Units & Measurement)',
        description: 'หน่วยมาตรฐาน SI การวิเคราะห์มิติ เลขนัยสำคัญ และความคลาดเคลื่อนจากการวัด',
      },
      kinematics: {
        title: 'การเคลื่อนที่ 1D และ 2D (Motion & Kinematics)',
        description: 'อธิบายการเคลื่อนที่แนวตรงและโพรเจกไทล์ด้วยการกระจัด ความเร็ว และความเร่ง',
      },
      'newtons-laws': {
        title: 'กฎการเคลื่อนที่ของนิวตัน (Newton\'s Laws)',
        description: 'ความเฉื่อย สมการแรงลัพธ์ F = ma แรงกิริยา–ปฏิกิริยา แรงเสียดทาน และพื้นเอียง',
      },
      'work-and-energy': {
        title: 'งานและพลังงาน (Work & Energy)',
        description: 'พลังงานจลน์ พลังงานศักย์โน้มถ่วงและสปริง ทฤษฎีบทงาน–พลังงาน และการอนุรักษ์พลังงานกล',
      },
      momentum: {
        title: 'โมเมนตัมและการชน (Momentum & Collisions)',
        description: 'การดล โมเมนตัมเชิงเส้น และกฎการอนุรักษ์โมเมนตัมในการชนแบบยืดหยุ่นและไม่ยืดหยุ่น',
      },
      'circular-motion': {
        title: 'พลศาสตร์การหมุนและการเคลื่อนที่แบบวงกลม (Rotational Dynamics & Circular Motion)',
        description: 'จลนศาสตร์เชิงมุม โมเมนต์ความเฉื่อย ทอร์ก การกลิ้งโดยไม่ไถล และโมเมนตัมเชิงมุม',
      },
      elasticity: {
        title: 'ความยืดหยุ่นและมอดุลัสของวัสดุ (Elasticity & Modulus of Materials)',
        description: 'ความเค้น ความเครียด กฎของฮุก มอดุลัสของยัง มอดุลัสเฉือน มอดุลัสเชิงปริมาตร และความเค้นจากอุณหภูมิ',
      },
      oscillations: {
        title: 'การแกว่งกวัดและฮาร์มอนิกอย่างง่าย (Oscillations)',
        description: 'การเคลื่อนที่แบบฮาร์มอนิกอย่างง่าย (SHM) มวลติดสปริง ลูกตุ้ม และการสั่นพ้อง',
      },
      waves: {
        title: 'คลื่นกลและคลื่นเสียง (Waves & Acoustics)',
        description: 'สมบัติของคลื่น การซ้อนทับ การแทรกสอด คลื่นนิ่ง ความเข้มเสียง และดอปเพลอร์',
      },
      'fluid-mechanics': {
        title: 'กลศาสตร์ของไหล (Fluid Mechanics)',
        description: 'ความดันสถิต แรงพยุงอาร์คิมิดีส สมการความต่อเนื่อง และหลักของแบร์นูลลี',
      },
      thermodynamics: {
        title: 'การถ่ายโอนความร้อนและอุณหพลศาสตร์ (Thermodynamics)',
        description: 'ความร้อนจำเพาะ การนำ/การพา/การแผ่รังสี กฎแก๊สอุดมคติ และกฎของอุณหพลศาสตร์',
      },
    },
  },

  mathematics: {
    title: 'คณิตศาสตร์และแคลคูลัส (Mathematics)',
    description:
      'สร้างความเข้าใจเชิงภาพสำหรับฟังก์ชัน ตรีโกณมิติ ลิมิต อนุพันธ์ และเทคนิคการอินทิเกรตครบทุกหัวข้อ',
    topics: {
      'number-systems': {
        title: 'ระบบจำนวนและจำนวนเชิงซ้อน (Number Systems)',
        description: 'จำนวนนับ จำนวนเต็ม จำนวนตรรกยะ จำนวนจริง และจำนวนเชิงซ้อนในระนาบเชิงขั้ว',
      },
      'algebraic-expressions': {
        title: 'นิพจน์พีชคณิตและพหุนาม (Algebraic Expressions)',
        description: 'การจัดรูปพหุนาม การแยกตัวประกอบ สมการกำลังสอง และอสมการ',
      },
      functions: {
        title: 'ฟังก์ชันและกราฟ (Functions)',
        description: 'โดเมน เรนจ์ ฟังก์ชันประกอบ ฟังก์ชันผกผัน และการแปลงเลื่อนกราฟ',
      },
      trigonometry: {
        title: 'ตรีโกณมิติและวงกลมหนึ่งหน่วย (Trigonometry)',
        description: 'วงกลมหนึ่งหน่วย กราฟไซน์ โคไซน์ แทนเจนต์ และเอกลักษณ์ตรีโกณมิติ',
      },
      limits: {
        title: 'ลิมิตและความต่อเนื่อง (Limits & Continuity)',
        description: 'การเข้าใกล้ค่า ลิมิตซ้าย–ขวา รูปแบบยังไม่กำหนด 0/0 และความต่อเนื่องของฟังก์ชัน',
      },
      derivatives: {
        title: 'อนุพันธ์และการหาอนุพันธ์ (Derivatives)',
        description: 'อัตราการเปลี่ยนแปลงขณะใดๆ ความชันเส้นสัมผัส กฎการหาอนุพันธ์ และการหาค่าเหมาะที่สุด',
      },
      integrals: {
        title: 'ปริพันธ์และเทคนิคการอินทิเกรต (Integrals)',
        description: 'ผลบวกรีมันน์, FTC, การแทนค่า u, การอินทิเกรตทีละส่วน (IBP), เศษส่วนย่อย และการหาพื้นที่/ปริมาตร',
      },
    },
  },

  'linear-algebra': {
    title: 'พีชคณิตเชิงเส้น (Linear Algebra)',
    description:
      'มองเห็นเวกเตอร์ เมทริกซ์ การแปลงเชิงเส้นในปริภูมิ 3 มิติ และค่าไอเกนอย่างเป็นรูปธรรม',
    topics: {
      vectors: {
        title: 'เวกเตอร์ในปริภูมิ 2D และ 3D (Vectors)',
        description: 'ความหมายของเวกเตอร์ ขนาด ทิศทาง ผลคูณจุด (Dot Product) และผลคูณไขว้ (Cross Product)',
      },
      'linear-combinations': {
        title: 'ผลรวมเชิงเส้นและปริภูมิที่แผ่ได้ (Linear Combinations)',
        description: 'ผลรวมเชิงเส้น ปริภูมิที่แผ่ได้ (Span) ความเป็นอิสระเชิงเส้น และเวกเตอร์ฐานหลัก',
      },
      matrices: {
        title: 'เมทริกซ์และชนิดของเมทริกซ์ (Matrices)',
        description: 'สัญลักษณ์เมทริกซ์ การสลับเปลี่ยนแถว–หลัก (Transpose) เมทริกซ์สมมาตร และเมทริกซ์เอกลักษณ์',
      },
      'matrix-multiplication': {
        title: 'การคูณเมทริกซ์ (Matrix Multiplication)',
        description: 'การคูณเมทริกซ์ในมุมมองของการประกอบการแปลงเชิงเส้นต่อกัน',
      },
      'linear-transformations': {
        title: 'การแปลงเชิงเส้นในปริภูมิ (Linear Transformations)',
        description: 'การหมุน การยืดหด การสะท้อน การเฉือน และวิธีที่เมทริกซ์บิดปริภูมิ',
      },
      'systems-of-equations': {
        title: 'ระบบสมการเชิงเส้น (Systems of Linear Equations)',
        description: 'วิธีกำจัดแบบเกาส์ รูปขั้นบันไดตามแถว (REF/RREF) และโครงสร้างผลเฉลย',
      },
      determinants: {
        title: 'ดีเทอร์มิแนนต์ (Determinants)',
        description: 'อัตราส่วนการขยายพื้นที่และปริมาตรจากการแปลงเชิงเส้น และเกณฑ์เมทริกซ์ผกผัน',
      },
      'vector-spaces': {
        title: 'ปริภูมิเวกเตอร์และมิติ (Vector Spaces)',
        description: 'ปริภูมิหลักของเมทริกซ์ ฐานหลัก (Basis) มิติ และทฤษฎีบทแรงก์–นัลลิตี',
      },
      orthogonal: {
        title: 'การฉายเงาตั้งฉากและกำลังสองน้อยสุด (Projection & Least Squares)',
        description: 'การหาผลเฉลยประมาณที่ดีที่สุดเมื่อระบบสมการ Ax = b ไม่มีผลเฉลยตรงตัว',
      },
      'eigenvalues-and-eigenvectors': {
        title: 'ค่าไอเกนและเวกเตอร์ไอเกน (Eigenvalues & Eigenvectors)',
        description: 'ทิศทางแกนหลักที่ถูกยืดหรือหดโดยไม่เปลี่ยนแนวทิศทางภายใต้การแปลงเมทริกซ์',
      },
      diagonalization: {
        title: 'การแปลงเมทริกซ์ทแยงมุมและเลขยกกำลัง (Diagonalization & Powers)',
        description: 'การแยกตัวประกอบ A = XΛX⁻¹ การหาเลขยกกำลังเมทริกซ์ Aᵏ ลำดับฟีโบนัชชี และระบบไดนามิกส์',
      },
      'symmetric-matrices': {
        title: 'เมทริกซ์สมมาตรและทฤษฎีบทสเปกตรัล (Symmetric Matrices & Spectral Theorem)',
        description: 'เมทริกซ์สมมาตรจริง S = Sᵀ เวกเตอร์ไอเกนตั้งฉากซึ่งกันและกัน และการกระจาย S = QΛQᵀ',
      },
      'positive-definite': {
        title: 'เมทริกซ์บวกแน่นอนและหลุมพลังงาน (Positive Definite Matrices)',
        description: 'การทดสอบพลังงาน xᵀSx > 0 ทั้ง 5 แบบ เกณฑ์ดีเทอร์มิแนนต์ของซิลเวสเตอร์ และการแยกตัวประกอบ Cholesky',
      },
      svd: {
        title: 'การแยกค่าเอกฐาน (Singular Value Decomposition - SVD)',
        description: 'ทฤษฎีบทหลักของพีชคณิตเชิงเส้น A = UΣVᵀ การแปลงทรงกลมเป็นทรงรี การบีบอัดข้อมูล และเมทริกซ์ผกผันเทียม A⁺',
      },
    },
  },

  'com-prog': {
    title: 'การเขียนโปรแกรมคอมพิวเตอร์ (Com-Prog)',
    description:
      'เรียนรู้การเขียนโปรแกรมภาษา Python และภาษา C แบบคู่มือ W3Schools พร้อมแผนภาพหน่วยความจำและ IDE ทดสอบโค้ดสด',
    topics: {
      'py-programming': {
        title: 'การเขียนโปรแกรมภาษาไพธอน (Python Programming)',
        description:
          'คู่มือและบทเรียนโต้ตอบ Python 3 ครบ 13 บท: PVM, ชนิดข้อมูล, ลูป, สตริง, List/Tuple/Dict/Set, ฟังก์ชัน LEGB, OOP และไฟล์',
      },
      'c-programming': {
        title: 'การเขียนโปรแกรมภาษาซี (C Programming)',
        description:
          'คู่มือและบทเรียนโต้ตอบ ISO C99/C11 ครบ 12 บท: สถาปัตยกรรมหน่วยความจำ, ผังงาน, อาร์เรย์, สตริง, ตัวชี้ (Pointers), Struct และ Heap',
      },
      mcu: {
        title: 'ไมโครคอนโทรลเลอร์และระบบสมองกลฝังตัว (Microcontroller)',
        description:
          'การเขียนโปรแกรมภาษา C/C++ สำหรับระบบฝังตัว รีจิสเตอร์ฮาร์ดแวร์ GPIO, Timer, PWM, Interrupt และ UART/I2C/SPI (กำลังพัฒนา)',
      },
      ros: {
        title: 'ROS 1 และ ROS 2: จาก roscore สู่ DDS',
        description:
          'ชุดบทเรียน 5 บทแบบจบในเว็บเอง: สถาปัตยกรรม (roscore vs DDS), Pub/Sub (Python/C++), QoS, Services/Actions/Params และ Workspace/Launch/TF2/Bag',
      },
    },
  },

  'engineering-mechanics': {
    title: 'กลศาสตร์วิศวกรรม (Engineering Mechanics)',
    description:
      'รายวิชา 010243111 ครบ 11 บท: สถิตยศาสตร์ (01–07) และพลศาสตร์ (08–11) พร้อมภาพ FBD, สมการ Linear Algebra, พื้นที่ทด และเฉลยพับได้',
    topics: {
      '2d-particles': {
        title: 'แรงและสมดุลอนุภาค 2 มิติ',
        description: 'หน่วย SI แตกแรงตามสามเหลี่ยม 3-4-5 ขนาด norm, atan2 และสมดุล ΣF = 0',
      },
      '3d-vectors-equilibrium': {
        title: 'เวกเตอร์และสมดุลอนุภาค 3 มิติ',
        description: 'ปลายลบต้น normalize เวกเตอร์หน่วย dot projection และเมทริกซ์คอลัมน์ทิศ U t = −W',
      },
      'moments-point-axis': {
        title: 'โมเมนต์รอบจุดและรอบแกน',
        description: 'ผลคูณไขว้ r × F ระยะแขนตั้งฉาก และการฉายโมเมนต์บนแกน u · M',
      },
      'couples-equivalent-systems': {
        title: 'คู่ควบและระบบแรงสมมูล',
        description: 'แรงลัพธ์ R = ΣF และโมเมนต์สมมูล M_A = Σ(r × F) + ΣC เมื่อย้ายแรง',
      },
      '2d-rigid-equilibrium': {
        title: 'สมดุลวัตถุเกร็ง 2 มิติ',
        description: 'จุดรองรับ pin + roller ตั้งระบบสมการ 3 แถว A x = b และตรวจ residual',
      },
      '3d-rigid-equilibrium': {
        title: 'สมดุลวัตถุเกร็ง 3 มิติ',
        description: 'คอลัมน์แรง-โมเมนต์ [u; r × u] ตรวจ rank และแผ่นรองรับ 3 จุด',
      },
      'trusses-frames-machines': {
        title: 'โครงข้อหมุน โครงข้อแข็ง และเครื่องกล',
        description: 'แยกชิ้นส่วน แรงสลักคู่ตรงข้าม ชิ้นสองแรง และวิธีจุดต่อ (Method of Joints)',
      },
      'particle-kinematics': {
        title: 'จลนศาสตร์ของอนุภาค',
        description: 'อนุพันธ์วิถี dr/dt, dv/dt และการฉายลงแกนสัมผัส-ตั้งฉาก (t, n)',
      },
      'rigid-body-kinematics': {
        title: 'จลนศาสตร์วัตถุเกร็งระนาบ',
        description: 'v_B = v_A + ω J r และความเร่งสัมพัทธ์ด้วยเมทริกซ์หมุน +90° (J)',
      },
      'particle-kinetics': {
        title: 'พลศาสตร์ของอนุภาค',
        description: 'ΣF = m a ในฐาน (t, n) และเชิงขั้ว (r, θ) พร้อมระวังพจน์ Coriolis 2 ṙ θ̇',
      },
      'planar-rigid-kinetics': {
        title: 'พลศาสตร์วัตถุเกร็งระนาบ',
        description: 'สมการ Newton–Euler รูปเมทริกซ์ diag(m, m, I_G) และการกลิ้งไม่ไถล',
      },
    },
  },

  'mechanics-of-materials': {
    title: 'กลศาสตร์วัสดุ (Mechanics of Materials)',
    description:
      'ความเค้น ความเครียด แรงตามแนวแกน การบิด การดัด และการเสียรูปของวัสดุ (เตรียมพื้นที่สำหรับเพิ่มบทเรียน)',
    topics: {
      'mechanical-properties': {
        title: 'แนะนำรายวิชาและสมบัติเชิงกลของวัสดุ',
        description: 'ภาพรวมรายวิชาและสมบัติเชิงกลพื้นฐานของวัสดุวิศวกรรม (กำลังพัฒนา)',
      },
      'metallurgy-crystal-structures': {
        title: 'พื้นฐานโลหะวิทยา: โครงสร้างผลึกและความบกพร่องในผลึก',
        description: 'โครงสร้างผลึก แลตทิซ และความบกพร่องของผลึกในโลหะ (กำลังพัฒนา)',
      },
      'equilibrium-fe-c-diagrams': {
        title: 'แผนภาพสมดุลและแผนภาพเหล็ก-คาร์บอน (Fe-C Diagrams)',
        description: 'แผนภาพสมดุลเฟสและแผนภาพเฟสเหล็ก-คาร์บอน (กำลังพัฒนา)',
      },
      'steel-making-and-steels': {
        title: 'การผลิตเหล็กกล้า เหล็กคาร์บอน เหล็กกล้าผสม เหล็กหล่อ และเหล็กกล้าเครื่องมือ',
        description: 'กระบวนการผลิตเหล็กกล้า รวมถึงชนิดและการใช้งานของเหล็กกลุ่มต่าง ๆ (กำลังพัฒนา)',
      },
      'heat-treatment-nonferrous': {
        title: 'การอบชุบความร้อนเหล็กกล้าและโลหะนอกกลุ่มเหล็ก (Al, Cu, Ti, Ni)',
        description: 'การปรับปรุงสมบัติด้วยการอบชุบความร้อน และการใช้งานโลหะผสม Al, Cu, Ti และ Ni (กำลังพัฒนา)',
      },
      'ndt-and-corrosion': {
        title: 'การทดสอบแบบไม่ทำลาย (NDT) และการกัดกร่อนในโลหะ',
        description: 'พื้นฐานการทดสอบแบบไม่ทำลายและกลไกการกัดกร่อนของโลหะ (กำลังพัฒนา)',
      },
      'composites-ceramics-polymers': {
        title: 'วัสดุเชิงประกอบ เซรามิก และพอลิเมอร์',
        description: 'ชนิดและการประยุกต์ใช้งานวัสดุเชิงประกอบ เซรามิก และพอลิเมอร์ (กำลังพัฒนา)',
      },
    },
  },
};

const ALL_THAI_TOPICS = {
  physics: { ...THAI_PHYSICS_TOPICS, ...thaiPhysicsMidterm.subPages },
  mathematics: THAI_MATH_TOPICS,
  'linear-algebra': THAI_LINEAR_ALGEBRA_TOPICS,
  'com-prog': THAI_COMPROG_TOPICS,
  'mechanics-of-materials': THAI_MECHANICS_OF_MATERIALS_TOPICS,
  'engineering-mechanics': THAI_ENGINEERING_MECHANICS_TOPICS,
};

const ALL_THAI_EQUATIONS = {
  physics: {
    ...THAI_EQUATIONS_PHYSICS_PART1,
    ...THAI_EQUATIONS_PHYSICS_PART2,
  },
  mathematics: THAI_EQUATIONS_MATH,
  'linear-algebra': THAI_EQUATIONS_LA,
  'com-prog': THAI_EQUATIONS_COMPROG,
  'mechanics-of-materials': THAI_EQUATIONS_MECHANICS_OF_MATERIALS,
};

function mergeThaiEquations(baseEquations, thEquations) {
  if (!Array.isArray(baseEquations) || !Array.isArray(thEquations)) {
    return baseEquations;
  }
  return baseEquations.map((eq, idx) => {
    const thEq = thEquations[idx];
    if (!thEq) return eq;
    return {
      ...eq,
      name: thEq.name || eq.name,
      summary: thEq.summary || eq.summary,
      exampleDescription: thEq.exampleDescription || eq.exampleDescription,
      conditions: thEq.conditions?.length ? thEq.conditions : eq.conditions,
      variables: Array.isArray(eq.variables)
        ? eq.variables.map((v, vIdx) => {
            const thVar = thEq.variables?.[vIdx];
            if (!thVar) return v;
            return {
              ...v,
              name: thVar.name || v.name,
              description: thVar.description || v.description,
              connections: thVar.connections || v.connections,
            };
          })
        : eq.variables,
    };
  });
}

export function formatLevelBadge(level, lang) {
  if (lang !== 'th' || !level) return level;
  const normalized = level.toLowerCase();
  if (normalized === 'beginner') return 'ระดับเริ่มต้น (Beginner)';
  if (normalized === 'intermediate') return 'ระดับกลาง (Intermediate)';
  if (normalized === 'advanced') return 'ระดับสูง (Advanced)';
  if (normalized.includes('beginner')) return 'เริ่มต้น–ระดับกลาง';
  return level;
}

/**
 * Localizes a subject metadata object (used on Home, Sidebar, and SubjectPage).
 */
export function localizeSubject(subject, lang) {
  if (!subject || lang !== 'th') return subject;
  const thSubj = THAI_SUBJECT_META[subject.id];
  if (!thSubj) return subject;

  return {
    ...subject,
    title: thSubj.title || subject.title,
    description: thSubj.description || subject.description,
    topics: subject.topics.map((topic) => {
      const thTopic = thSubj.topics?.[topic.id];
      if (!thTopic) return topic;
      return {
        ...topic,
        title: thTopic.title || topic.title,
        description: thTopic.description || topic.description,
      };
    }),
  };
}

/**
 * Localizes a full topic data object (including overview, equations, keyConcepts, markdownBody, and subPages)
 * when Thai ('th') language mode is active.
 */
export function localizeTopicData(rawTopicData, subjectId, topicId, lang) {
  if (!rawTopicData || lang !== 'th') return rawTopicData;

  const subjectDict = ALL_THAI_TOPICS[subjectId];
  const thEntry = subjectDict?.[topicId];
  const eqDict = ALL_THAI_EQUATIONS[subjectId];
  const thEqEntry = eqDict?.[topicId];

  if (!thEntry && !thEqEntry) return rawTopicData;

  const localized = {
    ...rawTopicData,
    title: thEntry?.title || rawTopicData.title,
    subtitle: thEntry?.subtitle || rawTopicData.subtitle,
    tag: thEntry?.tag || rawTopicData.tag,
    estimatedTime: thEntry?.estimatedTime || rawTopicData.estimatedTime,
    overview: thEntry?.overview?.length ? thEntry.overview : rawTopicData.overview,
    markdownBody: thEntry?.markdownBody || rawTopicData.markdownBody,
    equations: mergeThaiEquations(
      rawTopicData.equations,
      thEqEntry?.equations || thEntry?.equations
    ),
  };

  if (thEntry?.keyConcepts?.length && Array.isArray(rawTopicData.keyConcepts)) {
    localized.keyConcepts = rawTopicData.keyConcepts.map((kc, idx) => {
      const thKc = thEntry.keyConcepts[idx];
      if (!thKc) return kc;
      return {
        ...kc,
        title: thKc.title || kc.title,
        content: thKc.content || kc.content,
        exampleLabel: thKc.exampleLabel || kc.exampleLabel,
        exampleNote: thKc.exampleNote || kc.exampleNote,
        solution: thKc.solution || kc.solution,
        scratchpad: thKc.scratchpad ?? kc.scratchpad,
      };
    });
  } else if (thEntry?.keyConcepts?.length) {
    localized.keyConcepts = thEntry.keyConcepts;
  }

  // Localize subPages if present
  if (Array.isArray(rawTopicData.subPages)) {
    localized.subPages = rawTopicData.subPages.map((sp) => {
      const thSp = thEntry?.subPages?.[sp.id];
      const thSpEq =
        thEqEntry?.subPages?.[sp.id]?.equations ||
        thEqEntry?.[sp.id]?.equations ||
        eqDict?.[sp.id]?.equations ||
        thSp?.equations;

      if (!thSp && !thSpEq) return sp;

      const mergedKeyConcepts =
        thSp?.keyConcepts?.length && Array.isArray(sp.keyConcepts)
          ? sp.keyConcepts.map((kc, idx) => {
              const thKc = thSp.keyConcepts[idx];
              if (!thKc) return kc;
              return {
                ...kc,
                title: thKc.title || kc.title,
                content: thKc.content || kc.content,
                solution: thKc.solution || kc.solution,
              };
            })
          : thSp?.keyConcepts || sp.keyConcepts;

      return {
        ...sp,
        title: thSp?.title || sp.title,
        subtitle: thSp?.subtitle || sp.subtitle,
        overview: thSp?.overview?.length ? thSp.overview : sp.overview,
        keyConcepts: mergedKeyConcepts,
        markdownBody: thSp?.markdownBody || sp.markdownBody,
        equations: mergeThaiEquations(sp.equations, thSpEq),
      };
    });
  }

  return localized;
}
