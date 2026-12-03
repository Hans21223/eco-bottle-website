import { LocalizedText, NavItem, PresentationSlide, SearchItem, TeamMember } from '../types/content';

export const SITE_DOCUMENT_TITLE: LocalizedText = {
  th: 'ตู้รับขวดอัจฉริยะ ชุมชนบางเคียน | โครงงานวิทยาการคอมพิวเตอร์ VRU 2569',
  en: 'Smart Eco-Bottle Bin | Bang Khian Community Waste Sorting Showcase — VRU 2026',
  jp: 'スマートエコボトル回収機 | バンキエン地域ゴミ分別促進プロジェクト — VRU 2026',
};

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'nav-overview',
    sectionId: 'overview',
    label: { th: 'ภาพรวม', en: 'Overview', jp: '概要' },
  },
  {
    id: 'nav-ch1',
    sectionId: 'chapter-1',
    label: { th: 'บทที่ 1 บทนำ', en: 'Ch.1 Intro', jp: '第1章 序論' },
    shortLabel: { th: 'บทที่ 1', en: 'Ch.1', jp: '第1章' },
  },
  {
    id: 'nav-ch2',
    sectionId: 'chapter-2',
    label: { th: 'บทที่ 2 ทฤษฎี', en: 'Ch.2 Theory', jp: '第2章 理論' },
    shortLabel: { th: 'บทที่ 2', en: 'Ch.2', jp: '第2章' },
  },
  {
    id: 'nav-ch3',
    sectionId: 'chapter-3',
    label: { th: 'บทที่ 3 วิธีดำเนินงาน', en: 'Ch.3 Design', jp: '第3章 設計' },
    shortLabel: { th: 'บทที่ 3', en: 'Ch.3', jp: '第3章' },
  },
  {
    id: 'nav-sim',
    sectionId: 'simulator',
    label: { th: 'จำลองระบบ', en: 'Simulator', jp: 'シミュレーター' },
  },
  {
    id: 'nav-gallery',
    sectionId: 'gallery-code',
    label: { th: 'คลังภาพ & โค้ด', en: 'Gallery & Code', jp: '写真・コード' },
  },
  {
    id: 'nav-ref',
    sectionId: 'references',
    label: { th: 'บรรณานุกรม', en: 'References', jp: '参考文献' },
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    studentId: '67122420007',
    name: {
      th: 'นายธนัญกฤดิ ไชยชนะ',
      en: 'Thanankrid Chaichana',
      jp: 'タナンクリット・チャイチャナ',
    },
    role: {
      th: 'คณะผู้จัดทำโครงการ',
      en: 'Project Developer',
      jp: 'プロジェクト開発者',
    },
  },
  {
    studentId: '67122420009',
    name: {
      th: 'นายภัทรชัย อ่วมพันธ์',
      en: 'Phattharachai Ouampan',
      jp: 'パッタラチャイ・ウアムパン',
    },
    role: {
      th: 'คณะผู้จัดทำโครงการ',
      en: 'Project Developer',
      jp: 'プロジェクト開発者',
    },
  },
  {
    studentId: '67122420015',
    name: {
      th: 'นายกานต์ ไชยวิเศษสกุล',
      en: 'Kan Chaiwisetsakul',
      jp: 'カン・チャイウィセートサクン',
    },
    role: {
      th: 'คณะผู้จัดทำโครงการ',
      en: 'Project Developer',
      jp: 'プロジェクト開発者',
    },
  },
];

export const UI_STRINGS = {
  brand: {
    name: {
      th: 'Smart Eco-Bottle',
      en: 'Smart Eco-Bottle',
      jp: 'Smart Eco-Bottle',
    },
    tagline: {
      th: 'ชุมชนบางเคียน • VRU 2569',
      en: 'Bang Khian • VRU 2026',
      jp: 'バンキエン地域 • VRU 2026',
    },
  },
  navbar: {
    searchPlaceholder: {
      th: 'ค้นหาเนื้อหา...',
      en: 'Search report...',
      jp: 'レポートを検索...',
    },
    searchAria: {
      th: 'เปิดหน้าต่างค้นหา',
      en: 'Open search modal',
      jp: '検索モーダルを開く',
    },
    presentationOn: {
      th: 'โหมดนำเสนอ',
      en: 'Present',
      jp: '発表モード',
    },
    presentationActive: {
      th: 'กำลังนำเสนอ',
      en: 'Presenting',
      jp: '発表中',
    },
    openMenu: {
      th: 'เปิดเมนูนำทาง',
      en: 'Open navigation menu',
      jp: 'ナビゲーションメニューを開く',
    },
    closeMenu: {
      th: 'ปิดเมนูนำทาง',
      en: 'Close navigation menu',
      jp: 'ナビゲーションメニューを閉じる',
    },
    languageLabel: {
      th: 'เลือกภาษา',
      en: 'Select language',
      jp: '言語を選択',
    },
    switchToDark: {
      th: 'เปลี่ยนเป็นโหมดมืด',
      en: 'Switch to Dark Mode',
      jp: 'ダークモードに切替',
    },
    switchToLight: {
      th: 'เปลี่ยนเป็นโหมดสว่าง',
      en: 'Switch to Light Mode',
      jp: 'ライトモードに切替',
    },
    openSettings: {
      th: 'ตั้งค่าการแสดงผล',
      en: 'Display settings',
      jp: '表示設定を開く',
    },
    settingsShort: {
      th: 'ตั้งค่า',
      en: 'Settings',
      jp: '設定',
    },
  },
  hero: {
    academicPill: {
      th: 'รายงานโครงงานวิทยาการคอมพิวเตอร์ • ปีการศึกษา 2569',
      en: 'Computer Science Project Report • Academic Year 2026 (B.E. 2569)',
      jp: 'コンピュータサイエンス卒業研究報告 • 2026年度（仏暦2569年）',
    },
    university: {
      th: 'สาขาวิชาวิทยาการคอมพิวเตอร์ คณะวิทยาศาสตร์และเทคโนโลยี มหาวิทยาลัยราชภัฏวไลยอลงกรณ์ ในพระบรมราชูปถัมภ์',
      en: 'Department of Computer Science, Faculty of Science and Technology, Valaya Alongkorn Rajabhat University under the Royal Patronage',
      jp: 'ワライアロンコーン・ラチャパット大学 科学技術学部 コンピュータサイエンス学科',
    },
    titleLine1: {
      th: 'การพัฒนาระบบตู้รับขวดอัจฉริยะ',
      en: 'Smart Eco-Bottle Bin System',
      jp: 'スマートエコボトル回収機システムの開発',
    },
    titleLine2: {
      th: 'เพื่อส่งเสริมการคัดแยกขยะในชุมชนบางเคียน',
      en: 'Promoting Sustainable Waste Sorting in Bang Khian Community',
      jp: 'バンキエン地域におけるゴミ分別促進のためのIoT・LINE連携ソリューション',
    },
    subtitle: {
      th: 'บูรณาการฮาร์ดแวร์ IoT (ESP32-S3, เซนเซอร์อินฟราเรด, เซอร์โวมอเตอร์ และระบบเสียง I2S) เชื่อมต่อ LINE Official Account และระบบสะสมแต้มแลกคูปองส่วนลดร้านค้าในชุมชนบางเคียน ซอย 9 อ.บางปะอิน จ.พระนครศรีอยุธยา',
      en: 'Integrating ESP32-S3 IoT hardware, IR bottle detection, servo anti-cheat control, and I2S voice guidance with LINE Official Account, Google Cloud backend, and QR discount coupons for Bang Khian Community Soi 9, Bang Pa-in, Phra Nakhon Si Ayutthaya.',
      jp: 'ESP32-S3によるIoTハードウェア（赤外線センサー・サーボモーター・I2S音声案内）とLINE公式アカウント、クラウド管理基盤、QR割引クーポンを統合し、アユタヤ県バンパイン郡バンキエン地域の循環型リサイクルを推進するシステムです。',
    },
    teamHeading: {
      th: 'คณะผู้จัดทำโครงงาน',
      en: 'Research & Development Team',
      jp: '研究・開発メンバー',
    },
    ctaExplore: {
      th: 'เริ่มอ่านบทที่ 1',
      en: 'Explore Chapters',
      jp: '第1章から読む',
    },
    ctaSimulator: {
      th: 'ทดลองใช้ตู้จำลอง',
      en: 'Try Live Simulator',
      jp: 'シミュレーター体験',
    },
    ctaPresent: {
      th: 'โหมดนำเสนอหน้าชั้นเรียน',
      en: 'Presentation Mode',
      jp: '授業発表モード',
    },
    exhibitionBadge: {
      th: 'นิทรรศการวิชาการ VRU',
      en: 'VRU Exhibition Showcase',
      jp: 'VRU 学術展示会',
    },
    exhibitionCaption: {
      th: 'คณะผู้จัดทำนำเสนอต้นแบบตู้รับขวดอัจฉริยะ Eco-Bottle Bin พร้อมระบบเชื่อมต่อ LINE OA และคูปองร้านค้าชุมชน ณ มหาวิทยาลัยราชภัฏวไลยอลงกรณ์ฯ',
      en: 'The project team presenting the working Smart Eco-Bottle Bin prototype integrated with LINE OA and community partner store coupons at Valaya Alongkorn Rajabhat University.',
      jp: 'ワライアロンコーン・ラチャパット大学の展示会にて、LINE公式アカウントおよび地域店舗クーポンと連携するスマートエコボトル回収機の実機を発表する開発チーム。',
    },
    exhibitionTapHint: {
      th: 'คลิกเพื่อขยายภาพเต็ม',
      en: 'Click to inspect full photo',
      jp: 'クリックして拡大表示',
    },
    exhibitionFallbackTitle: {
      th: 'ต้นแบบตู้รับขวดอัจฉริยะ Eco-Bottle Bin',
      en: 'Smart Eco-Bottle Bin Prototype',
      jp: 'スマートエコボトル回収機プロトタイプ',
    },
    exhibitionFallbackSub: {
      th: 'ESP32-S3 • จอ TFT LCD • ปุ่มกด 4×3 • เซนเซอร์ IR • LINE OA',
      en: 'ESP32-S3 • TFT LCD • 4×3 Keypad • IR Sensor • LINE OA',
      jp: 'ESP32-S3 • TFT液晶 • 4×3キーパッド • IRセンサー • LINE OA',
    },
    stats: [
      {
        value: '1 : 2',
        unit: { th: 'ขวด = 2 แต้ม', en: 'Bottle = 2 Pts', jp: '本 = 2 pt' },
        label: {
          th: 'อัตราการสะสมแต้มอัตโนมัติ',
          en: 'Instant Gamified Reward Rate',
          jp: '即時ポイント付与レート',
        },
        detail: {
          th: 'ตรวจนับด้วยเซนเซอร์ IR พร้อมกันโกงด้วยเซอร์โว',
          en: 'IR optical counting with servo anti-cheat gate',
          jp: 'IRセンサー計測＋サーボ不正防止ゲート',
        },
      },
      {
        value: '100 pt',
        unit: { th: '= ส่วนลด 5 บาท', en: '= 5 THB QR Coupon', jp: '= 5バーツ割引QR' },
        label: {
          th: 'แลกคูปองร้านค้าพันธมิตร',
          en: 'Community Partner Store Redemption',
          jp: '地域提携店舗でのQRクーポン交換',
        },
        detail: {
          th: 'สร้างและสแกนผ่าน LINE Official Account',
          en: 'Generated & verified directly via LINE OA',
          jp: 'LINE公式アカウント上で発行・即時照合',
        },
      },
      {
        value: '150',
        unit: { th: 'ขวด / แจ้งเตือน LINE', en: 'Bottles + LINE Alert', jp: '本収容＋LINE通知' },
        label: {
          th: 'ความจุถังและแจ้งเตือนอัตโนมัติ',
          en: 'Bin Capacity & Real-Time Alerts',
          jp: '収容量と自動満杯アラート',
        },
        detail: {
          th: 'แจ้งเตือนผู้ดูแลทันทีเมื่อใกล้เต็มหรือเต็มพิกัด',
          en: 'Automatic LINE Notify alert to admins at threshold',
          jp: '満杯検知時に管理者へLINE自動通知',
        },
      },
      {
        value: '33',
        unit: { th: 'กลุ่มตัวอย่างวิจัย', en: 'Research Participants', jp: '地域調査協力者' },
        label: {
          th: 'ชาวบ้าน 30 ราย + ร้านค้า 3 แห่ง',
          en: '30 Residents + 3 Partner Shops',
          jp: '住民30名 ＋ 提携店舗3軒',
        },
        detail: {
          th: 'ชุมชนบางเคียน ซอย 9 อ.บางปะอิน จ.พระนครศรีอยุธยา',
          en: 'Bang Khian Soi 9, Bang Pa-in, Ayutthaya',
          jp: 'アユタヤ県バンパイン郡バンキエン・ソイ9',
        },
      },
    ],
  },
  sectionHeader: {
    copyLink: {
      th: 'คัดลอกลิงก์หัวข้อนี้',
      en: 'Copy section link',
      jp: 'このセクションのリンクをコピー',
    },
    copied: {
      th: 'คัดลอกแล้ว',
      en: 'Copied',
      jp: 'コピー済み',
    },
  },
  search: {
    title: {
      th: 'ค้นหาข้อมูลในโครงงานทั้งหมด',
      en: 'Search Across Full Project Report',
      jp: '研究レポート全体を検索',
    },
    placeholder: {
      th: 'พิมพ์คำค้นภาษาไทย, English หรือ 日本語 เช่น ESP32, คูปอง, ก้างปลา, UC01, GPIO...',
      en: 'Search in Thai, English, or Japanese (e.g. ESP32, TAM, coupon, GPIO, UC01)...',
      jp: '日本語・英語・タイ語で検索（例：ESP32、クーポン、TAM、GPIO、UC01）...',
    },
    allCategories: {
      th: 'ทั้งหมด',
      en: 'All',
      jp: 'すべて',
    },
    resultsLabel: {
      th: 'ผลลัพธ์ที่พบ',
      en: 'Results',
      jp: '検索結果',
    },
    noResultsTitle: {
      th: 'ไม่พบข้อมูลที่ตรงกับคำค้นหา',
      en: 'No matching sections found',
      jp: '一致する項目が見つかりませんでした',
    },
    noResultsSub: {
      th: 'ลองค้นหาด้วยคำสำคัญอื่น เช่น ชุมชนบางเคียน, IR Sensor, LINE OA, ER Diagram หรือ ฐานข้อมูล',
      en: 'Try another keyword such as Bang Khian, IR Sensor, LINE OA, ER Diagram, or Simulator.',
      jp: '別のキーワードをお試しください（例：バンキエン、IRセンサー、LINE OA、ER図、シミュレーター）。',
    },
    jumpHint: {
      th: 'กด Enter หรือคลิกเพื่อไปยังหัวข้อนี้',
      en: 'Press Enter or click to jump',
      jp: 'Enterまたはクリックで移動',
    },
    escHint: {
      th: 'Esc เพื่อปิด',
      en: 'Esc to close',
      jp: 'Escで閉じる',
    },
    navHint: {
      th: '↑↓ เลือกรายการ',
      en: '↑↓ Navigate',
      jp: '↑↓ 選択',
    },
    clear: {
      th: 'ล้างคำค้น',
      en: 'Clear',
      jp: 'クリア',
    },
  },
  lightbox: {
    zoomIn: {
      th: 'ขยายภาพ',
      en: 'Zoom In',
      jp: '拡大',
    },
    zoomOut: {
      th: 'ย่อภาพ',
      en: 'Fit to Screen',
      jp: '画面に合わせる',
    },
    close: {
      th: 'ปิดหน้าต่าง',
      en: 'Close',
      jp: '閉じる',
    },
    hint: {
      th: 'คลิกที่ภาพเพื่อซูมเข้า/ออก • กด Esc เพื่อปิด',
      en: 'Click image to toggle zoom • Press Esc to close',
      jp: '画像クリックで拡大/縮小 • Escキーで閉じる',
    },
  },
  presentation: {
    modeTitle: {
      th: 'โหมดนำเสนอหน้าชั้นเรียน',
      en: 'In-Class Presentation Mode',
      jp: '授業発表プレゼンテーションモード',
    },
    slideLabel: {
      th: 'สไลด์',
      en: 'Slide',
      jp: 'スライド',
    },
    prev: {
      th: 'ก่อนหน้า',
      en: 'Previous',
      jp: '前へ',
    },
    next: {
      th: 'ถัดไป',
      en: 'Next',
      jp: '次へ',
    },
    showNotes: {
      th: 'ประเด็นนำเสนอ',
      en: 'Talking Points',
      jp: '発表メモを表示',
    },
    hideNotes: {
      th: 'ซ่อนประเด็น',
      en: 'Hide Notes',
      jp: 'メモを隠す',
    },
    exit: {
      th: 'ออก',
      en: 'Exit',
      jp: '終了',
    },
    keyHint: {
      th: 'ใช้ลูกศร ← → เพื่อเปลี่ยนสไลด์',
      en: 'Use ← → arrow keys to navigate slides',
      jp: '← → キーでスライドを切り替え',
    },
  },
  footer: {
    academicHeading: {
      th: 'ข้อมูลโครงงานวิชาการ',
      en: 'Academic Project Information',
      jp: '学術プロジェクト情報',
    },
    universityLine: {
      th: 'สาขาวิชาวิทยาการคอมพิวเตอร์ คณะวิทยาศาสตร์และเทคโนโลยี มหาวิทยาลัยราชภัฏวไลยอลงกรณ์ ในพระบรมราชูปถัมภ์ • ปีการศึกษา 2569',
      en: 'Department of Computer Science, Faculty of Science and Technology, Valaya Alongkorn Rajabhat University under the Royal Patronage • Academic Year 2026 (B.E. 2569)',
      jp: 'ワライアロンコーン・ラチャパット大学 科学技術学部 コンピュータサイエンス学科 • 2026年度（仏暦2569年）',
    },
    locationLine: {
      th: 'พื้นที่ศึกษาวิจัย: ชุมชนบางเคียน ซอย 9 ตำบลบางกระสั้น อำเภอบางปะอิน จังหวัดพระนครศรีอยุธยา',
      en: 'Study Site: Bang Khian Community Soi 9, Bang Krasan Subdistrict, Bang Pa-in District, Phra Nakhon Si Ayutthaya',
      jp: '研究対象地域：アユタヤ県バンパイン郡バンクラサン地区 バンキエン・ソイ9地域',
    },
    quickLinksHeading: {
      th: 'สารบัญด่วน',
      en: 'Quick Chapters',
      jp: 'クイック目次',
    },
    resourcesHeading: {
      th: 'แหล่งข้อมูลและซอร์สโค้ด',
      en: 'Source Code & Resources',
      jp: 'ソースコード・関連リンク',
    },
    githubLabel: {
      th: 'GitHub ของผู้พัฒนา (Hans21223)',
      en: 'GitHub Repositories (Hans21223)',
      jp: 'GitHub リポジトリ (Hans21223)',
    },
    portfolioLabel: {
      th: 'พอร์ตโฟลิโอผลงาน (ธนัญกฤดิ)',
      en: 'Developer Portfolio (Thanankrid)',
      jp: '開発者ポートフォリオ (Thanankrid)',
    },
    printReport: {
      th: 'พิมพ์สรุปโครงงาน / บันทึก PDF',
      en: 'Print / Save as PDF',
      jp: '印刷 / PDFとして保存',
    },
    backToTop: {
      th: 'กลับขึ้นด้านบน',
      en: 'Back to Top',
      jp: 'ページ上部へ戻る',
    },
    copyright: {
      th: 'จัดทำเพื่อเผยแพร่ความรู้และนำเสนอโครงงานวิชาการ • รองรับ 3 ภาษา (ไทย / English / 日本語)',
      en: 'Published as an interactive trilingual academic showcase (Thai / English / Japanese).',
      jp: '学術研究の発表・共有を目的とした3言語対応インタラクティブ・ショーケース（タイ語・英語・日本語）。',
    },
  },
  placeholders: {
    comingSoonBadge: {
      th: 'กำลังเชื่อมต่อข้อมูลบทเรียน',
      en: 'Section Module Slot Ready',
      jp: 'セクションモジュール接続準備完了',
    },
    comingSoonDesc: {
      th: 'พื้นที่สำหรับติดตั้งเนื้อหาเชิงลึกและองค์ประกอบอินเทอร์แอกทีฟของหมวดนี้',
      en: 'Dedicated layout container ready for mounting full interactive content.',
      jp: 'このセクションの詳細コンテンツとインタラクティブ機能を統合するための領域です。',
    },
  },
};

/**
 * 9-slide structured sequence for live in-class presentations (TH / EN / JP)
 */
export const PRESENTATION_SLIDES: PresentationSlide[] = [
  {
    id: 'slide-1',
    sectionId: 'overview',
    title: {
      th: '1. ภาพรวมโครงงาน Smart Eco-Bottle Bin',
      en: '1. Overview: Smart Eco-Bottle Bin System',
      jp: '1. 概要：スマートエコボトル回収機システム',
    },
    talkingPoints: [
      {
        th: 'แนะนำโครงงานวิทยาการคอมพิวเตอร์ มรภ.วไลยอลงกรณ์ฯ ปีการศึกษา 2569 สำหรับชุมชนบางเคียน ซอย 9 จ.พระนครศรีอยุธยา',
        en: 'Introduce our 2026 VRU Computer Science capstone built for Bang Khian Community Soi 9, Phra Nakhon Si Ayutthaya.',
        jp: 'アユタヤ県バンキエン・ソイ9地域向けに開発したVRU 2026年度コンピュータサイエンス研究プロジェクトを紹介。',
      },
      {
        th: 'ชูจุดเด่นหลัก 4 ประการ: 1 ขวด = 2 แต้ม, 100 แต้ม = คูปองส่วนลด 5 บาท, ความจุ 150 ขวดพร้อมแจ้งเตือน LINE และกลุ่มตัวอย่าง 33 ราย',
        en: 'Highlight 4 key metrics: 1 bottle = 2 pts, 100 pts = 5 THB QR coupon, 150-bottle capacity with LINE alert, and 33 community participants.',
        jp: '4つの主要指標を強調：1本＝2pt、100pt＝5バーツQRクーポン、150本収容＋LINE通知、地域協力者33名。',
      },
    ],
  },
  {
    id: 'slide-2',
    sectionId: 'chapter-1',
    title: {
      th: '2. บทที่ 1: ที่มา ปัญหา วัตถุประสงค์ และขอบเขต',
      en: '2. Ch.1: Problem Background, Objectives & Scope',
      jp: '2. 第1章：背景・課題・目的および研究範囲',
    },
    talkingPoints: [
      {
        th: 'ประเทศไทยมีขยะมูลฝอย 26.95 ล้านตัน/ปี (73,840 ตัน/วัน) โดยพลาสติกคิดเป็น 11–12% และชุมชนบางเคียนอยู่ใกล้นิคมอุตสาหกรรมบางปะอิน มีหอพักหนาแน่น',
        en: 'Thailand generates 26.95M tons of waste/yr (11–12% plastic); Bang Khian borders Bang Pa-in Industrial Estate with high dormitory bottle waste.',
        jp: 'タイ全体の廃棄物は年間2,695万トン（プラスチック11〜12%）。工業団地に隣接するバンキエン地域ではペットボトル廃棄が深刻。',
      },
      {
        th: 'ชี้แจง 4 วัตถุประสงค์หลัก บทบาทผู้ใช้ 3 กลุ่ม (ประชาชน ร้านค้าพันธมิตร ผู้ดูแลระบบ) และแผนการดำเนินงาน 10 เดือน',
        en: 'Walk through the 4 project objectives, 3 user roles (Residents, Partner Shops, Admins), and the 10-month Gantt development plan.',
        jp: '4つの研究目的、3つの利用者役割（住民・提携店舗・管理者）、および10ヶ月間の開発スケジュールを説明。',
      },
    ],
  },
  {
    id: 'slide-3',
    sectionId: 'chapter-2',
    title: {
      th: '3. บทที่ 2: ทฤษฎีที่เกี่ยวข้องและเทคโนโลยีที่ใช้',
      en: '3. Ch.2: Theoretical Framework & Core Technology',
      jp: '3. 第2章：関連理論と基盤テクノロジー',
    },
    talkingPoints: [
      {
        th: 'เชื่อมโยงทฤษฎี Circular Economy, แรงจูงใจด้วย Gamification และแบบจำลอง TAM (Davis, 1989) เข้ากับสถาปัตยกรรม IoT 3 ชั้น',
        en: 'Connect Circular Economy, Gamification extrinsic motivation, and TAM (Davis, 1989) directly to our 3-layer IoT architecture.',
        jp: 'サーキュラーエコノミー、ゲーミフィケーション動機付け、TAM（Davis, 1989）を3層IoTアーキテクチャと関連付けて解説。',
      },
      {
        th: 'อธิบายเหตุผลในการเลือก ESP32-S3, LINE OA (ไม่ต้องติดตั้งแอปเพิ่ม) และ Google Sheets + Apps Script เพื่อประหยัดต้นทุนระดับชุมชน',
        en: 'Explain why ESP32-S3, zero-install LINE OA, and Google Sheets + Apps Script maximize accessibility while keeping community costs low.',
        jp: 'アプリ不要のLINE OAとESP32-S3、Google Sheets＋Apps Scriptの採用により、低コストかつ高齢者にも使いやすい設計を実現。',
      },
    ],
  },
  {
    id: 'slide-4',
    sectionId: 'chapter-3-community',
    title: {
      th: '4. บทที่ 3 (ส่วนที่ 1): การศึกษาชุมชนและเครื่องมือ 6 ประการ',
      en: '4. Ch.3 (Part 1): Community Field Study & 6 Analysis Tools',
      jp: '4. 第3章（前編）：地域フィールド調査と6つの分析手法',
    },
    talkingPoints: [
      {
        th: 'นำเสนอผลการลงพื้นที่ชุมชนบางเคียน ซอย 9 ด้วยเครื่องมือ 6 ชนิด: แผนที่เดินดิน, ประวัติชุมชน, ผังองค์กร, ระบบสุขภาพ, ปฏิทินชุมชน และแผนผังก้างปลา',
        en: 'Present insights from all 6 participatory tools: Walking Map, Community History, Org Chart, Health System, Calendar, and Fishbone Diagram.',
        jp: '歩行マップ、地域史、組織図、健康システム、地域カレンダー、特性要因図（フィッシュボーン）の6手法による調査結果を共有。',
      },
      {
        th: 'เน้นจุดเปลี่ยนปี 2532 (นิคมฯ บางปะอิน) และรากเหง้าปัญหาขวดพลาสติกทั้ง 6 ด้านในผังก้างปลา พร้อมการตรวจสอบ IOC จากผู้เชี่ยวชาญ 3 ท่าน',
        en: 'Highlight the 1989 (B.E. 2532) industrial boom inflection point, the 6 Fishbone root causes, and expert IOC validation (0.50–1.00).',
        jp: '1989年の工業団地進出に伴うゴミ急増と6つの根本原因、専門家3名によるIOC検証（0.50〜1.00）の妥当性を強調。',
      },
    ],
  },
  {
    id: 'slide-5',
    sectionId: 'chapter-3-hardware',
    title: {
      th: '5. บทที่ 3 (ส่วนที่ 2): สถาปัตยกรรมฮาร์ดแวร์และวงจร ESP32 คู่',
      en: '5. Ch.3 (Part 2): Dual-ESP32 Hardware & Pinout Schematics',
      jp: '5. 第3章（中編）：デュアルESP32ハードウェア・回路設計',
    },
    talkingPoints: [
      {
        th: 'แสดง Block Diagram การทำงานร่วมกันระหว่างบอร์ดหลัก ESP32-S3 กับบอร์ดเสียง ESP32 ผ่านโปรโตคอลไร้สาย ESP-NOW',
        en: 'Walk through the Block Diagram showing ESP32-S3 Main Board communicating wirelessly via ESP-NOW with the dedicated ESP32 Audio Board.',
        jp: 'メイン基板（ESP32-S3）と専用音声基板（ESP32）がESP-NOW無線通信で連携するブロック図とピン配置を説明。',
      },
      {
        th: 'ชี้จุดเด่นวิศวกรรม: แยกไฟ 5V สำหรับเซอร์โวออกจาก 3.3V เซนเซอร์/TFT และเก็บไฟล์เสียง MP3 ทั้ง 6 คำสั่งใน SPIFFS + MAX98357A I2S',
        en: 'Point out key engineering choices: isolated 5V servo rail vs 3.3V logic, plus 6 SPIFFS MP3 voice prompts played through MAX98357A I2S DAC.',
        jp: 'サーボ用5V電源とロジック3.3Vの分離、およびSPIFFS内蔵6種類のMP3音声をI2S DAC（MAX98357A）で再生する工夫を紹介。',
      },
    ],
  },
  {
    id: 'slide-6',
    sectionId: 'chapter-3-uml',
    title: {
      th: '6. บทที่ 3 (ส่วนที่ 3): แผนภาพ UML และการออกแบบฐานข้อมูล',
      en: '6. Ch.3 (Part 3): UML Diagrams & Relational Database Design',
      jp: '6. 第3章（後編）：UML設計図とデータベース構造',
    },
    talkingPoints: [
      {
        th: 'สรุป Use Case ทั้ง 9 กรณี (UC01–UC09), Class Diagram 8 คลาส, Sequence & Activity Diagrams และ State Machine ของตู้รับขวด',
        en: 'Review all 9 Use Cases (UC01–UC09), 8-class object model, Sequence/Activity flows, and the 6-state hardware State Machine.',
        jp: '9つのユースケース（UC01〜UC09）、8クラス設計、シーケンス図・アクティビティ図、6状態のハードウェア状態遷移を解説。',
      },
      {
        th: 'อธิบาย ER Diagram และตารางข้อมูล 6 ตาราง (User, Transaction, Coupon, Store, Admin, Invite_Key) พร้อมการแบ่งสิทธิ์ RBAC Admin/Moderator',
        en: 'Explain the ER Diagram and 6 tables (User, Transaction, Coupon, Store, Admin, Invite_Key) plus Invite-Key RBAC security.',
        jp: 'ER図と6テーブル構成（User, Transaction, Coupon, Store, Admin, Invite_Key）、および招待キーによるRBAC権限管理を紹介。',
      },
    ],
  },
  {
    id: 'slide-7',
    sectionId: 'simulator',
    title: {
      th: '7. สาธิตสด: เครื่องจำลองตู้ Eco-Bottle & LINE OA',
      en: '7. Live Demo: Interactive Eco-Bottle Bin & LINE OA Simulator',
      jp: '7. 実演デモ：エコボトル回収機＆LINE OAシミュレーター',
    },
    talkingPoints: [
      {
        th: 'ทดลองกดรหัสบนแป้น 4×3, หยอดขวดผ่านเซนเซอร์ IR พร้อมฟังเสียง MP3 จริงจากตู้ และทดสอบระบบป้องกันโกงด้วยเซอร์โว',
        en: 'Demonstrate live 4×3 keypad login, IR bottle insertion with real hardware MP3 voice feedback, and servo gate anti-cheat animation.',
        jp: '4×3キーパッド入力、IRボトル投入と実機MP3音声再生、サーボゲート動作をその場でライブ実演。',
      },
      {
        th: 'แสดงการอัปเดตแต้มแบบเรียลไทม์บน LINE OA การแลก QR คูปอง 5 บาท การสแกนโดยร้านค้า และการแจ้งเตือนถังเต็ม 150 ขวด',
        en: 'Show real-time point sync to LINE OA, 100-pt → 5 THB QR coupon redemption, shop scanner validation, and 150-bottle full alert.',
        jp: 'LINE OAへのリアルタイムポイント反映、100pt→5バーツQRクーポン交換、店舗スキャン検証、150本満杯通知を実演。',
      },
    ],
  },
  {
    id: 'slide-8',
    sectionId: 'gallery-code',
    title: {
      th: '8. ภาพผลงานจริง คลังเสียง MP3 และซอร์สโค้ด GitHub',
      en: '8. Real Prototype Gallery, Audio & GitHub Source Code',
      jp: '8. 実機フォトギャラリー・音声素材・GitHubソースコード',
    },
    talkingPoints: [
      {
        th: 'ชมภาพจริงของการประกอบตู้ หน้าจอ TFT LCD และการใช้งานจริงจากพอร์ตโฟลิโอและรายงานโครงงาน',
        en: 'Browse real build photos, TFT LCD screens, and field deployment photography from the report and developer portfolio.',
        jp: '実機ハードウェア組立写真、TFT液晶画面、展示会および現場運用の写真をライトボックスで紹介。',
      },
      {
        th: 'ตรวจสอบซอร์สโค้ดจริงจาก GitHub (Ecobottle, Ecosound, eco-scanner) แสดงให้เห็นว่าสามารถนำไปใช้งานได้จริงในชุมชน',
        en: 'Inspect actual production firmware and web scanner code from GitHub (Ecobottle, Ecosound, eco-scanner) proving real-world deployability.',
        jp: 'GitHub上の実装コード（Ecobottle / Ecosound / eco-scanner）を示し、地域社会への実用・展開可能性を証明。',
      },
    ],
  },
  {
    id: 'slide-9',
    sectionId: 'references',
    title: {
      th: '9. บรรณานุกรมและเอกสารอ้างอิง (23 รายการ)',
      en: '9. Academic Bibliography & References (23 Sources)',
      jp: '9. 参考文献・引用資料一覧（全23件）',
    },
    talkingPoints: [
      {
        th: 'สรุปแหล่งอ้างอิงทางวิชาการครบถ้วนทั้งภาษาไทย (10 รายการ) และภาษาอังกฤษ (13 รายการ) ครอบคลุมหน่วยงานรัฐ วารสาร และเอกสารเทคนิค',
        en: 'Summarize all 23 academic citations (10 Thai + 13 English) spanning government statistics, peer-reviewed journals, TAM theory, and Espressif/LINE docs.',
        jp: 'タイ語文献10件・英語文献13件（計23件）の政府統計・学術論文・技術仕様書を整理し、研究の学術的根拠を総括。',
      },
      {
        th: 'เปิดโอกาสให้คณะกรรมการและผู้ฟังซักถาม พร้อมใช้แถบค้นหา (Ctrl+K) เพื่อกระโดดไปยังหัวข้อที่ต้องการได้ทันที',
        en: 'Open the floor for Q&A — use Search (Ctrl+K) anytime to jump directly to any table, schematic, UML diagram, or database column.',
        jp: '質疑応答へ移行。質問に応じて検索機能（Ctrl+K）から該当する図表・回路図・UML・DB定義へ即座にジャンプ可能。',
      },
    ],
  },
];

/**
 * Baseline search index for top-level chapters & tools.
 * Wave 2 / App assembly can append fine-grained chapter items onto this array!
 */
export const BASE_SEARCH_ITEMS: SearchItem[] = [
  {
    id: 'sec-overview',
    sectionId: 'overview',
    category: { th: 'ภาพรวม', en: 'Overview', jp: '概要' },
    title: {
      th: 'ภาพรวมโครงงานตู้รับขวดอัจฉริยะ ชุมชนบางเคียน',
      en: 'Smart Eco-Bottle Bin Project Overview',
      jp: 'スマートエコボトル回収機 プロジェクト概要',
    },
    snippet: {
      th: '1 ขวด = 2 แต้ม • 100 แต้ม = ส่วนลด 5 บาท • ความจุ 150 ขวดพร้อม LINE Notify • กลุ่มตัวอย่าง 33 ราย',
      en: '1 bottle = 2 pts, 100 pts = 5 THB QR coupon, 150-bottle LINE alert, 33 research participants in Bang Khian.',
      jp: '1本＝2pt、100pt＝5バーツQRクーポン、150本収容LINE通知、地域協力者33名。',
    },
    keywords: ['VRU', '2569', '2026', 'Bang Khian', 'บางเคียน', 'ธนัญกฤดิ', 'ภัทรชัย', 'กานต์', 'overview'],
  },
  {
    id: 'sec-chapter-1',
    sectionId: 'chapter-1',
    category: { th: 'บทที่ 1', en: 'Chapter 1', jp: '第1章' },
    title: {
      th: 'บทที่ 1: บทนำ ที่มาและความสำคัญ วัตถุประสงค์ ขอบเขต และแผนงาน',
      en: 'Chapter 1: Introduction, Background, Objectives, Scope & Gantt Plan',
      jp: '第1章：序論・研究背景・目的・範囲・開発スケジュール',
    },
    snippet: {
      th: 'ขยะมูลฝอย 26.95 ล้านตัน/ปี, ข้อบัญญัติตำบลบางกระสั้น พ.ศ. 2558, บทบาทผู้ใช้ 3 กลุ่ม, แผนงาน 10 เดือน และนิยามศัพท์ 7 คำ',
      en: '26.95M tons/yr national waste, Bang Krasan Ordinance 2558, 3 user roles, 10-month Gantt plan, and 7 key definitions.',
      jp: '年間2,695万トンの廃棄物課題、バンクラサン条例、3つの役割、10ヶ月ガントチャート、用語定義7件。',
    },
    keywords: ['บทนำ', 'วัตถุประสงค์', 'ขอบเขต', 'Gantt', 'นิยามศัพท์', '26.95', 'Invite Key'],
  },
  {
    id: 'sec-chapter-2',
    sectionId: 'chapter-2',
    category: { th: 'บทที่ 2', en: 'Chapter 2', jp: '第2章' },
    title: {
      th: 'บทที่ 2: แนวคิด ทฤษฎี งานวิจัยที่เกี่ยวข้อง และเทคโนโลยี IoT/Cloud',
      en: 'Chapter 2: Literature Review, TAM, Gamification & IoT/Cloud Stack',
      jp: '第2章：先行研究・TAM理論・ゲーミフィケーション・IoT技術',
    },
    snippet: {
      th: 'ข้อมูลประชากรบางเคียน หมู่ 9, Circular Economy, TAM (Davis 1989), ESP32-S3, IR Sensor, Servo, TFT ILI9341, I2S MAX98357A, LINE OA, GAS',
      en: 'Bang Khian demographics, Circular Economy, Davis TAM model, 3-layer IoT, ESP32-S3, IR sensor, Servo, TFT LCD, I2S audio, LINE OA & Admin Dashboard.',
      jp: 'バンキエン人口統計、循環型経済、TAMモデル、3層IoT、ESP32-S3、IRセンサー、サーボ、TFT液晶、I2S音声、LINE OA。',
    },
    keywords: ['TAM', 'Davis', 'Gamification', 'Circular Economy', 'ESP32-S3', 'ILI9341', 'MAX98357A', 'Google Sheets', 'RBAC'],
  },
  {
    id: 'sec-chapter-3',
    sectionId: 'chapter-3',
    category: { th: 'บทที่ 3', en: 'Chapter 3', jp: '第3章' },
    title: {
      th: 'บทที่ 3: วิธีดำเนินงาน วิจัยชุมชน วงจรฮาร์ดแวร์ UML และฐานข้อมูล',
      en: 'Chapter 3: Methodology, Community Study, Schematics, UML & Database',
      jp: '第3章：研究手法・地域調査・回路図・UML・データベース設計',
    },
    snippet: {
      th: 'เครื่องมือชุมชน 6 ประการ (แผนที่เดินดิน–ก้างปลา), GPIO ESP32 คู่, ESP-NOW, UC01–UC09, Class/Sequence/Activity/State, ER Diagram & 6 ตาราง',
      en: '6 community tools (Walking Map to Fishbone), Dual ESP32 GPIO & ESP-NOW, UC01–UC09, UML diagrams, ER diagram & 6 database tables.',
      jp: '地域調査6手法（歩行マップ〜特性要因図）、ESP32 GPIO/ESP-NOW、UC01〜UC09、UML各種図、ER図と6テーブル。',
    },
    keywords: ['GPIO', 'ESP-NOW', 'Fishbone', 'ก้างปลา', 'IOC', 'Likert', 'UC01', 'UML', 'ER Diagram', 'SPIFFS'],
  },
  {
    id: 'sec-simulator',
    sectionId: 'simulator',
    category: { th: 'จำลองระบบ', en: 'Simulator', jp: 'シミュレーター' },
    title: {
      th: 'เครื่องจำลองตู้ Eco-Bottle Bin & LINE OA แบบอินเทอร์แอกทีฟ',
      en: 'Interactive Eco-Bottle Bin & LINE OA Live Simulator',
      jp: 'エコボトル回収機 ＆ LINE OA ライブシミュレーター',
    },
    snippet: {
      th: 'ทดลองกดปุ่ม 4×3 หยอดขวด ฟังเสียง MP3 จริง สะสมแต้ม แลกคูปอง QR 5 บาท และทดสอบการแจ้งเตือนเต็ม 150 ขวด',
      en: 'Test the 4×3 keypad, drop bottles with real MP3 voice prompts, redeem 5 THB QR coupons, and trigger the 150-bottle alert.',
      jp: '4×3キーパッド操作、ボトル投入、実機MP3音声再生、5バーツQRクーポン交換、150本満杯通知を体験。',
    },
    keywords: ['simulator', 'demo', 'QR', 'coupon', 'mp3', 'audio', 'จำลอง', 'คูปอง', 'เสียง'],
  },
  {
    id: 'sec-gallery',
    sectionId: 'gallery-code',
    category: { th: 'คลังภาพ & โค้ด', en: 'Gallery & Code', jp: '写真・コード' },
    title: {
      th: 'คลังภาพต้นแบบจริง คลังเสียง MP3 และซอร์สโค้ดจาก GitHub',
      en: 'Real Prototype Gallery, Hardware MP3 Audio & GitHub Source Code',
      jp: '実機ギャラリー・MP3音声・GitHubソースコード',
    },
    snippet: {
      th: 'ภาพถ่ายตู้จริง หน้าจอ TFT LCD และซอร์สโค้ดจาก Hans21223 (Ecobottle, Ecosound, eco-scanner)',
      en: 'Real build photos, TFT LCD captures, audio files, and firmware/web source code from GitHub Hans21223.',
      jp: '実機写真・TFT画面・音声ファイルおよびGitHub（Ecobottle / Ecosound / eco-scanner）の実装コード。',
    },
    keywords: ['github', 'Ecobottle', 'Ecosound', 'eco-scanner', 'Hans21223', 'photo', 'code', 'firmware'],
  },
  {
    id: 'sec-references',
    sectionId: 'references',
    category: { th: 'บรรณานุกรม', en: 'References', jp: '参考文献' },
    title: {
      th: 'บรรณานุกรมและเอกสารอ้างอิง (23 รายการ: ไทย 10 + อังกฤษ 13)',
      en: 'Academic Bibliography & References (23 Sources)',
      jp: '参考文献一覧（タイ語10件・英語13件、計23件）',
    },
    snippet: {
      th: 'เอกสารอ้างอิงตามมาตรฐาน APA ครอบคลุมหน่วยงานภาครัฐ วารสารวิชาการ ทฤษฎี และคู่มือเทคนิค',
      en: 'APA-formatted academic references spanning government reports, peer-reviewed journals, theory, and hardware/API manuals.',
      jp: 'APA形式による政府統計・学術論文・理論・技術仕様書の参考文献リスト。',
    },
    keywords: ['reference', 'bibliography', 'APA', 'บรรณานุกรม', 'อ้างอิง', '参考文献'],
  },
];
