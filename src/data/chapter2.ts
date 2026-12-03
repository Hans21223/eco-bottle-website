import type { LocalizedText } from './chapter1';

export interface DemographicTier {
  id: string;
  areaName: LocalizedText;
  population: number;
  households: number;
  extraNote: LocalizedText;
}

export interface TamNode {
  id: 'pu' | 'peu' | 'attitude' | 'intention' | 'actual';
  title: LocalizedText;
  englishCode: string;
  theorySummary: LocalizedText;
  ecoBottleApplication: LocalizedText;
}

export interface IotLayer {
  id: 'perception' | 'network' | 'application';
  layerNumber: number;
  name: LocalizedText;
  englishName: string;
  theoryRole: LocalizedText;
  ecoBottleRole: LocalizedText;
  components: string[];
}

export interface RelatedStudy {
  id: string;
  authors: LocalizedText;
  year: string;
  topic: LocalizedText;
  objective: LocalizedText;
  method: LocalizedText;
  keyMetrics: {
    value: string;
    label: LocalizedText;
  }[];
  applicationToProject: LocalizedText;
}

export interface HardwareTechItem {
  code: string;
  id: string;
  name: LocalizedText;
  englishLabel: string;
  figureKey?: string;
  figureNo?: LocalizedText;
  sourceCitation: string;
  summary: LocalizedText;
  specs: LocalizedText[];
  roleInSystem: LocalizedText;
}

export interface AdminModuleItem {
  code: string;
  id: string;
  icon: string;
  title: LocalizedText;
  description: LocalizedText;
  highlights: LocalizedText[];
}

export interface DevStackCategory {
  code: string;
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  items: {
    name: string;
    badge: LocalizedText;
    purpose: LocalizedText;
  }[];
}

export const chapter2Data = {
  sectionNumber: '2',
  title: {
    th: 'บทที่ 2 ทฤษฎีและเทคโนโลยีที่เกี่ยวข้อง',
    en: 'Chapter 2: Related Theories & Technologies',
    jp: '第2章 関連理論および技術',
  },
  subtitle: {
    th: 'บริบทชุมชนบางเคียน เศรษฐกิจหมุนเวียน เกมมิฟิเคชัน ทฤษฎี TAM งานวิจัยที่เกี่ยวข้อง และสถาปัตยกรรมฮาร์ดแวร์–ซอฟต์แวร์',
    en: 'Bang Khian community profile, circular economy, gamification, TAM model, related research, and full hardware–software stack',
    jp: 'バンキアン地域概況、循環型経済、ゲーミフィケーション、TAMモデル、先行研究およびハードウェア・ソフトウェア技術基盤',
  },

  theoriesHeader: {
    code: '2.1',
    title: {
      th: 'ทฤษฎีและงานวิจัยที่เกี่ยวข้อง',
      en: 'Related Theories & Literature Review',
      jp: '関連理論および先行研究',
    },
  },

  communityProfile: {
    code: '2.1.1',
    title: {
      th: 'ข้อมูลทั่วไปของชุมชนบางเคียน',
      en: 'General Profile of Bang Khian Community',
      jp: 'バンキアン地域の基本情報',
    },
    areaSqKm: 18.91,
    registryDate: {
      th: 'ข้อมูลทะเบียนราษฎร์ พฤศจิกายน พ.ศ. 2567',
      en: 'Civil Registry Data (November 2024 / B.E. 2567)',
      jp: '住民登録統計（2024年11月／仏暦2567年）',
    },
    citation: {
      th: 'เทศบาลตำบลบางกระสั้น (ม.ป.ป.)',
      en: 'Bang Krasan Subdistrict Municipality (n.d.)',
      jp: 'バーンクラサン町自治体（刊行年不詳）',
    },
    summary: {
      th: 'ชุมชนบ้านบางเคียนตั้งอยู่ในเขตตำบลบางกระสั้น อำเภอบางปะอิน จังหวัดพระนครศรีอยุธยา ครอบคลุมหมู่ที่ 7–10 โดยมีพื้นที่ศึกษาอยู่ที่ชุมชนบางเคียนซอย 9 ในพื้นที่บ้านบางเคียน หมู่ที่ 9 ตำบลบางกระสั้นมีพื้นที่ประมาณ 18.91 ตารางกิโลเมตร ลักษณะเป็นที่ราบลุ่มมีแม่น้ำและคลองหลายสายไหลผ่าน ประชาชนประกอบอาชีพหลากหลายทั้งรับจ้าง ค้าขาย และเกษตรกรรม พร้อมสถานศึกษา ศาสนสถาน ร้านค้า และสาธารณูปโภคพื้นฐานครบถ้วน จึงเหมาะอย่างยิ่งต่อการนำระบบตู้รับขวดอัจฉริยะและคูปองส่วนลดร้านค้าพันธมิตรมาส่งเสริมการคัดแยกขยะตั้งแต่ต้นทาง',
      en: 'Ban Bang Khian Community lies within Bang Krasan Subdistrict, Bang Pa-in District, Phra Nakhon Si Ayutthaya, encompassing Moo 7–10, with the project focus at Bang Khian Soi 9 (Moo 9). Bang Krasan covers roughly 18.91 km² of lowland traversed by rivers and canals, combining residential areas, agriculture, schools, temples, and neighborhood shops. Its active commercial and residential mix makes it an ideal setting for an IoT bottle-sorting kiosk tied to local shop coupons.',
      jp: 'バーン・バンキアン地域はアユタヤ県バーンパイン郡バーンクラサン地区の第7〜10村にわたり、本研究の対象は第9村内のバンキアン・ソイ9です。バーンクラサン地区は面積約18.91km²の低地で河川や運河が流れ、賃金労働・商業・農業など多様な生業と学校・寺院・商店が共存しています。この地域特性は、提携店舗クーポンと連動したスマート回収機による発生源分別の導入に極めて適しています。',
    },
    moo9Gender: {
      male: 107,
      female: 143,
      total: 250,
      households: 94,
    },
    tiers: [
      {
        id: 'bang-krasan',
        areaName: {
          th: 'ตำบลบางกระสั้น (ทั้งตำบล)',
          en: 'Bang Krasan Subdistrict (Total)',
          jp: 'バーンクラサン地区全体',
        },
        population: 13577,
        households: 6025,
        extraNote: {
          th: 'พื้นที่ ~18.91 ตร.กม. ที่ราบลุ่ม แม่น้ำและคลองไหลผ่าน',
          en: '~18.91 km² lowland area with rivers, canals, farms & industry',
          jp: '面積約18.91km²、河川・運河・農地・住宅・商業が混在',
        },
      },
      {
        id: 'ban-bang-khian',
        areaName: {
          th: 'ชุมชนบ้านบางเคียน (หมู่ที่ 7–10)',
          en: 'Ban Bang Khian Community (Moo 7–10)',
          jp: 'バーン・バンキアン地域（第7〜10村）',
        },
        population: 1606,
        households: 809,
        extraNote: {
          th: 'ครอบคลุมพื้นที่พักอาศัย สถานศึกษา วัด และร้านค้าชุมชน',
          en: 'Covers 4 villages with residential zones, schools, temples & shops',
          jp: '4つの村落にわたり学校・寺院・地域商店が集積',
        },
      },
      {
        id: 'moo-9',
        areaName: {
          th: 'บ้านบางเคียน หมู่ที่ 9 (พื้นที่ศึกษาซอย 9)',
          en: 'Ban Bang Khian Moo 9 (Soi 9 Pilot Site)',
          jp: '第9村（バンキアン・ソイ9実証エリア）',
        },
        population: 250,
        households: 94,
        extraNote: {
          th: 'ชาย 107 คน (42.8%) • หญิง 143 คน (57.2%)',
          en: '107 Male (42.8%) • 143 Female (57.2%)',
          jp: '男性107名（42.8%）・女性143名（57.2%）',
        },
      },
    ] as DemographicTier[],
  },

  circularEconomy: {
    code: '2.1.2',
    title: {
      th: 'แนวคิดการจัดการขยะ ขยะขวดพลาสติก และเศรษฐกิจหมุนเวียน (Circular Economy)',
      en: 'Waste Management, PET Bottles & Circular Economy',
      jp: '廃棄物管理・PETボトル問題と循環型経済（サーキュラーエコノミー）',
    },
    keyMetric: {
      value: { th: '3.03 ล้านตัน/ปี', en: '3.03M Tons/Year', jp: '年間303万トン' },
      share: { th: '11.25% ของขยะทั้งหมดปี 2566', en: '11.25% of Thailand’s 2023 Waste', jp: '2023年タイ総廃棄物の11.25%' },
    },
    summary: {
      th: 'ขยะขวดพลาสติก (PET) แม้มีคุณสมบัติเด่นด้านความทนทานและน้ำหนักเบา แต่ใช้เวลาย่อยสลายนานหลายร้อยปี ประเทศไทยมีการบริโภคพลาสติกใช้ครั้งเดียวสูงถึงประมาณ 3.03 ล้านตันต่อปี (ร้อยละ 11.25 ของขยะทั้งหมดในปี 2566) หากขาดการจัดการที่เหมาะสมจะทำให้ท่อระบายน้ำอุดตัน แหล่งน้ำปนเปื้อนไมโครพลาสติก และเป็นแหล่งเพาะพันธุ์เชื้อโรค หลักการเศรษฐกิจหมุนเวียน (Circular Economy) มุ่งเปลี่ยนพฤติกรรมจาก “ผลิต–ใช้–ทิ้ง” ไปสู่การรักษาคุณค่าทรัพยากรให้หมุนเวียนได้นานที่สุดเพื่อมุ่งสู่เป้าหมาย Zero Waste การคัดแยกขวด PET ตั้งแต่ต้นทางช่วยลดการปนเปื้อนจากเศษอาหารและขยะเปียก เพิ่มประสิทธิภาพการรีไซเคิล และลดต้นทุนการจัดการขยะของท้องถิ่น',
      en: 'Although PET bottles are lightweight and durable, they take centuries to degrade. Thailand consumes roughly 3.03 million tons of single-use plastics annually—11.25% of all waste generated in 2023—causing clogged drains, microplastic water contamination, and disease vectors when mismanaged. Circular Economy principles shift behavior from “produce-use-dispose” to retaining resource value toward Zero Waste. Sorting clean PET bottles right at the source prevents food/wet-waste contamination, drastically raising recycling efficiency and cutting municipal waste costs.',
      jp: 'ペットボトル（PET）は軽量で耐久性に優れる一方、自然分解には数百年を要します。タイの使い捨てプラスチック消費量は年間約303万トン（2023年総廃棄物の11.25%）に上り、不適切な廃棄は排水路の詰まり、マイクロプラスチックによる水質汚染、病原体繁殖を招きます。循環型経済（サーキュラーエコノミー）は「大量生産・使い捨て」から資源価値を維持し続けるZero Waste志向への転換を図ります。発生源でのPET分別は生ごみ汚染を防ぎ、リサイクル効率向上と自治体の処理コスト削減を実現します。',
    },
    pillars: [
      {
        title: { th: 'คัดแยกตั้งแต่ต้นทาง', en: 'Source Separation', jp: '発生源での分別' },
        detail: {
          th: 'ลดการปนเปื้อนเศษอาหารและขยะเปียก ทำให้ขวด PET รีไซเคิลได้คุณภาพสูง',
          en: 'Prevents wet-waste contamination so PET feedstock remains high-purity',
          jp: '生ごみ混入を防ぎ、高品質なPET再資源化を実現',
        },
      },
      {
        title: { th: 'มุ่งสู่ Zero Waste', en: 'Toward Zero Waste', jp: 'ゼロ・ウェイスト志向' },
        detail: {
          th: 'ลดปริมาณขยะสู่หลุมฝังกลบและป้องกันไมโครพลาสติกในแหล่งน้ำชุมชน',
          en: 'Minimizes landfill burden and prevents microplastics in local waterways',
          jp: '埋立量を最小化し、地域水域へのマイクロプラスチック流出を防止',
        },
      },
      {
        title: { th: 'ลดต้นทุนท้องถิ่น', en: 'Lower Municipal Costs', jp: '自治体処理コスト削減' },
        detail: {
          th: 'ช่วยลดภาระและงบประมาณการจัดเก็บและกำจัดขยะของหน่วยงานท้องถิ่น',
          en: 'Reduces collection workload and disposal expenditure for local agencies',
          jp: '地域自治体の収集負担と廃棄処理予算を大幅に軽減',
        },
      },
    ],
    citations: 'กรมควบคุมมลพิษ (2567); รัฐสภาไทย (2565); สถาบันบัณฑิตพัฒนบริหารศาสตร์ (2565); Zhu et al. (2022)',
  },

  gamification: {
    code: '2.1.3',
    title: {
      th: 'ทฤษฎีแรงจูงใจ (Motivation Theory) และแนวคิดเกมมิฟิเคชัน (Gamification)',
      en: 'Motivation Theory & Gamification',
      jp: '動機づけ理論およびゲーミフィケーション',
    },
    summary: {
      th: 'การปรับเปลี่ยนพฤติกรรมการคัดแยกขยะไม่สามารถอาศัยเพียงการรณรงค์ให้ความรู้ แต่ต้องมีกลไกสร้างแรงจูงใจเชิงบวก โครงงานนี้ประยุกต์ใช้แนวคิดเกมมิฟิเคชัน (Gamification) นำกลไกการเก็บคะแนนและแลกรางวัล (Points & Rewards) การตั้งเป้าหมาย และการรับผลตอบแทนทันทีมาใช้ในชีวิตประจำวัน ด้วยกติกาที่เข้าใจง่าย: หยอดขวดพลาสติก 1 ขวด = 2 คะแนน และสะสมครบ 100 คะแนน แลกคูปองส่วนลดมูลค่า 5 บาท ถือเป็นการสร้างแรงจูงใจภายนอก (Extrinsic Motivation) ที่จับต้องได้และยั่งยืนกว่าการบังคับด้วยกฎหมาย',
      en: 'Changing household recycling habits requires more than awareness campaigns—it demands positive behavioral incentives. This project applies Gamification (Points & Rewards, clear goals, and instant feedback) with a simple rule: 1 plastic bottle = 2 points, and 100 points = a 5 THB discount coupon. This concrete Extrinsic Motivation directly addresses everyday economic value and has been shown in research to overcome apathy and sustain recycling participation better than legal coercion alone.',
      jp: '地域住民の分別行動を定着させるには啓発活動だけでは不十分であり、肯定的なインセンティブ設計が不可欠です。本研究はゲーミフィケーション（ポイント＆報酬、目標設定、即時フィードバック）を導入し、「1本＝2ポイント」「100ポイント＝5バーツ割引クーポン」という明快なルールを設計しました。経済的実益に直結する具体的な外発的動機づけ（Extrinsic Motivation）により、法規制のみによる強制よりも持続的にリサイクル参加率を高められることが先行研究でも示されています。',
    },
    loopSteps: [
      {
        step: '01',
        label: { th: 'หยอดขวด PET', en: 'Deposit PET Bottle', jp: 'PETボトル投入' },
        detail: { th: '1 ขวด = 2 คะแนนทันที', en: '1 Bottle = +2 Points instantly', jp: '1本につき即時＋2ポイント' },
      },
      {
        step: '02',
        label: { th: 'ติดตามเป้าหมาย & อันดับ', en: 'Track Goal & Rank', jp: '目標・順位の確認' },
        detail: { th: 'หน้าจอ LCD เป้าหมายชุมชน + Leaderboard', en: 'Village Goal LCD bar + Top 5 Leaderboard', jp: '地域目標LCDゲージ＋Top5ランキング' },
      },
      {
        step: '03',
        label: { th: 'แลกคูปอง QR 5 บาท', en: 'Redeem 5 THB QR Coupon', jp: '5バーツQRクーポン交換' },
        detail: { th: 'ครบ 100 คะแนน กดรับผ่าน LINE OA', en: 'At 100 points, issue QR via LINE OA', jp: '100pt到達でLINE OAからQR発行' },
      },
      {
        step: '04',
        label: { th: 'ใช้ส่วนลดร้านค้าชุมชน', en: 'Spend at Partner Shops', jp: '地域提携店舗で利用' },
        detail: { th: 'แรงจูงใจภายนอกที่จับต้องได้จริง', en: 'Tangible local economic reward', jp: '地域経済に還元される実感できる報酬' },
      },
    ],
    citations: 'Lakhouit (2025); Waste and Recycling Journal (2024)',
  },

  tamModel: {
    code: '2.1.4',
    title: {
      th: 'ทฤษฎีการยอมรับและการใช้งานเทคโนโลยี (Technology Acceptance Model: TAM)',
      en: 'Technology Acceptance Model (TAM — Davis, 1989)',
      jp: '技術受容モデル（TAM：Davis, 1989）',
    },
    figureKey: 'fig-2-1',
    figureNo: { th: 'รูปที่ 2.1', en: 'Figure 2.1', jp: '図 2.1' },
    figureCaption: {
      th: 'แผนภาพองค์ประกอบของทฤษฎี Technology Acceptance Model (TAM) — ที่มา: Davis (1989, น. 320)',
      en: 'Components of the Technology Acceptance Model (TAM) — Source: Davis (1989, p. 320)',
      jp: '技術受容モデル（TAM）の構成図 — 出典：Davis (1989, p. 320)',
    },
    summary: {
      th: 'พัฒนาโดย Fred D. Davis (1989) อธิบายว่าการยอมรับเทคโนโลยีใหม่ในชุมชนที่มีความหลากหลายของช่วงวัยเกิดจากปัจจัยหลัก 2 ประการ ได้แก่ การรับรู้ถึงประโยชน์ที่ได้รับ (Perceived Usefulness) และการรับรู้ถึงความง่ายในการใช้งาน (Perceived Ease of Use) ซึ่งส่งผลต่อทัศนคติ ความตั้งใจใช้งาน และพฤติกรรมการใช้งานจริง',
      en: 'Proposed by Fred D. Davis (1989), TAM explains that adopting new technology across diverse age groups hinges on two core cognitive determinants—Perceived Usefulness (PU) and Perceived Ease of Use (PEU)—which shape Attitude Toward Usage, Behavioral Intention, and ultimately Actual System Usage.',
      jp: 'Fred D. Davis（1989）が提唱したTAMは、年齢層やIT習熟度が多様な地域社会における新技術の受容が、「知覚された有用性（PU）」と「知覚された使いやすさ（PEU）」の2大要因によって利用態度・利用意図・実利用行動へと導かれる心理プロセスを説明します。',
    },
    nodes: [
      {
        id: 'pu',
        englishCode: 'Perceived Usefulness (PU)',
        title: {
          th: '2.1.4.1 การรับรู้ถึงประโยชน์ที่ได้รับ',
          en: '2.1.4.1 Perceived Usefulness (PU)',
          jp: '2.1.4.1 知覚された有用性（PU）',
        },
        theorySummary: {
          th: 'ระดับความเชื่อของบุคคลว่าการใช้ระบบจะช่วยเพิ่มประสิทธิภาพหรือก่อให้เกิดผลดีต่อการดำเนินชีวิตอย่างเป็นรูปธรรม',
          en: 'The degree to which a person believes using a system brings tangible benefits and improves daily life.',
          jp: 'そのシステムを利用することで生活や活動の効率・利益が具体的に高まるという個人の信念の度合い。',
        },
        ecoBottleApplication: {
          th: 'ครอบคลุมทั้งมิติเศรษฐกิจ (เปลี่ยนขวดพลาสติกเป็นคะแนนแลกส่วนลด 5 บาทที่ร้านค้าชุมชนได้จริง) และมิติสิ่งแวดล้อม–สาธารณสุข (ชุมชนสะอาดขึ้นและลดแหล่งเพาะพันธุ์ยุงลายพาหะไข้เลือดออก)',
          en: 'Delivers dual tangible value: economic savings (turning empty bottles into 5 THB local shop discounts) and environmental/health benefits (cleaner streets and fewer dengue mosquito breeding sites).',
          jp: '経済的価値（空きペットボトルを地域店舗の5バーツ割引へ還元）と、環境・衛生面の価値（地域の美化およびデング熱媒介シマカの繁殖源削減）の双方を明確に実感できる設計。',
        },
      },
      {
        id: 'peu',
        englishCode: 'Perceived Ease of Use (PEU)',
        title: {
          th: '2.1.4.2 การรับรู้ถึงความง่ายในการใช้งาน',
          en: '2.1.4.2 Perceived Ease of Use (PEU)',
          jp: '2.1.4.2 知覚された使いやすさ（PEU）',
        },
        theorySummary: {
          th: 'ระดับความเชื่อของบุคคลว่าการใช้ระบบเป็นเรื่องง่าย ไม่ซับซ้อน และไม่ต้องใช้ความพยายามมากนัก (Free of effort)',
          en: 'The degree to which a person believes using the system will be effortless and frictionless.',
          jp: 'システムが複雑でなく、大きな労力や学習コストなしに簡単に使えると感じる度合い。',
        },
        ecoBottleApplication: {
          th: 'ลดขั้นตอนที่ยุ่งยาก (Frictionless): ยืนยันตัวตนหน้าตู้ด้วยการกดเบอร์โทรศัพท์ผ่าน Keypad เหมือนตู้ ATM และใช้ LINE OA ที่ชาวบ้านทุกช่วงวัยคุ้นเคยอยู่แล้วโดยไม่ต้องดาวน์โหลดแอปใหม่ (Low Learning Curve)',
          en: 'Frictionless design: ATM-like numeric keypad phone entry at the kiosk + LINE OA integration that residents of all ages already use daily, eliminating new app installs (Low Learning Curve).',
          jp: '摩擦のない設計：ATM感覚で電話番号を入力できるキーパッド認証と、全世代が日常利用するLINE OAを採用。新規アプリ導入を不要とし学習障壁を最小化。',
        },
      },
      {
        id: 'attitude',
        englishCode: 'Attitude Toward Usage',
        title: {
          th: 'ทัศนคติต่อการใช้งานระบบ',
          en: 'Attitude Toward Usage',
          jp: 'システム利用に対する態度',
        },
        theorySummary: {
          th: 'ความรู้สึกเชิงบวกและความเปิดรับที่เกิดจากการตระหนักถึงทั้งประโยชน์และความง่ายในการใช้งาน',
          en: 'Positive feelings and receptiveness formed when users experience both clear benefits and effortless interaction.',
          jp: '有用性と使いやすさの双方を認識することで形成される肯定的な評価・受容態度。',
        },
        ecoBottleApplication: {
          th: 'หน้าจอ LCD แสดงเป้าหมายชุมชนและเสียงพูดโต้ตอบ I2S ทำให้การใช้งานเป็นมิตร สนุก และสร้างทัศนคติเชิงบวกในชุมชน',
          en: 'Friendly TFT LCD village-goal feedback and I2S voice prompts make depositing bottles reassuring and enjoyable.',
          jp: '地域目標を表示するTFT LCDとI2S音声応答により、親しみやすく前向きな利用体験を醸成。',
        },
      },
      {
        id: 'intention',
        englishCode: 'Behavioral Intention to Use',
        title: {
          th: 'ความตั้งใจที่จะใช้งานระบบ',
          en: 'Behavioral Intention to Use',
          jp: 'システム利用意図',
        },
        theorySummary: {
          th: 'แรงจูงใจและความพร้อมเชิงพฤติกรรมของผู้ใช้ในการตัดสินใจนำระบบไปใช้ในชีวิตประจำวัน',
          en: 'The user’s conscious motivation and readiness to adopt the technology repeatedly.',
          jp: 'システムを日常生活の中で継続的に利用しようとする意思と動機。',
        },
        ecoBottleApplication: {
          th: 'เมื่อผู้ใช้งานเห็นคะแนนอัปเดตทันทีผ่าน LINE OA และแข่งขันอันดับบน Leaderboard จึงเกิดความตั้งใจสะสมขวดมาหยอดอย่างต่อเนื่อง',
          en: 'Instant LINE OA point updates and leaderboard visibility reinforce intent to keep collecting and sorting bottles.',
          jp: 'LINE OAでの即時ポイント反映とランキング表示が、継続的なボトル持参・分別の意図を強化。',
        },
      },
      {
        id: 'actual',
        englishCode: 'Actual System Usage',
        title: {
          th: 'พฤติกรรมการใช้งานจริง',
          en: 'Actual System Usage',
          jp: '実際の利用行動',
        },
        theorySummary: {
          th: 'การนำระบบไปใช้งานอย่างสม่ำเสมอและยั่งยืนในสภาพแวดล้อมจริง',
          en: 'Sustained, habitual real-world usage of the system by the target community.',
          jp: '実社会において継続的・習慣的にシステムが活用されている最終段階。',
        },
        ecoBottleApplication: {
          th: 'ประชาชนนำขวดพลาสติกมาคัดแยกที่ตู้และนำคูปอง QR ไปใช้จริงที่ร้านค้าพันธมิตรในชุมชนบางเคียนซอย 9 เกิดวงจรเศรษฐกิจหมุนเวียนอย่างเป็นรูปธรรม',
          en: 'Residents regularly deposit sorted PET bottles and spend QR coupons at local Bang Khian Soi 9 shops, realizing a living circular economy.',
          jp: 'バンキアン・ソイ9の住民が日常的に回収機へボトルを投入し、提携店舗でQRクーポンを利用する循環サイクルが定着。',
        },
      },
    ] as TamNode[],
    citations: 'Davis (1989); Davis et al. (1989); TechnologyHub (2026)',
  },

  iotArchitecture: {
    code: '2.1.5',
    title: {
      th: 'เทคโนโลยีอินเทอร์เน็ตของสรรพสิ่ง (Internet of Things: IoT)',
      en: 'Internet of Things (IoT) 3-Layer Architecture',
      jp: 'モノのインターネット（IoT）3層アーキテクチャ',
    },
    summary: {
      th: 'IoT เชื่อมโยงอุปกรณ์อิเล็กทรอนิกส์เข้ากับอินเทอร์เน็ตเพื่อให้รับส่งข้อมูลอัตโนมัติผ่านโครงสร้าง 3 ระดับชั้น ช่วยลดข้อผิดพลาดจากการจดบันทึกด้วยมนุษย์ และให้ผู้นำชุมชนตรวจสอบปริมาณขยะในตู้ได้ตลอด 24 ชั่วโมง (กรมควบคุมมลพิษ, 2567)',
      en: 'IoT connects physical devices to the internet for automated data exchange across three coordinated layers—eliminating manual recording errors and enabling community leaders to monitor bin fill levels 24/7 (PCD, 2024).',
      jp: 'IoTは物理機器をインターネットに接続し、3つの階層が連携してデータを自動送受信する仕組みです。手作業記録のミスをなくし、地域管理者が24時間いつでも回収機の残量を確認できるようにします（公害管理局, 2024）。',
    },
    layers: [
      {
        id: 'perception',
        layerNumber: 1,
        englishName: 'Perception Layer',
        name: { th: 'ชั้นการรับรู้ (Perception Layer)', en: 'Perception Layer', jp: '知覚層（Perception Layer）' },
        theoryRole: {
          th: 'ส่วนรับรู้และรวบรวมข้อมูลกายภาพจากสภาพแวดล้อมผ่านเซนเซอร์และอุปกรณ์นำเข้า',
          en: 'Senses and captures physical-world inputs through optical sensors and actuators.',
          jp: 'センサーや入力装置を通じて物理世界の事象を検知・収集する層。',
        },
        ecoBottleRole: {
          th: 'เซนเซอร์อินฟราเรด (IR Sensor) ตรวจจับขวดที่หยอด แป้นกด 4×3 รับเบอร์โทร และเซอร์โวมอเตอร์ควบคุมฝาเปิด-ปิด',
          en: 'IR Sensor detects dropped bottles, 4×3 Keypad captures user phone ID, and Servo Motor actuates the bin lid.',
          jp: 'IRセンサーがボトル投入を検知し、4×3キーパッドが電話番号を取得、サーボモーターが投入口を制御。',
        },
        components: ['IR Sensor (GPIO7)', '4×3 Matrix Keypad', 'Servo Motor (GPIO6)', 'TFT ILI9341 & I2S Speaker'],
      },
      {
        id: 'network',
        layerNumber: 2,
        englishName: 'Network Layer',
        name: { th: 'ชั้นเครือข่ายสื่อสาร (Network Layer)', en: 'Network Layer', jp: 'ネットワーク層（Network Layer）' },
        theoryRole: {
          th: 'โครงข่ายสื่อสารส่งต่อแพ็กเกจข้อมูลจากอุปกรณ์ฮาร์ดแวร์ไปยังระบบคลาวด์และโหนดข้างเคียง',
          en: 'Transmits processed data packets securely between embedded devices and cloud services.',
          jp: 'エッジ機器とクラウド間、および機器同士でデータパケットを伝送する通信層。',
        },
        ecoBottleRole: {
          th: 'ESP32-S3 ส่งคำสั่งเสียงแบบไร้สายผ่าน ESP-NOW (2.4 GHz) ไปยังบอร์ดเสียง และส่ง HTTPS Request ผ่าน Wi-Fi Router สู่ระบบคลาวด์',
          en: 'ESP32-S3 sends wireless audio triggers via ESP-NOW (2.4 GHz) to the Audio Board and transmits HTTPS requests over Wi-Fi to the cloud.',
          jp: 'ESP32-S3が2.4GHzのESP-NOWで音声ボードへ無線指令を送り、Wi-Fiルーター経由のHTTPS通信でクラウドへ送信。',
        },
        components: ['ESP32 Wi-Fi (HTTPS)', 'ESP-NOW 2.4 GHz', 'Wi-Fi Router Gateway'],
      },
      {
        id: 'application',
        layerNumber: 3,
        englishName: 'Application Layer',
        name: { th: 'ชั้นการประยุกต์ใช้งาน (Application Layer)', en: 'Application Layer', jp: 'アプリケーション層（Application Layer）' },
        theoryRole: {
          th: 'ส่วนประมวลผล จัดเก็บฐานข้อมูล วิเคราะห์สถิติ และแสดงผลลัพธ์ให้ผู้ใช้งานทุกกลุ่ม',
          en: 'Processes business logic, persists cloud records, visualizes analytics, and serves end users.',
          jp: '業務ロジック処理、データベース保存、統計可視化および利用者向けUIを提供する層。',
        },
        ecoBottleRole: {
          th: 'Google Apps Script ประมวลผลและบันทึกลง Google Sheets พร้อมเชื่อมต่อ LINE OA (ชาวบ้าน/ร้านค้า), LINE Notify และ Admin Dashboard แบบเรียลไทม์',
          en: 'Google Apps Script processes points/coupons in Google Sheets and powers LINE OA (Users/Shops), LINE Notify, and the Admin Dashboard in real time.',
          jp: 'Google Apps ScriptとGoogleスプレッドシートがデータ処理を担い、LINE OA（住民/店舗）・LINE Notify・管理者ダッシュボードへリアルタイム連携。',
        },
        components: ['Google Apps Script API', 'Google Sheets DB', 'LINE OA & Notify', 'Admin Dashboard'],
      },
    ] as IotLayer[],
  },

  lineOaTheory: {
    code: '2.1.6',
    title: {
      th: 'แอปพลิเคชัน LINE Official Account (LINE OA)',
      en: 'LINE Official Account (LINE OA) Platform',
      jp: 'LINE公式アカウント（LINE OA）の活用',
    },
    summary: {
      th: 'LINE OA เป็นแพลตฟอร์มการสนทนาที่มีผู้ใช้งานครอบคลุมมากที่สุดในประเทศไทย เปิดให้เชื่อมต่อผ่าน LINE Messaging API เพื่อสร้างแชทบอทสื่อสารสองทาง (Two-way Communication) จุดเด่นสำคัญคือลดภาระการดาวน์โหลดแอปพลิเคชันใหม่ให้เปลืองพื้นที่สมาร์ตโฟน รองรับทั้งโหมดชาวบ้าน (ลงทะเบียน เช็คแต้ม แลกคูปอง QR) และโหมดร้านค้าพันธมิตร (เปิดกล้องสแกนและตัดสิทธิ์คูปองอย่างปลอดภัย) (LINE Developers, 2023)',
      en: 'As Thailand’s most ubiquitous messaging ecosystem, LINE OA enables developers to build two-way interactive chatbots via LINE Messaging API without forcing residents to install another mobile app. It seamlessly serves both residents (registration, live point checks, QR coupon redemption) and partner shops (camera QR scanning and secure coupon validation) inside one familiar chat window (LINE Developers, 2023).',
      jp: 'LINEはタイ国内で最も普及したコミュニケーション基盤であり、LINE Messaging APIを通じて双方向チャットボットを構築できます。住民が新規アプリをダウンロードする負担をなくし、慣れ親しんだ画面のまま「住民モード（登録・ポイント確認・QRクーポン交換）」と「店舗モード（カメラQRスキャン・安全な利用確定）」を両立させています（LINE Developers, 2023）。',
    },
    benefits: [
      { th: 'ไม่ต้องติดตั้งแอปใหม่ ลดพื้นที่เครื่องและกำแพงการเรียนรู้', en: 'Zero extra app downloads; lowers storage and learning barriers', jp: '新規アプリ導入不要で端末容量と学習障壁を削減' },
      { th: 'สื่อสารสองทางแบบเรียลไทม์ผ่าน LINE Messaging API', en: 'Real-time two-way interaction via LINE Messaging API', jp: 'LINE Messaging APIによるリアルタイム双方向応答' },
      { th: 'รองรับ 2 โหมดในบัญชีเดียว: เมนูชาวบ้าน และโหมดร้านค้าพันธมิตร', en: 'Dual-mode interface: Resident Rich Menu & Partner Shop Scanner', jp: '1アカウントで住民メニューと提携店舗モードの2系統を提供' },
    ],
  },

  relatedResearch: {
    code: '2.1.7',
    title: {
      th: 'งานวิจัยที่เกี่ยวข้อง',
      en: 'Related Research & Benchmark Studies',
      jp: '関連先行研究およびベンチマーク',
    },
    studies: [
      {
        id: 'study-worawat',
        authors: {
          th: 'วรวัฒน์ จันทร์ตัน และคณะ',
          en: 'Worawat Jantan et al.',
          jp: 'ウォラワット・チャンタンら',
        },
        year: '2566 (2023)',
        topic: {
          th: 'แอปพลิเคชันสำหรับการบันทึกข้อมูลการตรวจสุขภาพระดับชุมชน',
          en: 'Community Health Check-up Data Recording Mobile Application',
          jp: '地域健康診断データ記録用モバイルアプリケーションの開発',
        },
        objective: {
          th: 'แก้ปัญหาความล่าช้า ลดข้อผิดพลาดจากการจดบันทึกด้วยกระดาษ และเพิ่มความสะดวกในการแสดงผลผ่านโทรศัพท์เคลื่อนที่',
          en: 'Resolve delays, cut paper-based recording errors, and streamline mobile data display for community officers.',
          jp: '紙記録による遅延と転記ミスを削減し、モバイル端末での迅速な閲覧を実現すること。',
        },
        method: {
          th: 'ประยุกต์ใช้ฐานข้อมูลคลาวด์ (Cloud Database) บันทึกข้อมูลผ่านมือถือและแสดงผลสถิติแบบเรียลไทม์ ทดสอบกับกลุ่มตัวอย่างในพื้นที่',
          en: 'Applied a Cloud Database with mobile input and real-time statistical reporting, field-tested with local users.',
          jp: 'クラウドデータベースとリアルタイム統計表示を導入し、地域対象者による実証試験を実施。',
        },
        keyMetrics: [
          { value: '-30%', label: { th: 'ลดเวลาค้นหาเอกสาร', en: 'Faster Data Lookup', jp: '検索時間短縮' } },
          { value: '4.50 / 5', label: { th: 'ความพึงพอใจระดับดีมาก', en: 'User Satisfaction Mean', jp: '満足度平均（非常に高い）' } },
        ],
        applicationToProject: {
          th: 'เป็นแนวทางสำคัญในการเลือกใช้ฐานข้อมูลบนคลาวด์ (Google Sheets + GAS) สำหรับจัดเก็บจำนวนขวดและคะแนนสะสมที่ต้องการความรวดเร็ว แม่นยำ และแสดงผลได้ทันที',
          en: 'Guided our choice of a cloud database (Google Sheets + GAS) for fast, accurate bottle logging and instant score updates.',
          jp: 'ボトル本数とポイントの高速・正確・即時反映を実現するクラウドDB（Googleスプレッドシート＋GAS）採用の根拠となった。',
        },
      },
      {
        id: 'study-chulalak',
        authors: {
          th: 'จุฬาลักษณ์ คนคิด และพิศมัย คุ้มสุวรรณ',
          en: 'Chulalak Khonkhit & Pitsamai Khumsuwan',
          jp: 'チュララック・コンキット＆ピサマイ・クムスワン',
        },
        year: '2566 (2023)',
        topic: {
          th: 'ผลกระทบจากการใช้เทคโนโลยีสารสนเทศและระบบจัดเก็บข้อมูลออนไลน์แบบจำกัดสิทธิ์',
          en: 'Impact of Information Technology & Role-Restricted Online Data Systems',
          jp: '情報技術導入と権限分離型オンラインデータ管理システムの効果',
        },
        objective: {
          th: 'พัฒนาระบบจัดเก็บข้อมูลออนไลน์ ลดความผิดพลาดในการปฏิบัติงาน และยกระดับความปลอดภัยของข้อมูล',
          en: 'Build an online data storage platform that reduces operational errors and strengthens access security.',
          jp: 'オンラインデータ管理基盤を構築し、業務ミス削減とセキュリティ強化を図ること。',
        },
        method: {
          th: 'ออกแบบสถาปัตยกรรมแบ่งแยกสิทธิ์การเข้าถึง (Login & Role-Based Access) ระหว่างผู้ดูแลระบบและผู้ใช้งานทั่วไป พร้อมประเมินโดยผู้เชี่ยวชาญและผู้ใช้จริง',
          en: 'Architected strict Login and Role-Based Access Control separating administrators from regular users, evaluated by experts and practitioners.',
          jp: '管理者と一般利用者のアクセス権限を明確に分離した認証基盤を設計し、専門家と実利用者で評価。',
        },
        keyMetrics: [
          { value: '-85%', label: { th: 'ลดความผิดพลาดบันทึกข้อมูล', en: 'Data Error Reduction', jp: '記録エラー削減' } },
          { value: '4.65 / 5', label: { th: 'ความพึงพอใจระดับสูงมาก', en: 'User Satisfaction Mean', jp: '満足度平均（極めて高い）' } },
        ],
        applicationToProject: {
          th: 'นำมาประยุกต์ใช้ในการแบ่งโหมดและจำกัดสิทธิ์การใช้งานออกเป็น 3 ส่วนอย่างชัดเจน ได้แก่ ผู้ใช้งานทั่วไป ร้านค้าพันธมิตร และผู้ดูแลระบบ (Admin / Moderator) เพื่อความปลอดภัยและความน่าเชื่อถือสูงสุด',
          en: 'Directly shaped Eco-Bottle’s 3-tier access architecture separating General Users, Partner Shops, and Admins/Moderators.',
          jp: '一般利用者・提携店舗・管理者（Admin／Moderator）の3層モード分離と厳格な権限制御の設計指針として応用。',
        },
      },
      {
        id: 'study-waeabdulasi',
        authors: {
          th: 'แวอับดุลอาซิ อูเมาะอาลี และคณะ',
          en: 'Waeabdul-asi Uma-ali et al.',
          jp: 'ウェーアブドゥルアジ・ウマアリーら',
        },
        year: '2565 (2022)',
        topic: {
          th: 'การพัฒนาแอปพลิเคชันสมาร์ตโฟนเพื่อการประเมินสุขภาพตนเองในชุมชน',
          en: 'Community Self-Assessment Smartphone Application Focusing on Simple UI/UX',
          jp: '地域住民向けセルフチェック・スマートフォンアプリのUI/UX設計研究',
        },
        objective: {
          th: 'ให้ผู้ใช้งานในชุมชนสามารถประเมินอาการเบื้องต้นด้วยตนเองผ่านส่วนติดต่อผู้ใช้ที่กระชับและไม่ซับซ้อน',
          en: 'Enable community members to complete self-assessments independently through a concise, low-complexity UI/UX.',
          jp: '簡潔で直感的なUI/UXにより、地域住民が自力で操作・評価を完結できるアプリを開発すること。',
        },
        method: {
          th: 'ออกแบบ UI/UX โดยทดสอบการใช้งานจริงกับคนในชุมชน มีฟังก์ชันแบบสอบถามออนไลน์ ประมวลผลคะแนนอัตโนมัติ และสรุปผลผ่านหน้าจอ',
          en: 'Iterative community-tested UI/UX design featuring automated scoring and clear visual result summaries.',
          jp: '地域住民との実地テストを重ね、自動採点と視認性の高い結果表示を備えた画面を設計。',
        },
        keyMetrics: [
          { value: '95%', label: { th: 'ใช้งานสำเร็จด้วยตนเอง', en: 'Independent Completion', jp: '独力での操作完了率' } },
          { value: '4.42 / 5', label: { th: 'ความง่ายในการใช้งาน', en: 'Ease-of-Use Rating', jp: '使いやすさ評価' } },
        ],
        applicationToProject: {
          th: 'นำมาประยุกต์ใช้ในการออกแบบ Rich Menu บน LINE OA ให้ใช้ข้อความสั้นกระชับ ไอคอนขนาดใหญ่ชัดเจน เพื่อให้ชาวบ้านและร้านค้าทุกช่วงวัยในชุมชนบางเคียนซอย 9 ใช้งานได้อย่างรวดเร็ว',
          en: 'Guided our icon-first, plain-language LINE OA Rich Menu so residents and merchants of all ages in Bang Khian Soi 9 can operate it effortlessly.',
          jp: 'バンキアン・ソイ9の全世代住民・店舗が迷わず操作できる、大きなアイコンと簡潔な文言のLINE OAリッチメニュー設計へ反映。',
        },
      },
    ] as RelatedStudy[],
  },

  technologiesHeader: {
    code: '2.2',
    title: {
      th: 'เทคโนโลยีที่เกี่ยวข้อง',
      en: 'Hardware & Software Technologies',
      jp: '使用ハードウェア・ソフトウェア技術',
    },
  },

  hardwareTech: [
    {
      code: '2.2.1',
      id: 'tech-iot',
      name: { th: 'อินเทอร์เน็ตของสรรพสิ่ง (IoT)', en: 'Internet of Things (IoT)', jp: 'モノのインターネット（IoT）' },
      englishLabel: 'Smart Bin Backbone',
      sourceCitation: 'สถาบันส่งเสริมการวิเคราะห์และบริหารข้อมูลขนาดใหญ่ภาครัฐ (2565)',
      summary: {
        th: 'แกนหลักในการยกระดับตู้รับขวดธรรมดาให้เป็นตู้รับขวดอัจฉริยะ (Smart Bin) ผสานโลกกายภาพและโลกดิจิทัล ตรวจจับและนับขวดอัตโนมัติพร้อมส่งสถานะขึ้นฐานข้อมูลคลาวด์โดยลดการแทรกแซงจากมนุษย์',
        en: 'The architectural backbone transforming an ordinary bin into a Smart Bin—bridging physical bottle drops to cloud analytics with minimal human intervention.',
        jp: '通常の回収箱をスマートビンへと進化させる中核基盤。物理的なボトル投入とクラウド統計を自動連携し、人的介入を最小化します。',
      },
      specs: [
        { th: 'ส่งข้อมูลอัตโนมัติแบบเรียลไทม์', en: 'Automated real-time cloud telemetry', jp: 'リアルタイム自動クラウド送信' },
        { th: 'ติดตามปริมาณขยะและลดภาระงานแอดมิน', en: 'Remote capacity tracking & lower admin workload', jp: '遠隔残量監視による管理負担軽減' },
      ],
      roleInSystem: {
        th: 'เชื่อมต่อฮาร์ดแวร์ตู้รับขวดกับฐานข้อมูล Google Sheets และ LINE OA แบบครบวงจร',
        en: 'Connects physical kiosk hardware seamlessly to Google Sheets and LINE OA.',
        jp: '回収機ハードウェアとGoogleスプレッドシート・LINE OAを統合接続。',
      },
    },
    {
      code: '2.2.2',
      id: 'tech-esp32',
      name: { th: 'ไมโครคอนโทรลเลอร์ ESP32', en: 'ESP32-S3 Microcontroller', jp: 'ESP32-S3 マイコンボード' },
      englishLabel: 'ESP32-S3 DEVKIT • Dual-Board MCU',
      figureKey: 'fig-2-2',
      figureNo: { th: 'รูปที่ 2.2', en: 'Figure 2.2', jp: '図 2.2' },
      sourceCitation: 'Espressif Systems (2023)',
      summary: {
        th: 'สมองกลฝังตัวขนาดเล็ก ราคาประหยัด ใช้พลังงานต่ำ มี Wi-Fi ในตัวและขา GPIO จำนวนมาก เหมาะต่อพ่วงเซนเซอร์และอุปกรณ์แสดงผล พัฒนาโปรแกรมด้วยภาษา C/C++ เพื่อประมวลผลและส่งแพ็กเกจข้อมูลผ่านอินเทอร์เน็ตอย่างเสถียร',
        en: 'Compact, low-power embedded MCU with integrated Wi-Fi and rich GPIO pins (ESP32-S3 DEVKIT), programmed in C/C++ to read sensors, drive actuators, and send stable HTTP data packets to the cloud.',
        jp: 'Wi-Fi内蔵・低消費電力・豊富なGPIOを備えた小型高性能マイコン（ESP32-S3 DEVKIT）。C/C++で制御ロジックを実装し、センサー読み取りからクラウド通信まで安定実行します。',
      },
      specs: [
        { th: 'รองรับ Wi-Fi และโปรโตคอลไร้สาย ESP-NOW', en: 'Built-in Wi-Fi & 2.4 GHz ESP-NOW peer protocol', jp: 'Wi-Fiおよび2.4GHz無線ESP-NOW内蔵' },
        { th: 'พัฒนาชุดคำสั่งควบคุมด้วยภาษา C / C++', en: 'Firmware written in C / C++ via Arduino IDE', jp: 'Arduino IDE上のC/C++でファームウェア開発' },
      ],
      roleInSystem: {
        th: 'ใช้ 2 บอร์ด: บอร์ดหลักควบคุมระบบทั้งหมด และบอร์ดเสียงรับคำสั่งผ่าน ESP-NOW',
        en: 'Dual-board setup: Main Board controls sensors/UI/Wi-Fi; Audio Board handles ESP-NOW voice playback.',
        jp: '2基板構成：メイン基板が全体制御・Wi-Fi通信、音声基板がESP-NOW経由で音声再生を担当。',
      },
    },
    {
      code: '2.2.3',
      id: 'tech-ir-sensor',
      name: { th: 'เซนเซอร์ตรวจจับวัตถุ (IR Sensor)', en: 'Infrared Proximity Sensor (IR)', jp: '赤外線近接センサー（IR Sensor）' },
      englishLabel: 'Optical Bottle Detection',
      figureKey: 'fig-2-3',
      figureNo: { th: 'รูปที่ 2.3', en: 'Figure 2.3', jp: '図 2.3' },
      sourceCitation: 'Components101 (2020)',
      summary: {
        th: 'ประกอบด้วยตัวส่งคลื่นแสงอินฟราเรด (IR LED) และตัวรับ (Photodiode) เมื่อขวดพลาสติกตกลงมาตัดผ่านช่องรับ แสงอินฟราเรดจะสะท้อนกลับทำให้แรงดันไฟฟ้าเปลี่ยนแปลงและแปลงเป็นสัญญาณดิจิทัลส่งให้ ESP32 นับจำนวนขวดแบบเรียลไทม์',
        en: 'Pairs an IR LED transmitter with a photodiode receiver. When a plastic bottle drops past the chute, reflected IR light shifts voltage into a clean digital trigger for real-time bottle counting.',
        jp: '赤外線LED発光部とフォトダイオード受光部で構成。投入されたペットボトルによる赤外線反射で電圧が変化し、デジタル信号としてESP32へリアルタイム計数を伝達します。',
      },
      specs: [
        { th: 'ไฟเลี้ยง 3.3V ต่อสัญญาณ OUT เข้าพิน GPIO7', en: '3.3V supply; digital OUT connected to GPIO7', jp: '3.3V電源、デジタルOUTをGPIO7へ接続' },
        { th: 'ปรับความไวระยะตรวจจับได้บนโมดูล', en: 'On-board potentiometer for distance calibration', jp: '基板上の可変抵抗で検知距離を微調整可能' },
      ],
      roleInSystem: {
        th: 'ตรวจจับและนับจำนวนขวดพลาสติกที่ถูกหยอดลงตู้เพื่อคำนวณคะแนนสะสมอย่างแม่นยำ',
        en: 'Detects and accurately counts every deposited bottle for automatic point calculation.',
        jp: '投入されたペットボトルを正確に検知・計数し、ポイント自動算出の起点となる。',
      },
    },
    {
      code: '2.2.4',
      id: 'tech-servo',
      name: { th: 'เซอร์โวมอเตอร์ (Servo Motor)', en: 'Servo Motor (PWM Lid Actuator)', jp: 'サーボモーター（PWM開閉機構）' },
      englishLabel: 'Anti-Cheat Timed Lid Mechanism',
      figureKey: 'fig-2-4',
      figureNo: { th: 'รูปที่ 2.4', en: 'Figure 2.4', jp: '図 2.4' },
      sourceCitation: 'SCMA (2025)',
      summary: {
        th: 'มอเตอร์ไฟฟ้าพร้อมวงจรป้อนกลับควบคุมมุมและทิศทางอย่างแม่นยำด้วยสัญญาณ PWM ใช้เปิด-ปิดฝาช่องรับขวดอัตโนมัติร่วมกับระบบหน่วงเวลา (Delay) เพื่อป้องกันการหยอดรัวจนนับพลาด การดึงขวดกลับใช้ซ้ำ และการทิ้งขยะผิดประเภท',
        en: 'Closed-loop feedback motor controlled precisely via PWM signals to open and close the intake lid. Combined with a programmed delay cycle, it prevents rapid-fire miscounts, bottle pull-back cheating, and non-bottle dumping.',
        jp: 'フィードバック制御を備えたPWM駆動モーターで投入口の蓋を精密に開閉。プログラムされた遅延（Delay）制御を組み合わせ、連続投入による誤計数、ボトル引き戻し不正、異物混入を防止します。',
      },
      specs: [
        { th: 'ไฟเลี้ยง 5V จาก Type-C รับสัญญาณ PWM ที่ GPIO6', en: '5V Type-C power; PWM control signal on GPIO6', jp: 'Type-C 5V供給、GPIO6からPWM制御信号を入力' },
        { th: 'มีกลไก Delay จัดจังหวะรับขวดทีละใบและป้องกันการทุจริต', en: 'Built-in anti-cheat delay regulates single-bottle pacing', jp: '1本ずつ確実に計数し不正を防ぐ遅延制御ロジック搭載' },
      ],
      roleInSystem: {
        th: 'เปิดฝาเมื่อยืนยันตัวตนสำเร็จ ปิดชั่วคราวขณะประมวลผล และปิดล็อกเมื่อจบรายการหรือตู้เต็ม',
        en: 'Opens upon phone verification, paces each drop during processing, and locks when idle or full.',
        jp: '本人認証後に開蓋し、計数処理中は一時閉鎖、終了時または満杯時は施錠制御を実行。',
      },
    },
    {
      code: '2.2.5',
      id: 'tech-keypad',
      name: { th: 'แผงปุ่มกดแบบเมทริกซ์ (4×3 Matrix Keypad)', en: '4×3 Matrix Membrane Keypad', jp: '4×3マトリクス・メンブレンキーパッド' },
      englishLabel: 'Cardless Phone Verification',
      figureKey: 'fig-2-5',
      figureNo: { th: 'รูปที่ 2.5', en: 'Figure 2.5', jp: '図 2.5' },
      sourceCitation: 'Arduitronics (2569 / 2026)',
      summary: {
        th: 'จัดเรียงวงจรสวิตช์แบบตารางแถว (Row) และคอลัมน์ (Column) ให้ผู้ใช้กดหมายเลขโทรศัพท์ 10 หลักเพื่อยืนยันตัวตนได้ทันทีโดยไม่ต้องพกบัตรสมาร์ตการ์ด และกดปุ่มดอกจัน (*) เพื่อยืนยันคำสั่งหรือจบรายการ',
        en: 'Row–column switch matrix mounted on the kiosk front, letting residents enter their 10-digit phone number without carrying smartcards and press (*) to confirm or finish a session.',
        jp: '行（Row）×列（Column）のマトリクス配線により、専用ICカード不要で10桁の電話番号を入力可能。「*」キーで認証確定や投入終了操作を直感的に行えます。',
      },
      specs: [
        { th: 'ROW 1–4 → GPIO15, 3, 17, 18 • COL 1–3 → GPIO8, 16, 46', en: 'ROW 1–4 → GPIO15, 3, 17, 18 • COL 1–3 → GPIO8, 16, 46', jp: 'ROW 1–4→GPIO15,3,17,18 ／ COL 1–3→GPIO8,16,46' },
        { th: 'รองรับทั้งการยืนยันตัวตนผู้ใช้และรหัสแอดมินรีเซ็ตตู้', en: 'Supports both resident login and admin counter-reset PINs', jp: '住民の電話番号入力と管理者のリセット認証の両方に対応' },
      ],
      roleInSystem: {
        th: 'อุปกรณ์นำเข้าหลักหน้าตู้รับขวด ผูกจำนวนขวดที่นับได้เข้ากับบัญชีผู้ใช้งานอย่างถูกต้อง',
        en: 'Primary kiosk input interface binding each bottle session directly to the user’s cloud account.',
        jp: '回収機前面の主要入力装置として、投入本数をユーザーアカウントへ正確に紐づけ。',
      },
    },
    {
      code: '2.2.6',
      id: 'tech-tft',
      name: { th: 'จอแสดงผล TFT LCD รุ่น ILI9341', en: 'ILI9341 TFT LCD Color Display', jp: 'ILI9341 カラーTFT LCDディスプレイ' },
      englishLabel: '240×320 px • SPI Interface',
      figureKey: 'fig-2-6',
      figureNo: { th: 'รูปที่ 2.6', en: 'Figure 2.6', jp: '図 2.6' },
      sourceCitation: 'Adafruit (2026); Waveshare (n.d.)',
      summary: {
        th: 'จอสีความละเอียด 240×320 พิกเซล ควบคุมด้วยชิป ILI9341 สื่อสารผ่านพอร์ต SPI แสดงข้อความแนะนำขั้นตอน ความคืบหน้าเป้าหมายชุมชน สถานะการยืนยันตัวตน พร้อมเซ็นเซอร์เบอร์โทร และตัวเลขจำนวนขวดแบบเรียลไทม์',
        en: '240×320 pixel color TFT driven by the ILI9341 controller over high-speed SPI. Displays step prompts, village goal progress, masked phone ID, live bottle counters, and saving status.',
        jp: 'SPI通信対応の240×320ピクセル・カラーTFT液晶（ILI9341）。操作ガイド、地域目標ゲージ、個人情報保護のため一部伏字にした電話番号、リアルタイム投入本数、保存状態を表示します。',
      },
      specs: [
        { th: 'ความละเอียด 240 × 320 พิกเซล ไฟเลี้ยง 3.3V', en: '240 × 320 px resolution, 3.3V SPI bus', jp: '解像度 240×320px、3.3V SPIバス接続' },
        { th: 'SPI Pins: RST 14, DC 9, CS 10, MOSI 11, CLK 12, MISO 13', en: 'SPI Pins: RST 14, DC 9, CS 10, MOSI 11, CLK 12, MISO 13', jp: 'SPIピン：RST14, DC9, CS10, MOSI11, CLK12, MISO13' },
      ],
      roleInSystem: {
        th: 'สื่อสารสถานะการทำงานหน้าตู้ให้ผู้ใช้งานทราบชัดเจน ลดความสับสนระหว่างทำรายการ',
        en: 'Provides crisp front-panel visual feedback throughout standby, active drop, and save states.',
        jp: '待機・投入中・保存中の各ステータスを明快に可視化し、利用時の迷いを解消。',
      },
    },
    {
      code: '2.2.7',
      id: 'tech-i2s-audio',
      name: { th: 'ระบบเสียง I2S DAC (MAX98357A) และลำโพง', en: 'I2S DAC (MAX98357A) & Speaker', jp: 'I2S DAC（MAX98357A）＆スピーカー音声機構' },
      englishLabel: 'Synchronous Digital Audio Feedback',
      figureKey: 'fig-2-7',
      figureNo: { th: 'รูปที่ 2.7', en: 'Figure 2.7', jp: '図 2.7' },
      sourceCitation: 'Espressif Systems (2026); Adafruit Industries (2026)',
      summary: {
        th: 'ใช้มาตรฐานการสื่อสารเสียงดิจิทัลแบบอนุกรมซิงโครนัส I2S (Inter-IC Sound) ส่งข้อมูลจากบอร์ดเสียง ESP32 ไปยังโมดูลขยายเสียง MAX98357A ออกสู่ลำโพง เพื่อเล่นเสียงต้อนรับ ยืนยัน หยอดขวด เสร็จสิ้น และแจ้งเตือนผิดพลาด ช่วยเสริมการรับรู้ควบคู่กับหน้าจอ LCD',
        en: 'Uses synchronous serial I2S digital audio from the dedicated ESP32 Audio Board to a MAX98357A DAC/amplifier and speaker—delivering clear Thai voice prompts for welcome, verification, bottle drops, completion, and errors.',
        jp: '同期シリアルデジタル音声規格I2Sを採用。専用ESP32音声ボードからMAX98357Aアンプ・スピーカーへ出力し、歓迎・認証・投入・完了・エラーの各種音声案内で液晶表示を補完します。',
      },
      specs: [
        { th: 'พิน I2S: LRC (WS) → GPIO4, BCLK → GPIO5, DOUT → GPIO6', en: 'I2S Pins: LRC (WS) → GPIO4, BCLK → GPIO5, DOUT → GPIO6', jp: 'I2Sピン：LRC→GPIO4, BCLK→GPIO5, DOUT→GPIO6' },
        { th: 'เก็บไฟล์เสียง MP3 6 สถานะในหน่วยความจำภายใน SPIFFS', en: '6 MP3 audio tracks stored locally in SPIFFS Internal Flash', jp: '6種類のMP3音声ファイルをSPIFFS内蔵フラッシュに格納' },
      ],
      roleInSystem: {
        th: 'ให้ข้อมูลตอบกลับด้วยเสียงสำหรับผู้ใช้ทุกช่วงวัย โดยเฉพาะผู้สูงอายุในชุมชน',
        en: 'Adds accessible spoken confirmation alongside LCD graphics, ideal for elderly residents.',
        jp: '高齢者を含む全世代にとって分かりやすい音声フィードバックを提供。',
      },
    },
  ] as HardwareTechItem[],

  softwareTech: {
    cloudAndDatabase: {
      code: '2.2.8',
      title: {
        th: 'เทคโนโลยีระบบคลาวด์และฐานข้อมูล (Cloud Computing & Database)',
        en: 'Cloud Computing & Database (Google Sheets + GAS)',
        jp: 'クラウド基盤およびデータベース（Google Sheets＋GAS）',
      },
      citation: 'Nipa Cloud (2564 / 2021)',
      summary: {
        th: 'ประยุกต์ใช้เครื่องมือคลาวด์ของ Google ในรูปแบบ Software as a Service (SaaS) ได้แก่ Google Sheets เป็นฐานข้อมูลที่จัดการง่ายและตรวจสอบย้อนหลังได้แบบเรียลไทม์ ทำงานร่วมกับ Google Apps Script (GAS) ซึ่งทำหน้าที่เป็น API Middleware คอยรับส่ง HTTP Requests จากไมโครคอนโทรลเลอร์ คำนวณคะแนน ออกรหัสคูปอง และอัปเดตสถานะทั้งหมดโดยไม่ต้องดูแลเซิร์ฟเวอร์เอง',
        en: 'Leverages Google Cloud SaaS tools: Google Sheets serves as an accessible, real-time auditable database, paired with Google Apps Script (GAS) acting as serverless API Middleware to process HTTP requests from ESP32, update points, issue QR coupons, and enforce business rules.',
        jp: 'GoogleのSaaS基盤を活用し、管理・監査が容易なGoogleスプレッドシートをクラウドデータベースとして採用。Google Apps Script（GAS）がサーバーレスAPIミドルウェアとしてESP32からのHTTPリクエストを処理し、ポイント計算やクーポン発行を一括制御します。',
      },
    },
    lineApi: {
      code: '2.2.9',
      title: {
        th: 'เทคโนโลยี LINE API (LINE OA และ LINE Notify)',
        en: 'LINE API Ecosystem (LINE OA & LINE Notify)',
        jp: 'LINE API連携（LINE OAおよびLINE Notify）',
      },
      citation: 'LINE Developers (2023)',
      parts: [
        {
          code: '2.2.9.1',
          title: {
            th: 'LINE Official Account (LINE OA) และ Messaging API',
            en: 'LINE Official Account & Messaging API',
            jp: 'LINE公式アカウント＆Messaging API',
          },
          detail: {
            th: 'สร้างระบบแชทบอทโต้ตอบอัตโนมัติสองทางพร้อม Rich Menu กราฟิกที่กดใช้งานง่าย สำหรับชาวบ้าน (ลงทะเบียน เช็คคะแนน แลกคูปอง QR อันดับ) และร้านค้าพันธมิตร (โหมดสแกนตรวจสอบและตัดสิทธิ์คูปองอย่างปลอดภัย)',
            en: 'Powers the two-way automated chatbot and graphical Rich Menu for both residents (register, check points, redeem QR coupons, leaderboard) and partner shops (camera QR verification and redemption).',
            jp: '双方向チャットボットと直感的なリッチメニューを構築。住民の登録・ポイント照会・QR交換・ランキング閲覧と、提携店舗の安全なスキャン消込を実現。',
          },
        },
        {
          code: '2.2.9.2',
          title: {
            th: 'LINE Notify (แจ้งเตือนอัตโนมัติสำหรับผู้ดูแล)',
            en: 'LINE Notify (Automated Admin Alerts)',
            jp: 'LINE Notify（管理者向け自動アラート）',
          },
          detail: {
            th: 'ส่งข้อความแจ้งเตือนอัตโนมัติแบบทิศทางเดียวไปยังผู้ดูแลระบบทันทีเมื่อเซนเซอร์ตรวจพบปริมาณขวดสะสมเต็มความจุที่ 150 ขวด และส่งข้อความยืนยันอีกครั้งเมื่อผู้ดูแลกดรหัสรีเซ็ตค่าการนับกลับเป็นศูนย์ที่หน้าตู้',
            en: 'Sends instant one-way alerts to administrators whenever bottle count hits the 150-bottle full threshold, plus confirmation alerts when an admin resets the counter to zero at the kiosk.',
            jp: '回収機内のボトルが満杯基準の150本に到達した瞬間、および管理者が本体キーパッドでカウンターをゼロへリセットした際に自動通知を送信。',
          },
        },
      ],
    },
    adminDashboard: {
      code: '2.2.10',
      title: {
        th: 'เว็บแอปพลิเคชันสำหรับผู้ดูแลระบบ (Admin Dashboard Web Application)',
        en: 'Admin Dashboard Web Application (5 Core Modules)',
        jp: '管理者向けWebアプリケーション（5大機能モジュール）',
      },
      summary: {
        th: 'สงวนสิทธิ์เฉพาะทีมงานผ่านระบบ Login (Username / Password) เชื่อมโยงข้อมูลจาก Google Sheets ผ่าน API แบบความหน่วงต่ำ ครอบคลุม 5 ฟังก์ชันหลัก',
        en: 'Protected by Username/Password authentication and low-latency Google Sheets API sync, delivering five integrated management modules.',
        jp: 'ユーザー名・パスワード認証で保護され、GoogleスプレッドシートAPIと低遅延同期する5つの管理モジュールを搭載しています。',
      },
      modules: [
        {
          code: '2.2.10.1',
          id: 'mod-dataviz',
          icon: 'BarChart3',
          title: { th: 'แดชบอร์ดแสดงผลเชิงสถิติ', en: 'Data Visualization Dashboard', jp: '統計データ可視化ダッシュボード' },
          description: {
            th: 'นำเสนอสถิติการใช้งานด้วยกราฟแท่ง (Bar Chart) แสดงจำนวนขวดแต่ละช่วงเวลา และแผนภูมิวงกลม (Pie Chart) แสดงสัดส่วนข้อมูลการใช้งาน',
            en: 'Visualizes bottle collection trends via Bar Charts and system/user breakdowns via Pie/Doughnut Charts.',
            jp: '期間別回収本数の棒グラフ（Bar Chart）および利用構成比の円グラフ（Pie Chart）で傾向を可視化。',
          },
          highlights: [
            { th: 'กราฟแท่ง & แผนภูมิวงกลม', en: 'Bar & Pie Charts (Chart.js)', jp: '棒グラフ・円グラフ（Chart.js）' },
            { th: 'ทำเนียบ Top 5 นักรีไซเคิลชุมชน', en: 'Top 5 Community Recyclers', jp: '地域Top5リサイクラー表示' },
          ],
        },
        {
          code: '2.2.10.2',
          id: 'mod-users',
          icon: 'Users',
          title: { th: 'หน้าการจัดการผู้ใช้งาน', en: 'User Management Console', jp: 'ユーザー管理コンソール' },
          description: {
            th: 'ค้นหาและตรวจสอบข้อมูลผู้ใช้งาน แก้ไขข้อมูล ลบบัญชีที่ไม่ได้ใช้งาน และเพิ่ม/ลดคะแนนสะสม (+1, +10, -1) กรณีเกิดข้อผิดพลาดทางเทคนิค',
            en: 'Search and inspect user accounts, remove inactive profiles, and adjust points (+1, +10, -1) to resolve discrepancies.',
            jp: '電話番号・LINE IDでの検索、無効アカウント削除、誤計測時のポイント調整（+1 / +10 / -1）に対応。',
          },
          highlights: [
            { th: 'ปุ่มปรับแต้มด่วน +1, +10, -1', en: 'Quick point controls (+1, +10, -1)', jp: 'ワンクリック調整（+1, +10, -1）' },
            { th: 'ค้นหาด้วยเบอร์โทรหรือ LINE ID', en: 'Search by phone or LINE ID', jp: '電話番号・LINE ID検索' },
          ],
        },
        {
          code: '2.2.10.3',
          id: 'mod-status',
          icon: 'Activity',
          title: { th: 'หน้าแสดงสถานะตู้แบบเรียลไทม์', en: 'Real-time Bin Capacity Status', jp: '回収機リアルタイム状態監視' },
          description: {
            th: 'ติดตามระดับความจุขวดพลาสติกสะสมเป็นร้อยละของความจุสูงสุด (150 ขวด) ช่วยให้วางแผนรอบจัดเก็บล่วงหน้าและป้องกันปัญหาขยะล้นตู้',
            en: 'Displays live fill percentage against the 150-bottle maximum so staff can schedule pickups before overflow.',
            jp: '最大容量150本に対する現在の充填率をリアルタイム表示し、満杯溢れを防ぐ計画回収を支援。',
          },
          highlights: [
            { th: 'คำนวณร้อยละความจุเรียลไทม์', en: 'Live fill percentage gauge', jp: 'リアルタイム充填率ゲージ' },
            { th: 'ป้องกันขยะล้นตู้', en: 'Prevents bin overflow', jp: '満杯トラブルの事前防止' },
          ],
        },
        {
          code: '2.2.10.4',
          id: 'mod-rbac',
          icon: 'ShieldCheck',
          title: { th: 'การยืนยันตัวตนและกำหนดสิทธิ์ (RBAC)', en: 'Authentication & Role-Based Access', jp: '認証およびロールベース権限制御（RBAC）' },
          description: {
            th: 'แบ่งระดับสิทธิ์ระหว่างผู้ดูแลระบบ (Admin: จัดการได้ครบถ้วนรวมถึงลบข้อมูล) และผู้ช่วยผู้ดูแล (Moderator: จำกัดสิทธิ์ปุ่มลบเป็น Disabled) พร้อมระบบสร้างรหัสเชิญ (Invite Key)',
            en: 'Separates full Admin privileges from restricted Moderator access (delete button disabled) and secures staff onboarding with role-linked Invite Keys.',
            jp: '全権限を持つAdminと削除権限を制限したModeratorを厳格に分離し、権限付き招待キーで安全なスタッフ追加を実現。',
          },
          highlights: [
            { th: 'Admin vs Moderator (จำกัดสิทธิ์ลบ)', en: 'Admin vs Moderator delete guard', jp: 'Admin／Moderator削除ガード' },
            { th: 'รหัสเชิญ ECO-XXXXX ผูกสิทธิ์', en: 'Role-bound ECO-XXXXX Invite Keys', jp: '権限紐づきECO-XXXXX招待キー' },
          ],
        },
        {
          code: '2.2.10.5',
          id: 'mod-reports',
          icon: 'FileSpreadsheet',
          title: { th: 'ระบบจัดทำและส่งออกรายงาน', en: 'PDF & CSV Report Export', jp: 'PDF・CSVレポート出力機能' },
          description: {
            th: 'สั่งพิมพ์หรือบันทึกรายงานสรุปสถิติในรูปแบบไฟล์ PDF และดาวน์โหลดข้อมูลผู้ใช้งานทั้งหมดในรูปแบบไฟล์ CSV เพื่อนำไปวิเคราะห์ต่อในโปรแกรมตารางคำนวณ',
            en: 'Print or save graphical summary reports as PDF and export full user & point datasets as CSV spreadsheets.',
            jp: 'グラフ付き統計サマリーをPDF保存・印刷でき、全ユーザーデータをCSV形式で出力して表計算分析に活用可能。',
          },
          highlights: [
            { th: 'พิมพ์ / บันทึกรายงาน PDF', en: 'Print / Save PDF Reports', jp: 'PDFレポート印刷・保存' },
            { th: 'ดาวน์โหลดข้อมูลไฟล์ CSV', en: 'Download CSV Spreadsheets', jp: 'CSVデータ一括ダウンロード' },
          ],
        },
      ] as AdminModuleItem[],
    },
    devStack: {
      code: '2.2.11',
      title: {
        th: 'เครื่องมือและเทคโนโลยีในการพัฒนาระบบ',
        en: 'Development Stack, Languages & Libraries',
        jp: '開発言語・ツール・ライブラリ構成',
      },
      categories: [
        {
          code: '2.2.11.1',
          id: 'stack-languages',
          title: { th: 'ภาษาคอมพิวเตอร์', en: 'Programming Languages', jp: 'プログラミング言語' },
          description: {
            th: 'เลือกใช้ภาษาให้เหมาะสมกับแต่ละชั้นสถาปัตยกรรมตั้งแต่ฮาร์ดแวร์จนถึงคลาวด์',
            en: 'Each language is selected for optimal performance across firmware, frontend UI, and serverless cloud APIs.',
            jp: '組み込み制御・フロントエンド・サーバーレスAPIの各層に最適な言語を選定。',
          },
          items: [
            {
              name: 'C / C++',
              badge: { th: 'ฮาร์ดแวร์ ESP32', en: 'ESP32 Firmware', jp: 'ESP32ファームウェア' },
              purpose: { th: 'ควบคุมไมโครคอนโทรลเลอร์ อ่านเซนเซอร์ ขับจอ LCD และส่ง ESP-NOW', en: 'Microcontroller logic, sensor reading, SPI LCD, and ESP-NOW messaging', jp: 'マイコン制御、センサー読取、LCD描画およびESP-NOW通信' },
            },
            {
              name: 'HTML / CSS / JavaScript',
              badge: { th: 'ฝั่งหน้าเว็บ (Front-end)', en: 'Web Front-end', jp: 'Webフロントエンド' },
              purpose: { th: 'พัฒนาโครงสร้าง ดีไซน์ และการโต้ตอบของหน้า Admin Dashboard', en: 'Admin Dashboard structure, responsive styling, and interactive controls', jp: '管理者ダッシュボードの画面構築とインタラクティブ制御' },
            },
            {
              name: 'JavaScript (Google Apps Script)',
              badge: { th: 'ฝั่งหลังบ้าน (Back-end API)', en: 'Cloud Back-end API', jp: 'クラウドAPI基盤' },
              purpose: { th: 'ประมวลผล HTTP API รับส่งข้อมูลและเชื่อมต่อ Google Sheets แบบไร้เซิร์ฟเวอร์', en: 'Serverless HTTP API processing, coupon rules, and Google Sheets persistence', jp: 'サーバーレスHTTP API処理、クーポン判定およびDB更新' },
            },
          ],
        },
        {
          code: '2.2.11.2',
          id: 'stack-ide',
          title: { th: 'ซอฟต์แวร์ที่ใช้ในการพัฒนา', en: 'Development Software (IDEs)', jp: '開発環境（IDE）' },
          description: {
            th: 'สภาพแวดล้อมการพัฒนาแบบบูรณาการสำหรับทั้งฝั่งสมองกลฝังตัวและเว็บแอปพลิเคชัน',
            en: 'Dedicated IDEs for firmware compilation/flashing and modern web/API coding.',
            jp: '組み込みファームウェア開発とWeb/API開発それぞれに最適な統合開発環境。',
          },
          items: [
            {
              name: 'Arduino IDE',
              badge: { th: 'พัฒนาฮาร์ดแวร์', en: 'Embedded IDE', jp: '組み込み開発' },
              purpose: { th: 'เขียนโค้ด ตรวจสอบความถูกต้อง (Compile) และอัปโหลดลงบอร์ด ESP32', en: 'Write, compile, and flash C/C++ firmware onto ESP32 boards', jp: 'ESP32向けC/C++コードの記述・コンパイル・書き込み' },
            },
            {
              name: 'Visual Studio Code',
              badge: { th: 'พัฒนาเว็บและ API', en: 'Web & API Editor', jp: 'Web・APIエディタ' },
              purpose: { th: 'แก้ไขซอร์สโค้ดหน้าแดชบอร์ด สคริปต์ API และเชื่อมต่อส่วนเสริม', en: 'Source editing for dashboard frontend, scanner web app, and API scripts', jp: 'ダッシュボード・スキャナー画面およびAPIスクリプト開発' },
            },
          ],
        },
        {
          code: '2.2.11.3',
          id: 'stack-db',
          title: { th: 'ระบบฐานข้อมูลคลาวด์', en: 'Cloud Database', jp: 'クラウドデータベース' },
          description: {
            th: 'จัดการโครงสร้างข้อมูลยืดหยุ่นแบบ NoSQL บนโครงสร้างพื้นฐานคลาวด์ของ Google',
            en: 'Flexible NoSQL-style tabular cloud persistence with instant spreadsheet export.',
            jp: 'Googleクラウド上で柔軟に列構成でき、即時表計算出力可能なNoSQL型データ基盤。',
          },
          items: [
            {
              name: 'Google Sheets (NoSQL Cloud DB)',
              badge: { th: 'ฐานข้อมูลกลาง', en: 'Central Cloud DB', jp: '中央クラウドDB' },
              purpose: { th: 'เก็บเบอร์โทร ประวัติการหยอดขวด คะแนนสะสม คูปอง ร้านค้า แอดมิน และ Invite Key', en: 'Stores phone IDs, transactions, points, coupons, partner shops, admins, and Invite Keys', jp: '電話番号・投入履歴・ポイント・クーポン・店舗・管理者・招待キーを保存' },
            },
          ],
        },
        {
          code: '2.2.11.4',
          id: 'stack-libs',
          title: { th: 'เฟรมเวิร์กและไลบรารี', en: 'Frameworks & Libraries', jp: 'フレームワーク・ライブラリ' },
          description: {
            th: 'ชุดคำสั่งมาตรฐานช่วยย่นระยะเวลาพัฒนาและเพิ่มความเสถียรของระบบ',
            en: 'Proven embedded and web libraries accelerating delivery and system stability.',
            jp: '開発効率とシステム安定性を高める標準ライブラリ群。',
          },
          items: [
            {
              name: 'WiFi.h & HTTPClient.h',
              badge: { th: 'Arduino Network', en: 'Arduino Network', jp: 'Arduino通信' },
              purpose: { th: 'จัดการการเชื่อมต่อเครือข่ายไร้สายและส่งชุดข้อมูลผ่านโปรโตคอล HTTP/HTTPS', en: 'Manages Wi-Fi connectivity and HTTP/HTTPS payloads to GAS API', jp: 'Wi-Fi接続管理およびGAS APIへのHTTP/HTTPSデータ送信' },
            },
            {
              name: 'Keypad.h & Servo.h',
              badge: { th: 'Arduino Hardware', en: 'Arduino Hardware', jp: 'Arduino制御' },
              purpose: { th: 'สแกนสัญญาณเมทริกซ์แป้นกด 4×3 และควบคุมมุมหมุนเซอร์โวมอเตอร์', en: 'Scans the 4×3 matrix keypad and drives precise PWM servo lid angles', jp: '4×3キーパッド走査およびサーボモーター角度の精密制御' },
            },
            {
              name: 'Bootstrap',
              badge: { th: 'Responsive UI', en: 'Responsive UI', jp: 'レスポンシブUI' },
              purpose: { th: 'จัดวางโครงสร้างหน้า Admin Dashboard ให้สวยงามและรองรับทุกขนาดหน้าจอ', en: 'Responsive grid and clean component styling across desktop and mobile', jp: 'PC・モバイル双方で見やすく整うレスポンシブ画面設計' },
            },
            {
              name: 'Chart.js',
              badge: { th: 'Data Visualization', en: 'Data Visualization', jp: 'データ可視化' },
              purpose: { th: 'เรนเดอร์กราฟแท่งและแผนภูมิวงกลมแสดงสถิติบนหน้าผู้ดูแลระบบอย่างลื่นไหล', en: 'Renders smooth interactive Bar and Doughnut charts on the Admin Dashboard', jp: '管理者画面の棒グラフ・円グラフを滑らかに描画' },
            },
          ],
        },
      ] as DevStackCategory[],
    },
  },
};
