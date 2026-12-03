import type { LocalizedText } from './chapter1';

export type ReferenceCategory = 'government' | 'journal' | 'technical' | 'theory';

export interface ReferenceItem {
  id: string;
  order: number;
  langGroup: 'th' | 'en';
  category: ReferenceCategory;
  year: string;
  authors: string;
  citation: string;
  summary: LocalizedText;
  url?: string;
}

export const bibliographyMeta = {
  title: {
    th: 'บรรณานุกรม',
    en: 'Bibliography & References',
    jp: '参考文献一覧',
  },
  subtitle: {
    th: 'เอกสารอ้างอิงภาษาไทยและภาษาต่างประเทศทั้งหมด 23 รายการจากรายงานโครงงาน (รูปแบบ APA)',
    en: 'Complete list of all 23 Thai and international APA references cited in the project report',
    jp: '研究報告書で引用されたタイ語・英語の全23件の参考文献（APA形式）',
  },
  categoryLabels: {
    all: { th: 'ทั้งหมด (23)', en: 'All (23)', jp: 'すべて (23)' },
    government: { th: 'หน่วยงานภาครัฐ', en: 'Government & Policy', jp: '公的機関・政策' },
    journal: { th: 'บทความวิจัย/วารสาร', en: 'Academic Journals', jp: '学術論文・ジャーナル' },
    theory: { th: 'ทฤษฎีพื้นฐาน', en: 'Foundational Theories', jp: '基礎理論' },
    technical: { th: 'เอกสารทางเทคนิค', en: 'Technical Docs', jp: '技術ドキュメント' },
  },
};

export const referencesData: ReferenceItem[] = [
  // Thai References (PDF Page 81 — 10 entries)
  {
    id: 'ref-th-01',
    order: 1,
    langGroup: 'th',
    category: 'government',
    year: '2565',
    authors: 'กรมควบคุมมลพิษ',
    citation: 'กรมควบคุมมลพิษ. (2565). คู่มือการจัดการขยะมูลฝอยชุมชน. สืบค้น 29 กรกฎาคม 2569, จาก https://www.pcd.go.th',
    summary: {
      th: 'แนวทางมาตรฐานการบริหารจัดการขยะมูลฝอยในระดับชุมชนของประเทศไทย',
      en: 'Official Thai national handbook for municipal and community solid waste management.',
      jp: 'タイ公害管理局による地域一般廃棄物管理の標準ガイドライン。',
    },
    url: 'https://www.pcd.go.th',
  },
  {
    id: 'ref-th-02',
    order: 2,
    langGroup: 'th',
    category: 'government',
    year: '2567',
    authors: 'กรมควบคุมมลพิษ',
    citation:
      'กรมควบคุมมลพิษ. (2567). รายงานสถานการณ์มลพิษของประเทศไทย ปี 2566. กระทรวงทรัพยากรธรรมชาติและสิ่งแวดล้อม. https://www.pcd.go.th/wp-content/uploads/2024/06/pcdnew-2024-06-21_06-42-54_474054.pdf',
    summary: {
      th: 'แหล่งอ้างอิงสถิติขยะมูลฝอย 26.95 ล้านตัน/ปี (73,840 ตัน/วัน) และขยะพลาสติกใช้ครั้งเดียว 3.03 ล้านตัน',
      en: 'Primary statistical source for Thailand’s 26.95M tons/yr MSW and 3.03M tons/yr single-use plastic waste (2023).',
      jp: 'タイの年間廃棄物2,695万トンおよび使い捨てプラスチック303万トン（2023年）の一次統計出典。',
    },
    url: 'https://www.pcd.go.th/wp-content/uploads/2024/06/pcdnew-2024-06-21_06-42-54_474054.pdf',
  },
  {
    id: 'ref-th-03',
    order: 3,
    langGroup: 'th',
    category: 'government',
    year: '2560',
    authors: 'กรมส่งเสริมคุณภาพสิ่งแวดล้อม',
    citation:
      'กรมส่งเสริมคุณภาพสิ่งแวดล้อม. (2560). คู่มือการสร้างวินัยสู่การจัดการขยะที่ยั่งยืน (พิมพ์ครั้งที่ 5). กองส่งเสริมและเผยแพร่ กรมส่งเสริมคุณภาพสิ่งแวดล้อม.',
    summary: {
      th: 'หลักการสร้างวินัยและพฤติกรรมการคัดแยกขยะอย่างยั่งยืนในภาคประชาชน',
      en: 'Guidelines for cultivating sustainable public waste-sorting discipline (5th edition).',
      jp: '持続可能な市民のごみ分別習慣を育成するための手引き（第5版）。',
    },
  },
  {
    id: 'ref-th-04',
    order: 4,
    langGroup: 'th',
    category: 'journal',
    year: '2566',
    authors: 'จุฬาลักษณ์ คนคิด และพิศมัย คุ้มสุวรรณ',
    citation:
      'จุฬาลักษณ์ คนคิด และพิศมัย คุ้มสุวรรณ. (2566). การศึกษาผลกระทบจากการใช้เทคโนโลยีสารสนเทศในการปฏิบัติงานของบุคลากรคณะเกษตรศาสตร์. วารสารคณะเกษตรศาสตร์ มหาวิทยาลัยขอนแก่น. สืบค้น 29 กรกฎาคม 2569, จาก https://s004.tci-thaijo.org/index.php/KKUIJ/article/view/261584/180759',
    summary: {
      th: 'งานวิจัยสนับสนุนการออกแบบสถาปัตยกรรมแบ่งสิทธิ์ (RBAC) ที่ลดข้อผิดพลาดได้ 85% และความพึงพอใจเฉลี่ย 4.65',
      en: 'Related study supporting role-based access architecture (-85% recording errors; 4.65/5 satisfaction).',
      jp: '権限分離型システムにより記録エラー85%削減・満足度4.65を達成した先行研究。',
    },
    url: 'https://s004.tci-thaijo.org/index.php/KKUIJ/article/view/261584/180759',
  },
  {
    id: 'ref-th-05',
    order: 5,
    langGroup: 'th',
    category: 'journal',
    year: '2565',
    authors: 'แวอับดุลอาซิ อูเมาะอาลี และคณะ',
    citation:
      'แวอับดุลอาซิ อูเมาะอาลี และคณะ. (2565). การพัฒนาแอปพลิเคชันประเมินโรคซึมเศร้าบนระบบปฏิบัติการแอนดรอยด์. วารสารการพัฒนาชุมชนและสังคม. สืบค้น 29 กรกฎาคม 2569, จาก https://so08.tci-thaijo.org/index.php/KRIS/article/view/3235/2348',
    summary: {
      th: 'งานวิจัยสนับสนุนการออกแบบ UI/UX ที่เรียบง่ายสำหรับคนในชุมชน (ใช้งานสำเร็จด้วยตนเอง 95%, ความง่าย 4.42)',
      en: 'Related study guiding simple community UI/UX design (95% independent task completion; 4.42/5 ease of use).',
      jp: '地域住民向け簡潔UI/UX設計の根拠（独力完了率95%・使いやすさ評価4.42）。',
    },
    url: 'https://so08.tci-thaijo.org/index.php/KRIS/article/view/3235/2348',
  },
  {
    id: 'ref-th-06',
    order: 6,
    langGroup: 'th',
    category: 'journal',
    year: '2566',
    authors: 'วรวัฒน์ จันทร์ตัน และคณะ',
    citation:
      'วรวัฒน์ จันทร์ตัน และคณะ. (2566). แอปพลิเคชันสำหรับการบันทึกข้อมูลการตรวจสุขภาพ. วารสารเทคโนโลยีสารสนเทศและนวัตกรรมการศึกษา. สืบค้น 29 กรกฎาคม 2569, จาก https://ph02.tci-thaijo.org/index.php/JSET/article/view/246692/168969',
    summary: {
      th: 'งานวิจัยสนับสนุนการใช้ฐานข้อมูลคลาวด์แบบเรียลไทม์ (ลดเวลาค้นหาข้อมูล 30%, ความพึงพอใจ 4.50)',
      en: 'Related study supporting real-time Cloud Database adoption (-30% lookup time; 4.50/5 satisfaction).',
      jp: 'クラウドDBとリアルタイム表示の有効性を示した先行研究（検索時間30%短縮・満足度4.50）。',
    },
    url: 'https://ph02.tci-thaijo.org/index.php/JSET/article/view/246692/168969',
  },
  {
    id: 'ref-th-07',
    order: 7,
    langGroup: 'th',
    category: 'government',
    year: '2565',
    authors: 'รัฐสภาไทย',
    citation:
      'รัฐสภาไทย. (2565). การบริหารจัดการขยะตามแนวคิดเศรษฐกิจหมุนเวียน (Circular Economy). สำนักงานเลขาธิการสภาผู้แทนราษฎร.',
    summary: {
      th: 'กรอบนโยบายการจัดการขยะของไทยตามแนวคิดเศรษฐกิจหมุนเวียน',
      en: 'Thai parliamentary policy brief on Circular Economy waste management frameworks.',
      jp: 'タイ国会事務局による循環型経済に基づく廃棄物管理政策文書。',
    },
  },
  {
    id: 'ref-th-08',
    order: 8,
    langGroup: 'th',
    category: 'journal',
    year: '2565',
    authors: 'สถาบันบัณฑิตพัฒนบริหารศาสตร์',
    citation:
      'สถาบันบัณฑิตพัฒนบริหารศาสตร์. (2565). แนวทางการจัดการขยะของชุมชนโดยใช้หลักเศรษฐกิจแบบหมุนเวียน. วารสารการวิจัยและพัฒนามหาวิทยาลัยราชภัฏ, 15(2), 45–58.',
    summary: {
      th: 'บทความวิชาการด้านแนวทางการประยุกต์ใช้เศรษฐกิจหมุนเวียนในการจัดการขยะระดับชุมชน',
      en: 'Academic article on practical Circular Economy strategies for community waste management.',
      jp: '地域社会における循環型経済型ごみ管理手法に関する学術論文。',
    },
  },
  {
    id: 'ref-th-09',
    order: 9,
    langGroup: 'th',
    category: 'technical',
    year: '2565',
    authors: 'สถาบันส่งเสริมการวิเคราะห์และบริหารข้อมูลขนาดใหญ่ภาครัฐ (GBDi)',
    citation:
      'สถาบันส่งเสริมการวิเคราะห์และบริหารข้อมูลขนาดใหญ่ภาครัฐ (GBDi). (2565). ความรู้เบื้องต้นเกี่ยวกับ Internet of Things. สืบค้น 29 กรกฎาคม 2569, จาก https://gbdi.depa.or.th',
    summary: {
      th: 'พื้นฐานสถาปัตยกรรมและบทบาทของเทคโนโลยี IoT ในการเชื่อมต่ออุปกรณ์สู่คลาวด์',
      en: 'Foundational guide to Internet of Things architecture and automated sensor-to-cloud integration.',
      jp: 'IoTの基本アーキテクチャおよびセンサー・クラウド連携の解説資料。',
    },
    url: 'https://gbdi.depa.or.th',
  },
  {
    id: 'ref-th-10',
    order: 10,
    langGroup: 'th',
    category: 'technical',
    year: '2564',
    authors: 'Nipa Cloud',
    citation:
      'Nipa Cloud. (2564). Cloud Computing คือ? สำคัญอย่างไรและทำหน้าที่อะไรในธุรกิจ? สืบค้น 29 กรกฎาคม 2569, จาก https://nipa.cloud/th/blog/what-is-cloud-computing',
    summary: {
      th: 'หลักการของระบบคลาวด์และบริการแบบ SaaS สำหรับการจัดเก็บและประมวลผลข้อมูลออนไลน์',
      en: 'Overview of Cloud Computing and SaaS models backing the Google Sheets + GAS backend.',
      jp: 'Googleスプレッドシート＋GAS構成の基盤となるクラウド・SaaS概念の解説。',
    },
    url: 'https://nipa.cloud/th/blog/what-is-cloud-computing',
  },

  // English References (PDF Pages 82–83 — 13 entries)
  {
    id: 'ref-en-01',
    order: 11,
    langGroup: 'en',
    category: 'journal',
    year: '2021',
    authors: 'AlQudah, A. A., et al.',
    citation:
      'AlQudah, A. A., et al. (2021). Technology acceptance in healthcare: A systematic review. Applied Sciences, 11(22), 10537. https://www.mdpi.com/2076-3417/11/22/10537',
    summary: {
      th: 'การทบทวนวรรณกรรมอย่างเป็นระบบเกี่ยวกับการยอมรับเทคโนโลยีในบริบทการใช้งานจริง',
      en: 'Systematic review of empirical technology acceptance factors across applied settings.',
      jp: '実運用分野における技術受容要因に関する系統的レビュー論文。',
    },
    url: 'https://www.mdpi.com/2076-3417/11/22/10537',
  },
  {
    id: 'ref-en-02',
    order: 12,
    langGroup: 'en',
    category: 'technical',
    year: '2026',
    authors: 'Arduitronics',
    citation:
      'Arduitronics. (2026). 4×4 Matrix keypad module (black keypad). Accessed July 29, 2026, from https://www.arduitronics.com/product/1612/4x4-matrix-keypad-module-black-keypad',
    summary: {
      th: 'ข้อมูลทางเทคนิคและหลักการทำงานของแผงปุ่มกดเมทริกซ์สำหรับไมโครคอนโทรลเลอร์',
      en: 'Hardware specification and row-column scanning reference for matrix keypad modules.',
      jp: 'マトリクスキーパッドモジュールの仕様および走査方式に関する技術資料。',
    },
    url: 'https://www.arduitronics.com/product/1612/4x4-matrix-keypad-module-black-keypad',
  },
  {
    id: 'ref-en-03',
    order: 13,
    langGroup: 'en',
    category: 'technical',
    year: '2020',
    authors: 'Components101',
    citation:
      'Components101. (2020). IR sensor module. Accessed July 29, 2026, from https://components101.com/sensors/ir-sensor-module',
    summary: {
      th: 'ข้อมูลจำเพาะและหลักการสะท้อนแสงของโมดูลเซนเซอร์อินฟราเรดตรวจจับวัตถุ',
      en: 'Pinout, operating principle, and specifications of the IR proximity obstacle sensor module.',
      jp: '赤外線近接センサーモジュールのピン配列および反射検知原理の仕様書。',
    },
    url: 'https://components101.com/sensors/ir-sensor-module',
  },
  {
    id: 'ref-en-04',
    order: 14,
    langGroup: 'en',
    category: 'theory',
    year: '1989',
    authors: 'Davis, F. D.',
    citation:
      'Davis, F. D. (1989). Perceived usefulness, perceived ease of use, and user acceptance of information technology. MIS Quarterly, 13(3), 319–340.',
    summary: {
      th: 'งานวิจัยต้นฉบับของทฤษฎี Technology Acceptance Model (TAM) — แหล่งที่มาของรูปที่ 2.1',
      en: 'Seminal paper introducing the Technology Acceptance Model (TAM) and PU/PEU scales (Figure 2.1 source).',
      jp: '技術受容モデル（TAM）およびPU/PEU尺度を提唱した原典論文（図2.1の出典）。',
    },
  },
  {
    id: 'ref-en-05',
    order: 15,
    langGroup: 'en',
    category: 'theory',
    year: '1989',
    authors: 'Davis, F. D., Bagozzi, R. P., & Warshaw, P. R.',
    citation:
      'Davis, F. D., Bagozzi, R. P., & Warshaw, P. R. (1989). User acceptance of computer technology: A comparison of two theoretical models. Management Science, 35(8), 982–1003.',
    summary: {
      th: 'การศึกษาเปรียบเทียบแบบจำลองเชิงทฤษฎีของการยอมรับเทคโนโลยีคอมพิวเตอร์',
      en: 'Comparative theoretical study validating TAM pathways from attitude and intention to actual system use.',
      jp: '利用態度・意図から実利用に至るTAMの理論経路を検証した比較研究。',
    },
  },
  {
    id: 'ref-en-06',
    order: 16,
    langGroup: 'en',
    category: 'technical',
    year: '2023',
    authors: 'Espressif Systems',
    citation:
      'Espressif Systems. (2023). ESP32 Wi-Fi & Bluetooth MCU. Accessed July 29, 2026, from https://www.espressif.com/en/products/socs/esp32',
    summary: {
      th: 'เอกสารทางการของบอร์ดไมโครคอนโทรลเลอร์ ESP32 และความสามารถด้าน Wi-Fi / GPIO — ที่มาของรูปที่ 2.2',
      en: 'Official Espressif documentation for ESP32 Wi-Fi & Bluetooth MCUs (Figure 2.2 source).',
      jp: 'ESP32 Wi-Fi/Bluetoothマイコンの公式製品ドキュメント（図2.2の出典）。',
    },
    url: 'https://www.espressif.com/en/products/socs/esp32',
  },
  {
    id: 'ref-en-07',
    order: 17,
    langGroup: 'en',
    category: 'journal',
    year: '2025',
    authors: 'Lakhouit, M.',
    citation:
      'Lakhouit, M. (2025). Integrating gamification into ecological waste management systems. Ecology, Environment and Economics, 2(1), 284–295.',
    summary: {
      th: 'งานวิจัยยืนยันประสิทธิภาพของการผสานเกมมิฟิเคชันและรางวัลเพื่อเพิ่มอัตราการมีส่วนร่วมรีไซเคิล',
      en: 'Recent research demonstrating how gamified points and rewards significantly boost ecological recycling rates.',
      jp: 'ゲーミフィケーションと報酬設計が環境リサイクル参加率を大幅に高めることを示した研究。',
    },
  },
  {
    id: 'ref-en-08',
    order: 18,
    langGroup: 'en',
    category: 'theory',
    year: '1932',
    authors: 'Likert, R.',
    citation:
      'Likert, R. (1932). A technique for the measurement of attitudes. Archives of Psychology, 140, 1–55.',
    summary: {
      th: 'ทฤษฎีมาตราส่วนประเมินค่า 5 ระดับ (Likert’s Scale) ที่ใช้ออกแบบแบบประเมินความพึงพอใจในบทที่ 3',
      en: 'Foundational work establishing the 5-point Likert Scale used for Chapter 3 satisfaction evaluation.',
      jp: '第3章の利用者満足度アンケートで採用した5段階リッカート尺度の原典理論。',
    },
  },
  {
    id: 'ref-en-09',
    order: 19,
    langGroup: 'en',
    category: 'technical',
    year: '2023a',
    authors: 'LINE Developers',
    citation:
      'LINE Developers. (2023a). Messaging API and LINE Notify documentation. Accessed July 29, 2026, from https://developers.line.biz/th',
    summary: {
      th: 'คู่มือภาษาไทยสำหรับการพัฒนา LINE Messaging API, Rich Menu และ LINE Notify',
      en: 'Official Thai developer documentation for LINE Messaging API, Rich Menus, and LINE Notify.',
      jp: 'LINE Messaging API・リッチメニュー・LINE Notifyのタイ語公式開発ドキュメント。',
    },
    url: 'https://developers.line.biz/th',
  },
  {
    id: 'ref-en-10',
    order: 20,
    langGroup: 'en',
    category: 'technical',
    year: '2023b',
    authors: 'LINE Developers',
    citation:
      'LINE Developers. (2023b). Messaging API documentation. Accessed July 29, 2026, from https://developers.line.biz/en/docs/messaging-api/',
    summary: {
      th: 'เอกสารอ้างอิง webhook และการสื่อสารสองทางผ่าน LINE Messaging API',
      en: 'English technical reference for LINE Messaging API webhooks, push messages, and chatbot flows.',
      jp: 'LINE Messaging APIのWebhookおよび双方向チャットボット実装リファレンス。',
    },
    url: 'https://developers.line.biz/en/docs/messaging-api/',
  },
  {
    id: 'ref-en-11',
    order: 21,
    langGroup: 'en',
    category: 'theory',
    year: '2026',
    authors: 'TechnologyHub',
    citation:
      'TechnologyHub. (2026). Technology acceptance model: A review. Newcastle University. Accessed July 29, 2026, from https://open.ncl.ac.uk/theories/1/technology-acceptance-model/',
    summary: {
      th: 'บทความทบทวนองค์ประกอบและการประยุกต์ใช้ทฤษฎี TAM จากมหาวิทยาลัยนิวคาสเซิล',
      en: 'Academic review of the Technology Acceptance Model published by Newcastle University.',
      jp: 'ニューカッスル大学による技術受容モデル（TAM）のレビュー解説。',
    },
    url: 'https://open.ncl.ac.uk/theories/1/technology-acceptance-model/',
  },
  {
    id: 'ref-en-12',
    order: 22,
    langGroup: 'en',
    category: 'journal',
    year: '2024',
    authors: 'Waste and Recycling Journal',
    citation:
      'Waste and Recycling Journal. (2024). A gamified mobile application for urban organic waste management. World Journal of Information Systems, 8(1), 15–28.',
    summary: {
      th: 'งานวิจัยสนับสนุนการใช้แอปพลิเคชันเกมมิฟิเคชันสร้างแรงจูงใจการคัดแยกขยะในชุมชนเมือง',
      en: 'Study showing gamified mobile apps overcome apathy and improve community recycling adherence.',
      jp: 'ゲーミフィケーション型モバイルアプリによる地域ごみ分別行動の促進を実証した論文。',
    },
  },
  {
    id: 'ref-en-13',
    order: 23,
    langGroup: 'en',
    category: 'journal',
    year: '2022',
    authors: 'Zhu, J., et al.',
    citation:
      'Zhu, J., et al. (2022). Circular economy and waste management in community context. Journal of Environmental Management and Research International, 10(3), 112–125.',
    summary: {
      th: 'งานวิจัยด้านการประยุกต์ใช้เศรษฐกิจหมุนเวียนเพื่อการจัดการขยะในบริบทชุมชนอย่างยั่งยืน',
      en: 'Research examining Circular Economy implementation and source separation in community settings.',
      jp: '地域文脈における循環型経済と廃棄物管理の有効性を検証した国際論文。',
    },
  },
];
