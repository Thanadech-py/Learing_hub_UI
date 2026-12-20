---
id: services-and-actions
title: "Topics, Services, Actions และ Parameters"
subtitle: "เลือก interface ให้ตรงกับลักษณะงาน เขียนโครงสร้างไฟล์ .srv และ .action พร้อมจัดการ parameter ของ node ด้วย CLI และ YAML"
tag: "Services & Actions"
level: Intermediate
estimatedTime: "อ่าน 12 นาที"
interactiveLab:
  defaultMode: 2d
  has3D: false
overview:
  - "นอกจาก Topic สำหรับข้อมูลไหลต่อเนื่องแล้ว ROS ยังมี Service สำหรับขอ-ตอบระยะสั้น Action สำหรับงานระยะยาวที่มี feedback/cancel และ Parameter สำหรับค่าตั้งค่าเฉพาะ node"
  - "บทนี้สรุปวิธีเลือกใช้ พร้อมโครงสร้างไฟล์ .srv/.action และตัวอย่าง YAML รูปแบบ ROS 2"
equations: []
keyConcepts:
  - title: "Parameter ไม่ใช่ช่องส่ง stream"
    content: "ROS 1 มี global parameter server แต่ใน ROS 2 parameters ผูกอยู่กับแต่ละ node และควรประกาศก่อนอ่านด้วย declare_parameter"
  - title: "Action ต้องออกแบบการยกเลิกให้ปลอดภัยจริง"
    content: "การใช้อินเทอร์เฟซ Action อย่างเดียวไม่พอ server ต้องจัดการคำขอยกเลิก (cancel/preempt) และหยุดการทำงานฮาร์ดแวร์อย่างปลอดภัยด้วย"
---

## เป้าหมายของบท
เลือก interface ให้ตรงกับรูปแบบงาน (Topic / Service / Action) และจัดการ parameter ของ node ได้ทั้งจาก CLI, YAML และโค้ด

---

## 1) เลือก interface ให้ถูกงาน

| Interface | รูปแบบ | ใช้เมื่อ | ตัวอย่าง |
| :--- | :--- | :--- | :--- |
| **Topic** | stream แบบ asynchronous ผู้ส่ง/ผู้รับไม่จำเป็นต้องรอจับคู่กัน | ข้อมูลไหลต่อเนื่องหรือ state | `/scan`, `/odom` |
| **Service** | request → response ระยะสั้น | ขอข้อมูลหรือสั่งงานที่จบเร็ว | reset counter, query status |
| **Action** | goal + feedback + result และยกเลิก/preempt ได้ตามการออกแบบ server | งานใช้เวลานานหรือต้องติดตามความคืบหน้า | navigate to pose |

> **ข้อควรระวัง:** หลีกเลี่ยงการใช้ service กับงานที่ใช้เวลานาน เพราะ client อาจต้องรอโดยไม่มี feedback และไม่มีการยกเลิกที่เหมาะสม; ส่วน action server ต้องจัดการการยกเลิกอย่างปลอดภัยจริง ไม่ใช่แค่ประกาศว่ารองรับ

---

## 2) โครงสร้างไฟล์ interface (`.srv` และ `.action`)

ไฟล์ **`.srv`** แบ่ง `request` และ `response` ด้วย `---`:
```text
# SetLed.srv
bool enabled
---
bool success
string message
```

ไฟล์ **`.action`** แบ่ง `goal`, `result` และ `feedback` ด้วยตัวคั่น `---` สองตำแหน่ง:
```text
# CountTo.action
int32 target
---
int32 reached
---
int32 current
```

สร้าง package interface ตามรูปแบบ build system ของ distro โดยต้องประกาศ dependency และสั่งสร้างโค้ดจาก interface ก่อนนำไปเรียกใช้

---

## 3) Parameter (ค่าตั้งค่าของ node)

Parameter คือค่าตั้งค่าเฉพาะ node เช่น `max_speed` หรือ `use_sim_time` **ไม่ใช่ช่องส่ง stream ข้อมูลระหว่างหลาย node**

```bash
ros2 param list /my_node
ros2 param get /my_node max_speed
ros2 param set /my_node max_speed 0.4
ros2 param dump /my_node
ros2 param load /my_node params.yaml
```

ตัวอย่างไฟล์ **YAML ของ ROS 2** (ต้องมีชั้น `ros__parameters:` และชื่อ node ต้องตรง):
```yaml
/my_node:
  ros__parameters:
    max_speed: 0.4
    use_sim_time: false
```

ใน Python (`rclpy`) ต้องประกาศก่อนอ่าน:
```python
self.declare_parameter('max_speed', 0.4)
max_speed = self.get_parameter('max_speed').value
```
*(API และข้อกำหนดชนิดค่าควรตรวจตาม distro ที่ใช้งาน)*

---

## 4) เทียบคำสั่ง ROS 1 vs ROS 2

| งาน | ROS 1 | ROS 2 |
| :--- | :--- | :--- |
| Topics | `rostopic` | `ros2 topic` |
| Services | `rosservice` | `ros2 service` |
| Actions | `actionlib` (แยก ecosystem) | `ros2 action` |
| Parameters | `rosparam` (global parameter server) | `ros2 param` (ผูกกับแต่ละ node) |

การย้ายระบบควรตรวจชื่อ interface, ชนิดข้อความ, QoS และแพ็กเกจที่รองรับควบคู่กันไปด้วย

---

## สรุปและทบทวน

| คำศัพท์ | ความหมายสั้น ๆ |
| :--- | :--- |
| **Request / Response** | คำขอและคำตอบของการเรียก Service |
| **Goal / Feedback / Result** | เป้าหมาย ความคืบหน้าระหว่างทาง และผลลัพธ์สุดท้ายของ Action |
| **Parameter** | ค่าตั้งค่าเฉพาะ node (ใน ROS 2 ต้องประกาศก่อนอ่าน) |

**คำถามทบทวน:**
1. การอ่านค่า sensor ต่อเนื่องควรใช้ interface ใด?
2. สั่งหุ่นยนต์เดินไปจุดหมายและต้องการดูความคืบหน้าระหว่างทาง ควรใช้แบบใด?
3. ทำไม parameter จึงไม่เหมาะใช้แทน topic?
