---
id: nodes-and-topics
title: "Nodes, Topics และ Messages: Pub/Sub"
subtitle: "เข้าใจ node, topic, namespace และ message มาตรฐาน พร้อมคำสั่ง CLI และตัวอย่างเทียบโค้ด Python (rospy vs rclpy) และ C++ (roscpp vs rclcpp)"
tag: "Pub/Sub & Code"
level: Beginner
estimatedTime: "อ่าน 18 นาที"
interactiveLab:
  defaultMode: 2d
  has3D: false
overview:
  - "รูปแบบ Publish/Subscribe เป็นหัวใจของข้อมูลไหลต่อเนื่องในระบบหุ่นยนต์ เช่น ค่า LiDAR, odometry และคำสั่งความเร็ว"
  - "บทนี้ครอบคลุมแนวคิด node/topic/namespace, คำสั่งตรวจระบบด้วย CLI, และตัวอย่างโค้ดคู่เทียบ ROS 1 กับ ROS 2 ทั้งภาษา Python และ C++"
equations: []
keyConcepts:
  - title: "เทียบ API หลัก: rospy vs rclpy"
    content: "ROS 1 ใช้ rospy.init_node, rospy.Publisher, rospy.Subscriber, rospy.loginfo และ rospy.Rate/spin; ส่วน ROS 2 ใช้ rclpy.init, คลาสสืบทอด Node, create_publisher, create_subscription, get_logger().info และ timer คู่กับ rclpy.spin"
  - title: "เทียบ API หลัก: roscpp vs rclcpp"
    content: "ROS 1 ใช้ ros::NodeHandle, advertise<T>, ROS_INFO และ header <std_msgs/String.h>; ส่วน ROS 2 ใช้คลาสสืบทอด rclcpp::Node, create_publisher<T>, RCLCPP_INFO และ header std_msgs/msg/string.hpp"
---

## เป้าหมายของบท
เข้าใจ **node**, **topic**, **namespace** และ **message type** พร้อมตรวจและทดลองสื่อสารด้วย CLI และตัวอย่างโค้ดเทียบ ROS 1 กับ ROS 2 ทั้ง **Python** และ **C++**

---

## 1) สร้างภาพในหัว
1. **Node** คือหน่วยโปรแกรมที่ทำงานหนึ่งอย่างหรือหลายอย่าง เช่น `lidar_driver`
2. **Topic** คือชื่อช่องข้อมูล เช่น `/scan`; publisher ส่งข้อมูลและ subscriber รับข้อมูลได้หลายตัว
3. **Message** คือโครงสร้างข้อมูลที่กำหนดชนิดไว้ เช่น `sensor_msgs/msg/LaserScan`
4. **Namespace** ช่วยจัดชื่อไม่ให้ชนกัน เช่น `/robot1/scan` กับ `/robot2/scan`

ตัวอย่างชนิดข้อความที่พบบ่อย:
- **`LaserScan`** — มักแทนระยะที่สแกนตามมุม
- **`Odometry`** — แทนการประมาณ pose/velocity พร้อมกรอบพิกัด
- **`Twist`** — แทนความเร็วเชิงเส้น/เชิงมุมที่สั่งหรือรายงาน

ทั้งสามชนิดมีความหมายและ field เฉพาะ ควรตรวจชนิดข้อความก่อนเชื่อม node เสมอ

---

## 2) ตรวจระบบด้วย CLI

```bash
# ROS 2 (ไม่ต้องเริ่ม Master ก่อน)
ros2 node list
ros2 node info /talker
ros2 topic list -t
ros2 topic info /scan --verbose
ros2 topic echo /scan
ros2 topic hz /scan
ros2 topic type /cmd_vel
ros2 run <package_name> <executable_name>
```

| งาน | ROS 1 | ROS 2 |
| :--- | :--- | :--- |
| ดูรายชื่อ node | `rosnode list` | `ros2 node list` |
| ดูรายชื่อ/ข้อมูล/ชนิด topic | `rostopic list` / `echo` / `type` | `ros2 topic list -t` / `echo` / `type` |
| รัน node เดี่ยว | `rosrun <pkg> <node>` | `ros2 run <package_name> <executable_name>` |
| เปิด Master | `roscore` | ไม่ต้องมีคำสั่งเริ่ม Master |

---

## 3) ตัวอย่าง Python Node: ROS 1 (`rospy`) vs ROS 2 (`rclpy`)

### ROS 1 — `rospy` publisher
```python
#!/usr/bin/env python3
import rospy
from std_msgs.msg import String

def main():
    rospy.init_node("minimal_publisher")
    pub = rospy.Publisher("topic", String, queue_size=10)
    rate = rospy.Rate(2)
    count = 0
    while not rospy.is_shutdown():
        msg = String(data=f"Hello World: {count}")
        pub.publish(msg)
        rospy.loginfo("Publishing: %s", msg.data)
        count += 1
        rate.sleep()

if __name__ == "__main__":
    main()
```
ไฟล์ต้อง executable และลงทะเบียนด้วย `catkin_install_python(PROGRAMS scripts/talker.py DESTINATION ${CATKIN_PACKAGE_BIN_DESTINATION})` ใน `CMakeLists.txt`

### ROS 2 — `rclpy` publisher
```python
import rclpy
from rclpy.node import Node
from std_msgs.msg import String

class MinimalPublisher(Node):
    def __init__(self):
        super().__init__("minimal_publisher")
        self.pub = self.create_publisher(String, "topic", 10)
        self.timer = self.create_timer(0.5, self.publish_once)
        self.count = 0

    def publish_once(self):
        msg = String()
        msg.data = f"Hello World: {self.count}"
        self.pub.publish(msg)
        self.get_logger().info(f'Publishing: "{msg.data}"')
        self.count += 1

def main(args=None):
    rclpy.init(args=args)
    node = MinimalPublisher()
    try:
        rclpy.spin(node)
    except KeyboardInterrupt:
        pass
    finally:
        node.destroy_node()
        rclpy.try_shutdown()

if __name__ == "__main__":
    main()
```

**อธิบายทีละส่วน:**
- `Node` เป็นคลาสฐานของ node
- `create_publisher(String, "topic", 10)` ระบุชนิดข้อความ, ชื่อ topic และ QoS queue depth
- `create_timer(0.5, self.publish_once)` เรียก callback ทุก 0.5 วินาที (2 Hz)
- `rclpy.spin(node)` รอประมวลผล callback; ปิดด้วย `destroy_node()` และ `try_shutdown()` เมื่อจบ
- สำหรับ `ament_python` ให้เพิ่ม entry point ใน `setup.py` ใต้ `console_scripts`: `"minimal_publisher = my_pkg.talker:main"`
- ฝั่งผู้รับใช้ `create_subscription(String, 'topic', callback, 10)` โดย `callback` รับ `msg` แล้วอ่าน `msg.data`

---

## 4) ตัวอย่าง C++ Node: ROS 1 (`roscpp`) vs ROS 2 (`rclcpp`)

### ROS 1 — `roscpp` publisher
```cpp
#include <ros/ros.h>
#include <std_msgs/String.h>
#include <string>

int main(int argc, char** argv) {
  ros::init(argc, argv, "minimal_publisher");
  ros::NodeHandle nh;
  auto pub = nh.advertise<std_msgs::String>("topic", 10);
  ros::Rate rate(2);
  int count = 0;
  while (ros::ok()) {
    std_msgs::String msg;
    msg.data = "Hello World: " + std::to_string(count++);
    pub.publish(msg);
    ROS_INFO("Publishing: %s", msg.data.c_str());
    ros::spinOnce();
    rate.sleep();
  }
}
```

### ROS 2 — `rclcpp` publisher
```cpp
#include <chrono>
#include <memory>
#include <string>
#include "rclcpp/rclcpp.hpp"
#include "std_msgs/msg/string.hpp"
using namespace std::chrono_literals;

class MinimalPublisher : public rclcpp::Node {
public:
  MinimalPublisher() : Node("minimal_publisher"), count_(0) {
    pub_ = create_publisher<std_msgs::msg::String>("topic", 10);
    timer_ = create_wall_timer(500ms, [this]() {
      std_msgs::msg::String msg;
      msg.data = "Hello World: " + std::to_string(count_++);
      pub_->publish(msg);
      RCLCPP_INFO(get_logger(), "Publishing: %s", msg.data.c_str());
    });
  }
private:
  rclcpp::Publisher<std_msgs::msg::String>::SharedPtr pub_;
  rclcpp::TimerBase::SharedPtr timer_;
  int count_;
};

int main(int argc, char** argv) {
  rclcpp::init(argc, argv);
  rclcpp::spin(std::make_shared<MinimalPublisher>());
  rclcpp::shutdown();
  return 0;
}
```

**สรุปจุดที่เปลี่ยน ROS 1 → ROS 2 (Python & C++):**
- **Message header (C++):** `<std_msgs/String.h>` → `"std_msgs/msg/string.hpp"`
- **Logging:** `rospy.loginfo` / `ROS_INFO` → `get_logger().info(...)` / `RCLCPP_INFO(get_logger(), ...)`
- **Parameter:** ROS 1 ใช้ `rospy.get_param("~name", default)`; ROS 2 ปกติประกาศด้วย `declare_parameter` แล้วอ่านผ่าน `get_parameter(...).value`

---

## 5) ข้อควรระวัง
- ชื่อ topic และ message type ต้องตรงกัน; ชื่อเดียวแต่ชนิดต่างกันสื่อสารไม่ได้
- namespace แบบ relative (`topic`) จะต่อกับ namespace ของ node; ชื่อที่ขึ้นต้น `/` เป็น absolute และข้าม namespace ปัจจุบัน
- เลข `10` ในตัวอย่างคือ depth ของคิวใน QoS profile แบบย่อ ไม่ได้แปลว่าทุกข้อมูลจะถูกเก็บถาวร 10 รายการ
- topic เหมาะกับ stream ต่อเนื่อง; คำสั่งที่ต้องรอคำตอบหรือมี progress ควรใช้ service หรือ action

---

## สรุปและทบทวน

| คำศัพท์ | ความหมายสั้น ๆ |
| :--- | :--- |
| **Publisher / Subscriber** | ผู้ส่ง / ผู้รับข้อมูลผ่าน topic |
| **Message** | โครงสร้างข้อมูลที่กำหนดชนิดชัดเจน |
| **Namespace** | ขอบเขตการตั้งชื่อเพื่อแยก node/topic ไม่ให้ชนกัน |
| **Callback** | ฟังก์ชันที่ถูกเรียกอัตโนมัติเมื่อมี timer หรือข้อมูลเข้ามา |

**คำถามทบทวน:**
1. topic ต่างจาก node อย่างไร?
2. `LaserScan` เหมาะกับข้อมูลประเภทใด?
3. ถ้า `/scan` มี publisher อยู่ แต่ subscriber ไม่เห็นข้อมูล ควรตรวจอะไรบ้าง?
