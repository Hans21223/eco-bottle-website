import type { LocalizedText, SearchItem } from '../types/content';
import { chapter1Data, projectMeta } from './chapter1';
import { chapter2Data } from './chapter2';
import {
  blockDiagram,
  dataCollectionPhases,
  devEnvironment,
  inputDesigns,
  outputDesigns,
  populationSample,
  researchInstruments,
  schematics,
} from './chapter3';
import {
  activityDiagrams,
  classDiagram,
  databaseDesign,
  sequenceDiagrams,
  stateDiagram,
  useCaseOverview,
} from './diagramsAndDb';
import { GALLERY_CODE_SEARCH_ITEMS } from './galleryAndCode';
import { referencesData } from './references';

const CAT = {
  overview: { th: 'ภาพรวม', en: 'Overview', jp: '概要' },
  ch1: { th: 'บทที่ 1 บทนำ', en: 'Chapter 1', jp: '第1章 序論' },
  ch1Glossary: { th: 'นิยามศัพท์ (1.6)', en: 'Glossary (1.6)', jp: '用語定義 (1.6)' },
  ch2: { th: 'บทที่ 2 ทฤษฎี', en: 'Chapter 2', jp: '第2章 理論' },
  ch2Hw: { th: 'ฮาร์ดแวร์ (2.2)', en: 'Hardware (2.2)', jp: 'ハードウェア (2.2)' },
  ch3Research: { th: 'บทที่ 3 วิจัยชุมชน', en: 'Ch.3 Community', jp: '第3章 地域調査' },
  ch3Hardware: { th: 'บทที่ 3 วงจร & เสียง', en: 'Ch.3 Hardware', jp: '第3章 回路・音声' },
  ch3Uml: { th: 'บทที่ 3 UML', en: 'Ch.3 UML', jp: '第3章 UML' },
  ch3Db: { th: 'บทที่ 3 UI & ฐานข้อมูล', en: 'Ch.3 UI & DB', jp: '第3章 UI・DB' },
  simulator: { th: 'จำลองระบบ', en: 'Simulator', jp: 'シミュレーター' },
  references: { th: 'บรรณานุกรม', en: 'References', jp: '参考文献' },
} satisfies Record<string, LocalizedText>;

function buildSearchIndex(): SearchItem[] {
  const items: SearchItem[] = [];

  // ---------------------------------------------------------------------------
  // 0. Overview & Project Metadata
  // ---------------------------------------------------------------------------
  items.push({
    id: 'overview-main',
    sectionId: 'overview',
    category: CAT.overview,
    title: projectMeta.title,
    snippet: projectMeta.subtitle,
    keywords: [
      'VRU',
      '2569',
      '2026',
      'Bang Khian',
      'บางเคียน',
      'バンキエン',
      'ธนัญกฤดิ',
      'ภัทรชัย',
      'กานต์',
      '67122420007',
      '67122420009',
      '67122420015',
      'Thanankrid',
      'Phattharachai',
      'Kan',
      '1 bottle = 2 pts',
      '100 pts = 5 THB',
      '150 bottles',
      '33 participants',
    ],
  });

  // ---------------------------------------------------------------------------
  // 1. Chapter 1 (1.1 – 1.6 + Glossary)
  // ---------------------------------------------------------------------------
  items.push(
    {
      id: 'ch1-1-1-background',
      sectionId: 'ch1-background',
      category: CAT.ch1,
      title: {
        th: `1.1 ${chapter1Data.background.title.th}`,
        en: `1.1 ${chapter1Data.background.title.en}`,
        jp: `1.1 ${chapter1Data.background.title.jp}`,
      },
      snippet: {
        th: 'ขยะมูลฝอยไทย 26.95 ล้านตัน/ปี (73,840 ตัน/วัน) พลาสติก 11–12% เทศบัญญัติตำบลบางกระสั้น พ.ศ. 2558 และเศรษฐกิจหมุนเวียนชุมชนบางเคียน',
        en: 'Thailand MSW 26.95M tons/yr (73,840 tons/day), 11–12% plastic, Bang Krasan Dengue Ordinance B.E. 2558, and Bang Khian Circular Economy.',
        jp: 'タイ一般廃棄物2,695万トン/年（73,840トン/日）、プラスチック11〜12%、バーンクラサン条例および循環型経済。',
      },
      keywords: ['26.95', '73840', '2558', 'dengue', 'ยุงลาย', 'พลาสติก', 'PCD', 'preface', 'คำนำ'],
    },
    {
      id: 'ch1-1-2-objectives',
      sectionId: 'ch1-objectives',
      category: CAT.ch1,
      title: {
        th: `1.2 ${chapter1Data.objectives.title.th}`,
        en: `1.2 ${chapter1Data.objectives.title.en}`,
        jp: `1.2 ${chapter1Data.objectives.title.jp}`,
      },
      snippet: {
        th: 'วัตถุประสงค์ 4 ประการ: ศึกษาพฤติกรรมชุมชน ออกแบบพัฒนาระบบ Eco-Bottle + LINE OA + Admin ประเมินประสิทธิภาพ และสำรวจความพึงพอใจ',
        en: '4 objectives: study Bang Khian waste behavior, build Eco-Bottle + LINE OA + Admin Dashboard, evaluate efficiency, and survey satisfaction.',
        jp: '4つの研究目的：地域調査、エコボトル回収機＋LINE OA＋管理画面開発、性能評価、住民満足度調査。',
      },
      keywords: ['1.2.1', '1.2.2', '1.2.3', '1.2.4', 'objectives', 'วัตถุประสงค์', '目的'],
    },
    {
      id: 'ch1-1-3-scope',
      sectionId: 'ch1-scope',
      category: CAT.ch1,
      title: {
        th: `1.3 ${chapter1Data.scope.title.th}`,
        en: `1.3 ${chapter1Data.scope.title.en}`,
        jp: `1.3 ${chapter1Data.scope.title.jp}`,
      },
      snippet: {
        th: 'พื้นที่บางเคียนซอย 9, กลุ่มตัวอย่าง 33 ราย, ฮาร์ดแวร์ ESP32 + ฐานข้อมูล Google Sheets และสิทธิ์ผู้ใช้ 3 กลุ่ม (ประชาชน 6, ร้านค้า 6, แอดมิน 10)',
        en: 'Bang Khian Soi 9 area, 33 participants, ESP32 hardware + Google Sheets DB, and 3 user roles (Resident 6, Partner Shop 6, Admin 10).',
        jp: 'バンキアン・ソイ9対象、33名標本、ESP32＋Google Sheets基盤、3利用者役割（住民6・店舗6・管理者10機能）。',
      },
      keywords: ['scope', 'roles', 'General User', 'Partner Shop', 'Admin', 'ขอบเขต', 'บทบาท', 'สิทธิ์'],
    },
    {
      id: 'ch1-1-4-gantt',
      sectionId: 'ch1-gantt',
      category: CAT.ch1,
      title: {
        th: `1.4 ${chapter1Data.ganttPlan.title.th} (ตาราง 1.4.1)`,
        en: `1.4 ${chapter1Data.ganttPlan.title.en} (Table 1.4.1)`,
        jp: `1.4 ${chapter1Data.ganttPlan.title.jp}（表1.4.1）`,
      },
      snippet: {
        th: 'ตารางแผนการดำเนินงาน 10 เดือน ครอบคลุม 6 ระยะ (21 กิจกรรมย่อย) ตั้งแต่ลงพื้นที่ศึกษาชุมชน พัฒนาฮาร์ดแวร์/ซอฟต์แวร์ จนถึงนำเสนอผลงาน',
        en: '10-month Gantt schedule covering 6 phases (21 tasks) from field study through ESP32/LINE development, testing, and final presentation.',
        jp: '地域調査からESP32・LINE開発、評価試験、最終発表まで6フェーズ（21項目）の10ヶ月ガントチャート。',
      },
      keywords: ['gantt', 'timeline', 'schedule', '10 months', 'แผนงาน', 'ตาราง 1.4.1', 'スケジュール'],
    },
    {
      id: 'ch1-1-5-outcomes',
      sectionId: 'ch1-outcomes',
      category: CAT.ch1,
      title: {
        th: `1.5 ${chapter1Data.expectedOutcomes.title.th}`,
        en: `1.5 ${chapter1Data.expectedOutcomes.title.en}`,
        jp: `1.5 ${chapter1Data.expectedOutcomes.title.jp}`,
      },
      snippet: {
        th: 'ผลที่คาดว่าจะได้รับ 4 ด้าน: ต้นแบบตู้รับขวดอัจฉริยะ, ส่งเสริมเศรษฐกิจหมุนเวียนร้านค้าชุมชน, ลดขยะขวดพลาสติกและยุงลาย, สร้างต้นแบบชุมชนยั่งยืน',
        en: '4 expected outcomes: working smart bin prototype, circular economy uplift for local shops, cleaner community, and scalable sustainability model.',
        jp: '4つの期待成果：回収機プロトタイプ、地域商店への経済循環、衛生環境改善、持続可能なモデル構築。',
      },
      keywords: ['outcomes', 'benefits', 'ผลที่คาดว่าจะได้รับ', '成果'],
    }
  );

  // All 7 Glossary terms (1.6.1 – 1.6.7)
  for (const term of chapter1Data.glossary.items) {
    items.push({
      id: `ch1-glossary-${term.id}`,
      sectionId: 'ch1-glossary',
      category: CAT.ch1Glossary,
      title: {
        th: `${term.code} ${term.term.th}`,
        en: `${term.code} ${term.term.en}`,
        jp: `${term.code} ${term.term.jp}`,
      },
      snippet: term.definition,
      keywords: ['glossary', 'นิยามศัพท์', '用語', term.code, term.shortTag.en, term.shortTag.th],
    });
  }

  // ---------------------------------------------------------------------------
  // 2. Chapter 2 (2.1 Theories + 2.2 Hardware & Software)
  // ---------------------------------------------------------------------------
  items.push(
    {
      id: 'ch2-2-1-1-community',
      sectionId: 'ch2-community',
      category: CAT.ch2,
      title: {
        th: `2.1.1 ${chapter2Data.communityProfile.title.th}`,
        en: `2.1.1 ${chapter2Data.communityProfile.title.en}`,
        jp: `2.1.1 ${chapter2Data.communityProfile.title.jp}`,
      },
      snippet: {
        th: 'ต.บางกระสั้น 18.91 ตร.กม. ประชากร 13,577 คน (6,025 ครัวเรือน) • หมู่ 7–10 1,606 คน • หมู่ 9 บางเคียน 250 คน (ชาย 107 หญิง 143) 94 ครัวเรือน',
        en: 'Bang Krasan 18.91 km², pop 13,577 (6,025 households); Moo 7–10 pop 1,606; Moo 9 pop 250 (107M/143F), 94 households (Nov 2567).',
        jp: 'バーンクラサン地区18.91km²・人口13,577人（6,025世帯）、第7〜10村1,606人、第9村250人（男107・女143）・94世帯。',
      },
      keywords: ['18.91', '13577', '1606', '250', '94', 'Moo 9', 'หมู่ 9', 'demographics', 'ประชากร'],
    },
    {
      id: 'ch2-2-1-2-circular-gamification',
      sectionId: 'ch2-theories',
      category: CAT.ch2,
      title: {
        th: '2.1.2–2.1.3 เศรษฐกิจหมุนเวียน (Circular Economy) & เกมมิฟิเคชัน',
        en: '2.1.2–2.1.3 Circular Economy, Zero Waste & Gamification Motivation',
        jp: '2.1.2–2.1.3 サーキュラーエコノミー＆ゲーミフィケーション動機付け',
      },
      snippet: {
        th: 'พลาสติกใช้ครั้งเดียว 3.03 ล้านตัน/ปี (11.25%), แรงจูงใจภายนอก (Extrinsic Motivation), กติกา 1 ขวด = 2 แต้ม และ 100 แต้ม = คูปอง 5 บาท',
        en: '3.03M tons/yr single-use plastic (11.25%), Extrinsic Motivation Theory, 1 bottle = 2 pts, 100 pts = 5 THB partner store discount.',
        jp: '使い捨てプラスチック年303万トン（11.25%）、外発的動機付け理論、1本＝2pt・100pt＝5バーツ割引ルール。',
      },
      keywords: ['Circular Economy', 'Zero Waste', 'Gamification', '3.03', '11.25%', 'Lakhouit', '2025', 'coupon', 'คูปอง'],
    },
    {
      id: 'ch2-2-1-4-tam-iot-line',
      sectionId: 'ch2-tam',
      category: CAT.ch2,
      title: {
        th: '2.1.4–2.1.6 แบบจำลอง TAM (Davis, 1989), สถาปัตยกรรม IoT 3 ชั้น และ LINE OA',
        en: '2.1.4–2.1.6 TAM Model (Davis, 1989), 3-Layer IoT & LINE OA Theory',
        jp: '2.1.4–2.1.6 技術受容モデル（TAM）、3層IoT構造およびLINE OA理論',
      },
      snippet: {
        th: 'Perceived Usefulness & Ease of Use (รูปที่ 2.1), Perception/Network/Application Layers และข้อดีของ LINE OA ที่ไม่ต้องดาวน์โหลดแอปเพิ่ม',
        en: 'Interactive 5-node Davis TAM (Fig 2.1), Perception/Network/Application IoT stack, and zero-download LINE OA chatbot accessibility.',
        jp: 'DavisのTAM5要素（図2.1）、知覚・ネットワーク・応用3層IoTアーキテクチャ、アプリ不要のLINE OA利点。',
      },
      keywords: ['TAM', 'Davis', '1989', 'fig-2-1', 'Perceived Usefulness', 'Ease of Use', 'Perception', 'Network', 'Application', 'LINE OA'],
    },
    {
      id: 'ch2-2-1-7-related-research',
      sectionId: 'ch2-research',
      category: CAT.ch2,
      title: {
        th: `2.1.7 ${chapter2Data.relatedResearch.title.th}`,
        en: `2.1.7 ${chapter2Data.relatedResearch.title.en}`,
        jp: `2.1.7 ${chapter2Data.relatedResearch.title.jp}`,
      },
      snippet: {
        th: 'งานวิจัย 3 เรื่อง: วรวัฒน์ฯ 2566 (-30% เวลาค้นหา, 4.50), จุฬาลักษณ์ฯ 2566 (-85% ข้อผิดพลาด, 4.65), แวอับดุลอาซิฯ 2565 (95% สำเร็จ, 4.42)',
        en: '3 benchmark studies: Worawat 2566 (-30% time, 4.50), Chulalak & Pitsamai 2566 (-85% errors, 4.65), Waeabdul-asi 2565 (95% task, 4.42).',
        jp: '先行研究3件：検索時間30%短縮(4.50)、誤記録85%削減(4.65)、タスク完了率95%(4.42)の実証成果と本研究への応用。',
      },
      keywords: ['Worawat', 'Chulalak', 'Pitsamai', 'Waeabdul-asi', 'วรวัฒน์', 'จุฬาลักษณ์', 'พิสมัย', '4.50', '4.65', '4.42'],
    }
  );

  // All 7 Hardware Technology items (2.2.1 – 2.2.7)
  for (const hw of chapter2Data.hardwareTech) {
    items.push({
      id: `ch2-hw-${hw.id}`,
      sectionId: 'ch2-hardware',
      category: CAT.ch2Hw,
      title: {
        th: `${hw.code} ${hw.name.th}`,
        en: `${hw.code} ${hw.name.en}`,
        jp: `${hw.code} ${hw.name.jp}`,
      },
      snippet: hw.summary,
      keywords: [hw.code, hw.englishLabel, hw.figureKey ?? '', 'hardware', 'ฮาร์ดแวร์', 'ESP32', 'sensor'],
    });
  }

  // Software Stack (2.2.8 – 2.2.11)
  items.push(
    {
      id: 'ch2-2-2-8-cloud-gas',
      sectionId: 'ch2-software',
      category: CAT.ch2,
      title: {
        th: '2.2.8–2.2.9 Google Sheets + GAS API Middleware & LINE Messaging/Notify API',
        en: '2.2.8–2.2.9 Google Sheets + GAS API Middleware & LINE Messaging/Notify API',
        jp: '2.2.8–2.2.9 Google Sheets＋GASミドルウェア＆LINE API連携',
      },
      snippet: chapter2Data.softwareTech.cloudAndDatabase.summary,
      keywords: ['Google Sheets', 'Google Apps Script', 'GAS', 'SaaS', 'LINE Notify', '150', 'Messaging API', 'Rich Menu'],
    },
    {
      id: 'ch2-2-2-10-admin-devstack',
      sectionId: 'ch2-software',
      category: CAT.ch2,
      title: {
        th: '2.2.10–2.2.11 Admin Dashboard 5 โมดูล (RBAC/PDF/CSV) & Dev Stack',
        en: '2.2.10–2.2.11 Admin Dashboard 5 Modules (RBAC/Export) & Dev Stack',
        jp: '2.2.10–2.2.11 管理者ダッシュボード5機能（RBAC/出力）＆開発スタック',
      },
      snippet: {
        th: 'Data Visualization, User Management, Real-time Bin Status, RBAC Admin/Moderator + Invite Key, PDF/CSV Export และไลบรารี C++/Chart.js',
        en: 'Charts, User CRUD, Live Bin Status, RBAC Admin/Moderator + Invite Key, PDF/CSV Export, Arduino IDE, VS Code, WiFi.h, Keypad.h, Servo.h.',
        jp: '統計グラフ、利用者管理、リアルタイム満杯監視、RBAC＋招待キー、PDF/CSV出力およびArduino/Chart.js技術スタック。',
      },
      keywords: ['RBAC', 'Admin Dashboard', 'Moderator', 'Invite Key', 'PDF', 'CSV', 'Arduino IDE', 'Chart.js', 'Bootstrap'],
    }
  );

  // ---------------------------------------------------------------------------
  // 3. Chapter 3 — Research & Community Tools (3.1 – 3.3)
  // ---------------------------------------------------------------------------
  items.push(
    {
      id: 'ch3-3-1-sample',
      sectionId: 'chapter-3-community',
      category: CAT.ch3Research,
      title: {
        th: `3.1 ${populationSample.title.th} (33 ราย)`,
        en: `3.1 ${populationSample.title.en} (33 Participants)`,
        jp: `3.1 ${populationSample.title.jp}（計33名）`,
      },
      snippet: populationSample.intro,
      keywords: ['Purposive Sampling', '30', '3', '33', 'กลุ่มตัวอย่าง', 'ชุมชนบางเคียน'],
    },
    {
      id: 'ch3-3-2-instruments-ioc',
      sectionId: 'chapter-3-community',
      category: CAT.ch3Research,
      title: {
        th: `3.2 ${researchInstruments.title.th} (IOC & Likert Scale)`,
        en: `3.2 ${researchInstruments.title.en} (IOC 0.50–1.00 & Likert 5-Level)`,
        jp: `3.2 ${researchInstruments.title.jp}（IOC・リッカート5段階評価）`,
      },
      snippet: {
        th: 'แบบสัมภาษณ์ 2 ชุด (ชาวบ้าน 5 ส่วน / ร้านค้า 4 ส่วน), ผังงาน 9 ขั้นตอน (รูป 3.1), IOC ผู้เชี่ยวชาญ 3 ท่าน (0.50–1.00) และตาราง 3.1 เกณฑ์ 3 ด้าน',
        en: '2 interview sets, 9-step interview flowchart (Fig 3.1), 3-expert IOC (0.50–1.00), Likert 1932 5-level scale & Table 3.1 criteria.',
        jp: '住民・店舗向けインタビュー2種、9段階フロー図（図3.1）、専門家3名IOC検証、リッカート尺度および表3.1評価基準。',
      },
      keywords: ['IOC', '0.50', '1.00', 'Likert', '1932', 'fig-3-1', 'Table 3.1', 'แบบสัมภาษณ์', 'ผู้เชี่ยวชาญ'],
    }
  );

  // All 6 Community Analysis Tools (fig-3-2 .. fig-3-7)
  for (const tool of dataCollectionPhases.phase1.communityTools) {
    items.push({
      id: `ch3-tool-${tool.id}`,
      sectionId: 'chapter-3-community',
      category: CAT.ch3Research,
      title: {
        th: `3.3.1 เครื่องมือที่ ${tool.no}: ${tool.title.th}`,
        en: `3.3.1 Community Tool ${tool.no}: ${tool.title.en}`,
        jp: `3.3.1 地域分析ツール${tool.no}：${tool.title.jp}`,
      },
      snippet: tool.purpose,
      keywords: [
        tool.figureKey,
        'Walking Map',
        'Fishbone',
        'ก้างปลา',
        'แผนที่เดินดิน',
        'ประวัติชุมชน',
        'ผังองค์กร',
        'ปฏิทินชุมชน',
        '2532',
        '1989',
        'Bang Pa-in',
      ],
    });
  }

  // ---------------------------------------------------------------------------
  // 4. Chapter 3 — Hardware Architecture, Dual-ESP32 Schematics & Audio (3.4 – 3.5)
  // ---------------------------------------------------------------------------
  items.push(
    {
      id: 'ch3-3-4-block-diagram',
      sectionId: 'chapter-3-hardware',
      category: CAT.ch3Hardware,
      title: {
        th: `3.4 ${blockDiagram.title.th} (รูปที่ 3.8)`,
        en: `3.4 ${blockDiagram.title.en} (Fig 3.8)`,
        jp: `3.4 ${blockDiagram.title.jp}（図3.8）`,
      },
      snippet: blockDiagram.description,
      keywords: ['fig-3-8', 'Block Diagram', 'ESP-NOW', 'Wi-Fi', 'GAS', 'LINE Notify', 'สถาปัตยกรรม'],
    },
    {
      id: 'ch3-3-5-main-board',
      sectionId: 'chapter-3-hardware',
      category: CAT.ch3Hardware,
      title: {
        th: `3.5.1 ${schematics.mainBoard.title.th} (รูปที่ 3.9 • Pinout GPIO)`,
        en: `3.5.1 ${schematics.mainBoard.title.en} (Fig 3.9 • Full GPIO Pinout)`,
        jp: `3.5.1 ${schematics.mainBoard.title.jp}（図3.9・GPIOピン配置）`,
      },
      snippet: {
        th: 'ESP32-S3 DEVKIT: TFT ILI9341 (GPIO9–14), แป้นกด 4×3 (GPIO3,8,15,16,17,18,46), IR Sensor (GPIO7), Servo 5V (GPIO6) และ ESP-NOW',
        en: 'ESP32-S3 DEVKIT wiring: ILI9341 SPI (GPIO9–14), 4×3 Keypad (GPIO3,8,15,16,17,18,46), IR Sensor (GPIO7), 5V Servo (GPIO6), ESP-NOW.',
        jp: 'ESP32-S3配線：ILI9341（GPIO9〜14）、4×3キーパッド（GPIO3/8/15/16/17/18/46）、IR（GPIO7）、5Vサーボ（GPIO6）。',
      },
      keywords: [
        'fig-3-9',
        'ESP32-S3',
        'GPIO6',
        'GPIO7',
        'GPIO9',
        'GPIO10',
        'GPIO11',
        'GPIO12',
        'GPIO13',
        'GPIO14',
        'GPIO15',
        'GPIO16',
        'GPIO17',
        'GPIO18',
        'GPIO46',
        'ILI9341',
        'pinout',
        'schematic',
        'วงจร',
      ],
    },
    {
      id: 'ch3-3-5-audio-board',
      sectionId: 'chapter-3-hardware',
      category: CAT.ch3Hardware,
      title: {
        th: `3.5.2 ${schematics.audioBoard.title.th} (รูปที่ 3.10 • 6 ไฟล์เสียง MP3)`,
        en: `3.5.2 ${schematics.audioBoard.title.en} (Fig 3.10 • 6 SPIFFS MP3 Prompts)`,
        jp: `3.5.2 ${schematics.audioBoard.title.jp}（図3.10・6種MP3音声）`,
      },
      snippet: {
        th: 'ESP32 Receiver + SPIFFS + I2S DAC MAX98357A (GPIO4/5/6) รองรับคำสั่ง ESP-NOW: verify, success, drop, finish, error, welcome.mp3',
        en: 'ESP32 Audio Receiver + SPIFFS + MAX98357A I2S DAC (GPIO4/5/6) playing verify, success, drop, finish, error, and welcome.mp3 via ESP-NOW.',
        jp: 'ESP32音声受信基板＋SPIFFS＋I2S DAC（GPIO4/5/6）。ESP-NOW指令で6種類のMP3案内音声を再生。',
      },
      keywords: [
        'fig-3-10',
        'I2S',
        'MAX98357A',
        'SPIFFS',
        'GPIO4',
        'GPIO5',
        'GPIO6',
        'verify.mp3',
        'success.mp3',
        'drop.mp3',
        'finish.mp3',
        'error.mp3',
        'welcome.mp3',
        'ESP-NOW',
      ],
    }
  );

  // ---------------------------------------------------------------------------
  // 5. Chapter 3 — UML System Design Hub (3.6 – 3.10)
  // ---------------------------------------------------------------------------
  items.push({
    id: 'ch3-3-6-usecase-overview',
    sectionId: 'chapter-3-uml',
    category: CAT.ch3Uml,
    title: {
      th: `3.6 ${useCaseOverview.title.th} (รูปที่ 3.11 • UC01–UC09)`,
      en: `3.6 ${useCaseOverview.title.en} (Fig 3.11 • UC01–UC09)`,
      jp: `3.6 ${useCaseOverview.title.jp}（図3.11・UC01〜UC09）`,
    },
    snippet: useCaseOverview.description,
    keywords: ['fig-3-11', 'UML', 'Use Case', 'UC01', 'UC09', 'Actor', 'User', 'Shop', 'Admin', 'LINE API'],
  });

  for (const uc of useCaseOverview.useCases) {
    items.push({
      id: `ch3-uc-${uc.id.toLowerCase()}`,
      sectionId: 'chapter-3-uml',
      category: CAT.ch3Uml,
      title: {
        th: `${uc.id}: ${uc.title.th}`,
        en: `${uc.id}: ${uc.title.en}`,
        jp: `${uc.id}：${uc.title.jp}`,
      },
      snippet: {
        th: `${uc.tableNo.th} • ผู้ใช้งานหลัก: ${uc.primaryActor.th} • ${uc.postCondition.th}`,
        en: `${uc.tableNo.en} • Primary Actor: ${uc.primaryActor.en} • ${uc.postCondition.en}`,
        jp: `${uc.tableNo.jp}・主アクター：${uc.primaryActor.jp}・${uc.postCondition.jp}`,
      },
      keywords: [uc.id, 'Use Case', 'UML', uc.primaryActor.en, uc.tableNo.en],
    });
  }

  items.push(
    {
      id: 'ch3-3-7-class-diagram',
      sectionId: 'chapter-3-uml',
      category: CAT.ch3Uml,
      title: {
        th: `3.7 ${classDiagram.title.th} (รูปที่ 3.12 • 8 คลาส)`,
        en: `3.7 ${classDiagram.title.en} (Fig 3.12 • 8 Classes)`,
        jp: `3.7 ${classDiagram.title.jp}（図3.12・8クラス）`,
      },
      snippet: {
        th: `คลาสทั้งหมด: ${classDiagram.classes.map((c) => c.name).join(', ')}`,
        en: `All 8 classes: ${classDiagram.classes.map((c) => c.name).join(', ')}`,
        jp: `全8クラス：${classDiagram.classes.map((c) => c.name).join('、')}`,
      },
      keywords: ['fig-3-12', 'Class Diagram', 'UML', ...classDiagram.classes.map((c) => c.name)],
    },
    {
      id: 'ch3-3-8-sequence-diagrams',
      sectionId: 'chapter-3-uml',
      category: CAT.ch3Uml,
      title: {
        th: '3.8 แผนภาพลำดับเหตุการณ์ (Sequence Diagrams • รูป 3.13–3.21)',
        en: '3.8 Sequence Diagrams (SD01–SD09 • Figs 3.13–3.21)',
        jp: '3.8 シーケンス図（SD01〜SD09・図3.13〜3.21）',
      },
      snippet: {
        th: `ครบทั้ง ${sequenceDiagrams.length} แผนภาพ แสดงการโต้ตอบระหว่างผู้ใช้งาน, ตู้ ESP32, GAS API, Google Sheets และ LINE OA`,
        en: `All ${sequenceDiagrams.length} sequence diagrams detailing step-by-step lifelines across User, ESP32 Bin, GAS API, Sheets DB, and LINE OA.`,
        jp: `全${sequenceDiagrams.length}件のシーケンス図。利用者・ESP32回収機・GAS・DB・LINE OA間の詳細処理手順を解説。`,
      },
      keywords: ['Sequence Diagram', 'SD01', 'SD09', 'fig-3-13', 'fig-3-21', 'UML'],
    },
    {
      id: 'ch3-3-9-activity-diagrams',
      sectionId: 'chapter-3-uml',
      category: CAT.ch3Uml,
      title: {
        th: '3.9 แผนภาพกิจกรรม (Activity Diagrams • รูป 3.22–3.30)',
        en: '3.9 Activity Diagrams (AD01–AD09 • Figs 3.22–3.30)',
        jp: '3.9 アクティビティ図（AD01〜AD09・図3.22〜3.30）',
      },
      snippet: {
        th: `ครบทั้ง ${activityDiagrams.length} แผนภาพแบบ Swimlane แสดงขั้นตอนตัดสินใจตั้งแต่ลงทะเบียน หยอดขวด แลกคูปอง จนถึงแจ้งเตือนถังเต็ม`,
        en: `All ${activityDiagrams.length} swimlane activity diagrams mapping decisions from registration and bottle drop to coupon redemption and alerts.`,
        jp: `全${activityDiagrams.length}件のスイムレーン・アクティビティ図。登録から投入・クーポン交換・満杯通知までの分岐を網羅。`,
      },
      keywords: ['Activity Diagram', 'AD01', 'AD09', 'fig-3-22', 'fig-3-30', 'swimlane', 'UML'],
    },
    {
      id: 'ch3-3-10-state-machine',
      sectionId: 'chapter-3-uml',
      category: CAT.ch3Uml,
      title: {
        th: `3.10 ${stateDiagram.title.th} (รูปที่ 3.31 • 6 สถานะ)`,
        en: `3.10 ${stateDiagram.title.en} (Fig 3.31 • Interactive 6-State FSM)`,
        jp: `3.10 ${stateDiagram.title.jp}（図3.31・6状態ステートマシン）`,
      },
      snippet: stateDiagram.description,
      keywords: ['fig-3-31', 'State Machine', 'FSM', 'Ready', 'Verifying', 'Receiving', 'Processing', 'Bin Full', 'UML'],
    }
  );

  // ---------------------------------------------------------------------------
  // 6. Chapter 3 — Output/Input UI, ER Diagram, 6 DB Tables & Dev Specs (3.11 – 3.15)
  // ---------------------------------------------------------------------------
  items.push(
    {
      id: 'ch3-3-11-12-io-screens',
      sectionId: 'chapter-3-io-db',
      category: CAT.ch3Db,
      title: {
        th: '3.11–3.12 การออกแบบเอาต์พุตและอินพุต (15 หน้าจอ • รูป 3.32–3.46)',
        en: '3.11–3.12 Output & Input Screen Designs (15 Figures • Figs 3.32–3.46)',
        jp: '3.11–3.12 入出力画面設計ギャラリー（全15画面・図3.32〜3.46）',
      },
      snippet: {
        th: `รายงาน PDF/CSV, จอ TFT LCD Standby/Active/Saving, LINE Rich Menu ชาวบ้าน/ร้านค้า, หน้า Login และสิทธิ์ Admin/Moderator (${outputDesigns.items.length + inputDesigns.screens.length} ภาพ)`,
        en: `PDF/CSV reports, TFT LCD Standby/Active/Saving, Resident & Shop LINE Rich Menus, Invite Key ECO-XXXXX, and Admin/Moderator RBAC views.`,
        jp: 'PDF/CSV報告書、TFT液晶各画面、住民・店舗向けLINEリッチメニュー、招待キーおよび管理者・モデレーター画面。',
      },
      keywords: ['fig-3-32', 'fig-3-46', 'LCD', 'Rich Menu', 'Invite Key', 'ECO-XXXXX', 'Admin', 'Moderator', 'PDF', 'CSV'],
    },
    {
      id: 'ch3-3-13-er-diagram',
      sectionId: 'chapter-3-io-db',
      category: CAT.ch3Db,
      title: {
        th: `3.13 ${databaseDesign.title.th} (ER Diagram รูปที่ 3.47 • 6 ตาราง)`,
        en: `3.13 ${databaseDesign.title.en} (ER Diagram Fig 3.47 • 6 Tables)`,
        jp: `3.13 ${databaseDesign.title.jp}（ER図3.47・全6テーブル）`,
      },
      snippet: databaseDesign.erDescription,
      keywords: ['ER Diagram', 'fig-3-47', 'Database', 'ฐานข้อมูล', 'PK', 'FK', 'Schema', 'Data Dictionary'],
    }
  );

  // All 6 Database Tables (Tables 3.11 – 3.16)
  for (const tbl of databaseDesign.tables) {
    items.push({
      id: `ch3-db-${tbl.id}`,
      sectionId: 'chapter-3-io-db',
      category: CAT.ch3Db,
      title: {
        th: `${tbl.tableNo.th}: ตาราง ${tbl.tableName} (${tbl.displayName.th})`,
        en: `${tbl.tableNo.en}: Table ${tbl.tableName} (${tbl.displayName.en})`,
        jp: `${tbl.tableNo.jp}：${tbl.tableName} テーブル（${tbl.displayName.jp}）`,
      },
      snippet: tbl.description,
      keywords: [
        tbl.tableName,
        tbl.sectionNo,
        'table',
        'database',
        'PK',
        'FK',
        ...tbl.columns.map((c) => c.field),
      ],
    });
  }

  items.push({
    id: 'ch3-3-14-15-dev-env',
    sectionId: 'chapter-3-io-db',
    category: CAT.ch3Db,
    title: {
      th: `3.14–3.15 สเปกฮาร์ดแวร์และซอฟต์แวร์พัฒนา (${devEnvironment.hardwareItems.length} ฮาร์ดแวร์ • ${devEnvironment.softwareItems.length} ซอฟต์แวร์)`,
      en: `3.14–3.15 Development Hardware & Software Environment (${devEnvironment.hardwareItems.length} HW • ${devEnvironment.softwareItems.length} SW)`,
      jp: `3.14–3.15 開発環境スペック（ハードウェア${devEnvironment.hardwareItems.length}・ソフトウェア${devEnvironment.softwareItems.length}）`,
    },
    snippet: {
      th: 'Lenovo Legion 5 (Ryzen 7 5800H, 16GB RAM), ESP32 × 2, iPhone 16, Arduino IDE, GAS, Google Sheets, LINE API, GitHub OTA (.bin), Draw.io',
      en: 'Lenovo Legion 5 (Ryzen 7 5800H, 16 GB RAM), 2× ESP32, iPhone 16, Arduino IDE, Google Apps Script, GitHub OTA .bin, and Draw.io.',
      jp: 'Lenovo Legion 5（Ryzen 7 5800H / 16GB RAM）、ESP32×2、iPhone 16、Arduino IDE、GAS、GitHub OTA（.bin）、Draw.io。',
    },
    keywords: ['Lenovo Legion 5', 'Ryzen 7', '5800H', 'iPhone 16', 'OTA', '.bin', 'Draw.io', '3.14', '3.15'],
  });

  // ---------------------------------------------------------------------------
  // 7. Interactive 3-Panel Live Simulator
  // ---------------------------------------------------------------------------
  items.push(
    {
      id: 'sim-main-lab',
      sectionId: 'simulator',
      category: CAT.simulator,
      title: {
        th: 'เครื่องจำลองระบบ Eco-Bottle Bin 3 หน้าจอเชื่อมถึงกันแบบเรียลไทม์',
        en: 'Synchronized 3-Panel Smart Eco-Bottle Bin Live Simulator',
        jp: '3画面リアルタイム連動 スマートエコボトル回収機シミュレーター',
      },
      snippet: {
        th: 'ทดลองกดรหัส 0844369102 บนแป้น 4×3, หยอดขวดผ่าน IR + ฟังเสียง MP3 จริง, แลกคูปอง QR 5 บาท, สแกนร้านค้า LIFF และทดสอบ RBAC Admin/Moderator',
        en: 'Interactive 4×3 keypad (0844369102), IR bottle drop with real MP3 audio, LINE OA QR 5 THB coupon, LIFF shop scanner, and RBAC Admin/Moderator.',
        jp: '4×3キーパッド認証（0844369102）、実機MP3音声付きボトル投入、5バーツQR交換、店舗LIFFスキャン、RBAC管理画面をライブ体験。',
      },
      keywords: [
        'simulator',
        'demo',
        '0844369102',
        '0922720633',
        'QR',
        'LIFF',
        '150/150',
        'RBAC',
        'Moderator',
        'Admin',
        'audio',
        'จำลอง',
      ],
    },
    {
      id: 'sim-bin-full-reset',
      sectionId: 'simulator',
      category: CAT.simulator,
      title: {
        th: 'จำลองแจ้งเตือนถังเต็ม 150/150 ขวด และรหัสผู้ดูแลรีเซ็ต (#9999* / 0000000000*)',
        en: '150-Bottle Full Bin LINE Alert & Admin Reset Simulator',
        jp: '150本満杯LINE通知＆管理者リセット機能デモ',
      },
      snippet: {
        th: 'ทดสอบสถานะถังเต็ม 150 ขวด ล็อกฝาเซอร์โวอัตโนมัติ ส่งแจ้งเตือนเข้า LINE Notify และปลดล็อกรีเซ็ตทั้งจากแป้นกดและหน้า Admin Dashboard',
        en: 'Trigger 150/150 capacity lock, receive real-time LINE Notify alert, and reset the bin via keypad code (#9999*) or remote Admin command.',
        jp: '150本満杯ロック・LINE自動通知の発火から、キーパッド（#9999*）または管理画面からの遠隔リセットまで実演。',
      },
      keywords: ['150', 'FULL', '#9999*', '0000000000*', '8888888888*', 'LINE Notify', 'reset', 'ถังเต็ม'],
    }
  );

  // ---------------------------------------------------------------------------
  // 8. Gallery & Open-Source Code (from galleryAndCode.ts)
  // ---------------------------------------------------------------------------
  items.push(...GALLERY_CODE_SEARCH_ITEMS);

  // ---------------------------------------------------------------------------
  // 9. Bibliography & References (23 sources)
  // ---------------------------------------------------------------------------
  items.push(
    {
      id: 'ref-all-bibliography',
      sectionId: 'references',
      category: CAT.references,
      title: {
        th: `บรรณานุกรมและเอกสารอ้างอิงฉบับเต็ม (${referencesData.length} รายการ)`,
        en: `Complete Academic Bibliography (${referencesData.length} APA Citations)`,
        jp: `学術参考文献・引用資料一覧（全${referencesData.length}件・APA形式）`,
      },
      snippet: {
        th: 'เอกสารอ้างอิงภาษาไทย 10 รายการ และภาษาอังกฤษ 13 รายการ พร้อมตัวกรองตามภาษา/หมวดหมู่และปุ่มคัดลอกรูปแบบ APA',
        en: 'All 10 Thai and 13 English APA citations with language & category filters (Government, Journal, Theory, Technical) and 1-click copy.',
        jp: 'タイ語10件・英語13件のAPA形式参考文献。言語・カテゴリ別フィルタとワンクリックコピーに対応。',
      },
      keywords: [
        'bibliography',
        'references',
        'APA',
        '23',
        'กรมควบคุมมลพิษ',
        'เทศบาลตำบลบางกระสั้น',
        'Davis',
        'Espressif',
        'LINE Developers',
        'Google',
        'บรรณานุกรม',
        '参考文献',
      ],
    },
    {
      id: 'ref-technical-docs',
      sectionId: 'references',
      category: CAT.references,
      title: {
        th: 'เอกสารอ้างอิงด้านเทคนิค (Espressif ESP32, LINE API, Google Cloud & I2S)',
        en: 'Technical Reference Manuals (Espressif ESP32, LINE API, Google Cloud & I2S)',
        jp: '技術リファレンス文献（Espressif ESP32 / LINE API / Google Cloud / I2S）',
      },
      snippet: {
        th: 'แหล่งข้อมูลทางการจาก Espressif Systems, LINE Developers, Google Apps Script, ILI9341 และ Analog Devices MAX98357A',
        en: 'Official specifications from Espressif Systems, LINE Developers, Google Apps Script, ILI9341 TFT, and MAX98357A I2S DAC.',
        jp: 'Espressif、LINE Developers、Google Apps Script、ILI9341、MAX98357Aの公式技術仕様書。',
      },
      keywords: ['Espressif', 'MAX98357A', 'ILI9341', 'Google Developers', 'LINE Developers', 'technical'],
    }
  );

  return items;
}

export const SEARCH_INDEX: SearchItem[] = buildSearchIndex();
