# 🌐 IT Department Landing Page (เว็บไซต์แผนกเทคโนโลยีสารสนเทศ) `v1.1.0`

เว็บไซต์ Landing Page สำหรับ **แผนกเทคโนโลยีสารสนเทศ (Information Technology Department)** ออกแบบและพัฒนาด้วย **HTML5 Semantic, Vanilla CSS3, และ JavaScript (ES6+)** ในโทนสีขาว-เขียวสว่าง ทันสมัย (Modern Emerald & Mint White Theme) สไตล์ Glassmorphism และ **Cyber Dark Mode** พร้อมระบบ Interactive อัจฉริยะครบครัน และรองรับการแสดงผลทุกขนาดหน้าจอ (Fully Responsive Design)

---

## ✨ คุณสมบัติเด่น (Key Features - Version 1.1.0)

- 🤖 **[NEW] IT AI Virtual Assistant (ผู้ช่วยไอทีอัตโนมัติ 24 ชม.)**: วิดเจ็ตแชตตอบคำถามปัญหาไอทียอดฮิต (ลืมรหัสผ่าน, VPN, Wi-Fi, ปริ้นเตอร์) พร้อม Quick Suggestion Chips และปุ่มส่งคำขอเปิด Ticket ทันที
- 🌓 **[NEW] Cyber Dark Mode / Light Mode**: สลับธีมมืด-สว่าง ถนอมสายตา ล้ำสมัยสไตล์ Cyberpunk IT พร้อมระบบจำค่าความชอบผ่าน `localStorage`
- 📊 **[NEW] Enterprise Live Health & Ping Monitor Modal**: ระบบมอนิเตอร์สถานะแม่ข่ายราย Node (ERP, Exchange, Wi-Fi Controller, VPN Gateway) แสดงค่า Latency (ms) สด, กราฟ Uptime 7 วัน และบันทึกประวัติการบำรุงรักษา
- 🖥️ **Live System Status & KPI Bar**: แถบแสดงสถานะระบบแม่ข่ายสด (Live Status Indicator 99.98%)
- 🛠️ **IT Services Showcase**: นำเสนอ 6 บริการหลักของแผนกไอที (Helpdesk, Network, Cybersecurity, Cloud, Development, License)
- 🚪 **Internal Portals Quick Access**: ทางลัดเข้าสู่ระบบงานภายใน 8 ระบบ (ERP, HRMS, E-Doc, Microsoft 365, VPN ฯลฯ) พร้อมแท็บกรองหมวดหมู่
- 🛡️ **Cybersecurity & IT Tips**: ศูนย์รวมความรู้ด้านความปลอดภัย การป้องกัน Phishing และเกจวัดระดับความปลอดภัย
- 🎫 **Interactive Helpdesk & Ticket Tracking**: แบบฟอร์มขอรับบริการ/แจ้งซ่อมออนไลน์ พร้อมระบบสุ่มสร้างหมายเลข Ticket ID และแท็บติดตามสถานะงานพร้อม Timeline
- 📢 **News & Maintenance**: ประกาศแจ้งตารางปิดปรับปรุงระบบ และข่าวเตือนภัยไซเบอร์
- ❓ **FAQ Accordion**: ถาม-ตอบข้อสงสัยปัญหาไอทียอดนิยม
- 🔍 **Quick Search Modal (Ctrl + K)**: ระบบค้นหาบริการและระบบงานด่วนแบบเรียลไทม์
- 📱 **Mobile-First Responsive**: ปรับการแสดงผลอัตโนมัติทุกอุปกรณ์ พร้อม Mobile Drawer Menu

---

## 🛠️ เทคโนโลยีที่ใช้ (Tech Stack)

- **HTML5**: โครงสร้าง Semantic Web & SEO
- **Vanilla CSS3**: CSS Variables, Glassmorphism, Cyber Dark Theme, Animations, CSS Grid & Flexbox
- **JavaScript (Vanilla ES6+)**: AI Chatbot Engine, Theme Switcher, Live Latency Simulation, DOM Manipulation, Local Storage
- **Google Fonts**: `Prompt` & `Inter`
- **Icon Library**: Font Awesome 6.5.1 CDN
- **Images**: Unsplash High Quality Tech Photos

---

## 📁 โครงสร้างโปรเจกต์ (Project Structure)

```text
├── .agents/
│   └── rules/
│       └── thai_language.md      # กฎและข้อกำหนดภาษาไทย
├── css/
│   └── style.css                 # สไตล์ชีตหลักและระบบดีไซน์ (Light & Dark Themes)
├── js/
│   └── main.js                   # สคริปต์การทำงาน, AI Chatbot, Health Monitor
├── index.html                    # หน้าเว็บหลัก
├── AGENTS.md                     # กฎการทำงานระดับ Workspace
└── README.md                     # เอกสารแนะนำโครงการ v1.1.0
```

---

## 🚀 วิธีการติดตั้งและรันใช้งาน (Getting Started)

1. Clone โปรเจกต์นี้ลงในเครื่องของคุณ:
```bash
git clone https://github.com/StarlightZipX/it-department-landing-page.git
cd it-department-landing-page
```

2. เปิดไฟล์ `index.html` บนเบราว์เซอร์ได้ทันที หรือรันผ่าน Local Web Server:
```bash
# รันด้วย Python
python -m http.server 8080
```

3. เข้าใช้งานผ่านเบราว์เซอร์ที่ `http://localhost:8080`
