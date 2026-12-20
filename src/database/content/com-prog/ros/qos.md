---
id: qos
title: "Quality of Service (QoS)"
subtitle: "เข้าใจ Reliability, Durability, History/Depth และตารางความเข้ากันได้ระหว่าง Publisher กับ Subscription เพื่อแก้ปัญหาข้อมูลไม่เข้าได้ตรงจุด"
tag: "QoS Profiles"
level: Intermediate
estimatedTime: "อ่าน 10 นาที"
interactiveLab:
  defaultMode: 2d
  has3D: false
overview:
  - "QoS เป็นกติกาคุณภาพการส่งข้อมูลใน ROS 2 ที่ช่วยให้ปรับสมดุลระหว่างความน่าเชื่อถือ ความสดใหม่ของข้อมูล และทรัพยากรเครือข่าย"
  - "บทนี้อธิบายทีละนโยบายพร้อมตาราง Compatibility ที่ต้องระวังที่สุดเวลาต่อ node แล้วข้อมูลไม่ขึ้น"
equations: []
keyConcepts:
  - title: "กฎทองของการจับคู่ QoS"
    content: "Publisher และ Subscription จะเชื่อมต่อกันได้เมื่อข้อกำหนดของ Publisher ไม่ด้อยกว่าที่ Subscription ร้องขอ เช่น Best Effort Publisher ต่อกับ Reliable Subscription ไม่ได้ และ Volatile Publisher ต่อกับ Transient Local Subscription ไม่ได้"
  - title: "QoS ไม่แทน Safety Design"
    content: "สำหรับคำสั่งควบคุมหุ่นยนต์ อย่าตัดสินใจจากชื่อ 'command' อย่างเดียว ต้องพิจารณากลไก watchdog, อายุคำสั่ง และการหยุดเมื่อข้อมูลขาดควบคู่ไปด้วย"
---

## เป้าหมายของบท
เลือก QoS ให้เหมาะกับข้อมูลแต่ละประเภท และเข้าใจว่าการเชื่อมต่อจะเกิดขึ้นได้ก็ต่อเมื่อข้อกำหนดของ **Publisher** กับ **Subscription** เข้ากันได้ (compatible)

---

## 1) Reliability (ความน่าเชื่อถือในการส่ง)
- **`Reliable`:** middleware พยายามส่งซ้ำเมื่อแพ็กเก็ตสูญหาย เหมาะกับข้อมูลที่ไม่ควรตกหล่น แต่มีต้นทุนเวลาและทรัพยากรเพิ่ม
- **`Best Effort`:** ส่งโดยไม่รับประกันการส่งถึง เหมาะกับ sensor ความถี่สูงที่ข้อมูลใหม่มีค่ากว่าข้อมูลเก่า

---

## 2) Durability (การคงข้อความให้ผู้รับที่มาใหม่)
- **`Volatile`:** ผู้สมัครรับใหม่เห็นเฉพาะข้อความที่ส่งหลังจากเข้าร่วม
- **`Transient Local`:** publisher เก็บข้อความล่าสุดไว้ในขอบเขต local history ให้ subscriber ที่มาใหม่รับข้อมูลเก่าได้ตาม depth และเงื่อนไขที่รองรับ *(ไม่ใช่ฐานข้อมูลถาวร)*

---

## 3) History และ Depth
- **`KEEP_LAST`** เก็บจำนวนตัวอย่างล่าสุดตามค่า `depth`
- **`KEEP_ALL`** เก็บทั้งหมดเท่าที่ resource limits อนุญาต
- ค่า `depth` มากจะใช้หน่วยความจำมากขึ้น และอาจทำให้ subscriber ประมวลผลข้อมูลเก่าค้างอยู่ ควรเลือกจาก rate, latency และความสามารถของผู้รับ
- นโยบายอื่นอย่าง `deadline` หรือ `liveliness` มีประโยชน์กับระบบที่ต้องตรวจเวลาหรือสถานะ แต่ต้องกำหนดและทดสอบตาม middleware ที่ใช้

---

## 4) ตาราง Compatibility ที่ควรจำ

ตารางนี้แสดงคู่ค่า Publisher กับ Subscription โดย `✓` หมายถึงเข้ากันได้ตามกฎ compatibility ทั่วไปของ ROS 2 และ `—` หมายถึงไม่เชื่อมต่อกัน

| นโยบาย | Publisher | Subscription | เข้ากันได้ | ผลโดยย่อ |
| :--- | :--- | :--- | :---: | :--- |
| **Reliability** | Best Effort | Best Effort | ✓ | ส่งแบบ Best Effort |
| **Reliability** | Best Effort | Reliable | — | **ไม่เชื่อม** เพราะผู้รับร้องขอความน่าเชื่อถือสูงกว่าที่ผู้ส่งให้ได้ |
| **Reliability** | Reliable | Best Effort | ✓ | เชื่อมได้; ผู้รับยอมรับข้อมูลที่ส่งแบบ Reliable |
| **Reliability** | Reliable | Reliable | ✓ | ส่งแบบ Reliable |
| **Durability** | Volatile | Volatile | ✓ | รับข้อมูลใหม่หลังเชื่อม |
| **Durability** | Volatile | Transient Local | — | **ไม่เชื่อม** เพราะผู้ส่งไม่มีข้อมูลย้อนหลังให้ตามที่ผู้รับร้องขอ |
| **Durability** | Transient Local | Volatile | ✓ | รับข้อมูลใหม่; ผู้รับไม่ขอข้อมูลย้อนหลัง |
| **Durability** | Transient Local | Transient Local | ✓ | รับข้อมูลเก่าที่ publisher ยังเก็บไว้และข้อมูลใหม่ |

> *หมายเหตุ:* History/Depth เป็นขอบเขตการเก็บคิวและต้องสอดคล้องกับ resource ที่มี แต่โดยทั่วไปไม่ใช่การจับคู่ incompatibility แบบเดียวกับ Reliability/Durability ในตาราง

---

## 5) แนวทางเลือกใช้แบบเริ่มต้น
- **LiDAR / กล้อง:** มักเริ่มจาก sensor-data profile ซึ่งเน้น `Best Effort` และคิวสั้น; ตรวจ driver และภารกิจจริงก่อนเสมอ
- **คำสั่งควบคุม:** อย่าตั้ง QoS จากคำว่า “command” อย่างเดียว ให้พิจารณาความปลอดภัย, watchdog, อายุคำสั่ง, การหยุดเมื่อข้อมูลขาด และระบบควบคุมจริง เพราะ **QoS ไม่แทน safety design**
- **แผนที่ / ข้อมูลตั้งต้น:** หาก subscriber ที่มาใหม่ต้องได้ค่าล่าสุด อาจใช้ `Transient Local` โดยให้ publisher เก็บ history ไว้ และ subscriber ต้องขอ durability ที่ compatible

### วิธีตรวจและกำหนดค่า
- ตรวจ QoS ของ endpoint ผ่าน CLI:
  ```bash
  ros2 topic info /topic_name --verbose
  ```
- ใน `rclpy` ทดลองกำหนดด้วย `QoSProfile`, `ReliabilityPolicy`, `DurabilityPolicy`, `HistoryPolicy` ตาม API ของ distro ที่ใช้งาน

---

## สรุปและทบทวน

| คำศัพท์ | ความหมายสั้น ๆ |
| :--- | :--- |
| **QoS** | กติกาคุณภาพการสื่อสารใน ROS 2 |
| **Reliability** | การรับประกัน/ส่งซ้ำเมื่อแพ็กเก็ตหาย |
| **Durability** | การคงข้อความล่าสุดไว้ให้ผู้รับที่มาใหม่ |
| **Depth** | จำนวนตัวอย่างสูงสุดที่เก็บในคิว (`KEEP_LAST`) |

**คำถามทบทวน:**
1. ทำไม Best Effort publisher ต่อกับ Reliable subscriber ไม่ได้?
2. `Transient Local` หมายถึงการเก็บข้อมูลถาวรเหมือนฐานข้อมูลหรือไม่?
3. ถ้าภาพจากกล้องมี latency สูง ควรตรวจค่า `depth` และอัตราการส่ง (`rate`) อย่างไร?
