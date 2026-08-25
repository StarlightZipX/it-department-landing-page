# 🌐 IT Department Landing Page (เว็บไซต์แผนกเทคโนโลยีสารสนเทศ) `v1.0.1`

เว็บไซต์ Landing Page สำหรับ **แผนกเทคโนโลยีสารสนเทศ (Information Technology Department)** ออกแบบและพัฒนาด้วย **HTML5 Semantic, Vanilla CSS3, และ JavaScript (ES6+)** ในโทนสีขาว-เขียวสว่าง ทันสมัย (Modern Emerald & Mint White Theme) สไตล์ Glassmorphism พร้อมระบบ Interactive ครบครัน และรองรับการแสดงผลทุกขนาดหน้าจอ (Fully Responsive Design)

---

## ✨ คุณสมบัติเด่น (Key Features)

- 🖥️ **Live System Status & KPI Bar**: แถบแสดงสถานะระบบแม่ข่ายสด (Live Status Indicator) พร้อมตัวเลขสถิติความพร้อมใช้งาน (Uptime 99.98%)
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
- **Vanilla CSS3**: CSS Variables, Glassmorphism, Animations, CSS Grid & Flexbox
- **JavaScript (Vanilla ES6+)**: DOM Manipulation, State Management, Local Storage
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
│   └── style.css                 # สไตล์ชีตหลักและระบบดีไซน์
├── js/
│   └── main.js                   # สคริปต์การทำงานและ Interactive
├── index.html                    # หน้าเว็บหลัก
├── AGENTS.md                     # กฎการทำงานระดับ Workspace
└── README.md                     # เอกสารแนะนำโครงการ
```

---

## 🚀 วิธีการติดตั้งและรันใช้งาน (Getting Started)

1. Clone โปรเจกต์นี้ลงในเครื่องของคุณ:
```bash
git clone <YOUR-GITHUB-REPO-URL>
cd "landing page"
```

2. เปิดไฟล์ `index.html` บนเบราว์เซอร์ได้ทันที หรือรันผ่าน Local Web Server:
```bash
# รันด้วย Python
python -m http.server 8080

# หรือรันด้วย Node.js (npx serve)
npx serve .
```

3. เข้าใช้งานผ่านเบราว์เซอร์ที่ `http://localhost:8080`
