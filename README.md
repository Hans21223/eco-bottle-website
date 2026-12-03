# Smart Eco-Bottle Bin — Bang Khian Community (VRU 2569 / 2026)

> **การพัฒนาระบบตู้รับขวดอัจฉริยะ เพื่อส่งเสริมการคัดแยกขยะในชุมชนบางเคียน**
> *Development of a Smart Eco-Bottle Bin System to Promote Waste Sorting in Bang Khian Community*
> *バンキエン地域におけるゴミ分別促進のためのスマートエコボトル回収機システムの開発*

[![Live Website](https://img.shields.io/badge/Live_Demo-GitHub_Pages-0B4F3A?style=for-the-badge&logo=githubpages&logoColor=white)](https://hans21223.github.io/eco-bottle-website/)
[![Languages](https://img.shields.io/badge/Trilingual-ไทย_%7C_EN_%7C_日本語-10B981?style=for-the-badge)](https://hans21223.github.io/eco-bottle-website/)
[![Stack](https://img.shields.io/badge/React_19_+_Vite_8_+_Tailwind_4-0F172A?style=for-the-badge)](https://hans21223.github.io/eco-bottle-website/)

**Live Showcase:** [https://hans21223.github.io/eco-bottle-website/](https://hans21223.github.io/eco-bottle-website/)

---

## Academic Project Overview

This interactive trilingual (**Thai / English / Japanese**) web showcase presents the complete 83-page Computer Science senior project report from the **Department of Computer Science, Faculty of Science and Technology, Valaya Alongkorn Rajabhat University under the Royal Patronage (Academic Year B.E. 2569 / 2026)**, developed for **Bang Khian Community Soi 9, Bang Krasan Subdistrict, Bang Pa-in District, Phra Nakhon Si Ayutthaya Province**.

### Key Impact Highlights
- **Gamified Recycling Rule:** `1 PET Bottle = 2 Points` • `100 Points = 5 THB QR Discount Coupon` redeemable at local partner shops.
- **Dual-ESP32 IoT Architecture:** ESP32-S3 Main Board (`ILI9341` TFT LCD, `4×3` Keypad, IR optical sensor, anti-cheat PWM Servo gate) paired via wireless `ESP-NOW` with a dedicated ESP32 Audio Board (`SPIFFS` MP3 prompts + `MAX98357A` I2S DAC).
- **Zero-Download Community UX:** Full resident & partner-shop workflow via **LINE Official Account (LINE OA)**, **LINE LIFF QR Scanner**, and **Google Apps Script + Google Sheets** serverless backend.
- **Smart Capacity Monitoring:** `150-bottle` capacity tracking with automated **LINE Notify** full/reset alerts and RBAC **Admin / Moderator Dashboard** with PDF/CSV reporting.
- **Real-World Validation:** Field study with **33 community participants** (30 residents + 3 partner shops), awarded **33,000 THB** in total development grant & pitch prizes, and featured on **Amarin TV 34 HD**.

### Research & Development Team
| Student ID | Name (TH) | Name (EN) |
| :--- | :--- | :--- |
| `67122420007` | นายธนัญกฤดิ ไชยชนะ | Thanankrid Chaichana |
| `67122420009` | นายภัทรชัย อ่วมพันธ์ | Phattharachai Ouampan |
| `67122420015` | นายกานต์ ไชยวิเศษสกุล | Kan Chaiwisetsakul |

---

## Interactive Website Features

1. **Dark Mode (Deep Botanical Night) & Display Settings Drawer**: 1-click Navbar Light/Dark toggle plus a trilingual slide-over Settings Drawer with `Light` / `Dark` / `System` theme modes (zero-FOUC persistence), 3 accent palettes (`Eco Emerald`, `Botanical Teal`, `Solar Amber`), 4 font size scales (`S` / `M` / `L` / `XL` with live preview), High Contrast mode, Reduce Motion, top Reading Progress Bar, 1-click **Classroom Projector Preset**, and bi-directional Global Sound Effects mute/unmute sync.
2. **Instant Trilingual Switcher (`ไทย` / `EN` / `日本語`)**: Dynamically translates all chapters, diagrams, interactive tools, settings, search results, and `<html lang>` (`th` / `en` / `ja`) with shareable `?lang=` URL sync.
3. **Global Trilingual Search (`Ctrl+K` / `Cmd+K`)**: Instant simultaneous search across Thai, English, and Japanese headings, glossary terms, GPIO pins, UML Use Cases (`UC01`–`UC09`), database tables, and code snippets.
4. **In-Class Presentation Mode**: 9-slide floating classroom HUD with keyboard (`←` / `→`) stepping and collapsible trilingual presenter talking points.
5. **Complete Interactive Chapters 1–3**:
   - **Chapter 1:** Waste statistics, 4 objectives, 3-role Scope Explorer, 10-month interactive Gantt chart (Table 1.4.1), outcomes, and searchable 7-term Glossary.
   - **Chapter 2:** Interactive Recharts community demographics, Circular Economy & Gamification calculator, clickable 5-node TAM (Davis, 1989) diagram, 3-layer IoT stack, related research benchmarks, hardware & software explorer.
   - **Chapter 3:** 6 Community Analysis Tools (Walking Map to Fishbone Diagram), Dual-ESP32 Schematic & GPIO Pinout Inspector with real MP3 soundboard, 5-tab UML Hub (Use Cases, Class, Sequence, Activity, interactive 6-state FSM), 15-screen I/O gallery, ER Diagram & 6-table Data Dictionary, and Dev Environment specs.
6. **Live Synchronized 3-Panel Simulator**:
   - **Hardware Bin Panel:** Working `4×3` keypad, TFT LCD states, animated IR beam + anti-cheat Servo lid, and real SPIFFS MP3 voice playback.
   - **LINE OA Smartphone Panel:** Resident Rich Menu, live `QRCodeSVG` 5 THB coupon generation, and Partner Shop LIFF QR scanner with double-use protection.
   - **Eco-Hub Admin Dashboard:** Live Recharts analytics, `Admin` vs `Moderator` RBAC toggle, `ECO-XXXXX` Invite Keys, CSV/PDF export, and 150-bottle Full Alert & Reset workflow.
7. **Real Prototype Gallery & Open-Source Code**: Exhibition/award/media photography with zoomable Lightbox plus inspectable source snippets from [`Hans21223/Ecobottle`](https://github.com/Hans21223/Ecobottle), [`Hans21223/Ecosound`](https://github.com/Hans21223/Ecosound), [`Hans21223/eco-scanner`](https://github.com/Hans21223/eco-scanner), and [`Hans21223/Ecobottlesound.mp3`](https://github.com/Hans21223/Ecobottlesound.mp3).
8. **Academic Bibliography**: All 23 APA citations (10 Thai + 13 English) with live search, filters, and 1-click APA copy.

---

## Local Development

```bash
# Install dependencies
npm ci

# Start local dev server
npm run dev

# Type-check & build production bundle
npm run build

# Preview production build locally
npm run preview
```

## Deployment

Automated via GitHub Actions (`.github/workflows/deploy.yml`) on every push to `main`, building with Vite (`base: './'`) and deploying `./dist` directly to GitHub Pages.
