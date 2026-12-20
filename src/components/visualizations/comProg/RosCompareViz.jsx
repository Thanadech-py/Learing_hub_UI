import { useState } from 'react';
import './RosCompareViz.css';

const PIPELINE_ITEMS = [
  {
    id: 'lidar',
    title: 'LiDAR Node (Sensor)',
    badge: 'Node',
    desc: 'อ่านข้อมูลจากเซนเซอร์ LiDAR แล้วส่งออก (publish) เป็นข้อความ LaserScan อย่างต่อเนื่อง',
  },
  {
    id: 'scan',
    title: '/scan',
    badge: 'Topic · sensor_msgs/LaserScan',
    desc: 'ช่องสตรีมข้อมูลระยะทางรอบตัวหุ่นยนต์ ผู้ส่งไม่ต้องรู้ว่ามีกี่โหนดมารับข้อมูลนี้',
  },
  {
    id: 'localization',
    title: 'Localization Node',
    badge: 'Processing Node',
    desc: 'รับข้อมูลจาก /scan มาคำนวณตำแหน่งและทิศทางของหุ่นยนต์ แล้วส่งผลลัพธ์ออกทาง /odom',
  },
  {
    id: 'odom',
    title: '/odom',
    badge: 'Topic · Odometry',
    desc: 'ช่องส่งตำแหน่งและทิศทางที่ประมาณได้ให้ระบบนำทางหรือแสดงผลนำไปใช้งานต่อ',
  },
  {
    id: 'controller',
    title: 'Controller Node',
    badge: 'Node · /cmd_vel',
    desc: 'รับคำสั่งความเร็วผ่าน topic /cmd_vel เพื่อนำไปสั่งขับมอเตอร์ของหุ่นยนต์',
  },
];

export default function RosCompareViz() {
  const [tab, setTab] = useState('pipeline');
  const [selectedId, setSelectedId] = useState('scan');
  const selected = PIPELINE_ITEMS.find((x) => x.id === selectedId) || PIPELINE_ITEMS[1];

  return (
    <div className="ros-viz">
      <div className="ros-viz__tabs" role="tablist" aria-label="แผนภาพเปรียบเทียบ ROS">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'pipeline'}
          className={`ros-viz__tab ${tab === 'pipeline' ? 'ros-viz__tab--active' : ''}`}
          onClick={() => setTab('pipeline')}
        >
          การไหลข้อมูล (Node &amp; Topic)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'arch'}
          className={`ros-viz__tab ${tab === 'arch' ? 'ros-viz__tab--active' : ''}`}
          onClick={() => setTab('arch')}
        >
          เทียบสถาปัตยกรรม (roscore vs DDS)
        </button>
      </div>

      {tab === 'pipeline' ? (
        <div className="ros-viz__panel">
          <p className="ros-viz__hint">คลิกที่กล่องหรือวงรีในแผนภาพเพื่อดูหน้าที่ของแต่ละส่วน</p>
          <div className="ros-viz__svg-wrap">
            <svg viewBox="0 0 760 190" className="ros-viz__svg" role="img" aria-label="แผนภาพ sensor ส่งข้อมูลผ่าน topic ไปยัง processing node และ controller">
              <defs>
                <marker id="ros-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8" />
                </marker>
              </defs>

              {/* Arrows */}
              <line x1="138" y1="86" x2="174" y2="86" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#ros-arrow)" />
              <line x1="292" y1="86" x2="328" y2="86" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#ros-arrow)" />
              <line x1="468" y1="86" x2="504" y2="86" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#ros-arrow)" />
              <line x1="600" y1="86" x2="626" y2="86" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#ros-arrow)" />

              {/* /cmd_vel secondary input */}
              <line x1="686" y1="142" x2="686" y2="118" stroke="#fb923c" strokeWidth="2" markerEnd="url(#ros-arrow)" />
              <text x="686" y="160" textAnchor="middle" className="ros-viz__sub">/cmd_vel (คำสั่งความเร็ว)</text>

              {/* LiDAR Node */}
              <g className={`ros-viz__clickable ${selectedId === 'lidar' ? 'is-selected' : ''}`} onClick={() => setSelectedId('lidar')}>
                <rect x="14" y="54" width="124" height="64" rx="10" className="ros-viz__node" />
                <text x="76" y="81" textAnchor="middle" className="ros-viz__label">LiDAR Node</text>
                <text x="76" y="100" textAnchor="middle" className="ros-viz__sub">Sensor</text>
              </g>

              {/* /scan Topic */}
              <g className={`ros-viz__clickable ${selectedId === 'scan' ? 'is-selected' : ''}`} onClick={() => setSelectedId('scan')}>
                <rect x="176" y="60" width="116" height="52" rx="26" className="ros-viz__topic" />
                <text x="234" y="83" textAnchor="middle" className="ros-viz__label ros-viz__label--topic">/scan</text>
                <text x="234" y="100" textAnchor="middle" className="ros-viz__sub">LaserScan</text>
              </g>

              {/* Localization Node */}
              <g className={`ros-viz__clickable ${selectedId === 'localization' ? 'is-selected' : ''}`} onClick={() => setSelectedId('localization')}>
                <rect x="330" y="54" width="138" height="64" rx="10" className="ros-viz__node" />
                <text x="399" y="81" textAnchor="middle" className="ros-viz__label">Localization</text>
                <text x="399" y="100" textAnchor="middle" className="ros-viz__sub">Processing Node</text>
              </g>

              {/* /odom Topic */}
              <g className={`ros-viz__clickable ${selectedId === 'odom' ? 'is-selected' : ''}`} onClick={() => setSelectedId('odom')}>
                <rect x="506" y="60" width="94" height="52" rx="26" className="ros-viz__topic" />
                <text x="553" y="83" textAnchor="middle" className="ros-viz__label ros-viz__label--topic">/odom</text>
                <text x="553" y="100" textAnchor="middle" className="ros-viz__sub">Topic</text>
              </g>

              {/* Controller Node */}
              <g className={`ros-viz__clickable ${selectedId === 'controller' ? 'is-selected' : ''}`} onClick={() => setSelectedId('controller')}>
                <rect x="628" y="54" width="118" height="64" rx="10" className="ros-viz__node ros-viz__node--ctrl" />
                <text x="687" y="81" textAnchor="middle" className="ros-viz__label">Controller</text>
                <text x="687" y="100" textAnchor="middle" className="ros-viz__sub">รับ /cmd_vel</text>
              </g>
            </svg>
          </div>

          <div className="ros-viz__detail">
            <div className="ros-viz__detail-top">
              <strong>{selected.title}</strong>
              <span className="ros-viz__badge">{selected.badge}</span>
            </div>
            <p>{selected.desc}</p>
          </div>
        </div>
      ) : (
        <div className="ros-viz__arch-grid">
          <div className="ros-viz__card">
            <div className="ros-viz__card-head">
              <h4>ROS 1: มี Master กลาง</h4>
              <span className="ros-viz__pill ros-viz__pill--warn">Noetic EOL · 31 พ.ค. 2025</span>
            </div>
            <svg viewBox="0 0 320 180" className="ros-viz__svg" role="img" aria-label="สถาปัตยกรรม ROS 1 ใช้ roscore เป็นจุดศูนย์กลาง">
              <line x1="160" y1="68" x2="72" y2="128" stroke="#94a3b8" strokeDasharray="4 4" strokeWidth="1.6" />
              <line x1="160" y1="68" x2="248" y2="128" stroke="#94a3b8" strokeDasharray="4 4" strokeWidth="1.6" />
              <line x1="116" y1="146" x2="204" y2="146" stroke="#fb923c" strokeWidth="2.2" />
              <text x="160" y="164" textAnchor="middle" className="ros-viz__sub">TCPROS / UDPROS</text>

              <rect x="92" y="18" width="136" height="50" rx="8" className="ros-viz__master" />
              <text x="160" y="40" textAnchor="middle" className="ros-viz__label">ROS Master</text>
              <text x="160" y="57" textAnchor="middle" className="ros-viz__sub">roscore</text>

              <rect x="26" y="126" width="90" height="40" rx="8" className="ros-viz__node" />
              <text x="71" y="150" textAnchor="middle" className="ros-viz__label">Node A</text>

              <rect x="204" y="126" width="90" height="40" rx="8" className="ros-viz__node" />
              <text x="249" y="150" textAnchor="middle" className="ros-viz__label">Node B</text>
            </svg>
            <p className="ros-viz__card-note">
              โหนดต้องลงทะเบียนและค้นพบกันผ่าน <code>roscore</code> ใช้ <code>catkin</code> และ <code>roscpp/rospy</code>
            </p>
          </div>

          <div className="ros-viz__card">
            <div className="ros-viz__card-head">
              <h4>ROS 2: กระจายศูนย์ด้วย DDS</h4>
              <span className="ros-viz__pill ros-viz__pill--ok">Humble (LTS)</span>
            </div>
            <svg viewBox="0 0 320 180" className="ros-viz__svg" role="img" aria-label="สถาปัตยกรรม ROS 2 ใช้ DDS ไม่ต้องมี Master กลาง">
              <rect x="26" y="92" width="268" height="40" rx="20" className="ros-viz__dds" />
              <text x="160" y="116" textAnchor="middle" className="ros-viz__label ros-viz__label--dds">DDS / RTPS + QoS Profiles</text>

              <line x1="72" y1="62" x2="72" y2="92" stroke="#34d399" strokeWidth="2" />
              <line x1="160" y1="62" x2="160" y2="92" stroke="#34d399" strokeWidth="2" />
              <line x1="248" y1="62" x2="248" y2="92" stroke="#34d399" strokeWidth="2" />

              <rect x="30" y="22" width="84" height="40" rx="8" className="ros-viz__node" />
              <text x="72" y="46" textAnchor="middle" className="ros-viz__label">Node A</text>

              <rect x="118" y="22" width="84" height="40" rx="8" className="ros-viz__node" />
              <text x="160" y="46" textAnchor="middle" className="ros-viz__label">Node B</text>

              <rect x="206" y="22" width="84" height="40" rx="8" className="ros-viz__node" />
              <text x="248" y="46" textAnchor="middle" className="ros-viz__label">Node C</text>

              <text x="160" y="158" textAnchor="middle" className="ros-viz__sub">ไม่ต้องมี Master กลาง · Discovery อัตโนมัติ</text>
            </svg>
            <p className="ros-viz__card-note">
              ปรับ <code>reliability</code> / <code>durability</code> / <code>history</code> ผ่าน QoS ได้ ใช้ <code>colcon</code> และ <code>rclcpp/rclpy</code>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
