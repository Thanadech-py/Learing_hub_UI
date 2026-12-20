---
id: tf-and-launch
title: "Workspace, Build, Launch, TF2 และ Bag"
subtitle: "วงจรพัฒนา ROS 2 ครบชุด: โครง workspace, เทียบ catkin vs colcon, ตัวอย่าง Launch file 3 แบบ, TF2 frame tree, ros2 bag, Checklist และ Glossary รวม"
tag: "Workspace & TF2"
level: Intermediate
estimatedTime: "อ่าน 16 นาที"
interactiveLab:
  defaultMode: 2d
  has3D: false
overview:
  - "รวมเครื่องมือพัฒนาที่ใช้ทุกวันในโปรเจกต์ ROS: การจัดการ workspace, build & source, เขียน launch file, จัดการ TF2 frame tree และบันทึก/เล่นซ้ำข้อมูลด้วย ros2 bag"
  - "ใส่ตัวอย่างเทียบ Launch XML ROS 1 / ROS 2 และ Python Launch พร้อมจุดพลาดที่เจอบ่อยและ Checklist ก่อนรันบนหุ่นยนต์จริง"
equations: []
keyConcepts:
  - title: "จุดที่เปลี่ยนใน Launch XML (ROS 1 → ROS 2)"
    content: "เปลี่ยน $(find pkg) เป็น $(find-pkg-share pkg), เปลี่ยน $(arg name) เป็น $(var name), เปลี่ยน attribute type เป็น exec และใช้ <param from='...yaml'/> แทน <rosparam command='load'/>"
  - title: "Build ผ่านแต่หาไฟล์ Launch ไม่เจอ"
    content: "ใน ROS 2 ต้องติดตั้งโฟลเดอร์ launch/ และ config/ ให้ package share หาเจอ เช่น ament_cmake ใช้ install(DIRECTORY launch config DESTINATION share/${PROJECT_NAME}) หรือ ament_python เพิ่มใน data_files ของ setup.py"
---

## เป้าหมายของบท
เห็นภาพรวมวงจรพัฒนา ROS 2 ตั้งแต่จัด workspace, build, เขียน launch file เปิดหลาย node พร้อมกัน, ตรวจสอบ TF2 frame tree ไปจนถึงการบันทึกข้อมูลทดสอบด้วย `ros2 bag`

---

## 1) Workspace และ Build (`catkin` vs `colcon`)

โครงสร้าง ROS 2 workspace ทั่วไป:
```text
ros2_ws/
├── src/       # source packages
├── build/     # ไฟล์ระหว่าง build
├── install/   # ผลติดตั้งและ setup script
└── log/       # log ของ colcon
```

- **ROS 1** มักใช้ `catkin` (`catkin_make` หรือ `catkin build`) และ `source devel/setup.bash`
- **ROS 2** ใช้ **`ament`** (`ament_cmake` / `ament_python`) เป็น build system ของ package และ **`colcon`** เป็นเครื่องมือ build workspace จากนั้น `source install/setup.bash`

```bash
# ROS 1
cd ~/catkin_ws
catkin_make
source devel/setup.bash
roscore                 # อีก terminal; roslaunch จะเปิด roscore ให้เอง
rosrun my_pkg minimal_publisher
roslaunch my_pkg talker.launch ns:=demo rate_hz:=2.0
```

```bash
# ROS 2
mkdir -p ~/ros2_ws/src
cd ~/ros2_ws
colcon build --packages-select my_pkg --symlink-install
source install/setup.bash
ros2 pkg list
ros2 run my_pkg minimal_publisher
ros2 launch my_pkg talker.launch.py ns:=demo rate_hz:=2.0
ros2 launch my_pkg talker.launch.xml ns:=demo rate_hz:=2.0
```

> *ข้อควรระวัง:* `--symlink-install` ช่วยงานพัฒนาบางชนิดโดยเชื่อมไฟล์แทนการคัดลอก (ผลกับภาษา/ไฟล์แต่ละแบบต่างกัน) และ `catkin_make` กับ `colcon build` ไม่ใช่คำสั่งแทนกันตรง ๆ ต้องปรับ package format, dependencies และ layout ให้ตรงรุ่น ROS

---

## 2) Launch Files: เทียบ ROS 1 XML, ROS 2 XML และ ROS 2 Python

Launch file ใช้เริ่มและตั้งค่า node หลายตัวจากไฟล์เดียว (executable, namespace, parameter, remapping)

### ROS 1 XML (`.launch`)
```xml
<launch>
  <arg name="ns" default="demo"/>
  <arg name="rate_hz" default="2.0"/>
  <group ns="$(arg ns)">
    <node pkg="my_pkg" type="minimal_publisher" name="talker" output="screen">
      <param name="rate_hz" value="$(arg rate_hz)"/>
      <remap from="topic" to="chatter"/>
    </node>
  </group>
</launch>
```
ROS 1 ใช้ `$(find pkg)` และ `$(arg name)`, attribute `<node type="...">` และโหลด YAML ด้วย `<rosparam file="..." command="load"/>`

### ROS 2 XML (`.launch.xml`)
```xml
<launch>
  <arg name="ns" default="demo"/>
  <arg name="rate_hz" default="2.0"/>
  <group>
    <push-ros-namespace namespace="$(var ns)"/>
    <node pkg="my_pkg" exec="minimal_publisher" name="talker" output="screen">
      <param name="rate_hz" value="$(var rate_hz)"/>
      <remap from="topic" to="chatter"/>
    </node>
  </group>
</launch>
```
ROS 2 เปลี่ยนเป็น `$(find-pkg-share pkg)`, `$(var name)`, attribute `exec` และใช้ `<param from="...yaml"/>` โหลดไฟล์ parameter

### ROS 2 Python Launch (`.launch.py`)
```python
from launch import LaunchDescription
from launch.actions import DeclareLaunchArgument, GroupAction
from launch.substitutions import LaunchConfiguration, PathJoinSubstitution
from launch_ros.actions import Node, PushRosNamespace
from launch_ros.substitutions import FindPackageShare

def generate_launch_description():
    ns = DeclareLaunchArgument("ns", default_value="demo")
    rate = DeclareLaunchArgument("rate_hz", default_value="2.0")
    params = PathJoinSubstitution([
        FindPackageShare("my_pkg"), "config", "params.yaml"])
    return LaunchDescription([
        ns, rate,
        GroupAction([
            PushRosNamespace(LaunchConfiguration("ns")),
            Node(package="my_pkg", executable="minimal_publisher",
                 name="talker", output="screen",
                 parameters=[params, {"rate_hz": LaunchConfiguration("rate_hz")}],
                 remappings=[("topic", "chatter")]),
        ]),
    ])
```

**สำคัญมาก (ถ้า build ผ่านแต่ `ros2 launch` หาไฟล์ไม่เจอ):** ต้อง install โฟลเดอร์ `launch/` และ `config/` ให้ package share หาเจอ
- **`ament_cmake`:** เพิ่ม `install(DIRECTORY launch config DESTINATION share/${PROJECT_NAME})` ใน `CMakeLists.txt`
- **`ament_python`:** เพิ่มไฟล์ใน `data_files` ของ `setup.py`

---

## 3) TF2 และ Frame Tree

TF2 เก็บความสัมพันธ์การแปลงพิกัดระหว่าง frame ตามเวลา เช่น:
```text
map → odom → base_link → laser
```

- **`map`** — มักเป็นพิกัดโลกที่อ้างอิงการ localization
- **`odom`** — เคลื่อนต่อเนื่องแต่มีโอกาส drift ได้
- **`base_link`** — ติดกับตัวหุ่นยนต์
- **`laser`** — ติดกับเซนเซอร์ LiDAR

ข้อควรระวัง:
- ลูกศรแปลว่า frame ปลายทางมี transform เชื่อมกับ parent ตาม convention ของระบบ **ไม่ใช่ทิศทางการไหลของข้อมูล**
- frame ID, timestamp, ความสัมพันธ์ parent-child และความถี่ต้องถูกต้อง
- ห้ามสร้าง parent ของ frame เดียวกันซ้ำจากหลายแหล่งโดยไม่ออกแบบ เพราะทำให้ tree ขัดแย้ง/ผลลัพธ์ไม่แน่นอนได้
- หากหา transform ไม่เจอ ให้ตรวจ: **ชื่อ frame**, **timestamp**, **clock (`use_sim_time`)**, และ **เส้นทาง parent ใน tree**

---

## 4) `ros2 bag`: บันทึกและเล่นซ้ำ

```bash
ros2 bag record /scan /odom -o test_run
ros2 bag info test_run
ros2 bag play test_run
```

- บันทึกเฉพาะ topic ที่จำเป็นเพื่อควบคุมขนาดไฟล์
- ระวังข้อมูลขนาดใหญ่ (เช่น ภาพกล้อง), พื้นที่ดิสก์, ความเป็นส่วนตัว และ QoS ที่อาจทำให้ recorder รับข้อมูลไม่ครบตามคาด
- การเล่นซ้ำไม่รับประกันว่าจะเหมือนหุ่นยนต์จริงทุกด้าน โดยเฉพาะเวลาจำลอง, ฮาร์ดแวร์ และ node ที่ไม่ deterministic

---

## 5) Checklist ก่อนรันบนหุ่นยนต์
1. `source` ROS distro และ workspace ที่ถูกต้อง
2. ตรวจ `ros2 node list`, `ros2 topic list -t` และ `ros2 topic info --verbose`
3. ตรวจ QoS, namespace, `ROS_DOMAIN_ID` และ network interface
4. ตรวจ TF tree และ timestamp
5. ทดสอบใน simulation/พื้นที่ปลอดภัย พร้อมยืนยันกลไกหยุดและข้อจำกัดความเร็ว
6. บันทึก bag ให้มีข้อมูลเพียงพอสำหรับวิเคราะห์ปัญหา

---

## Glossary รวม (ครบทั้ง 5 บท)

| คำศัพท์ | ความหมายสั้น ๆ |
| :--- | :--- |
| **Workspace** | โฟลเดอร์รวมสำหรับพัฒนาและ build โปรเจกต์ ROS |
| **Package** | หน่วยแจกจ่าย/build โค้ดและ metadata |
| **`colcon`** | เครื่องมือ build workspace ของ ROS 2 |
| **Launch** | ไฟล์อธิบายการเริ่มและตั้งค่าหลาย node พร้อมกัน |
| **TF / TF2** | ระบบเก็บความสัมพันธ์การแปลงพิกัดระหว่าง frame ตามเวลา |
| **Frame** | ระบบพิกัดที่มีชื่อ เช่น `map`, `odom`, `base_link`, `laser` |
| **Bag** | ชุดข้อมูล topic ที่บันทึกไว้เพื่อนำกลับมาตรวจสอบหรือเล่นซ้ำ |
| **ROS Master / DDS / RMW** | กลไกค้นพบและเชื่อม node (ROS 1 Master vs ROS 2 DDS ผ่านชั้น RMW) |
| **QoS** | กติกาคุณภาพการสื่อสาร (Reliability, Durability, History/Depth) |

**คำถามทบทวน:**
1. ทำไมต้องรัน `source install/setup.bash` หลัง `colcon build`?
2. ในเส้น `map → odom → base_link → laser` frame ใดติดกับตัวหุ่นยนต์?
3. `ros2 bag` มีประโยชน์อย่างไร และมีข้อจำกัดสำคัญอะไรบ้าง?
