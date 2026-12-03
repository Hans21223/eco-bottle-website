import type { LocalizedText, SearchItem } from '../types/content';

export type PhotoCategory = 'all' | 'exhibition' | 'award' | 'media' | 'hardware';

export interface GalleryPhotoItem {
  id: string;
  figureNo: string;
  path: string;
  category: Exclude<PhotoCategory, 'all'>;
  width: number;
  height: number;
  objectPosition: 'object-top' | 'object-center';
  bentoSpan: string;
  aspectClass: string;
  title: LocalizedText;
  caption: LocalizedText;
  badgeText: LocalizedText;
  sourceLabel: LocalizedText;
  sourceUrl: string;
}

export interface AchievementHighlight {
  id: string;
  metric: LocalizedText;
  title: LocalizedText;
  detail: LocalizedText;
  accent: 'amber' | 'emerald' | 'sky' | 'rose' | 'line';
}

export interface RepoItem {
  id: string;
  name: string;
  fullName: string;
  url: string;
  language: string;
  languageColor: string;
  architectureBadge: LocalizedText;
  description: LocalizedText;
  files: string[];
  highlights: LocalizedText[];
  primarySnippetId?: string;
  isAudioPack?: boolean;
}

export interface CodeSnippetItem {
  id: string;
  repoId: string;
  repoName: string;
  repoUrl: string;
  filename: string;
  language: 'cpp' | 'html';
  languageLabel: string;
  tabLabel: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  tags: string[];
  hasRedactedSecrets: boolean;
  code: string;
}

export interface AudioPromptItem {
  id: string;
  commandId: number;
  filename: string;
  spiffsPath: string;
  path: string;
  sizeBytes: number;
  sizeLabel: string;
  label: LocalizedText;
  trigger: LocalizedText;
  accent: 'emerald' | 'sky' | 'amber' | 'violet' | 'rose' | 'line';
}

export const PORTFOLIO_URL = 'https://thanankrid-portfolio-fawn.vercel.app/';
export const GITHUB_PROFILE_URL = 'https://github.com/Hans21223';

export const GALLERY_CODE_STRINGS = {
  sectionHeader: {
    chapterLabel: {
      th: 'หลักฐานผลงานจริงและซอร์สโค้ด',
      en: 'Real Impact, Gallery & Open-Source Code',
      jp: '実績フォトギャラリー・オープンソース実装',
    },
    title: {
      th: 'คลังภาพผลงานจริง รางวัลระดับประเทศ และซอร์สโค้ด GitHub',
      en: 'Real-World Photo Gallery, Awards & Open-Source Code Showcase',
      jp: '実機フォトギャラリー・受賞実績・GitHubソースコード公開',
    },
    subtitle: {
      th: 'หลักฐานการสร้างตู้จริง การคว้าทุนสนับสนุนรวม 33,000 บาท การออกอากาศข่าวช่อง Amarin TV 34 HD พร้อมซอร์สโค้ดเฟิร์มแวร์ ESP32-S3, ESP-NOW Audio, LINE LIFF และคลังเสียง MP3 จริงจาก GitHub Hans21223',
      en: 'Authentic field photography from VRU exhibitions, 33,000 THB in total funding awards, Amarin TV national news coverage, plus inspectable ESP32-S3, ESP-NOW I2S audio, LINE LIFF QR scanner code, and live SPIFFS MP3 prompts from GitHub Hans21223.',
      jp: 'VRU展示会の実機写真、総額33,000バーツの開発助成・受賞、Amarin TV全国ニュース取材の記録に加え、GitHub（Hans21223）のESP32-S3ファームウェア、ESP-NOW音声基板、LINE LIFFスキャナー実装コードおよび実機MP3音声を直接閲覧・試聴できます。',
    },
  },
  impactBanner: {
    eyebrow: {
      th: 'ความสำเร็จและผลกระทบเชิงประจักษ์ • Social Engineer Concept 2026',
      en: 'Verified Real-World Recognition • Social Engineer Concept 2026',
      jp: '実証された社会的インパクト • Social Engineer Concept 2026',
    },
    headline: {
      th: 'จากโครงงานนักศึกษาสู่ต้นแบบจริงในชุมชนบางเคียน ซอย 9',
      en: 'From Student Capstone to Funded Community Deployment in Bang Khian Soi 9',
      jp: '学生研究からバンキエン・ソイ9地域への実社会展開へ',
    },
    description: {
      th: 'ผลงานได้รับทุนสนับสนุนพัฒนาต้นแบบ 30,000 บาท พร้อมรางวัลชมเชยอีก 3,000 บาท (รวม 33,000 บาท) ได้รับการเผยแพร่ผ่านสื่อระดับประเทศ และติดตั้งนำร่องจริง ณ ร้านของชำป้าเพ็ญ ชุมชนบางเคียน ซอย 9',
      en: 'Awarded a 30,000 THB prototype development grant plus a 3,000 THB Honorable Mention Award (33,000 THB total), featured on national television, and piloted directly at Pa Phen Grocery Store in Bang Khian Soi 9.',
      jp: '開発助成金30,000バーツおよび奨励賞3,000バーツ（計33,000バーツ）を獲得。全国テレビ報道で紹介され、バンキエン・ソイ9地域の地域商店（パーペン商店）にてパイロット運用を実施しました。',
    },
    portfolioCta: {
      th: 'ชมพอร์ตโฟลิโอต้นฉบับ',
      en: 'View Original Portfolio',
      jp: '開発者ポートフォリオを見る',
    },
  },
  gallery: {
    heading: {
      th: 'คลังภาพผลงานจริงและเบื้องหลังการพัฒนา',
      en: 'Authentic Project Photo Gallery',
      jp: 'プロジェクト実機・活動フォトギャラリー',
    },
    subheading: {
      th: 'คลิกที่ภาพใดก็ได้เพื่อเปิดดูความละเอียดเต็มจอในโหมด Lightbox',
      en: 'Click any photo to inspect full resolution in the Lightbox viewer',
      jp: '各写真をクリックするとライトボックスで高解像度表示できます',
    },
    categories: {
      all: { th: 'ทั้งหมด', en: 'All Photos', jp: 'すべて' },
      exhibition: { th: 'นิทรรศการ & เวทีนำเสนอ', en: 'Exhibitions', jp: '展示・発表' },
      award: { th: 'รางวัล & ทุนสนับสนุน', en: 'Awards & Grants', jp: '受賞・助成' },
      media: { th: 'สื่อมวลชน', en: 'Media Coverage', jp: 'メディア掲載' },
      hardware: { th: 'ประกอบฮาร์ดแวร์', en: 'Hardware Build', jp: '実機製作' },
    } as Record<PhotoCategory, LocalizedText>,
    showingCount: {
      th: 'แสดงภาพผลงาน',
      en: 'Showing',
      jp: '表示件数',
    },
    photosUnit: {
      th: 'ภาพ',
      en: 'photos',
      jp: '枚',
    },
    zoomHint: {
      th: 'ขยายภาพเต็ม',
      en: 'Inspect Full Photo',
      jp: '拡大表示',
    },
    attributionPrefix: {
      th: 'แหล่งที่มาภาพถ่าย:',
      en: 'Photo Credit:',
      jp: '写真出典:',
    },
    attributionSource: {
      th: 'พอร์ตโฟลิโอธนัญกฤดิ (VRU Social Engineer)',
      en: 'Thanankrid Portfolio & VRU Exhibition',
      jp: 'Thanankridポートフォリオ・VRU展示会',
    },
  },
  codeShowcase: {
    eyebrow: {
      th: 'ซอร์สโค้ดโอเพนซอร์สจริง • github.com/Hans21223',
      en: 'Real Open-Source Codebase • github.com/Hans21223',
      jp: 'オープンソース実装 • github.com/Hans21223',
    },
    heading: {
      th: 'สำรวจคลังซอร์สโค้ดจริงทั้ง 4 Repository',
      en: 'Open-Source Code Explorer (4 Production Repositories)',
      jp: 'オープンソースコード・エクスプローラー（全4リポジトリ）',
    },
    subheading: {
      th: 'ตรวจสอบสถาปัตยกรรมเฟิร์มแวร์ Dual-Core FreeRTOS, ระบบรับเสียงไร้สาย ESP-NOW I2S DAC, เว็บสแกนคูปอง LINE LIFF v2 และชุดไฟล์เสียง SPIFFS MP3 ที่ใช้งานจริงบนตู้ต้นแบบ',
      en: 'Explore the actual Dual-Core FreeRTOS firmware, ESP-NOW I2S DAC audio receiver, LINE LIFF v2 partner shop QR scanner, and SPIFFS MP3 audio pack deployed on the working bin.',
      jp: '実機で稼働するデュアルコアFreeRTOSファームウェア、ESP-NOW I2S DAC音声受信基板、提携店舗向けLINE LIFF v2 QRスキャナー、SPIFFS用MP3音声パックを詳しく確認できます。',
    },
    visitGithubProfile: {
      th: 'เปิด GitHub Hans21223',
      en: 'Visit github.com/Hans21223',
      jp: 'GitHubプロフィールを開く',
    },
    filesLabel: {
      th: 'ไฟล์หลัก',
      en: 'Key Files',
      jp: '主要ファイル',
    },
    inspectCodeBtn: {
      th: 'ดูโค้ดใน IDE',
      en: 'Inspect Code',
      jp: 'コードを見る',
    },
    previewAudioBtn: {
      th: 'ทดลองฟังเสียง MP3',
      en: 'Preview MP3 Pack',
      jp: 'MP3音声を試聴',
    },
    openRepoBtn: {
      th: 'เปิด GitHub',
      en: 'GitHub',
      jp: 'GitHub',
    },
    ideHeading: {
      th: 'หน้าต่างสำรวจซอร์สโค้ด (Interactive Code Viewer)',
      en: 'Interactive Production Code Viewer',
      jp: 'インタラクティブ・ソースコードビューア',
    },
    copyCode: {
      th: 'คัดลอกโค้ด',
      en: 'Copy Code',
      jp: 'コードをコピー',
    },
    copiedCode: {
      th: 'คัดลอกแล้ว!',
      en: 'Copied!',
      jp: 'コピーしました',
    },
    copiedToast: {
      th: 'คัดลอกซอร์สโค้ดไปยังคลิปบอร์ดเรียบร้อยแล้ว',
      en: 'Source snippet copied to clipboard',
      jp: 'ソースコードをクリップボードにコピーしました',
    },
    viewOnGithub: {
      th: 'เปิดบน GitHub',
      en: 'View on GitHub',
      jp: 'GitHubで見る',
    },
    linesUnit: {
      th: 'บรรทัด',
      en: 'lines',
      jp: '行',
    },
    redactedBadge: {
      th: 'ปกปิดรหัสลับเพื่อความปลอดภัย',
      en: 'Secrets Redacted Safely',
      jp: '認証情報は安全にマスク済み',
    },
  },
  audioPack: {
    badge: {
      th: 'SPIFFS MP3 Pack • บอร์ดเสียง ESP32 + MAX98357A',
      en: 'SPIFFS MP3 Pack • ESP32 Audio Board + MAX98357A',
      jp: 'SPIFFS MP3音声パック • ESP32音声基板 + MAX98357A',
    },
    title: {
      th: 'ทดลองฟังไฟล์เสียงจริงทั้ง 6 คำสั่งจากคลัง Ecobottlesound.mp3',
      en: 'Live Preview: All 6 Real Voice Prompts from Ecobottlesound.mp3',
      jp: '実機音声プレビュー：Ecobottlesound.mp3 全6種類のMP3ファイル',
    },
    subtitle: {
      th: 'ไฟล์เสียง MP3 ต้นฉบับ (รวม 718 KB) ที่จัดเก็บในหน่วยความจำ SPIFFS ของบอร์ดเสียง ESP32 และสั่งเล่นแบบไร้สายผ่าน ESP-NOW ตามหมายเลขคำสั่ง (CMD)',
      en: 'Authentic MP3 audio files (718 KB total) stored on the secondary ESP32 SPIFFS flash and triggered wirelessly via ESP-NOW command IDs.',
      jp: 'ESP32音声基板のSPIFFSフラッシュに格納された実機MP3音声（計718 KB）。ESP-NOW無線コマンドIDに応じて即座に再生されます。',
    },
    playLabel: {
      th: 'เล่นเสียง',
      en: 'Play',
      jp: '再生',
    },
    stopLabel: {
      th: 'หยุดเล่น',
      en: 'Stop',
      jp: '停止',
    },
    playingStatus: {
      th: 'กำลังเล่นเสียง...',
      en: 'Playing...',
      jp: '再生中...',
    },
    errorStatus: {
      th: 'ไม่สามารถเล่นไฟล์เสียงนี้ได้ในเบราว์เซอร์ขณะนี้',
      en: 'Unable to play this audio file in the current browser session.',
      jp: '現在のブラウザ環境ではこの音声を再生できませんでした。',
    },
    pinoutNote: {
      th: 'ขา I2S DAC (MAX98357A): LRC=GPIO4 • BCLK=GPIO5 • DOUT=GPIO6',
      en: 'I2S DAC (MAX98357A) Pinout: LRC=GPIO4 • BCLK=GPIO5 • DOUT=GPIO6',
      jp: 'I2S DAC（MAX98357A）ピン配置：LRC=GPIO4・BCLK=GPIO5・DOUT=GPIO6',
    },
    soundOnChip: {
      th: 'เสียงเปิดอยู่',
      en: 'Audio On',
      jp: '音声オン',
    },
    soundOffChip: {
      th: 'ปิดเสียงอยู่',
      en: 'Muted',
      jp: 'ミュート中',
    },
    soundMutedNotice: {
      th: 'ระบบเสียงถูกปิดไว้ในการตั้งค่า — กดปุ่มเปิดเสียงเพื่อทดลองฟังไฟล์ MP3 จริง',
      en: 'Global sound is muted in Settings — unmute to preview the real ESP32 MP3 voice prompts.',
      jp: '設定で音声がミュートになっています — ミュート解除して実機MP3音声を試聴できます。',
    },
    unmuteBtn: {
      th: 'เปิดเสียง',
      en: 'Unmute Audio',
      jp: '音声をオンにする',
    },
  },
};

export const ACHIEVEMENT_HIGHLIGHTS: AchievementHighlight[] = [
  {
    id: 'ach-grant-30k',
    metric: {
      th: '30,000 ฿',
      en: '30,000 THB',
      jp: '30,000 THB',
    },
    title: {
      th: 'ทุนสนับสนุนพัฒนาโครงการ',
      en: 'Development Funding Grant',
      jp: 'プロジェクト開発助成金',
    },
    detail: {
      th: 'Social Engineer Concept 2026 มรภ.วไลยอลงกรณ์ฯ',
      en: 'Social Engineer Concept 2026 at VRU',
      jp: 'VRU Social Engineer Concept 2026 採択',
    },
    accent: 'amber',
  },
  {
    id: 'ach-award-3k',
    metric: {
      th: '3,000 ฿',
      en: '3,000 THB',
      jp: '3,000 THB',
    },
    title: {
      th: 'รางวัลชมเชย',
      en: 'Honorable Mention Award',
      jp: '奨励賞受賞',
    },
    detail: {
      th: 'รวมเงินสนับสนุนทั้งสิ้น 33,000 บาท',
      en: 'Combined funding totaling 33,000 THB',
      jp: '助成金・賞金総額 33,000バーツ',
    },
    accent: 'emerald',
  },
  {
    id: 'ach-amarin-tv',
    metric: {
      th: 'Amarin TV',
      en: 'Amarin TV 34',
      jp: 'Amarin TV',
    },
    title: {
      th: 'ออกอากาศข่าวระดับประเทศ',
      en: 'National TV News Feature',
      jp: '全国テレビニュースで紹介',
    },
    detail: {
      th: 'สัมภาษณ์นวัตกรรมตู้รับขวดเพื่อชุมชนบางเคียน',
      en: 'Interviewed on Bang Khian eco-bin innovation',
      jp: 'バンキエン地域の環境イノベーションとして取材',
    },
    accent: 'rose',
  },
  {
    id: 'ach-vru-showcase',
    metric: {
      th: 'VRU 2026',
      en: 'VRU Showcase',
      jp: 'VRU展示会',
    },
    title: {
      th: 'วิศวกรสังคมเพื่อความยั่งยืน',
      en: 'Sustainability & Showcase',
      jp: '持続可能性・社会工学表彰',
    },
    detail: {
      th: 'รับเกียรติบัตรเวที VRU Sustainability & Showcase',
      en: 'Certified at VRU Social Engineer Showcase',
      jp: 'VRU Social Engineer Showcaseにて表彰状授与',
    },
    accent: 'sky',
  },
  {
    id: 'ach-field-pilot',
    metric: {
      th: 'ซอย 9',
      en: 'Soi 9 Pilot',
      jp: 'ソイ9実装',
    },
    title: {
      th: 'ติดตั้งนำร่องพื้นที่จริง',
      en: 'Live Community Deployment',
      jp: '地域パイロット実運用',
    },
    detail: {
      th: 'ร้านของชำป้าเพ็ญ ชุมชนบางเคียน อ.บางปะอิน',
      en: 'Pa Phen Grocery Store, Bang Khian, Ayutthaya',
      jp: 'アユタヤ県バンキエン・パーペン商店に設置',
    },
    accent: 'line',
  },
];

export const GALLERY_PHOTOS: GalleryPhotoItem[] = [
  {
    id: 'portfolio-1',
    figureNo: 'PHOTO 01',
    path: 'assets/portfolio/portfolio-1.jpg',
    category: 'award',
    width: 1400,
    height: 1050,
    objectPosition: 'object-top',
    bentoSpan: 'lg:col-span-6',
    aspectClass: 'aspect-[4/3]',
    badgeText: {
      th: 'ทุนสนับสนุน 30,000 บาท',
      en: '30,000 THB Grant',
      jp: '助成金 30,000 THB',
    },
    title: {
      th: 'คว้าเงินรางวัลสนับสนุนพัฒนาโครงการ 30,000 บาท',
      en: 'Awarded 30,000 THB Project Development Grant',
      jp: '開発助成金 30,000バーツ獲得',
    },
    caption: {
      th: 'ทีมผู้พัฒนาแสดงป้ายเงินรางวัลสนับสนุนพัฒนาโครงการ 30,000 บาท จากโครงการ Social Engineer Concept 2026 (รวมทุนสนับสนุนทั้งหมด 33,000 บาท) เพื่อนำไปสร้างตู้รับขวดอัจฉริยะติดตั้งจริงในชุมชนบางเคียน',
      en: 'Team members celebrating the 30,000 THB development grant under Social Engineer Concept 2026 (33,000 THB combined funding) to build and deploy the Smart Eco-Bottle Bin for Bang Khian Community.',
      jp: 'Social Engineer Concept 2026にて開発助成金30,000バーツ（総額33,000バーツ）を獲得した開発チーム。バンキエン地域への実機製作・設置資金として活用されました。',
    },
    sourceLabel: {
      th: 'พอร์ตโฟลิโอธนัญกฤดิ',
      en: 'thanankrid-portfolio-fawn.vercel.app',
      jp: 'Thanankridポートフォリオ',
    },
    sourceUrl: PORTFOLIO_URL,
  },
  {
    id: 'exhibition-vru',
    figureNo: 'PHOTO 02',
    path: 'assets/photos/exhibition-vru.jpg',
    category: 'exhibition',
    width: 1024,
    height: 682,
    objectPosition: 'object-center',
    bentoSpan: 'lg:col-span-6',
    aspectClass: 'aspect-[4/3]',
    badgeText: {
      th: 'บูธนิทรรศการ VRU',
      en: 'VRU Exhibition Booth',
      jp: 'VRU 展示ブース',
    },
    title: {
      th: 'บูธนิทรรศการวิศวกรสังคม VRU พร้อมโปสเตอร์และตู้ต้นแบบจริง',
      en: 'VRU Social Engineer Exhibition Booth & Live Prototype',
      jp: 'VRU社会工学展示ブース・ポスターと実機プロトタイプ',
    },
    caption: {
      th: 'การจัดแสดงต้นแบบตู้รับขวดสีเหลืองพร้อมบอร์ดวิชาการ "Community EcoBottle เพื่อชุมชนบางเคียน ซอย 9" นำเสนอการวิเคราะห์ปัญหา 6 มิติ นาฬิกาชีวิตช่วง 07:00–09:00 น. และจุดติดตั้งนำร่อง ณ ร้านของชำป้าเพ็ญ',
      en: 'Presenting the working yellow Eco-Bottle kiosk and full research poster ("Community EcoBottle for Bang Khian Soi 9"), highlighting 6-dimension problem analysis, 07:00–09:00 peak waste hours, and the Pa Phen Grocery Store pilot site.',
      jp: '黄色い回収機実機と研究ポスター「Community EcoBottle（バンキエン・ソイ9）」を展示。6次元課題分析、朝7〜9時の廃棄ピーク分析、および地域商店での導入計画を紹介しました。',
    },
    sourceLabel: {
      th: 'นิทรรศการ VRU',
      en: 'VRU Exhibition Showcase',
      jp: 'VRU 学術展示会',
    },
    sourceUrl: PORTFOLIO_URL,
  },
  {
    id: 'portfolio-2',
    figureNo: 'PHOTO 03',
    path: 'assets/portfolio/portfolio-2.jpg',
    category: 'exhibition',
    width: 1050,
    height: 1400,
    objectPosition: 'object-top',
    bentoSpan: 'lg:col-span-4',
    aspectClass: 'aspect-[4/5]',
    badgeText: {
      th: 'นำเสนอสดบนเวที',
      en: 'Live Stage Pitch',
      jp: 'ステージ発表',
    },
    title: {
      th: 'การนำเสนอสดบนเวทีประกวด "Community EcoBottle"',
      en: 'Live Stage Pitch with Working Smart Bin Prototype',
      jp: '実機を交えた「Community EcoBottle」ステージピッチ',
    },
    caption: {
      th: 'นักศึกษาวิทยาการคอมพิวเตอร์ทั้ง 3 คน นำเสนอแนวคิดและสาธิตการทำงานของตู้รับขวดอัจฉริยะสีเหลืองสดบนเวทีต่อหน้าคณะกรรมการวิศวกรสังคม มหาวิทยาลัยราชภัฏวไลยอลงกรณ์ฯ',
      en: 'All three Computer Science students pitching "Community EcoBottle" live on stage alongside the powered yellow IoT recycling kiosk before the VRU Social Engineer judging panel.',
      jp: 'コンピュータサイエンス学科の学生3名が、稼働する黄色いIoT回収機プロトタイプをステージ上に持ち込み、VRU審査員の前でライブプレゼンテーションを実施。',
    },
    sourceLabel: {
      th: 'พอร์ตโฟลิโอธนัญกฤดิ',
      en: 'thanankrid-portfolio-fawn.vercel.app',
      jp: 'Thanankridポートフォリオ',
    },
    sourceUrl: PORTFOLIO_URL,
  },
  {
    id: 'portfolio-3',
    figureNo: 'PHOTO 04',
    path: 'assets/portfolio/portfolio-3.jpg',
    category: 'award',
    width: 1041,
    height: 1400,
    objectPosition: 'object-top',
    bentoSpan: 'lg:col-span-4',
    aspectClass: 'aspect-[4/5]',
    badgeText: {
      th: 'รางวัลชมเชย 3,000 บาท',
      en: '3,000 THB Honorable Mention',
      jp: '奨励賞 3,000 THB',
    },
    title: {
      th: 'ทีมผู้พัฒนาครบทั้ง 3 คน พร้อมรางวัลชมเชย 3,000 บาท',
      en: 'Full 3-Member Team Holding the 3,000 THB Honorable Mention Award',
      jp: '開発メンバー3名全員と奨励賞 3,000バーツ',
    },
    caption: {
      th: 'นายธนัญกฤดิ ไชยชนะ, นายภัทรชัย อ่วมพันธ์ และนายกานต์ ไชยวิเศษสกุล ถ่ายภาพร่วมกับตู้รับขวดอัจฉริยะและป้ายเงินรางวัลสนับสนุน 3,000 บาท รางวัลชมเชยบนเวทีประกวด',
      en: 'Thanankrid Chaichana, Phattharachai Ouampan, and Kan Chaiwisetsakul on stage with the Smart Eco-Bottle Bin holding the 3,000 THB Honorable Mention Award plaque.',
      jp: 'タナンクリット、パッタラチャイ、カンの開発者3名全員が、スマートエコボトル回収機および奨励賞（3,000バーツ）パネルと共にステージ上で記念撮影。',
    },
    sourceLabel: {
      th: 'พอร์ตโฟลิโอธนัญกฤดิ',
      en: 'thanankrid-portfolio-fawn.vercel.app',
      jp: 'Thanankridポートフォリオ',
    },
    sourceUrl: PORTFOLIO_URL,
  },
  {
    id: 'portfolio-4',
    figureNo: 'PHOTO 05',
    path: 'assets/portfolio/portfolio-4.jpg',
    category: 'hardware',
    width: 1051,
    height: 1400,
    objectPosition: 'object-top',
    bentoSpan: 'lg:col-span-4',
    aspectClass: 'aspect-[4/5]',
    badgeText: {
      th: 'ดีไซน์ตู้และอินโฟกราฟิก',
      en: 'Kiosk Branding & UI',
      jp: '筐体デザイン・案内',
    },
    title: {
      th: 'มุมมองด้านหน้าตู้ต้นแบบ: โมดูลจอ LCD และคู่มือ 3 ขั้นตอน',
      en: 'Front Kiosk View: Top LCD Module & 3-Step Resident Guide',
      jp: '実機正面：上部TFT液晶ユニットと住民向け3ステップ案内',
    },
    caption: {
      th: 'ภาพด้านหน้าตู้ Community EcoBottle แสดงกล่องควบคุมจอ TFT LCD และแป้นกดด้านบน พร้อมป้ายอินโฟกราฟิก 3 ขั้นตอนเข้าใจง่าย ("ขวดเปล่า มีค่า อย่าทิ้ง! หย่อนปุ๊บ รับแต้มปั๊บ!") เพื่อรองรับผู้ใช้ทุกช่วงวัย',
      en: 'Front view highlighting the weather-protected top TFT LCD + keypad enclosure and high-contrast 3-step community instructions ("Empty bottles have value — Drop & earn points instantly!") designed for all ages.',
      jp: '筐体上部の防水TFT液晶・キーパッド収納ボックスと、高齢者にも直感的に分かる3ステップ利用案内グラフィック（「入れてすぐポイント獲得」）を備えた完成実機の正面ビュー。',
    },
    sourceLabel: {
      th: 'พอร์ตโฟลิโอธนัญกฤดิ',
      en: 'thanankrid-portfolio-fawn.vercel.app',
      jp: 'Thanankridポートフォリオ',
    },
    sourceUrl: PORTFOLIO_URL,
  },
  {
    id: 'portfolio-5',
    figureNo: 'PHOTO 06',
    path: 'assets/portfolio/portfolio-5.jpg',
    category: 'award',
    width: 1400,
    height: 1051,
    objectPosition: 'object-top',
    bentoSpan: 'lg:col-span-6',
    aspectClass: 'aspect-[4/3]',
    badgeText: {
      th: 'อาจารย์ที่ปรึกษา VRU',
      en: 'VRU Faculty Advisors',
      jp: 'VRU 指導教員と受賞',
    },
    title: {
      th: 'ร่วมแสดงความยินดีกับคณาจารย์ที่ปรึกษา VRU บนเวทีรางวัล',
      en: 'Celebrating the Award with VRU Faculty Advisors',
      jp: 'VRU指導教員と共に受賞を祝福',
    },
    caption: {
      th: 'ตัวแทนคณะผู้จัดทำร่วมถ่ายภาพที่ระลึกพร้อมป้ายเงินรางวัลสนับสนุนกับคณาจารย์ที่ปรึกษา มหาวิทยาลัยราชภัฏวไลยอลงกรณ์ ในพระบรมราชูปถัมภ์ ผู้ให้คำแนะนำด้านวิจัยชุมชนและวิศวกรรมระบบ',
      en: 'Team lead celebrating the Social Engineer Concept 2026 award alongside Valaya Alongkorn Rajabhat University faculty advisors who guided the community research and engineering methodology.',
      jp: '地域調査手法とシステム工学設計を指導してくださったワライアロンコーン・ラチャパット大学の指導教員の先生方と共に、ステージ上で受賞の喜びを分かち合う様子。',
    },
    sourceLabel: {
      th: 'พอร์ตโฟลิโอธนัญกฤดิ',
      en: 'thanankrid-portfolio-fawn.vercel.app',
      jp: 'Thanankridポートフォリオ',
    },
    sourceUrl: PORTFOLIO_URL,
  },
  {
    id: 'portfolio-7',
    figureNo: 'PHOTO 07',
    path: 'assets/portfolio/portfolio-7.jpg',
    category: 'exhibition',
    width: 1100,
    height: 733,
    objectPosition: 'object-center',
    bentoSpan: 'lg:col-span-6',
    aspectClass: 'aspect-[4/3]',
    badgeText: {
      th: 'Sustainability Showcase',
      en: 'VRU Sustainability Stage',
      jp: 'VRU持続可能性表彰',
    },
    title: {
      th: 'รับเกียรติบัตรเวที VRU Sustainability & Showcase วิศวกรสังคม',
      en: 'Certificate Recognition at VRU Sustainability & Showcase',
      jp: 'VRU Sustainability & Showcase 表彰状授与',
    },
    caption: {
      th: 'คณะผู้จัดทำและอาจารย์ที่ปรึกษาขึ้นรับเกียรติบัตรบนเวทีการนำเสนอผลงานนักศึกษาวิศวกรสังคม (VRU Sustainability & Showcase) ในฐานะนวัตกรรมต้นแบบด้านการจัดการขยะอย่างยั่งยืน',
      en: 'Students and faculty advisor receiving official recognition certificates on the "VRU Sustainability & Showcase — Social Engineer Student Innovation" main stage.',
      jp: '「VRU Sustainability & Showcase（社会工学学生イノベーション発表会）」のメインステージにて、持続可能な廃棄物管理モデルとして表彰状を授与された瞬間。',
    },
    sourceLabel: {
      th: 'พอร์ตโฟลิโอธนัญกฤดิ',
      en: 'thanankrid-portfolio-fawn.vercel.app',
      jp: 'Thanankridポートフォリオ',
    },
    sourceUrl: PORTFOLIO_URL,
  },
  {
    id: 'portfolio-6',
    figureNo: 'PHOTO 08',
    path: 'assets/portfolio/portfolio-6.jpg',
    category: 'media',
    width: 507,
    height: 1100,
    objectPosition: 'object-top',
    bentoSpan: 'lg:col-span-5',
    aspectClass: 'aspect-[16/11]',
    badgeText: {
      th: 'สื่อมวลชน Amarin TV 34 HD',
      en: 'Amarin TV National News',
      jp: 'Amarin TV 全国報道',
    },
    title: {
      th: 'ออกอากาศสัมภาษณ์ข่าวระดับประเทศทางช่อง Amarin TV 34 HD',
      en: 'National News Interview on Amarin TV 34 HD',
      jp: 'タイ全国放送 Amarin TV 34 HD ニュース取材',
    },
    caption: {
      th: 'สถานีโทรทัศน์ Amarin TV 34 HD สัมภาษณ์และเผยแพร่นวัตกรรมตู้รับขวดอัจฉริยะ Eco-Bottle Bin ผ่านช่องทางข่าวออนไลน์และถ่ายทอดสด เพื่อเป็นแบบอย่างการใช้เทคโนโลยี IoT และ LINE OA แก้ปัญหาขยะชุมชน',
      en: 'Featured in national television news coverage on Amarin TV 34 HD interviewing the developer team on how the IoT Eco-Bottle Bin and LINE OA reward loop motivate grassroots recycling in Bang Khian.',
      jp: 'タイの大手全国テレビ局 Amarin TV 34 HD のニュース番組・ライブ配信にて、IoTとLINE OAを活用したバンキエン地域のリサイクル推進モデルとして開発メンバーが取材を受けました。',
    },
    sourceLabel: {
      th: 'Amarin TV / พอร์ตโฟลิโอ',
      en: 'Amarin TV via Portfolio',
      jp: 'Amarin TV・ポートフォリオ',
    },
    sourceUrl: PORTFOLIO_URL,
  },
  {
    id: 'portfolio-8',
    figureNo: 'PHOTO 09',
    path: 'assets/portfolio/portfolio-8.jpg',
    category: 'hardware',
    width: 1100,
    height: 619,
    objectPosition: 'object-center',
    bentoSpan: 'lg:col-span-7',
    aspectClass: 'aspect-[16/10]',
    badgeText: {
      th: 'เบื้องหลังการประกอบตู้จริง',
      en: 'Hardware Fabrication',
      jp: 'ハードウェア製作現場',
    },
    title: {
      th: 'เบื้องหลังการเจาะติดตั้งท่อ PVC รับขวดและกล่องวงจรกันน้ำ',
      en: 'Workshop Fabrication: PVC Bottle Intake Chute & Electronics Box',
      jp: '実機製作ワークショップ：PVC投入口と防水電子ボックスの組付け',
    },
    caption: {
      th: 'ภาพเบื้องหลังงานประกอบฮาร์ดแวร์จริง — การเจาะยึดท่อ PVC ช่องหยอดขวดสำหรับติดตั้งเซนเซอร์ IR และเซอร์โวมอเตอร์กันโกง พร้อมติดตั้งกล่องกันน้ำสำหรับบอร์ด ESP32-S3 บนฝาถังสีเหลือง',
      en: 'Hands-on workshop fabrication — precision drilling and mounting the PVC bottle intake chute (housing the IR optical sensor and anti-cheat servo flap) alongside the waterproof ESP32-S3 junction box onto the yellow bin lid.',
      jp: '実機製作の舞台裏 — IRセンサーと不正防止サーボ機構を収めるPVC製ボトル投入口およびESP32-S3用防水ボックスを黄色い回収機の蓋へ精密に穴あけ・固定している作業風景。',
    },
    sourceLabel: {
      th: 'พอร์ตโฟลิโอธนัญกฤดิ',
      en: 'thanankrid-portfolio-fawn.vercel.app',
      jp: 'Thanankridポートフォリオ',
    },
    sourceUrl: PORTFOLIO_URL,
  },
];

export const GITHUB_REPOS: RepoItem[] = [
  {
    id: 'repo-ecobottle',
    name: 'Ecobottle',
    fullName: 'Hans21223/Ecobottle',
    url: 'https://github.com/Hans21223/Ecobottle',
    language: 'C++',
    languageColor: '#F34B7D',
    architectureBadge: {
      th: 'Dual-Core FreeRTOS • ESP32-S3',
      en: 'Dual-Core FreeRTOS • ESP32-S3',
      jp: 'デュアルコア FreeRTOS • ESP32-S3',
    },
    description: {
      th: 'เฟิร์มแวร์หลักของตู้รับขวดอัจฉริยะบนบอร์ด ESP32-S3 แยกงานแบบ Dual-Core ควบคุมจอ TFT ILI9341 แป้นกด 4×3 เซนเซอร์ IR เซอร์โวกันโกง การซิงค์ Google Apps Script แจ้งเตือน LINE Push และอัปเดต OTA',
      en: 'Main ESP32-S3 firmware running a Dual-Core FreeRTOS split for ILI9341 TFT LCD UI, 4×3 VIP auto-complete keypad, IR counting, anti-cheat servo control, ESP-NOW audio, GAS cloud sync, LINE Push alerts, and HTTPS OTA.',
      jp: 'ESP32-S3メイン基板用ファームウェア。デュアルコアFreeRTOSでTFT液晶、4×3キーパッド、IR計数、不正防止サーボ、ESP-NOW音声送信、Google Apps Script同期、LINE Push通知、OTA更新を並列処理。',
    },
    files: ['Bottle.ino', 'README.md'],
    highlights: [
      {
        th: 'แยก 2 คอร์: Core 0 รัน Wi-Fi/HTTPS GAS/LINE Push/OTA • Core 1 รันจอ TFT, ปุ่มกด, IR, เซอร์โว, RGB แบบไม่สะดุด',
        en: 'Core 0 runs Wi-Fi, HTTPS GAS API, LINE Push & OTA; Core 1 handles real-time TFT LCD, Keypad, IR, Servo & RGB.',
        jp: 'Core 0でWi-Fi/GAS/LINE/OTA、Core 1でTFT液晶・キーパッド・IR・サーボをリアルタイム並列制御。',
      },
      {
        th: 'State Machine 7 สถานะ + บันทึกจำนวนขวด (สูงสุด 150) ลง NVS Flash + ระบบจำเบอร์ VIP 25 ราย (กด # เติมเบอร์อัตโนมัติ)',
        en: '7-state FSM with NVS flash persistence (150-bottle cap) & 25-user VIP phone cache (press # to auto-complete).',
        jp: '7状態FSM＋NVSフラッシュ永続化（上限150本）＋常連住民25名の「#」自動補完機能を搭載。',
      },
      {
        th: 'วิศวกรรมความเสถียร: เซอร์โวหน่วงกันโกง 3 วินาที, ปิดเซอร์โวพักไฟ 1 วินาทีก่อนส่ง Wi-Fi และรหัสแอดมิน 0000/8888/9999',
        en: '3s anti-cheat servo sweep (15°–85°), 1s rail recovery before Wi-Fi TX, 60s thermal sleep & admin codes (0000/8888/9999).',
        jp: '3秒不正防止サーボ制御、Wi-Fi送信前1秒電源回復、60秒省電力スリープ、管理者コード（0000/8888/9999）実装。',
      },
    ],
    primarySnippetId: 'bottle-pinout-fsm',
  },
  {
    id: 'repo-ecosound',
    name: 'Ecosound',
    fullName: 'Hans21223/Ecosound',
    url: 'https://github.com/Hans21223/Ecosound',
    language: 'C++',
    languageColor: '#F34B7D',
    architectureBadge: {
      th: 'ESP-NOW Receiver • I2S DAC',
      en: 'ESP-NOW Receiver • I2S DAC',
      jp: 'ESP-NOW受信 • I2S DAC音声',
    },
    description: {
      th: 'เฟิร์มแวร์บอร์ดเสียง ESP32 แยกอิสระ รับคำสั่งไร้สายความหน่วงต่ำผ่านโปรโตคอล ESP-NOW และถอดรหัสไฟล์ MP3 จากหน่วยความจำ SPIFFS ส่งออกภาคขยาย I2S DAC MAX98357A',
      en: 'Dedicated secondary ESP32 Audio Board receiving low-latency ESP-NOW packets from the main board and decoding MP3 prompts directly from SPIFFS through a MAX98357A I2S DAC.',
      jp: '専用サブ基板ESP32用ファームウェア。メイン基板からのESP-NOW無線コマンドを低遅延受信し、SPIFFS内のMP3音声をI2S DAC（MAX98357A）経由で高音質再生。',
    },
    files: ['soundN.ino'],
    highlights: [
      {
        th: 'แยกงานถอดรหัส MP3 ไปยัง ESP32 ตัวที่ 2 ทำให้หน้าจอ TFT และเซนเซอร์ IR ของบอร์ดหลักทำงานลื่นไหลไร้การกระตุก',
        en: 'Offloads real-time MP3 decoding to a dedicated MCU so the main TFT UI and IR optical sensor never stutter.',
        jp: 'MP3デコードを専用ESP32へオフロードし、メイン基板の液晶描画やIR計測の遅延を完全に排除。',
      },
      {
        th: 'ซิงค์ช่องสัญญาณวิทยุ 2.4 GHz ให้ตรงกับบอร์ดหลักผ่าน Wi-Fi SSID pool เพื่อการรับส่ง ESP-NOW ที่แม่นยำ',
        en: 'Synchronizes 2.4 GHz radio channel with the Main Board via shared Wi-Fi SSID pool for rock-solid ESP-NOW links.',
        jp: '共有Wi-Fi SSIDで2.4 GHz無線チャンネルを自動同期し、安定したESP-NOWコマンド受信を実現。',
      },
      {
        th: 'ต่อขา I2S DAC MAX98357A (LRC=GPIO4, BCLK=GPIO5, DOUT=GPIO6) รองรับรหัสคำสั่งเสียง 1, 2, 3, 4, 5 และ 10',
        en: 'Direct MAX98357A I2S pin mapping (GPIO4/5/6) dispatching command IDs 1, 2, 3, 4, 5 & 10 from SPIFFS.',
        jp: 'MAX98357A I2Sピン（GPIO4/5/6）に直結し、コマンドID 1〜5・10の6音声を即時ディスパッチ。',
      },
    ],
    primarySnippetId: 'ecosound-receiver',
  },
  {
    id: 'repo-eco-scanner',
    name: 'eco-scanner',
    fullName: 'Hans21223/eco-scanner',
    url: 'https://github.com/Hans21223/eco-scanner',
    language: 'HTML / JS',
    languageColor: '#E34C26',
    architectureBadge: {
      th: 'LINE LIFF v2 • QR Coupon',
      en: 'LINE LIFF v2 • QR Coupon',
      jp: 'LINE LIFF v2 • QR決済照合',
    },
    description: {
      th: 'เว็บแอปพลิเคชัน LINE LIFF v2 แบบไม่ต้องติดตั้งแอป สำหรับร้านค้าพันธมิตรในชุมชนบางเคียนใช้สแกน QR Code คูปองส่วนลด 5 บาท และส่งคำสั่งตัดสิทธิ์อัตโนมัติเข้าสู่ LINE OA',
      en: 'Zero-install LINE LIFF v2 web app empowering Bang Khian partner shops to scan resident 5 THB QR discount coupons and dispatch instant redemption verification to the LINE OA webhook.',
      jp: 'アプリインストール不要のLINE LIFF v2ウェブアプリ。バンキエン提携店舗が住民の5バーツ割引QRクーポンをスキャンし、LINE OAへ自動照合・消込コマンドを送信。',
    },
    files: ['index.html'],
    highlights: [
      {
        th: 'ทำงานภายในแอป LINE ทันทีผ่าน LIFF v2 SDK ร้านค้าไม่ต้องดาวน์โหลดหรืออัปเดตแอปภายนอกเพิ่มเติม',
        en: 'Runs natively inside the LINE app via LIFF v2 SDK — zero app downloads or store updates for local merchants.',
        jp: 'LINEアプリ内で直接起動するLIFF v2 SDK採用により、地域商店の負担をゼロに抑えた設計。',
      },
      {
        th: 'เรียกกล้องผ่าน liff.scanCodeV2() และส่งข้อความ "รับสิทธิ์ <รหัสคูปอง>" กลับไปยังแชท LINE OA โดยอัตโนมัติ',
        en: 'Calls liff.scanCodeV2() and automatically dispatches "รับสิทธิ์ <coupon_code>" via liff.sendMessages().',
        jp: 'liff.scanCodeV2()でQRを読み取り、liff.sendMessages()でクーポン利用コマンドを即時送信。',
      },
      {
        th: 'แสดงสถานะการทำงานทีละขั้นตอน พร้อมปุ่มรีโหลดเมื่อเกิดข้อผิดพลาด และหน่วงเวลา 2 วินาทีก่อนปิดหน้าต่างเพื่อกันสัญญาณหลุด',
        en: 'Includes step-by-step diagnostics, one-tap error reload, and a 2-second flush delay before liff.closeWindow().',
        jp: 'ステップ別ログ表示、エラー時リロード機能、通信完了を保証する2秒待機後の自動クローズを搭載。',
      },
    ],
    primarySnippetId: 'eco-scanner-liff',
  },
  {
    id: 'repo-ecosound-mp3',
    name: 'Ecobottlesound.mp3',
    fullName: 'Hans21223/Ecobottlesound.mp3',
    url: 'https://github.com/Hans21223/Ecobottlesound.mp3',
    language: 'MP3 / SPIFFS',
    languageColor: '#10B981',
    architectureBadge: {
      th: '6 ไฟล์เสียงจริง • 718 KB',
      en: '6 Production MP3s • 718 KB',
      jp: '実機MP3音声6種 • 718 KB',
    },
    description: {
      th: 'คลังไฟล์เสียงพูดแนะนำการใช้งานและเอฟเฟกต์ตอบสนองภาษาไทยสำหรับอัปโหลดลงพาร์ติชัน SPIFFS ของบอร์ดเสียง ESP32 ช่วยให้ผู้สูงอายุและเด็กในชุมชนใช้งานตู้ได้อย่างเป็นธรรมชาติ',
      en: 'Complete SPIFFS MP3 voice prompt and sound-effect pack uploaded onto the ESP32 Audio Board, guiding residents of all ages through every bottle deposit step in natural Thai.',
      jp: 'ESP32音声基板のSPIFFSフラッシュへ書き込む実機音声ガイド・効果音パック。高齢者から子どもまで迷わず利用できる音声フィードバックを提供。',
    },
    files: [
      'ecosound/welcome.mp3',
      'ecosound/verify.mp3',
      'ecosound/success.mp3',
      'ecosound/drop.mp3',
      'ecosound/finish.mp3',
      'ecosound/error.mp3',
    ],
    highlights: [
      {
        th: 'ขนาดกะทัดรัดเพียง 718 KB รวม 6 ไฟล์เสียงหลัก ใส่ลงหน่วยความจำ SPIFFS ภายในชิป ESP32 ได้โดยไม่ต้องใช้ SD Card',
        en: 'Compact 718 KB footprint across 6 core MP3 files — fits directly inside internal ESP32 SPIFFS flash with no SD card required.',
        jp: '全6ファイル計718 KBの軽量設計。SDカード不要でESP32内蔵SPIFFSフラッシュに直接格納可能。',
      },
      {
        th: 'จับคู่รหัสคำสั่ง ESP-NOW ชัดเจน: 1=verify, 2=success, 3=drop, 4=finish, 5=error และ 10=welcome (ทดลองฟังได้ด้านล่าง)',
        en: 'Exact ESP-NOW command map: 1=verify, 2=success, 3=drop, 4=finish, 5=error, 10=welcome — preview all 6 live below!',
        jp: 'ESP-NOWコマンド対応（1=認証, 2=成功, 3=投入, 4=完了, 5=エラー, 10=起動）— 下部プレーヤーで全6種を試聴可能。',
      },
    ],
    isAudioPack: true,
  },
];

export const CODE_SNIPPETS: CodeSnippetItem[] = [
  {
    id: 'bottle-pinout-fsm',
    repoId: 'repo-ecobottle',
    repoName: 'Ecobottle',
    repoUrl: 'https://github.com/Hans21223/Ecobottle',
    filename: 'Bottle.ino',
    language: 'cpp',
    languageLabel: 'C++ (ESP32-S3)',
    tabLabel: {
      th: 'Bottle.ino • Pinout & FSM',
      en: 'Bottle.ino • Pinout & FSM',
      jp: 'Bottle.ino • ピン配置・FSM',
    },
    title: {
      th: 'การกำหนดขา ESP32-S3, ตัวส่งเสียงไร้สาย ESP-NOW และ Finite State Machine 7 สถานะ',
      en: 'ESP32-S3 Hardware Pinout, ESP-NOW Audio Sender & 7-State FSM',
      jp: 'ESP32-S3ハードウェアピン定義・ESP-NOW音声送信・7状態FSM',
    },
    summary: {
      th: 'ตรงกับวงจรในบทที่ 3 (ภาพที่ 3.9): กำหนดขา SPI จอ ILI9341, แป้นกด 4×3, เซนเซอร์ IR (GPIO7), เซอร์โว (GPIO6) และส่งคำสั่งเสียงไร้สายผ่าน MAC Address ไปยังบอร์ดเสียง ESP32',
      en: 'Matches Report Fig. 3.9 pinout: defines ILI9341 SPI pins, 4×3 keypad matrix, IR sensor (GPIO7), Servo (GPIO6), ESP-NOW peer MAC dispatch, and the 150-bottle 7-state FSM.',
      jp: '報告書図3.9の回路図と一致するピン定義（ILI9341 SPI、4×3キーパッド、IRセンサーGPIO7、サーボGPIO6）、ESP-NOW無線送信、および最大150本管理の7状態ステートマシン。',
    },
    tags: ['ESP32-S3', 'ESP-NOW', 'ILI9341', '7-State FSM'],
    hasRedactedSecrets: false,
    code: `#include <SPI.h>
#include <Adafruit_GFX.h>
#include <Adafruit_ILI9341.h>
#include <Keypad.h>
#include <ESP32Servo.h>
#include <Preferences.h>
#include <esp_now.h>

// ESP-NOW Wireless Audio Dispatch (Main Board -> Audio Board)
uint8_t audioBoardAddress[] = { 0xE0, 0x72, 0xA1, 0xD6, 0xDE, 0xE4 };
typedef struct struct_message { int command; } struct_message;
struct_message audioMsg;

void sendAudioCommand(int cmd) {
  audioMsg.command = cmd;
  esp_now_send(audioBoardAddress, (uint8_t*)&audioMsg, sizeof(audioMsg));
}

// Hardware Pinout (ESP32-S3 DevKit — matches Report Fig. 3.9)
#define TFT_DC   9
#define TFT_CS   10
#define TFT_MOSI 11
#define TFT_CLK  12
#define TFT_MISO 13
#define TFT_RST  14
#define SERVO_PIN 6
const int IRPin  = 7;
const int RGBPin = 48;

// 4x3 Membrane Matrix Keypad
byte rowPins[4] = { 15, 3, 17, 18 };
byte colPins[3] = { 8, 16, 46 };

// 7-State Finite State Machine & Capacity Limit
const int MAX_BIN_CAPACITY = 150;
enum SystemState {
  STATE_IDLE, STATE_VERIFYING, STATE_ACTIVE,
  STATE_SAVING, STATE_FULL, STATE_RESETTING, STATE_UPDATING
};`,
  },
  {
    id: 'bottle-active-anticheat',
    repoId: 'repo-ecobottle',
    repoName: 'Ecobottle',
    repoUrl: 'https://github.com/Hans21223/Ecobottle',
    filename: 'Bottle.ino',
    language: 'cpp',
    languageLabel: 'C++ (Core 1 RT)',
    tabLabel: {
      th: 'Bottle.ino • Core 1 กันโกง',
      en: 'Bottle.ino • Core 1 Anti-Cheat',
      jp: 'Bottle.ino • Core 1 不正防止',
    },
    title: {
      th: 'Core 1: ตรวจจับขวดด้วย IR, หน่วงเซอร์โวกันโกง 3 วินาที, บันทึก NVS และพักไฟก่อนส่ง Wi-Fi',
      en: 'Core 1 Active Bottle Detection, Anti-Cheat Servo Sweep & Session Save',
      jp: 'Core 1：IRボトル検知・3秒不正防止サーボ制御・NVS保存・Wi-Fi送信ハンドオフ',
    },
    summary: {
      th: 'เมื่อขวดผ่านลำแสง IR ระบบจะนับขวด บันทึกลง NVS Flash สั่งเล่นเสียง drop.mp3 ปิดฝาเซอร์โว (85° → 15°) หน่วง 3 วินาทีเพื่อป้องกันการดึงขวดซ้ำ และรอไฟเลี้ยงนิ่ง 1 วินาทีก่อนส่งงานให้ Core 0',
      en: 'Debounces falling PET bottles, persists count to NVS flash, triggers /drop.mp3 over ESP-NOW, sweeps servo closed (85°→15°) for a 3-second anti-cheat lock, and detaches servo for 1s rail recovery before cloud save.',
      jp: '落下ボトルのチャタリング除去、NVSフラッシュ保存、ESP-NOW経由のdrop.mp3再生、85°→15°の3秒不正防止ゲート閉鎖、さらにWi-Fi送信前の1秒電源安定待機を実装。',
    },
    tags: ['Core 1', 'IR Sensor', '3s Anti-Cheat', 'NVS Flash'],
    hasRedactedSecrets: false,
    code: `// CORE 1: Active Bottle Detection, Anti-Cheat Servo Sweep & Session Finish
case STATE_ACTIVE: {
  if (digitalRead(IRPin) == LOW) {
    delay(5);  // Fast debounce for falling PET bottle
    if (digitalRead(IRPin) == LOW) {
      sessionBottles++;
      villageTotal++;
      currentBinCount++;
      prefs.putInt("binCount", currentBinCount);  // Persist in NVS Flash
      updateBottleCountOnly();
      sendAudioCommand(3);  // Play /drop.mp3 via ESP-NOW

      // Smooth lid close sweep (85 deg -> 15 deg) + 3-second anti-cheat delay
      if (!topServo.attached()) topServo.attach(SERVO_PIN);
      for (int pos = 85; pos >= 15; pos -= 2) {
        topServo.write(pos);
        vTaskDelay(pdMS_TO_TICKS(15));
      }
      vTaskDelay(pdMS_TO_TICKS(3000));

      // Wait until IR beam is clear before reopening
      int irTimeout = 0;
      while (digitalRead(IRPin) == LOW && irTimeout < 200) {
        vTaskDelay(pdMS_TO_TICKS(10));
        irTimeout++;
      }
      if (currentBinCount < MAX_BIN_CAPACITY) {
        for (int pos = 15; pos <= 85; pos += 2) {
          topServo.write(pos);
          vTaskDelay(pdMS_TO_TICKS(15));
        }
      }
    }
  }

  char key = keypad.getKey();
  if (key == '*' || currentBinCount >= MAX_BIN_CAPACITY) {
    for (int pos = 85; pos >= 15; pos -= 2) {
      topServo.write(pos);
      vTaskDelay(pdMS_TO_TICKS(15));
    }
    topServo.detach();
    vTaskDelay(pdMS_TO_TICKS(1000));  // Power-rail recovery before Wi-Fi TX
    sendAudioCommand(4);              // Play /finish.mp3
    triggerSave = true;               // Hand off HTTP save to Core 0
    currentState = STATE_SAVING;
  }
  break;
}`,
  },
  {
    id: 'bottle-network-core0',
    repoId: 'repo-ecobottle',
    repoName: 'Ecobottle',
    repoUrl: 'https://github.com/Hans21223/Ecobottle',
    filename: 'Bottle.ino',
    language: 'cpp',
    languageLabel: 'C++ (Core 0 Cloud)',
    tabLabel: {
      th: 'Bottle.ino • Core 0 Cloud & LINE',
      en: 'Bottle.ino • Core 0 Cloud & LINE',
      jp: 'Bottle.ino • Core 0 クラウド・LINE',
    },
    title: {
      th: 'Core 0 FreeRTOS: งานเครือข่ายเบื้องหลัง (ตรวจเบอร์ GAS, บันทึกแต้ม และ LINE Push แจ้งถังเต็ม)',
      en: 'Core 0 FreeRTOS Background Network Task (GAS Verify/Save & LINE Push Alert)',
      jp: 'Core 0 FreeRTOS バックグラウンド通信タスク（GAS認証/保存・LINE満杯通知）',
    },
    summary: {
      th: 'แยกการทำงาน HTTPS ไปยัง Google Apps Script และ LINE Messaging API ไว้บน Core 0 เพื่อไม่ให้บล็อกหน้าจอหลัก โดยมีการปกปิด Token และ Deployment ID เพื่อความปลอดภัย',
      en: 'Runs HTTPS calls to Google Apps Script (verify & save endpoints) and LINE Messaging API bin-full alerts asynchronously on Core 0 without blocking the Core 1 UI loop. Tokens are redacted.',
      jp: 'Google Apps ScriptへのHTTPS通信（会員照合・ポイント保存）およびLINE Messaging API満杯通知をCore 0で非同期実行。各種トークン・IDは公開用に安全にマスク済み。',
    },
    tags: ['Core 0', 'FreeRTOS', 'Google Apps Script', 'LINE Push API'],
    hasRedactedSecrets: true,
    code: `// CORE 0: FreeRTOS Background Network Task (Google Apps Script, LINE API, OTA)
String lineToken       = "<REDACTED_LINE_CHANNEL_ACCESS_TOKEN>";
String adminUserId     = "<REDACTED_LINE_ADMIN_USER_ID>";
String googleScriptURL = "https://script.google.com/macros/s/<REDACTED_DEPLOYMENT_ID>/exec?";

void networkTask(void* pvParameters) {
  for (;;) {
    if (WiFi.status() != WL_CONNECTED) maintainWiFi();

    // 1. Verify Member Phone via Google Apps Script Middleware
    if (triggerVerify && WiFi.status() == WL_CONNECTED) {
      WiFiClientSecure client; client.setInsecure();
      HTTPClient http;
      http.begin(client, googleScriptURL + "action=verify&phone=" + enteredPhone);
      http.setFollowRedirects(HTTPC_STRICT_FOLLOW_REDIRECTS);
      networkResult = (http.GET() > 0 && http.getString().indexOf("VERIFIED") >= 0) ? 1 : 2;
      http.end();
      triggerVerify = false;
    }

    // 2. Save Session Bottles & Update Member Points
    if (triggerSave && WiFi.status() == WL_CONNECTED) {
      WiFiClientSecure client; client.setInsecure();
      HTTPClient http;
      http.begin(client, googleScriptURL + "action=save&phone=" + enteredPhone + "&bottles=" + String(sessionBottles));
      http.setFollowRedirects(HTTPC_STRICT_FOLLOW_REDIRECTS);
      http.GET();
      http.end();
      networkResult = 1;
      triggerSave = false;
    }

    // 3. Push Real-Time Bin Full Alert (150/150) via LINE Messaging API
    if (triggerAlert && WiFi.status() == WL_CONNECTED) {
      WiFiClientSecure client; client.setInsecure();
      HTTPClient http;
      http.begin("https://api.line.me/v2/bot/message/push");
      http.addHeader("Content-Type", "application/json");
      http.addHeader("Authorization", "Bearer " + lineToken);
      String msg = "[Alert] Eco-Bottle Bin FULL (" + String(currentBinCount) + "/" + String(MAX_BIN_CAPACITY) + ")";
      http.POST("{\\"to\\":\\"" + adminUserId + "\\",\\"messages\\":[{\\"type\\":\\"text\\",\\"text\\":\\"" + msg + "\\"}]}");
      http.end();
      triggerAlert = false;
    }
    vTaskDelay(pdMS_TO_TICKS(50));
  }
}`,
  },
  {
    id: 'ecosound-receiver',
    repoId: 'repo-ecosound',
    repoName: 'Ecosound',
    repoUrl: 'https://github.com/Hans21223/Ecosound',
    filename: 'soundN.ino',
    language: 'cpp',
    languageLabel: 'C++ (ESP32 Audio)',
    tabLabel: {
      th: 'soundN.ino • ESP-NOW I2S',
      en: 'soundN.ino • ESP-NOW I2S',
      jp: 'soundN.ino • ESP-NOW I2S',
    },
    title: {
      th: 'ตัวรับคำสั่งเสียงไร้สาย ESP-NOW และการเล่น MP3 จาก SPIFFS ผ่าน I2S DAC (MAX98357A)',
      en: 'ESP-NOW Audio Command Receiver & SPIFFS I2S MP3 Dispatcher',
      jp: 'ESP-NOW音声コマンド受信＆SPIFFS I2S MP3ディスパッチャー',
    },
    summary: {
      th: 'ตรงกับวงจรในบทที่ 3 (ภาพที่ 3.10): เชื่อมต่อ MAX98357A ที่ GPIO4/5/6 รับแพ็กเก็ต ESP-NOW ผ่าน Callback OnDataRecv และสั่งเล่นไฟล์ MP3 ทั้ง 6 คำสั่งทันที',
      en: 'Matches Report Fig. 3.10: binds MAX98357A on GPIO4/5/6, synchronizes Wi-Fi radio channel, captures ESP-NOW commands in OnDataRecv, and plays all 6 SPIFFS MP3 prompts.',
      jp: '報告書図3.10に準拠：MAX98357AをGPIO4/5/6に接続し、Wi-Fiチャンネル同期後にOnDataRecvでESP-NOWパケットを受信、SPIFFS内の全6種MP3を即時再生。',
    },
    tags: ['ESP32', 'ESP-NOW', 'SPIFFS', 'MAX98357A I2S'],
    hasRedactedSecrets: false,
    code: `#include <WiFi.h>
#include <esp_now.h>
#include <SPIFFS.h>
#include "AudioFileSourceSPIFFS.h"
#include "AudioGeneratorMP3.h"
#include "AudioOutputI2S.h"

// I2S DAC (MAX98357A) Pinout — matches Report Fig. 3.10
#define I2S_LRC  4
#define I2S_BCLK 5
#define I2S_DOUT 6

typedef struct struct_message { int command; } struct_message;
struct_message incomingMsg;
volatile int pendingCommand = 0;

AudioGeneratorMP3 *mp3;
AudioFileSourceSPIFFS *file;
AudioOutputI2S *out;

void OnDataRecv(const esp_now_recv_info_t *info, const uint8_t *data, int len) {
  memcpy(&incomingMsg, data, sizeof(incomingMsg));
  pendingCommand = incomingMsg.command;
}

void executeCommand(int cmd) {
  if (mp3->isRunning()) mp3->stop();
  if (file != NULL) { delete file; file = NULL; }

  String fileName = "";
  switch (cmd) {
    case 1:  fileName = "/verify.mp3";  break;
    case 2:  fileName = "/success.mp3"; break;
    case 3:  fileName = "/drop.mp3";    break;
    case 4:  fileName = "/finish.mp3";  break;
    case 5:  fileName = "/error.mp3";   break;
    case 10: fileName = "/welcome.mp3"; break;
    default: return;
  }

  file = new AudioFileSourceSPIFFS(fileName.c_str());
  mp3->begin(file, out);
}

void setup() {
  SPIFFS.begin(true);
  connectToWiFi();  // Synchronize 2.4 GHz radio channel with Main Board
  out = new AudioOutputI2S();
  out->SetPinout(I2S_BCLK, I2S_LRC, I2S_DOUT);
  out->SetGain(1.0);
  mp3 = new AudioGeneratorMP3();
  esp_now_init();
  esp_now_register_recv_cb(OnDataRecv);
  pendingCommand = 10;  // Play welcome prompt on boot
}`,
  },
  {
    id: 'eco-scanner-liff',
    repoId: 'repo-eco-scanner',
    repoName: 'eco-scanner',
    repoUrl: 'https://github.com/Hans21223/eco-scanner',
    filename: 'index.html',
    language: 'html',
    languageLabel: 'HTML / LINE LIFF v2',
    tabLabel: {
      th: 'index.html • LINE LIFF QR',
      en: 'index.html • LINE LIFF QR',
      jp: 'index.html • LINE LIFF QR',
    },
    title: {
      th: 'เว็บสแกนคูปอง QR ร้านค้าพันธมิตรผ่าน LINE LIFF v2 SDK',
      en: 'LINE LIFF v2 Partner Shop Coupon QR Scanner',
      jp: '提携店舗向け LINE LIFF v2 QRクーポン・スキャナー',
    },
    summary: {
      th: 'ร้านค้าพันธมิตรเปิดกล้องสแกนคูปองส่วนลด 5 บาทในแชท LINE โดยตรงผ่าน liff.scanCodeV2() แล้วส่งข้อความ "รับสิทธิ์ <รหัส>" กลับไปยัง Webhook เพื่อยืนยันคูปองทันที',
      en: 'Initializes LINE LIFF v2, opens the native LINE QR camera with liff.scanCodeV2(), sends the Thai redemption trigger ("รับสิทธิ์ " + code) to the OA webhook, and flushes cleanly before closing.',
      jp: 'LINE LIFF v2を初期化し、liff.scanCodeV2()でネイティブQRカメラを起動。読み取ったクーポンコードをLINE OA Webhookへ自動送信し、2秒後に安全にウィンドウを閉じます。',
    },
    tags: ['LINE LIFF v2', 'QR Scanner', 'Zero-Install', 'Partner Shop'],
    hasRedactedSecrets: true,
    code: `<!-- LINE LIFF v2 Partner Shop Coupon QR Scanner (eco-scanner/index.html) -->
<script src="https://static.line-scdn.net/liff/edge/2/sdk.js"></script>
<script>
  async function main() {
    try {
      await liff.init({ liffId: "<REDACTED_LIFF_ID>" });
      if (!liff.isLoggedIn()) {
        liff.login();
        return;
      }

      // Open native LINE camera QR scanner for 5 THB discount coupon
      const result = await liff.scanCodeV2();
      if (result && result.value) {
        // Send redemption command back to LINE Official Account webhook
        await liff.sendMessages([
          { type: "text", text: "รับสิทธิ์ " + result.value }
        ]);

        // Wait 2 seconds to ensure connection flush before closing LIFF WebView
        setTimeout(() => liff.closeWindow(), 2000);
      }
    } catch (err) {
      logError(currentStep, err.message);
    }
  }
  setTimeout(main, 500);
</script>`,
  },
];

export const AUDIO_PACK_FILES: AudioPromptItem[] = [
  {
    id: 'welcome',
    commandId: 10,
    filename: 'welcome.mp3',
    spiffsPath: '/welcome.mp3',
    path: 'assets/audio/welcome.mp3',
    sizeBytes: 167547,
    sizeLabel: '164 KB',
    label: {
      th: 'เสียงต้อนรับเมื่อเปิดเครื่อง',
      en: 'Boot & Standby Welcome',
      jp: '起動・待機ウェルカム音声',
    },
    trigger: {
      th: 'เล่นเมื่อบอร์ดเสียง ESP32 เริ่มทำงานและเข้าสู่สถานะพร้อมใช้งาน',
      en: 'Played when the ESP32 Audio Board boots up and enters standby.',
      jp: 'ESP32音声基板が起動し待機状態に入った際に再生。',
    },
    accent: 'emerald',
  },
  {
    id: 'verify',
    commandId: 1,
    filename: 'verify.mp3',
    spiffsPath: '/verify.mp3',
    path: 'assets/audio/verify.mp3',
    sizeBytes: 89352,
    sizeLabel: '87 KB',
    label: {
      th: 'กำลังตรวจสอบเบอร์สมาชิก',
      en: 'Verifying Member Phone',
      jp: '会員番号照合中アナウンス',
    },
    trigger: {
      th: 'เล่นระหว่างตรวจสอบเบอร์โทรศัพท์ผู้ใช้กับฐานข้อมูล Google Sheets',
      en: 'Played while verifying user phone number against Google Sheets.',
      jp: 'Google Sheetsデータベースで会員電話番号を照合中に再生。',
    },
    accent: 'sky',
  },
  {
    id: 'success',
    commandId: 2,
    filename: 'success.mp3',
    spiffsPath: '/success.mp3',
    path: 'assets/audio/success.mp3',
    sizeBytes: 114125,
    sizeLabel: '111 KB',
    label: {
      th: 'ยืนยันสำเร็จ • เปิดฝาเซอร์โว',
      en: 'Verified • Lid Opens',
      jp: '認証成功・サーボ蓋開放',
    },
    trigger: {
      th: 'เล่นเมื่อยืนยันตัวตนสำเร็จและเซอร์โวเปิดฝาช่องรับขวด (85°)',
      en: 'Played when member verification succeeds and servo lid opens.',
      jp: '会員認証が成功し、投入ゲートのサーボが開いた際に再生。',
    },
    accent: 'line',
  },
  {
    id: 'drop',
    commandId: 3,
    filename: 'drop.mp3',
    spiffsPath: '/drop.mp3',
    path: 'assets/audio/drop.mp3',
    sizeBytes: 101701,
    sizeLabel: '99 KB',
    label: {
      th: 'นับขวดพลาสติกสำเร็จ (+2 แต้ม)',
      en: 'Bottle Counted (+2 Pts)',
      jp: 'ボトル投入検知（+2 pt）',
    },
    trigger: {
      th: 'เล่นทุกครั้งที่เซนเซอร์ IR ตรวจนับขวดพลาสติกที่หย่อนลงตู้ได้สำเร็จ',
      en: 'Played each time the IR sensor counts a deposited plastic bottle.',
      jp: 'IRセンサーが投入されたペットボトルを1本カウントするたびに再生。',
    },
    accent: 'amber',
  },
  {
    id: 'finish',
    commandId: 4,
    filename: 'finish.mp3',
    spiffsPath: '/finish.mp3',
    path: 'assets/audio/finish.mp3',
    sizeBytes: 124493,
    sizeLabel: '122 KB',
    label: {
      th: 'จบการทำรายการและบันทึกแต้ม',
      en: 'Session Finished & Saved',
      jp: '投入終了・ポイント保存完了',
    },
    trigger: {
      th: 'เล่นเมื่อผู้ใช้กดปุ่ม * เพื่อจบรายการและระบบบันทึกแต้มขึ้นคลาวด์',
      en: 'Played when session ends (*) and points are saved to cloud.',
      jp: '利用者が「*」キーで終了し、ポイントがクラウド保存される際に再生。',
    },
    accent: 'violet',
  },
  {
    id: 'error',
    commandId: 5,
    filename: 'error.mp3',
    spiffsPath: '/error.mp3',
    path: 'assets/audio/error.mp3',
    sizeBytes: 120461,
    sizeLabel: '118 KB',
    label: {
      th: 'ไม่พบเบอร์สมาชิก / แจ้งเตือนข้อผิดพลาด',
      en: 'Verification Error Alert',
      jp: '未登録番号・認証エラー通知',
    },
    trigger: {
      th: 'เล่นเมื่อไม่พบเบอร์โทรศัพท์ในระบบหรือการยืนยันตัวตนไม่สำเร็จ',
      en: 'Played when phone number is not registered or verification fails.',
      jp: '電話番号が未登録、または会員照合に失敗した際に再生。',
    },
    accent: 'rose',
  },
];

export const GALLERY_CODE_SEARCH_ITEMS: SearchItem[] = [
  {
    id: 'gallery-awards-33k',
    sectionId: 'gallery-code',
    category: { th: 'คลังภาพ & รางวัล', en: 'Gallery & Awards', jp: '実績・写真' },
    title: {
      th: 'ทุนสนับสนุน 30,000 บาท + รางวัลชมเชย 3,000 บาท และข่าวช่อง Amarin TV',
      en: '30,000 THB Grant, 3,000 THB Honorable Mention Award & Amarin TV News',
      jp: '30,000バーツ助成金・奨励賞3,000バーツ・Amarin TV全国報道',
    },
    snippet: {
      th: 'ภาพถ่ายผลงานจริง 9 ภาพ จากนิทรรศการ VRU, เวทีนำเสนอ, การประกอบท่อ PVC และข่าว Amarin TV 34 HD',
      en: '9 real project photos covering VRU Sustainability Showcase, stage pitch, faculty advisors, PVC chute build, and Amarin TV.',
      jp: 'VRU展示会、ステージ発表、指導教員、PVC投入口製作、Amarin TV取材を含む全9枚の実機写真ギャラリー。',
    },
    keywords: ['30,000', '3,000', '33,000', 'รางวัลชมเชย', 'Honorable Mention', '奨励賞', 'Amarin TV', 'grant', 'award', 'portfolio', 'VRU Showcase', 'ป้าเพ็ญ'],
  },
  {
    id: 'code-repos-hans21223',
    sectionId: 'gallery-code',
    category: { th: 'ซอร์สโค้ด GitHub', en: 'GitHub Source', jp: 'GitHubコード' },
    title: {
      th: 'ซอร์สโค้ดจริง 4 Repo: Ecobottle, Ecosound, eco-scanner & MP3 Pack',
      en: '4 Production Repos: Ecobottle, Ecosound, eco-scanner & SPIFFS MP3 Pack',
      jp: '4つの実装リポジトリ：Ecobottle / Ecosound / eco-scanner / MP3音声',
    },
    snippet: {
      th: 'Bottle.ino (Dual-Core FreeRTOS & Anti-Cheat), soundN.ino (ESP-NOW I2S), index.html (LINE LIFF v2) และไฟล์เสียง MP3 6 คำสั่ง',
      en: 'Inspect Bottle.ino (Dual-Core FreeRTOS), soundN.ino (ESP-NOW I2S MAX98357A), eco-scanner LIFF QR, and preview 6 real MP3 prompts.',
      jp: 'Bottle.ino（FreeRTOS並列制御）、soundN.ino（ESP-NOW I2S）、LINE LIFF QRスキャナー、実機MP3音声6種を閲覧・試聴。',
    },
    keywords: ['Bottle.ino', 'soundN.ino', 'FreeRTOS', 'LIFF', 'scanCodeV2', 'MAX98357A', 'SPIFFS', 'Hans21223', 'MP3'],
  },
];
