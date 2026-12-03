export type Lang = 'th' | 'en' | 'jp';

export interface LocalizedText {
  th: string;
  en: string;
  jp: string;
}

export interface ProjectAuthor {
  id: string;
  studentId: string;
  name: LocalizedText;
  role: LocalizedText;
}

export interface ProjectMeta {
  shortName: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  degree: LocalizedText;
  program: LocalizedText;
  faculty: LocalizedText;
  university: LocalizedText;
  academicYear: LocalizedText;
  location: LocalizedText;
  preface: LocalizedText[];
  authors: ProjectAuthor[];
}

export interface KeyStat {
  id: string;
  value: LocalizedText;
  label: LocalizedText;
  detail: LocalizedText;
  source?: LocalizedText;
}

export interface BackgroundTheme {
  id: string;
  icon: string;
  badge: LocalizedText;
  title: LocalizedText;
  body: LocalizedText;
  highlights: LocalizedText[];
}

export interface ObjectiveItem {
  code: string;
  icon: string;
  shortTitle: LocalizedText;
  description: LocalizedText;
}

export interface ScopePillar {
  code: string;
  title: LocalizedText;
  summary: LocalizedText;
  details: LocalizedText[];
}

export interface UserRoleScope {
  id: 'user' | 'partner' | 'admin';
  thaiOrder: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  channel: LocalizedText;
  accentColor: string;
  capabilities: LocalizedText[];
}

export interface GanttRow {
  id: string;
  code: string;
  title: LocalizedText;
  isGroup: boolean;
  phaseGroup: number;
  startMonth?: number;
  endMonth?: number;
}

export interface ExpectedOutcome {
  code: string;
  icon: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface GlossaryItem {
  code: string;
  id: string;
  term: LocalizedText;
  shortTag: LocalizedText;
  definition: LocalizedText;
}

export const projectMeta: ProjectMeta = {
  shortName: {
    th: 'Eco-Bottle บางเคียน',
    en: 'Bang Khian Eco-Bottle',
    jp: 'バンキアン Eco-Bottle',
  },
  title: {
    th: 'การพัฒนาระบบตู้รับขวดอัจฉริยะ เพื่อส่งเสริมการคัดแยกขยะในชุมชนบางเคียน',
    en: 'Development of a Smart Eco-Bottle Bin System to Promote Waste Sorting in Bang Khian Community',
    jp: 'バンキアン地域におけるごみ分別促進のためのスマート・エコボトル回収機システムの開発',
  },
  subtitle: {
    th: 'นวัตกรรม IoT บูรณาการฐานข้อมูล Google Sheets, LINE Official Account และเว็บแอปพลิเคชันผู้ดูแลระบบ เพื่อขับเคลื่อนเศรษฐกิจหมุนเวียนในชุมชนบางเคียนซอย 9',
    en: 'An IoT innovation integrating Google Sheets, LINE Official Account, and an Admin Web Dashboard to drive the circular economy in Bang Khian Soi 9 Community',
    jp: 'IoT・Googleスプレッドシート・LINE公式アカウント・管理者向けWebダッシュボードを統合し、バンキアン・ソイ9地域の循環型経済を推進するイノベーション',
  },
  degree: {
    th: 'โครงงานนี้เป็นส่วนหนึ่งของการศึกษาระดับปริญญาตรี',
    en: 'A Senior Project Submitted in Partial Fulfillment of the Requirements for the Bachelor’s Degree',
    jp: '本プロジェクトは学士課程修了要件の一部として実施された卒業研究です',
  },
  program: {
    th: 'หลักสูตรวิทยาศาสตรบัณฑิต สาขาวิชาวิทยาการคอมพิวเตอร์',
    en: 'Bachelor of Science Program in Computer Science',
    jp: '理学士課程 コンピュータサイエンス専攻',
  },
  faculty: {
    th: 'คณะวิทยาศาสตร์และเทคโนโลยี',
    en: 'Faculty of Science and Technology',
    jp: '科学技術学部',
  },
  university: {
    th: 'มหาวิทยาลัยราชภัฏวไลยอลงกรณ์ ในพระบรมราชูปถัมภ์',
    en: 'Valaya Alongkorn Rajabhat University under the Royal Patronage',
    jp: 'ワライアロンコーン・ラチャパット大学（王室後援）',
  },
  academicYear: {
    th: 'ปีการศึกษา 2569',
    en: 'Academic Year 2026 (B.E. 2569)',
    jp: '2026年度（仏暦2569年）',
  },
  location: {
    th: 'ชุมชนบางเคียนซอย 9 ตำบลบางกระสั้น อำเภอบางปะอิน จังหวัดพระนครศรีอยุธยา',
    en: 'Bang Khian Soi 9 Community, Bang Krasan Subdistrict, Bang Pa-in District, Phra Nakhon Si Ayutthaya Province',
    jp: 'プラナコーンシーアユタヤ県バーンパイン郡バーンクラサン地区 バンキアン・ソイ9コミュニティ',
  },
  preface: [
    {
      th: 'ปัญหาขยะพลาสติกเป็นปัญหาสิ่งแวดล้อมที่สำคัญในระดับชุมชน โดยเฉพาะขวดพลาสติกที่เกิดจากการอุปโภคบริโภคในชีวิตประจำวัน หากไม่มีการคัดแยกและจัดการอย่างเหมาะสม อาจก่อให้เกิดปัญหาขยะสะสมและส่งผลกระทบต่อสิ่งแวดล้อมและสุขอนามัยของประชาชน การส่งเสริมให้ประชาชนมีส่วนร่วมในการคัดแยกขยะตั้งแต่ต้นทางจึงเป็นแนวทางหนึ่งที่ช่วยลดปริมาณขยะและเพิ่มโอกาสในการนำวัสดุกลับมาใช้ประโยชน์ได้อีกครั้ง',
      en: 'Plastic waste is a critical environmental challenge at the community level—especially single-use plastic bottles from daily consumption. Without proper sorting and disposal, accumulated waste harms both the environment and public health. Encouraging residents to sort waste at the source is therefore essential to reducing waste volume and increasing opportunities for material recovery.',
      jp: 'プラスチックごみ、特に日常消費から発生するペットボトルは、地域社会における深刻な環境課題です。適切な分別と管理が行われなければ、ごみの堆積を招き、地域環境や公衆衛生に悪影響を及ぼします。発生源からの分別活動への住民参加を促すことは、ごみ削減と資源の再利用機会を拡大する有効な解決策です。',
    },
    {
      th: 'คณะผู้จัดทำจึงได้พัฒนาโครงงานการพัฒนาระบบตู้รับขวดอัจฉริยะ เพื่อส่งเสริมการคัดแยกขยะในชุมชนบางเคียน โดยประยุกต์ใช้เทคโนโลยี Internet of Things (IoT) ร่วมกับฐานข้อมูล Google Sheets, LINE Official Account (LINE OA) และเว็บแอปพลิเคชันสำหรับผู้ดูแลระบบ เพื่อรองรับการรับและนับจำนวนขวด การสะสมคะแนน การแลกคูปองส่วนลด และการตรวจสอบข้อมูลการใช้งานของระบบ ทั้งนี้เพื่อส่งเสริมการคัดแยกขวดพลาสติกและสร้างแรงจูงใจให้ประชาชนในชุมชนบางเคียนซอย 9 ตำบลบางกระสั้น อำเภอบางปะอิน จังหวัดพระนครศรีอยุธยา มีส่วนร่วมในการจัดการขยะมากยิ่งขึ้น',
      en: 'Our project team developed the Smart Eco-Bottle Bin System for Bang Khian Community by integrating Internet of Things (IoT) hardware with a Google Sheets cloud database, LINE Official Account (LINE OA), and an Admin Web Application. The platform supports automated bottle intake and counting, point accumulation, discount coupon redemption, and real-time operational monitoring to motivate residents of Bang Khian Soi 9, Bang Krasan, Bang Pa-in, Phra Nakhon Si Ayutthaya to participate actively in waste sorting.',
      jp: 'そこで本研究チームは、IoT技術とGoogleスプレッドシートデータベース、LINE公式アカウント（LINE OA）、および管理者向けWebアプリケーションを組み合わせたスマート・エコボトル回収機システムを開発しました。ボトルの自動回収・カウント、ポイント付与、割引クーポンの交換、運用データの監視を一体化することで、プラナコーンシーアユタヤ県バーンパイン郡バーンクラサン地区バンキアン・ソイ9の住民が主体的に分別へ参加できる仕組みを構築しました。',
    },
    {
      th: 'คณะผู้จัดทำขอขอบพระคุณอาจารย์ที่ปรึกษา คณาจารย์ ผู้นำชุมชน ประชาชน ร้านค้าพันธมิตร และผู้ที่เกี่ยวข้องทุกท่านที่ให้คำแนะนำ ข้อมูล และความร่วมมือในการดำเนินโครงงานครั้งนี้ และหวังเป็นอย่างยิ่งว่าโครงงานฉบับนี้จะเป็นประโยชน์ต่อผู้ที่สนใจ รวมถึงสามารถนำแนวทางไปประยุกต์ใช้หรือต่อยอดในการจัดการขยะของชุมชนอื่นได้ในอนาคต',
      en: 'We sincerely thank our project advisor, faculty members, community leaders, local residents, partner shops, and all stakeholders for their guidance, insights, and cooperation throughout this project. We hope this work serves as a practical model that can be adapted and scaled to community waste management initiatives elsewhere.',
      jp: '本研究の遂行にあたり、ご指導とご協力を賜りました指導教員、教職員の皆様、地域リーダー、住民の皆様、提携店舗および関係各位に深く感謝申し上げます。本プロジェクトが関心を持つ方々の参考となり、他地域の持続可能なごみ管理モデルへ応用・発展されることを心より願っております。',
    },
  ],
  authors: [
    {
      id: 'author-1',
      studentId: '67122420007',
      name: {
        th: 'นายธนัญกฤดิ ไชยชนะ',
        en: 'Mr. Thanankrid Chaichana',
        jp: 'タナンクリット・チャイチャナ',
      },
      role: {
        th: 'ผู้พัฒนาโครงงาน • วิทยาการคอมพิวเตอร์',
        en: 'Project Developer • Computer Science',
        jp: 'プロジェクト開発者・コンピュータサイエンス',
      },
    },
    {
      id: 'author-2',
      studentId: '67122420009',
      name: {
        th: 'นายภัทรชัย อ่วมพันธ์',
        en: 'Mr. Phattharachai Ouampan',
        jp: 'パッタラチャイ・ウアムパン',
      },
      role: {
        th: 'ผู้พัฒนาโครงงาน • วิทยาการคอมพิวเตอร์',
        en: 'Project Developer • Computer Science',
        jp: 'プロジェクト開発者・コンピュータサイエンス',
      },
    },
    {
      id: 'author-3',
      studentId: '67122420015',
      name: {
        th: 'นายกานต์ ไชยวิเศษสกุล',
        en: 'Mr. Kan Chaiwisetsakul',
        jp: 'カン・チャイウィセートサクン',
      },
      role: {
        th: 'ผู้พัฒนาโครงงาน • วิทยาการคอมพิวเตอร์',
        en: 'Project Developer • Computer Science',
        jp: 'プロジェクト開発者・コンピュータサイエンス',
      },
    },
  ],
};

export const chapter1Data = {
  sectionNumber: '1',
  title: {
    th: 'บทที่ 1 บทนำ',
    en: 'Chapter 1: Introduction',
    jp: '第1章 序論',
  },
  subtitle: {
    th: 'ความเป็นมาของปัญหา วัตถุประสงค์ ขอบเขตระบบ แผนการดำเนินงาน 10 เดือน ผลที่คาดว่าจะได้รับ และนิยามคำศัพท์',
    en: 'Problem background, research objectives, system scope, 10-month action plan, expected outcomes, and glossary',
    jp: '研究の背景と課題、目的、システム範囲、10か月間の実施計画、期待される成果および用語定義',
  },

  background: {
    sectionCode: '1.1',
    title: {
      th: 'ความเป็นมาและความสำคัญของปัญหา',
      en: 'Background and Significance of the Problem',
      jp: '研究の背景と課題の重要性',
    },
    stats: [
      {
        id: 'msw-annual',
        value: { th: '26.95 ล้านตัน', en: '26.95M Tons', jp: '2,695万トン' },
        label: {
          th: 'ขยะมูลฝอยชุมชนของไทย (ปี 2566)',
          en: 'Thailand Municipal Waste (2023)',
          jp: 'タイ国内の一般廃棄物総量（2023年）',
        },
        detail: {
          th: 'รายงานสถานการณ์ขยะมูลฝอยชุมชนโดยกรมควบคุมมลพิษ',
          en: 'Reported by the Pollution Control Department (PCD)',
          jp: 'タイ公害管理局（PCD）による年間廃棄物統計',
        },
      },
      {
        id: 'msw-daily',
        value: { th: '73,840 ตัน/วัน', en: '73,840 Tons/Day', jp: '73,840トン/日' },
        label: {
          th: 'ปริมาณขยะเฉลี่ยต่อวันทั่วประเทศ',
          en: 'Average Daily National Waste',
          jp: '1日あたりの全国平均廃棄物量',
        },
        detail: {
          th: 'สะสมต่อเนื่องจากการอุปโภคบริโภคในชีวิตประจำวัน',
          en: 'Continuously generated from everyday consumption',
          jp: '日常生活の消費活動から継続的に発生',
        },
      },
      {
        id: 'plastic-share',
        value: { th: '11–12%', en: '11–12%', jp: '11〜12%' },
        label: {
          th: 'สัดส่วนขยะพลาสติกจากขยะทั้งหมด',
          en: 'Plastic Waste Share of Total MSW',
          jp: '全廃棄物に占めるプラスチックの割合',
        },
        detail: {
          th: 'ย่อยสลายยาก ก่อมลพิษทางอากาศ ดิน และแหล่งน้ำหากจัดการผิดวิธี',
          en: 'Slow to degrade; improper disposal pollutes air, soil, and water',
          jp: '分解に数百年を要し、不適切な処理は大気・土壌・水質汚染の原因に',
        },
      },
      {
        id: 'reward-rule',
        value: { th: '1 ขวด = 2 แต้ม', en: '1 Bottle = 2 Pts', jp: '1本 = 2ポイント' },
        label: {
          th: '100 คะแนน แลกคูปองส่วนลด 5 บาท',
          en: '100 Points = 5 THB QR Coupon',
          jp: '100ポイントで5バーツ割引クーポン',
        },
        detail: {
          th: 'สร้างแรงจูงใจเชิงบวกและหมุนเวียนรายได้สู่ร้านค้าพันธมิตรในชุมชน',
          en: 'Tangible incentive circulating economic value back to local partner shops',
          jp: '具体的なインセンティブにより地域提携店舗へ経済価値を循環',
        },
      },
    ] as KeyStat[],
    themes: [
      {
        id: 'national-crisis',
        icon: 'Globe',
        badge: { th: 'บริบทระดับประเทศ', en: 'National Context', jp: '国レベルの課題' },
        title: {
          th: 'วิกฤตขยะพลาสติกและผลกระทบสิ่งแวดล้อม',
          en: 'Plastic Waste Crisis & Environmental Impact',
          jp: 'プラスチックごみ危機と環境への影響',
        },
        body: {
          th: 'จากรายงานสถานการณ์ขยะมูลฝอยชุมชนของประเทศไทย ปี 2566 โดยกรมควบคุมมลพิษ พบว่ามีปริมาณขยะมูลฝอยเกิดขึ้นสูงถึง 26.95 ล้านตัน หรือเฉลี่ย 73,840 ตันต่อวัน โดยขยะพลาสติกมีสัดส่วนร้อยละ 11–12 ของปริมาณขยะทั้งหมด ขยะเหล่านี้ย่อยสลายได้ยาก การทิ้งรวมกับขยะทั่วไป การทิ้งเกลื่อนกราด หรือการเผาทำลาย ล้วนก่อให้เกิดมลพิษทางอากาศ ดิน และน้ำ',
          en: 'According to the 2023 Municipal Solid Waste Report by the Pollution Control Department, Thailand generated 26.95 million tons of waste (averaging 73,840 tons/day), of which 11–12% was plastic. Because plastics degrade slowly, improper practices—mixing with general waste, littering, or open burning—cause severe air, soil, and water pollution.',
          jp: 'タイ公害管理局の2023年（仏暦2566年）報告書によると、タイ国内の一般廃棄物は年間2,695万トン（1日平均73,840トン）に達し、その11〜12%をプラスチックごみが占めています。難分解性プラスチックの混載廃棄・ポイ捨て・野焼きは、大気・土壌・水質の深刻な汚染を引き起こします。',
        },
        highlights: [
          { th: 'ขยะมูลฝอย 26.95 ล้านตัน/ปี (73,840 ตัน/วัน)', en: '26.95M tons/year (73,840 tons/day)', jp: '年間2,695万トン（1日73,840トン）の廃棄物' },
          { th: 'ขยะพลาสติกคิดเป็น 11–12% และย่อยสลายยาก', en: '11–12% plastic share with centuries-long degradation', jp: '全体の11〜12%が難分解性プラスチック' },
        ],
      },
      {
        id: 'community-health',
        icon: 'ShieldAlert',
        badge: { th: 'พื้นที่ศึกษาบางเคียนซอย 9', en: 'Bang Khian Soi 9 Field Context', jp: '調査対象地域：バンキアン・ソイ9' },
        title: {
          th: 'ปัญหาขยะขวดพลาสติกและสาธารณสุขชุมชน',
          en: 'Local Bottle Waste & Dengue Public Health Risk',
          jp: 'ペットボトル堆積と地域公衆衛生リスク',
        },
        body: {
          th: 'ชุมชนบางเคียนซอย 9 ตำบลบางกระสั้น อำเภอบางปะอิน จังหวัดพระนครศรีอยุธยา ประสบปัญหาการจัดการขยะขวดพลาสติกซึ่งส่งผลกระทบต่อสาธารณสุขโดยตรง สอดคล้องกับเทศบัญญัติเทศบาลตำบลบางกระสั้น เรื่อง การควบคุมแหล่งเพาะพันธุ์ยุงลาย พ.ศ. 2558 ที่ระบุว่าเศษภาชนะและขยะพลาสติกที่มีน้ำขังเป็นแหล่งเพาะพันธุ์สำคัญของยุงลายพาหะโรคไข้เลือดออก แม้จะมีการรณรงค์คัดแยกขยะ แต่ยังพบอุปสรรคด้านแรงจูงใจ ความยุ่งยาก และขาดจุดรองรับที่ชัดเจน',
          en: 'Bang Khian Soi 9 Community (Bang Krasan, Bang Pa-in, Ayutthaya) faces persistent plastic bottle waste that directly threatens public health. As noted in the Bang Krasan Subdistrict Municipality Ordinance on Controlling Aedes Mosquito Breeding Grounds (B.E. 2558 / 2015), discarded plastic containers holding stagnant water serve as prime breeding grounds for dengue-carrying mosquitoes. Previous sorting campaigns stalled due to lack of motivation, inconvenience, and missing dedicated drop-off points.',
          jp: 'アユタヤ県バーンパイン郡バーンクラサン地区のバンキアン・ソイ9地域では、ペットボトルごみが公衆衛生を直接脅かしています。バーンクラサン町条例（仏暦2558年・シマカ発生源対策）でも、雨水が溜まる放置プラスチック容器がデング熱を媒介するシマカの主要繁殖源になると指摘されています。従来の啓発活動は、動機づけ不足・手間の多さ・専用回収拠点の欠如により定着していませんでした。',
        },
        highlights: [
          { th: 'สอดคล้องกับเทศบัญญัติควบคุมแหล่งเพาะพันธุ์ยุงลาย พ.ศ. 2558', en: 'Aligned with Bang Krasan Aedes Control Ordinance (2015)', jp: 'バーンクラサン町シマカ繁殖防止条例（2015年）に準拠' },
          { th: 'แก้ 3 อุปสรรคหลัก: ขาดแรงจูงใจ ความยุ่งยาก และไม่มีจุดรองรับ', en: 'Solves 3 barriers: low motivation, friction, and no drop-off hub', jp: '3大障壁（動機不足・手間・回収拠点不足）を解消' },
        ],
      },
      {
        id: 'iot-circular-economy',
        icon: 'Recycle',
        badge: { th: 'นวัตกรรมเศรษฐกิจหมุนเวียน', en: 'Circular Economy Innovation', jp: '循環型経済イノベーション' },
        title: {
          th: 'การประยุกต์ใช้ IoT สู่ตู้รับขวดอัจฉริยะ (Eco-Bottle)',
          en: 'IoT-Powered Smart Eco-Bottle Bin Ecosystem',
          jp: 'IoT技術によるスマート・エコボトル回収機エコシステム',
        },
        body: {
          th: 'ตู้รับขวดอัจฉริยะ (Eco-Bottle) บูรณาการเทคโนโลยี IoT เซนเซอร์ และฐานข้อมูลคลาวด์เข้าด้วยกัน เพื่อรับแลกขวดพลาสติกจากคนในชุมชนเป็นคะแนนสะสมสำหรับแลกคูปองส่วนลดจากร้านค้าพันธมิตร ระบบนี้ไม่เพียงช่วยลดขยะพลาสติก แต่ยังสร้างเครือข่ายความร่วมมือ ส่งเสริมเศรษฐกิจหมุนเวียน (Circular Economy) และปลูกฝังจิตสำนึกรักษ์สิ่งแวดล้อมอย่างยั่งยืน',
          en: 'The Smart Eco-Bottle Bin fuses IoT hardware, optical sensors, and cloud databases so community members can deposit plastic bottles for reward points redeemable as discount coupons at local partner shops. Beyond cutting plastic waste, it builds local collaboration, promotes the Circular Economy, and nurtures lasting environmental awareness.',
          jp: 'スマート・エコボトル回収機（Eco-Bottle）は、IoT・センサー・クラウドDBを融合し、住民が投入したペットボトルを提携店舗の割引クーポンに交換できるポイントへと変換します。プラスチック削減にとどまらず、地域連携の強化、循環型経済（サーキュラーエコノミー）の促進、持続可能な環境意識の醸成を実現します。',
        },
        highlights: [
          { th: 'ตรวจจับและนับขวดอัตโนมัติ ซิงค์เรียลไทม์สู่ Google Sheets', en: 'Automated sensor counting synced in real time to Google Sheets', jp: 'センサー自動計数＋Googleスプレッドシートへリアルタイム同期' },
          { th: 'ครบวงจร: ตู้ IoT + LINE OA (ชาวบ้าน/ร้านค้า) + Admin Dashboard', en: 'End-to-end stack: IoT Bin + LINE OA (Users/Shops) + Admin Dashboard', jp: '一貫構成：IoT回収機＋LINE OA（住民/店舗）＋管理者ダッシュボード' },
        ],
      },
    ] as BackgroundTheme[],
  },

  objectives: {
    sectionCode: '1.2',
    title: {
      th: 'วัตถุประสงค์ของโครงงาน',
      en: 'Project Objectives',
      jp: 'プロジェクトの目的',
    },
    items: [
      {
        code: '1.2.1',
        icon: 'SearchCheck',
        shortTitle: {
          th: 'ศึกษาสภาพปัญหาและพฤติกรรมชุมชน',
          en: 'Study Community Waste Conditions & Behavior',
          jp: '地域のごみ課題と住民行動の調査',
        },
        description: {
          th: 'เพื่อศึกษาสภาพปัญหาขยะขวดพลาสติกและพฤติกรรมการจัดการขยะของชุมชนบางเคียนซอย 9 ตำบลบางกระสั้น อำเภอบางปะอิน จังหวัดพระนครศรีอยุธยา',
          en: 'To study the plastic bottle waste situation and waste management behaviors of residents in Bang Khian Soi 9 Community, Bang Krasan Subdistrict, Bang Pa-in District, Phra Nakhon Si Ayutthaya Province.',
          jp: 'プラナコーンシーアユタヤ県バーンパイン郡バーンクラサン地区バンキアン・ソイ9地域におけるペットボトルごみの現状と住民のごみ処理行動を調査すること。',
        },
      },
      {
        code: '1.2.2',
        icon: 'Cpu',
        shortTitle: {
          th: 'ออกแบบและพัฒนาระบบตู้รับขวดอัจฉริยะครบวงจร',
          en: 'Design & Develop the Integrated Eco-Bottle System',
          jp: 'スマート回収機・LINE OA・管理画面の統合開発',
        },
        description: {
          th: 'เพื่อออกแบบและพัฒนาระบบตู้รับขวดอัจฉริยะ (Eco Bottle) ร่วมกับ LINE Official Account (LINE OA) และเว็บแอปพลิเคชันสำหรับผู้ดูแลระบบ (Admin Dashboard) เพื่อส่งเสริมการคัดแยกขยะในชุมชนบางเคียนซอย 9',
          en: 'To design and develop the Smart Eco-Bottle Bin system integrated with LINE Official Account (LINE OA) and an Admin Dashboard web application to promote waste sorting in Bang Khian Soi 9 Community.',
          jp: 'バンキアン・ソイ9地域での分別を促進するため、LINE公式アカウント（LINE OA）および管理者向けWebダッシュボードと連携したスマート・エコボトル回収機システムを設計・開発すること。',
        },
      },
      {
        code: '1.2.3',
        icon: 'Gauge',
        shortTitle: {
          th: 'ประเมินประสิทธิภาพการทำงานของระบบ',
          en: 'Evaluate System Operational Efficiency',
          jp: 'システム稼働性能と信頼性の評価',
        },
        description: {
          th: 'เพื่อประเมินประสิทธิภาพการทำงานของระบบตู้รับขวดอัจฉริยะ (Eco Bottle)',
          en: 'To evaluate the operational efficiency and accuracy of the Smart Eco-Bottle Bin (Eco Bottle) system.',
          jp: 'スマート・エコボトル回収機（Eco Bottle）システムの動作効率と正確性を評価すること。',
        },
      },
      {
        code: '1.2.4',
        icon: 'SmilePlus',
        shortTitle: {
          th: 'สำรวจความพึงพอใจของผู้ใช้งานจริง',
          en: 'Survey Community User Satisfaction',
          jp: '地域住民の利用者満足度調査',
        },
        description: {
          th: 'เพื่อสำรวจความพึงพอใจของผู้ใช้งานระบบตู้รับขวดอัจฉริยะ (Eco Bottle) ในชุมชนบางเคียนซอย 9',
          en: 'To survey user satisfaction with the Smart Eco-Bottle Bin (Eco Bottle) system among residents in Bang Khian Soi 9 Community.',
          jp: 'バンキアン・ソイ9地域におけるスマート・エコボトル回収機システムの利用者満足度を調査すること。',
        },
      },
    ] as ObjectiveItem[],
  },

  scope: {
    sectionCode: '1.3',
    title: {
      th: 'ขอบเขตของโครงงาน',
      en: 'Project Scope',
      jp: 'プロジェクトの範囲',
    },
    pillars: [
      {
        code: '1.3.1',
        title: {
          th: 'ขอบเขตด้านพื้นที่',
          en: 'Area Scope',
          jp: '対象エリア',
        },
        summary: {
          th: 'ชุมชนบางเคียนซอย 9 ตำบลบางกระสั้น อำเภอบางปะอิน จังหวัดพระนครศรีอยุธยา',
          en: 'Bang Khian Soi 9 Community, Bang Krasan Subdistrict, Bang Pa-in District, Phra Nakhon Si Ayutthaya Province.',
          jp: 'プラナコーンシーアユタヤ県バーンパイン郡バーンクラサン地区 バンキアン・ソイ9コミュニティ。',
        },
        details: [
          {
            th: 'ครอบคลุมพื้นที่พักอาศัย หอพัก ร้านค้าชุมชน และจุดสัญจรสำคัญในหมู่ที่ 9',
            en: 'Covers residential zones, dormitories, neighborhood shops, and key pedestrian nodes in Moo 9.',
            jp: '第9村の住宅エリア、集合住宅、地域商店および主要通行拠点を対象。',
          },
        ],
      },
      {
        code: '1.3.2',
        title: {
          th: 'ขอบเขตด้านประชากรและกลุ่มตัวอย่าง',
          en: 'Population & Sample Scope',
          jp: '母集団とサンプリング範囲',
        },
        summary: {
          th: 'ประชากร: ประชาชนทั่วไป ผู้นำชุมชน และร้านค้า/ผู้ประกอบการในชุมชนบางเคียนซอย 9',
          en: 'Population: General residents, community leaders, and local shopkeepers/merchants in Bang Khian Soi 9.',
          jp: '母集団：バンキアン・ソイ9地域の一般住民、地域リーダーおよび地域店舗・事業者。',
        },
        details: [
          {
            th: 'เลือกกลุ่มตัวอย่างแบบเจาะจง (Purposive Sampling) ได้แก่ ตัวแทนประชาชนที่ใช้สมาร์ทโฟนและแอปพลิเคชัน LINE',
            en: 'Purposive Sampling of community residents who use smartphones and the LINE application.',
            jp: '目的抽出法により、スマートフォンおよびLINEを利用する住民代表を選定。',
          },
          {
            th: 'ตัวแทนร้านค้า/ผู้ประกอบการในชุมชนที่จำหน่ายเครื่องดื่มบรรจุขวดและยินดีเข้าร่วมโครงการ',
            en: 'Local shopkeepers selling bottled beverages who voluntarily join as redemption partners.',
            jp: 'ペットボトル飲料を販売し、本プロジェクトへの協力に同意した地域店舗代表を選定。',
          },
        ],
      },
      {
        code: '1.3.3.1',
        title: {
          th: 'ตู้รับขวดอัจฉริยะ (Hardware)',
          en: 'Smart Eco-Bottle Bin (Hardware)',
          jp: 'スマート回収機（ハードウェア）',
        },
        summary: {
          th: 'บอร์ดไมโครคอนโทรลเลอร์ ESP32 จำนวน 2 ชุด ประมวลผล ควบคุมกลไก และสื่อสารคลาวด์',
          en: 'Dual ESP32 microcontrollers powering main sensing/control, wireless audio feedback, and cloud sync.',
          jp: '2基のESP32マイコンにより、計数・機構制御・音声案内・クラウド連携を実現。',
        },
        details: [
          { th: 'จอแสดงผล TFT LCD แสดงสถานะการทำงานและเป้าหมายชุมชนแบบเรียลไทม์', en: 'TFT LCD displaying real-time session status and community progress', jp: '稼働状況と地域目標をリアルタイム表示するTFT LCD' },
          { th: 'เซนเซอร์อินฟราเรด (IR Sensor) ตรวจจับและนับจำนวนขวดพลาสติก', en: 'Infrared (IR) Sensor for automatic bottle detection and counting', jp: 'ペットボトルの投入を検知・計数する赤外線（IR）センサー' },
          { th: 'แผงปุ่มกด (Keypad) ยืนยันหมายเลขโทรศัพท์และรับคำสั่งผู้ดูแลระบบ', en: '4×3 Matrix Keypad for phone number entry and admin reset commands', jp: '電話番号認証および管理者操作用の4×3キーパッド' },
          { th: 'Servo Motor ควบคุมเปิด-ปิดฝาตู้ พร้อมโมดูลเสียง I2S DAC และลำโพง', en: 'Servo Motor for automated lid control + I2S DAC & speaker for audio prompts', jp: '自動開閉蓋のサーボモーター＋I2S DAC・スピーカーによる音声応答' },
        ],
      },
      {
        code: '1.3.3.2',
        title: {
          th: 'ระบบฐานข้อมูล (Database)',
          en: 'Cloud Database System',
          jp: 'クラウドデータベース構成',
        },
        summary: {
          th: 'จัดเก็บข้อมูลทั้งหมดผ่าน Google Sheets และเชื่อมต่อการทำงานผ่าน Google Apps Script',
          en: 'Centralized cloud storage on Google Sheets connected via Google Apps Script API middleware.',
          jp: 'Googleスプレッドシートに全データを格納し、Google Apps Script経由でAPI連携。',
        },
        details: [
          { th: 'เก็บข้อมูลผู้ใช้งาน ร้านค้าพันธมิตร ประวัติการหยอดขวด จำนวนขวด และคะแนนสะสม', en: 'Stores user profiles, partner shops, bottle deposit logs, counts, and accumulated points', jp: '利用者、提携店舗、投入履歴、本数、累計ポイントを一元管理' },
          { th: 'เก็บข้อมูลการแลกและใช้งานคูปอง บัญชีผู้ดูแลระบบ สิทธิ์การใช้งาน และรหัสเชิญ (Invite Key)', en: 'Tracks coupon issuance/redemption, admin accounts, RBAC roles, and staff Invite Keys', jp: 'クーポン発行・利用状態、管理者権限（RBAC）、招待キーを管理' },
        ],
      },
    ] as ScopePillar[],
    userRoles: [
      {
        id: 'user',
        thaiOrder: 'ก.',
        title: {
          th: 'ผู้ใช้งานทั่วไป (User)',
          en: 'General User (Resident)',
          jp: '一般利用者（地域住民）',
        },
        subtitle: {
          th: 'ประชาชนในชุมชนบางเคียนซอย 9',
          en: 'Residents of Bang Khian Soi 9 Community',
          jp: 'バンキアン・ソイ9地域の住民',
        },
        channel: {
          th: 'ตู้ Eco-Bottle + LINE OA (เมนูชาวบ้าน)',
          en: 'Eco-Bottle Bin + LINE OA (Resident Menu)',
          jp: '回収機本体＋LINE OA（住民メニュー）',
        },
        accentColor: 'emerald',
        capabilities: [
          { th: 'สามารถลงทะเบียนเข้าใช้งานผ่าน LINE Official Account', en: 'Register an account directly through LINE Official Account', jp: 'LINE公式アカウントから簡単に会員登録ができる' },
          { th: 'สามารถตรวจสอบคะแนนสะสมของตนเอง', en: 'Check personal accumulated reward points in real time', jp: '自身の累計ポイントをリアルタイムで確認できる' },
          { th: 'สามารถสะสมคะแนนจากการหยอดขวดพลาสติก โดยกำหนดอัตราส่วน 1 ขวด เท่ากับ 2 คะแนน', en: 'Earn points by depositing plastic bottles at a rate of 1 bottle = 2 points', jp: 'ペットボトル投入でポイントを獲得できる（1本＝2ポイント）' },
          { th: 'แลกคะแนนสะสมเมื่อครบ 100 คะแนน เป็นคูปองส่วนลดมูลค่า 5 บาท', en: 'Redeem 100 accumulated points for a 5 THB discount coupon', jp: '100ポイント貯めると5バーツ分の割引クーポンに交換できる' },
          { th: 'สามารถรับคูปองส่วนลดในรูปแบบคิวอาร์โค้ด (QR Code)', en: 'Receive digital discount coupons as scannable QR Codes', jp: '割引クーポンをQRコード形式で受け取れる' },
          { th: 'สามารถตรวจสอบอันดับการสะสมคะแนนของผู้ใช้งาน', en: 'View the community top recyclers leaderboard ranking', jp: '地域のリサイクル獲得ポイントランキングを確認できる' },
        ],
      },
      {
        id: 'partner',
        thaiOrder: 'ข.',
        title: {
          th: 'ร้านค้าพันธมิตร (Partner)',
          en: 'Partner Shop (Merchant)',
          jp: '提携店舗（パートナーショップ）',
        },
        subtitle: {
          th: 'ร้านค้าและผู้ประกอบการในชุมชนที่เข้าร่วมโครงการ',
          en: 'Participating neighborhood shops in Bang Khian Soi 9',
          jp: '本プロジェクト参加の地域商店・事業者',
        },
        channel: {
          th: 'LINE OA โหมดร้านค้า + เครื่องสแกน QR',
          en: 'LINE OA Shop Mode + QR Scanner',
          jp: 'LINE OA（店舗モード）＋QRスキャナー',
        },
        accentColor: 'amber',
        capabilities: [
          { th: 'สามารถเข้าใช้งานระบบผ่าน LINE OA ในโหมดร้านค้า', en: 'Access the system via LINE OA in dedicated Shop Mode', jp: 'LINE OAの「店舗モード」からシステムを利用できる' },
          { th: 'สามารถสแกนคิวอาร์โค้ดของคูปองส่วนลดจากผู้ใช้งาน', en: 'Scan residents’ discount coupon QR Codes via camera', jp: '利用者が提示する割引クーポンのQRコードをスキャンできる' },
          { th: 'สามารถตรวจสอบความถูกต้องและสถานะของคูปอง', en: 'Verify coupon authenticity, validity, and redemption status', jp: 'クーポンの正当性・有効期限・利用状態を即時検証できる' },
          { th: 'สามารถยืนยันการใช้คูปองส่วนลด', en: 'Confirm and approve discount redemption at checkout', jp: '会計時に割引クーポンの利用を確定できる' },
          { th: 'สามารถตัดสิทธิ์คูปองที่ผ่านการใช้งานแล้ว', en: 'Immediately invalidate redeemed coupons to prevent double use', jp: '使用済みクーポンを即時無効化し、不正再利用を防止できる' },
          { th: 'สามารถตรวจสอบผลการทำรายการคูปองผ่านระบบ', en: 'Review coupon redemption transaction results in the system', jp: 'クーポン処理履歴・取引結果をシステム上で確認できる' },
        ],
      },
      {
        id: 'admin',
        thaiOrder: 'ค.',
        title: {
          th: 'ผู้ดูแลระบบ (Admin)',
          en: 'System Administrator',
          jp: 'システム管理者（Admin）',
        },
        subtitle: {
          th: 'ทีมงานบริหารจัดการและผู้นำชุมชน',
          en: 'Project operators and community management team',
          jp: 'プロジェクト運営チームおよび地域管理者',
        },
        channel: {
          th: 'Admin Dashboard Web App + Keypad หน้าตู้ + LINE Notify',
          en: 'Admin Dashboard Web App + Bin Keypad + LINE Notify',
          jp: '管理者Webダッシュボード＋回収機キーパッド＋LINE Notify',
        },
        accentColor: 'teal',
        capabilities: [
          { th: 'สามารถเข้าสู่ระบบเว็บแอปพลิเคชันสำหรับผู้ดูแลระบบ', en: 'Log in securely to the Admin Dashboard web application', jp: '管理者向けWebアプリケーションへ安全にログインできる' },
          { th: 'สามารถตรวจสอบข้อมูลสถิติการใช้งานระบบ', en: 'Monitor system-wide usage statistics and visual charts', jp: 'システム全体の利用統計およびグラフを分析できる' },
          { th: 'สามารถตรวจสอบและจัดการข้อมูลผู้ใช้งาน', en: 'Inspect, edit, and manage registered user accounts', jp: '登録ユーザー情報を閲覧・編集・管理できる' },
          { th: 'สามารถเพิ่มหรือลดคะแนนสะสมของผู้ใช้งาน กรณีเกิดข้อผิดพลาด', en: 'Add or deduct user points manually to resolve technical errors', jp: '誤計測などの際にユーザーのポイントを増減調整できる' },
          { th: 'สามารถตรวจสอบสถานะและระดับความจุของตู้รับขวด', en: 'Monitor real-time bin operating status and fill capacity level', jp: '回収機の稼働状態および現在の収容量をリアルタイム監視できる' },
          { th: 'สามารถจัดทำและส่งออกรายงานในรูปแบบ PDF และ CSV', en: 'Generate and export operational reports in PDF and CSV formats', jp: '統計レポートおよびユーザーデータをPDF・CSV形式で出力できる' },
          { th: 'สามารถจัดการบัญชีและกำหนดสิทธิ์ของทีมงานในระบบ', en: 'Manage staff accounts and enforce Admin/Moderator role permissions', jp: '運営スタッフのアカウントと権限（Admin / Moderator）を管理できる' },
          { th: 'สามารถสร้างรหัสเชิญ (Invite Key) สำหรับการสมัครบัญชีทีมงาน', en: 'Generate role-bound Invite Keys for onboarding new staff accounts', jp: '新規スタッフ登録用の権限付き招待キー（Invite Key）を発行できる' },
          { th: 'สามารถรับการแจ้งเตือนเมื่อตู้รับขวดมีปริมาณขวดถึงความจุที่กำหนด', en: 'Receive automated alerts when bin capacity reaches the full threshold', jp: '回収機が満杯基準（150本）に達した際に自動通知を受信できる' },
          { th: 'สามารถยืนยันตัวตนผ่านแผงปุ่มกด (Keypad) และรีเซ็ตค่าการนับจำนวนขวดหลังจากจัดเก็บขวดเรียบร้อยแล้ว', en: 'Authenticate via the bin Keypad and reset the bottle counter after emptying', jp: '回収作業完了後に本体キーパッドで認証し、本数カウンターをリセットできる' },
        ],
      },
    ] as UserRoleScope[],
  },

  ganttPlan: {
    sectionCode: '1.4',
    tableNo: { th: 'ตารางที่ 1.4.1', en: 'Table 1.4.1', jp: '表 1.4.1' },
    title: {
      th: 'แผนการดำเนินงานของโครงการ (ระยะเวลาปฏิบัติงาน 2569)',
      en: '10-Month Project Implementation Plan (2026 / B.E. 2569)',
      jp: '10か月間プロジェクト実施計画（2026年／仏暦2569年）',
    },
    months: Array.from({ length: 10 }, (_, i) => ({
      number: i + 1,
      label: {
        th: `เดือนที่ ${i + 1}`,
        en: `Month ${i + 1}`,
        jp: `第${i + 1}月`,
      },
      shortLabel: {
        th: `ด.${i + 1}`,
        en: `M${i + 1}`,
        jp: `${i + 1}M`,
      },
    })),
    rows: [
      {
        id: 'p1',
        code: '1',
        isGroup: true,
        phaseGroup: 1,
        title: {
          th: '1. ศึกษาชุมชนและระบบงาน และเก็บรวบรวมข้อมูล',
          en: '1. Community & System Study and Data Collection',
          jp: '1. 地域・業務調査およびデータ収集',
        },
      },
      {
        id: 'p1-1',
        code: '1.1',
        isGroup: false,
        phaseGroup: 1,
        startMonth: 1,
        endMonth: 1,
        title: {
          th: '1.1 ศึกษาชุมชนและระบบงานและความเป็นไปได้ของระบบงาน',
          en: '1.1 Study community, existing workflow, and system feasibility',
          jp: '1.1 地域特性・現行業務および実現可能性の調査',
        },
      },
      {
        id: 'p1-2',
        code: '1.2',
        isGroup: false,
        phaseGroup: 1,
        startMonth: 1,
        endMonth: 2,
        title: {
          th: '1.2 เก็บรวบรวมข้อมูล',
          en: '1.2 Field data collection and interviews',
          jp: '1.2 フィールドデータ収集・インタビュー',
        },
      },
      {
        id: 'p2',
        code: '2',
        isGroup: false,
        phaseGroup: 2,
        startMonth: 2,
        endMonth: 2,
        title: {
          th: '2. เสนอหัวข้อและขอบเขตของระบบ',
          en: '2. Propose Project Topic and System Scope',
          jp: '2. 研究テーマおよびシステム範囲の提案',
        },
      },
      {
        id: 'p3',
        code: '3',
        isGroup: true,
        phaseGroup: 3,
        title: {
          th: '3. วิเคราะห์และออกแบบระบบ',
          en: '3. System Analysis and Design',
          jp: '3. システム分析・設計',
        },
      },
      {
        id: 'p3-1',
        code: '3.1',
        isGroup: false,
        phaseGroup: 3,
        startMonth: 3,
        endMonth: 3,
        title: {
          th: '3.1 Use Case Diagram และ Use Case Description',
          en: '3.1 Use Case Diagram & Use Case Descriptions',
          jp: '3.1 ユースケース図およびユースケース記述',
        },
      },
      {
        id: 'p3-2',
        code: '3.2',
        isGroup: false,
        phaseGroup: 3,
        startMonth: 3,
        endMonth: 3,
        title: { th: '3.2 Class Diagram', en: '3.2 Class Diagram', jp: '3.2 クラス図' },
      },
      {
        id: 'p3-3',
        code: '3.3',
        isGroup: false,
        phaseGroup: 3,
        startMonth: 3,
        endMonth: 3,
        title: { th: '3.3 Sequence Diagram', en: '3.3 Sequence Diagrams', jp: '3.3 シーケンス図' },
      },
      {
        id: 'p3-4',
        code: '3.4',
        isGroup: false,
        phaseGroup: 3,
        startMonth: 3,
        endMonth: 3,
        title: { th: '3.4 Activity Diagram', en: '3.4 Activity Diagrams', jp: '3.4 アクティビティ図' },
      },
      {
        id: 'p3-5',
        code: '3.5',
        isGroup: false,
        phaseGroup: 3,
        startMonth: 3,
        endMonth: 3,
        title: { th: '3.5 State Diagram', en: '3.5 State Machine Diagram', jp: '3.5 ステートマシン図' },
      },
      {
        id: 'p3-6',
        code: '3.6',
        isGroup: false,
        phaseGroup: 3,
        startMonth: 4,
        endMonth: 4,
        title: { th: '3.6 การออกแบบสิ่งนำออก (Output Design)', en: '3.6 Output Design', jp: '3.6 出力設計（Output Design）' },
      },
      {
        id: 'p3-7',
        code: '3.7',
        isGroup: false,
        phaseGroup: 3,
        startMonth: 4,
        endMonth: 4,
        title: { th: '3.7 การออกแบบสิ่งนำเข้า (Input Design)', en: '3.7 Input Design', jp: '3.7 入力設計（Input Design）' },
      },
      {
        id: 'p3-8',
        code: '3.8',
        isGroup: false,
        phaseGroup: 3,
        startMonth: 4,
        endMonth: 4,
        title: { th: '3.8 การออกแบบฐานข้อมูล (Database Design)', en: '3.8 Database Design', jp: '3.8 データベース設計' },
      },
      {
        id: 'p3-9',
        code: '3.9',
        isGroup: false,
        phaseGroup: 3,
        startMonth: 4,
        endMonth: 5,
        title: { th: '3.9 แผนภาพบล็อก (Block Diagram)', en: '3.9 Block Diagram', jp: '3.9 ブロック図（Block Diagram）' },
      },
      {
        id: 'p3-10',
        code: '3.10',
        isGroup: false,
        phaseGroup: 3,
        startMonth: 5,
        endMonth: 6,
        title: {
          th: '3.10 แผนภาพวงจรการควบคุม (Schematic Diagram)',
          en: '3.10 Control Circuit Schematic Diagrams',
          jp: '3.10 制御回路図（Schematic Diagram）',
        },
      },
      {
        id: 'p4',
        code: '4',
        isGroup: true,
        phaseGroup: 4,
        title: {
          th: '4. การพัฒนาระบบและการทดสอบระบบ',
          en: '4. System Development and Testing',
          jp: '4. システム開発およびテスト',
        },
      },
      {
        id: 'p4-1',
        code: '4.1',
        isGroup: false,
        phaseGroup: 4,
        startMonth: 5,
        endMonth: 7,
        title: {
          th: '4.1 การพัฒนาระบบ (ฮาร์ดแวร์ตู้รับขวดและ LINE OA)',
          en: '4.1 System Development (Eco-Bottle Hardware & LINE OA)',
          jp: '4.1 システム開発（回収機ハードウェアおよびLINE OA）',
        },
      },
      {
        id: 'p4-2',
        code: '4.2',
        isGroup: false,
        phaseGroup: 4,
        startMonth: 6,
        endMonth: 7,
        title: { th: '4.2 การทดสอบระบบ', en: '4.2 System Integration Testing', jp: '4.2 システム統合テスト' },
      },
      {
        id: 'p4-3',
        code: '4.3',
        isGroup: false,
        phaseGroup: 4,
        startMonth: 7,
        endMonth: 8,
        title: { th: '4.3 การปรับปรุงแก้ไขระบบ', en: '4.3 System Refinement & Bug Fixing', jp: '4.3 システム改善および不具合修正' },
      },
      {
        id: 'p5',
        code: '5',
        isGroup: false,
        phaseGroup: 5,
        startMonth: 9,
        endMonth: 10,
        title: {
          th: '5. สรุปผลการพัฒนาระบบและข้อเสนอแนะ',
          en: '5. Summary of Results and Recommendations',
          jp: '5. 開発成果のまとめと提言',
        },
      },
      {
        id: 'p6',
        code: '6',
        isGroup: false,
        phaseGroup: 6,
        startMonth: 2,
        endMonth: 10,
        title: {
          th: '6. จัดทำเอกสารคู่มือการใช้งาน',
          en: '6. Documentation and User Manual Preparation',
          jp: '6. 研究報告書および操作マニュアルの作成',
        },
      },
    ] as GanttRow[],
  },

  expectedOutcomes: {
    sectionCode: '1.5',
    title: {
      th: 'ผลที่คาดว่าจะได้รับ',
      en: 'Expected Outcomes',
      jp: '期待される成果',
    },
    items: [
      {
        code: '1.5.1',
        icon: 'FileSearch',
        title: {
          th: 'เข้าใจบริบทปัญหาขยะของชุมชนอย่างลึกซึ้ง',
          en: 'Actionable Community Waste Insights',
          jp: '地域のごみ問題と行動実態の把握',
        },
        description: {
          th: 'ทราบถึงสภาพปัญหาขยะขวดพลาสติกและพฤติกรรมการจัดการขยะของคนในชุมชนบางเคียนซอย 9',
          en: 'Gain clear empirical insight into plastic bottle waste challenges and sorting behaviors among residents of Bang Khian Soi 9.',
          jp: 'バンキアン・ソイ9地域におけるペットボトルごみの現状と住民のごみ管理行動を的確に把握できる。',
        },
      },
      {
        code: '1.5.2',
        icon: 'Layers',
        title: {
          th: 'ได้ระบบนิเวศ Eco-Bottle ที่ทำงานร่วมกันได้จริง',
          en: 'Fully Integrated Eco-Bottle Ecosystem',
          jp: '実用可能な統合エコボトル・システム',
        },
        description: {
          th: 'ได้ระบบตู้รับขวดอัจฉริยะ (Eco Bottle) แพลตฟอร์ม LINE Official Account (LINE OA) และเว็บแอปพลิเคชันสำหรับผู้ดูแลระบบ (Admin Dashboard) ที่สามารถนำไปใช้งานร่วมกันได้',
          en: 'Deliver a working Smart Eco-Bottle Bin, LINE Official Account platform, and Admin Dashboard web application operating seamlessly together.',
          jp: 'スマート・エコボトル回収機、LINE公式アカウント、管理者向けWebダッシュボードが有機的に連携する実用システムを獲得できる。',
        },
      },
      {
        code: '1.5.3',
        icon: 'Sparkles',
        title: {
          th: 'ส่งเสริมพฤติกรรมคัดแยกขยะอย่างยั่งยืน',
          en: 'Higher Community Sorting Participation',
          jp: '持続可能な分別行動の定着促進',
        },
        description: {
          th: 'ระบบที่พัฒนาขึ้นสามารถอำนวยความสะดวก สร้างแรงจูงใจ และส่งเสริมให้คนในชุมชนเกิดพฤติกรรมการคัดแยกขยะขวดพลาสติกได้อย่างมีประสิทธิภาพ',
          en: 'Provide convenience and positive incentives that effectively cultivate habitual plastic bottle sorting across the community.',
          jp: '利便性とインセンティブを提供し、地域住民のペットボトル分別習慣を効果的に定着させることができる。',
        },
      },
      {
        code: '1.5.4',
        icon: 'TrendingUp',
        title: {
          th: 'ข้อมูลป้อนกลับเพื่อพัฒนาและขยายผลสู่ชุมชนอื่น',
          en: 'Scalable Blueprint & User Feedback',
          jp: '他地域展開に向けたフィードバック基盤',
        },
        description: {
          th: 'ได้รับข้อมูลความพึงพอใจและข้อเสนอแนะจากผู้ใช้งาน เพื่อนำไปเป็นแนวทางในการพัฒนาระบบให้ดียิ่งขึ้นหรือขยายผลไปยังชุมชนอื่น ๆ',
          en: 'Collect user satisfaction evaluations and feedback to iteratively improve the system and replicate the model in other communities.',
          jp: '利用者の満足度と改善要望を収集し、システムのさらなる高度化および他地域への横展開の指針とすることができる。',
        },
      },
    ] as ExpectedOutcome[],
  },

  glossary: {
    sectionCode: '1.6',
    title: {
      th: 'นิยามคำศัพท์ที่เกี่ยวข้อง',
      en: 'Definitions of Key Terms',
      jp: '関連用語の定義',
    },
    items: [
      {
        code: '1.6.1',
        id: 'term-eco-bottle',
        term: {
          th: 'ตู้รับขวดอัจฉริยะ (Eco Bottle)',
          en: 'Smart Eco-Bottle Bin (Eco Bottle)',
          jp: 'スマート・エコボトル回収機（Eco Bottle）',
        },
        shortTag: { th: 'ฮาร์ดแวร์ IoT', en: 'IoT Hardware', jp: 'IoTハードウェア' },
        definition: {
          th: 'อุปกรณ์ฮาร์ดแวร์ที่พัฒนาขึ้นเพื่อรับขวดพลาสติก โดยมีเซนเซอร์ตรวจจับและนับจำนวนขวดอัตโนมัติ พร้อมทั้งมีปุ่มกดสำหรับให้ผู้ใช้ยืนยันตัวตนด้วยเบอร์โทรศัพท์เพื่อบันทึกข้อมูลและส่งไปยังระบบฐานข้อมูล',
          en: 'A purpose-built hardware kiosk for collecting plastic bottles, equipped with optical sensors for automatic detection and counting, plus a physical keypad for phone-number identity verification and cloud database recording.',
          jp: 'ペットボトル回収専用に開発されたハードウェア装置。センサーによる自動検知・計数機能と、電話番号で本人確認を行いクラウドデータベースへ記録送信するキーパッドを備えています。',
        },
      },
      {
        code: '1.6.2',
        id: 'term-line-oa',
        term: {
          th: 'LINE Official Account (LINE OA)',
          en: 'LINE Official Account (LINE OA)',
          jp: 'LINE公式アカウント（LINE OA）',
        },
        shortTag: { th: 'แพลตฟอร์มสื่อสาร', en: 'User & Shop Platform', jp: '利用者・店舗基盤' },
        definition: {
          th: 'บัญชีทางการของแอปพลิเคชัน LINE ที่สร้างขึ้นสำหรับโครงการนี้ เพื่อใช้เป็นช่องทางหลักในการติดต่อสื่อสาร ให้ผู้ใช้งานสามารถลงทะเบียน ตรวจสอบคะแนนสะสม และแลกคูปองส่วนลด ตลอดจนให้ร้านค้าใช้สแกนตรวจสอบคูปอง',
          en: 'The official LINE messaging channel created for this project as the primary interface for residents to register, check point balances, and redeem coupons, and for partner shops to scan and verify coupons.',
          jp: '本プロジェクト専用に開設されたLINE公式アカウント。住民の会員登録・ポイント照会・クーポン交換、および提携店舗によるQRクーポン検証の主要窓口として機能します。',
        },
      },
      {
        code: '1.6.3',
        id: 'term-points',
        term: {
          th: 'คะแนนสะสม (Points)',
          en: 'Accumulated Points',
          jp: '累計ポイント（Points）',
        },
        shortTag: { th: '1 ขวด = 2 คะแนน', en: '1 Bottle = 2 Pts', jp: '1本 = 2ポイント' },
        definition: {
          th: 'ผลตอบแทนที่ผู้ใช้งานได้รับจากการนำขวดพลาสติกมาหยอดที่ตู้รับขวดอัจฉริยะ โดยกำหนดอัตราส่วนคือ ขวดพลาสติก 1 ขวด เท่ากับ 2 คะแนน',
          en: 'Digital reward credits earned when users deposit plastic bottles into the Smart Eco-Bottle Bin at a fixed rate of 1 plastic bottle = 2 points.',
          jp: 'スマート・エコボトル回収機へペットボトルを投入することで付与される報酬ポイント。換算レートは「ペットボトル1本＝2ポイント」に設定されています。',
        },
      },
      {
        code: '1.6.4',
        id: 'term-coupon',
        term: {
          th: 'คูปองส่วนลด (Discount Coupon)',
          en: 'QR Discount Coupon',
          jp: 'QR割引クーポン（Discount Coupon）',
        },
        shortTag: { th: '100 แต้ม = 5 บาท', en: '100 Pts = 5 THB', jp: '100pt = 5バーツ' },
        definition: {
          th: 'สิทธิพิเศษในรูปแบบ QR Code ที่ผู้ใช้งานสามารถกดแลกผ่าน LINE OA เมื่อสะสมคะแนนครบ 100 คะแนน โดยคูปองนี้มีมูลค่าส่วนลด 5 บาท สำหรับใช้เป็นส่วนลดในการซื้อสินค้าที่ร้านค้าพันธมิตรในชุมชน',
          en: 'A digital QR Code voucher redeemable via LINE OA upon reaching 100 accumulated points, worth a 5 THB discount toward purchases at participating community partner shops.',
          jp: '累計100ポイント到達時にLINE OAから交換可能なQRコード形式のデジタル特典。地域内の提携店舗での購入時に5バーツ割引として利用できます。',
        },
      },
      {
        code: '1.6.5',
        id: 'term-partner',
        term: {
          th: 'ร้านค้าพันธมิตร (Partner Shops)',
          en: 'Partner Shops',
          jp: '提携店舗（Partner Shops）',
        },
        shortTag: { th: 'เครือข่ายชุมชน', en: 'Local Merchants', jp: '地域商業ネットワーク' },
        definition: {
          th: 'ร้านค้าหรือผู้ประกอบการในชุมชนบางเคียนซอย 9 ที่เข้าร่วมโครงการและยินดีรับคูปองส่วนลดจากผู้ใช้งาน',
          en: 'Local shops and neighborhood merchants in Bang Khian Soi 9 Community participating in the program and accepting QR discount coupons from residents.',
          jp: '本プロジェクトに参加し、住民が提示する割引クーポンを受け入れるバンキアン・ソイ9地域内の商店および事業者。',
        },
      },
      {
        code: '1.6.6',
        id: 'term-line-notify',
        term: {
          th: 'LINE Notify',
          en: 'LINE Notify Alerts',
          jp: 'LINE Notify 自動通知',
        },
        shortTag: { th: 'แจ้งเตือนตู้เต็ม 150 ขวด', en: '150-Bottle Alert', jp: '満杯150本通知' },
        definition: {
          th: 'บริการแจ้งเตือนของ LINE ที่นำมาประยุกต์ใช้เพื่อส่งข้อความแจ้งเตือนอัตโนมัติไปยังผู้ดูแลระบบ เช่น กรณีที่ขวดพลาสติกในตู้เต็ม (150 ขวด) หรือกรณีที่มีการรีเซ็ตระบบนับจำนวนขวดใหม่',
          en: 'An automated LINE notification service used to alert administrators in real time—such as when bin capacity reaches 150 plastic bottles or when an admin resets the bottle counter after collection.',
          jp: '管理者へ自動通知を送るLINEの通知連携機能。回収機内のボトルが満杯基準（150本）に達した際や、回収後のカウンターリセット完了時に自動送信されます。',
        },
      },
      {
        code: '1.6.7',
        id: 'term-invite-key',
        term: {
          th: 'รหัสเชิญ (Invite Key)',
          en: 'Staff Invite Key',
          jp: '招待キー（Invite Key）',
        },
        shortTag: { th: 'ความปลอดภัย RBAC', en: 'RBAC Security', jp: 'RBACアクセス制御' },
        definition: {
          th: 'รหัสที่ผู้ดูแลระบบสร้างขึ้นเพื่อใช้ยืนยันสิทธิ์ในการสมัครบัญชีทีมงานใหม่ โดยรหัสเชิญจะเชื่อมโยงกับระดับสิทธิ์ของบัญชีที่กำหนดไว้',
          en: 'A one-time access code generated by an Administrator to authorize new staff account registration, automatically binding the new account to a predefined permission role (Admin or Moderator).',
          jp: '管理者が新規運営スタッフのアカウント登録を承認するために発行する専用コード。事前に設定された権限レベル（Admin／Moderator）と自動的に紐づきます。',
        },
      },
    ] as GlossaryItem[],
  },
};
