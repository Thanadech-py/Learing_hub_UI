/**
 * Com-Prog Topic: ROS 1 & ROS 2 (Self-Contained 5-Chapter Hub)
 * Content is served directly from Markdown files under `src/database/content/com-prog/ros*`
 * with zero external documentation links required.
 */
const rosData = {
  id: 'ros',
  title: 'ROS 1 & ROS 2',
  subtitle:
    'จาก roscore สู่ DDS: ชุดบทเรียน 5 บทแบบจบในเว็บเอง ตั้งแต่สถาปัตยกรรม, Pub/Sub (Python/C++), QoS, Services/Actions ไปจนถึง Workspace, Launch, TF2 และ Bag',
  tag: 'ROS 1 & ROS 2',
  level: 'Beginner',
  estimatedTime: '5 บทเรียน + แผนภาพ SVG (บทที่ 1)',
  interactiveLab: {
    defaultMode: '2d',
    has3D: false,
  },
  subPages: [
    {
      id: 'foundations',
      title: 'ROS 1, ROS 2 และสถาปัตยกรรม',
      tag: 'Architecture & DDS',
      subtitle:
        'แนวคิดพื้นฐาน ROS, roscore vs DDS/RMW, ตารางเปรียบเทียบ, สถานะ Noetic EOL และ ros1_bridge พร้อมแผนภาพ SVG โต้ตอบ',
    },
    {
      id: 'nodes-and-topics',
      title: 'Nodes, Topics และ Messages',
      tag: 'Pub/Sub & Code',
      subtitle:
        'โครงสร้าง Pub/Sub, คำสั่ง CLI, เทียบโค้ด Python (rospy vs rclpy) และ C++ (roscpp vs rclcpp) พร้อมข้อควรระวัง',
    },
    {
      id: 'qos',
      title: 'Quality of Service (QoS)',
      tag: 'QoS Profiles',
      subtitle:
        'Reliability, Durability, History/Depth และตาราง Compatibility ระหว่าง Publisher กับ Subscription',
    },
    {
      id: 'services-and-actions',
      title: 'Services, Actions และ Parameters',
      tag: 'Interfaces & Params',
      subtitle:
        'เลือกใช้ Topic / Service / Action, โครงสร้างไฟล์ .srv และ .action พร้อมจัดการ Parameter ด้วย CLI และ YAML',
    },
    {
      id: 'tf-and-launch',
      title: 'Workspace, Launch, TF2 และ Bag',
      tag: 'Workspace & TF2',
      subtitle:
        'เทียบ catkin vs colcon, ตัวอย่าง Launch file 3 แบบ, TF2 frame tree, ros2 bag, Checklist และ Glossary รวม',
    },
  ],
};

export default rosData;
