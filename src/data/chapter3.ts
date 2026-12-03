export type Lang = 'th' | 'en' | 'jp';

export interface LocalizedText {
  th: string;
  en: string;
  jp: string;
}

export interface SampleGroup {
  id: string;
  label: LocalizedText;
  count: number;
  unit: LocalizedText;
  description: LocalizedText;
}

export interface PopulationSampleData {
  sectionNo: string;
  title: LocalizedText;
  intro: LocalizedText;
  population: LocalizedText;
  samplingMethod: {
    name: LocalizedText;
    description: LocalizedText;
  };
  totalSample: number;
  groups: SampleGroup[];
}

export interface ResearchInstrumentItem {
  id: string;
  number: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface FlowchartStep {
  step: number;
  label: LocalizedText;
  type: 'start' | 'process' | 'decision' | 'end';
  branchNo?: LocalizedText;
  branchYes?: LocalizedText;
}

export interface LikertLevel {
  score: number;
  label: LocalizedText;
}

export interface EvaluationCriterion {
  no: number;
  aspect: LocalizedText;
  description: LocalizedText;
}

export interface ResearchInstrumentsData {
  sectionNo: string;
  title: LocalizedText;
  intro: LocalizedText;
  items: ResearchInstrumentItem[];
  interviewDesign: {
    sectionNo: string;
    title: LocalizedText;
    format: LocalizedText;
    sets: {
      id: string;
      name: LocalizedText;
      partsCount: number;
      target: LocalizedText;
    }[];
    expertsCount: number;
    iocRange: string;
    developmentSteps: LocalizedText[];
    flowchartFigureKey: string;
    flowchartFigureNo: LocalizedText;
    flowchartCaption: LocalizedText;
    flowchartSteps: FlowchartStep[];
  };
  satisfactionScale: {
    sectionNo: string;
    title: LocalizedText;
    reference: LocalizedText;
    tableNo: LocalizedText;
    tableTitle: LocalizedText;
    expertsCount: number;
    iocRange: string;
    levels: LikertLevel[];
    criteria: EvaluationCriterion[];
  };
}

export interface CommunityToolItem {
  id: string;
  no: number;
  figureKey: string;
  figureNo: LocalizedText;
  title: LocalizedText;
  caption: LocalizedText;
  purpose: LocalizedText;
  keyFindings: LocalizedText[];
  extraStructured?:
    | {
        kind: 'timeline';
        eras: {
          year: LocalizedText;
          title: LocalizedText;
          detail: LocalizedText;
          isTurningPoint?: boolean;
        }[];
      }
    | {
        kind: 'fishbone';
        effect: LocalizedText;
        branches: {
          category: LocalizedText;
          causes: LocalizedText[];
        }[];
      }
    | {
        kind: 'calendar';
        categories: {
          group: LocalizedText;
          events: {
            name: LocalizedText;
            months: LocalizedText;
            note: LocalizedText;
          }[];
        }[];
      }
    | {
        kind: 'health';
        threat: LocalizedText;
        threatPoints: LocalizedText[];
        pillars: {
          name: LocalizedText;
          detail: LocalizedText;
        }[];
      }
    | {
        kind: 'org';
        tiers: {
          level: LocalizedText;
          members: LocalizedText[];
        }[];
      }
    | {
        kind: 'map';
        landmarks: LocalizedText[];
        riskZones: LocalizedText[];
      };
}

export interface MeanInterpretationRow {
  range: string;
  min: number;
  max: number;
  meaning: LocalizedText;
}

export interface DataCollectionPhasesData {
  sectionNo: string;
  title: LocalizedText;
  intro: LocalizedText;
  phase1: {
    sectionNo: string;
    title: LocalizedText;
    summary: LocalizedText;
    communityTools: CommunityToolItem[];
    interviewExecution: {
      sectionNo: string;
      title: LocalizedText;
      description: LocalizedText;
    };
    analysisMethod: {
      sectionNo: string;
      title: LocalizedText;
      description: LocalizedText;
    };
  };
  phase2: {
    sectionNo: string;
    title: LocalizedText;
    description: LocalizedText;
    milestones: LocalizedText[];
  };
  phase3: {
    sectionNo: string;
    title: LocalizedText;
    workshopDescription: LocalizedText;
    evaluationDescription: LocalizedText;
    meanInterpretation: MeanInterpretationRow[];
    statisticalSummary: LocalizedText;
  };
}

export interface BlockDiagramNode {
  id: string;
  layer: 'user' | 'edge' | 'network' | 'cloud' | 'admin';
  title: LocalizedText;
  subtitle: LocalizedText;
  role: LocalizedText;
  connectsTo: { targetId: string; signal: LocalizedText }[];
}

export interface BlockDiagramData {
  sectionNo: string;
  title: LocalizedText;
  description: LocalizedText;
  figureKey: string;
  figureNo: LocalizedText;
  caption: LocalizedText;
  nodes: BlockDiagramNode[];
}

export interface GpioPinMapping {
  component: LocalizedText;
  componentPin: string;
  espPin: string;
  protocolOrRole: LocalizedText;
  voltage: string;
  group: 'display' | 'keypad' | 'sensor' | 'actuator' | 'audio' | 'wireless';
}

export interface AudioCommandItem {
  commandId: number;
  filename: string;
  label: LocalizedText;
  triggerEvent: LocalizedText;
}

export interface SchematicsData {
  sectionNo: string;
  title: LocalizedText;
  intro: LocalizedText;
  mainBoard: {
    title: LocalizedText;
    boardModel: string;
    powerSpec: LocalizedText;
    figureKey: string;
    figureNo: LocalizedText;
    caption: LocalizedText;
    subsystemDescriptions: {
      sectionNo: string;
      name: LocalizedText;
      detail: LocalizedText;
    }[];
    pinout: GpioPinMapping[];
    workflowSteps: LocalizedText[];
  };
  audioBoard: {
    title: LocalizedText;
    boardModel: string;
    powerSpec: LocalizedText;
    storage: string;
    figureKey: string;
    figureNo: LocalizedText;
    caption: LocalizedText;
    subsystemDescriptions: {
      sectionNo: string;
      name: LocalizedText;
      detail: LocalizedText;
    }[];
    pinout: GpioPinMapping[];
    audioCommands: AudioCommandItem[];
  };
}

export interface DesignScreenItem {
  id: string;
  sectionNo: string;
  category: 'hard-copy' | 'soft-copy-lcd' | 'soft-copy-line' | 'soft-copy-admin' | 'input-hardware' | 'input-admin' | 'input-line';
  figureKey: string;
  figureNo: LocalizedText;
  title: LocalizedText;
  caption: LocalizedText;
  description: LocalizedText;
}

export interface OutputDesignsData {
  sectionNo: string;
  title: LocalizedText;
  hardCopyIntro: LocalizedText;
  softCopyIntro: LocalizedText;
  items: DesignScreenItem[];
}

export interface InputDataSpec {
  sectionNo: string;
  title: LocalizedText;
  dataType: LocalizedText;
  description: LocalizedText;
}

export interface InputDesignsData {
  sectionNo: string;
  title: LocalizedText;
  dataDesignTitle: LocalizedText;
  dataSpecs: InputDataSpec[];
  screenDesignTitle: LocalizedText;
  screens: DesignScreenItem[];
}

export interface DevToolSpec {
  id: string;
  sectionNo: string;
  category: string;
  name: string;
  detail: LocalizedText;
}

export interface DevEnvironmentData {
  hardwareSectionNo: string;
  hardwareTitle: LocalizedText;
  hardwareItems: DevToolSpec[];
  softwareSectionNo: string;
  softwareTitle: LocalizedText;
  softwareItems: DevToolSpec[];
}

export const chapter3Intro = {
  chapterNo: {
    th: 'บทที่ 3',
    en: 'Chapter 3',
    jp: '第3章',
  },
  title: {
    th: 'วิธีการดำเนินการ',
    en: 'Methodology & System Design',
    jp: '実施方法およびシステム設計',
  },
  lead: {
    th: 'การจัดทำโครงงานเรื่อง การพัฒนาระบบตู้รับขวดอัจฉริยะ เพื่อส่งเสริมการคัดแยกขยะ สำหรับชุมชนบางเคียนซอย 9 ตำบลบางกระสั้น อำเภอบางปะอิน จังหวัดพระนครศรีอยุธยา คณะผู้จัดทำได้กำหนดวิธีการดำเนินการศึกษาอย่างเป็นระบบ ตั้งแต่การลงพื้นที่วิเคราะห์ชุมชน การออกแบบวงจรอิเล็กทรอนิกส์และแผนภาพ UML ตลอดจนการออกแบบส่วนติดต่อผู้ใช้งานและฐานข้อมูล',
    en: 'For the project "Development of a Smart Eco-Bottle Bin System to Promote Waste Sorting in Bang Khian Soi 9 Community, Bang Krasan Subdistrict, Bang Pa-in District, Phra Nakhon Si Ayutthaya," the team established a structured methodology covering field research, community analysis, electronic schematics, UML modeling, UI/UX design, and database architecture.',
    jp: 'アユタヤ県バーンパイン郡バーンクラサン地区バーンキアン・ソイ9地域における「ごみ分別を促進するスマート・エコボトル回収機システムの開発」プロジェクトでは、現地調査・地域分析、電子回路設計、UMLモデリング、UI/UX設計、データベース設計に至る体系的な実施手順を策定しました。',
  },
};

export const populationSample: PopulationSampleData = {
  sectionNo: '3.1',
  title: {
    th: 'ประชากรและกลุ่มตัวอย่าง',
    en: 'Population and Sample Group',
    jp: '母集団およびサンプル群',
  },
  intro: {
    th: 'การศึกษาครั้งนี้มุ่งเน้นผู้มีส่วนได้ส่วนเสียในพื้นที่จริงของชุมชนบางเคียนซอย 9 เพื่อให้ได้ข้อมูลเชิงลึกและผลการประเมินที่สะท้อนบริบทการใช้งานจริง',
    en: 'This study targets real stakeholders in the Bang Khian Soi 9 community so that field insights and system evaluations accurately reflect real-world usage.',
    jp: '本研究は、バーンキアン・ソイ9地域の実際の関係者を対象とし、現場の課題と実運用に即した評価結果を得ることを目的としています。',
  },
  population: {
    th: 'ประชาชนที่อาศัยอยู่ในชุมชนบางเคียนซอย 9 ตำบลบางกระสั้น อำเภอบางปะอิน จังหวัดพระนครศรีอยุธยา รวมไปถึงกลุ่มร้านค้าหรือผู้ประกอบการภายในชุมชน',
    en: 'Residents living in Bang Khian Soi 9 Community, Bang Krasan Subdistrict, Bang Pa-in District, Phra Nakhon Si Ayutthaya, together with local shops and business operators within the community.',
    jp: 'アユタヤ県バーンパイン郡バーンクラサン地区バーンキアン・ソイ9地域の住民、および地域内の商店・事業者。',
  },
  samplingMethod: {
    name: {
      th: 'การเลือกกลุ่มตัวอย่างแบบเจาะจง (Purposive Sampling)',
      en: 'Purposive Sampling',
      jp: '有意抽出法（Purposive Sampling）',
    },
    description: {
      th: 'ผู้วิจัยกำหนดคุณสมบัติในการเลือกกลุ่มตัวอย่างเพื่อให้ได้ผู้เข้าร่วมที่เหมาะสมและสอดคล้องกับวัตถุประสงค์ของการวิจัย ได้แก่ ประชาชนในชุมชนที่ใช้สมาร์ตโฟนและ LINE และร้านค้าที่จำหน่ายเครื่องดื่มบรรจุขวดและยินดีเข้าร่วมโครงการ',
      en: 'Participants were intentionally selected based on criteria aligned with the research objectives: community residents who use smartphones and LINE, and local shops selling bottled beverages willing to serve as coupon redemption partners.',
      jp: '研究目的に合致する参加者を選定するため、スマートフォンとLINEを利用している地域住民、およびペットボトル飲料を販売しクーポン引き換え提携に同意した地元商店を対象条件として抽出しました。',
    },
  },
  totalSample: 33,
  groups: [
    {
      id: 'residents',
      label: {
        th: 'ประชาชนผู้ใช้งานตู้รับขวดอัจฉริยะ',
        en: 'Community Smart Bin Users',
        jp: 'スマート回収機利用住民',
      },
      count: 30,
      unit: { th: 'คน', en: 'residents', jp: '名' },
      description: {
        th: 'ตัวแทนประชาชนในชุมชนบางเคียนซอย 9 ที่มีสมาร์ตโฟนและใช้งานแอปพลิเคชัน LINE',
        en: 'Representative residents in Bang Khian Soi 9 using smartphones and LINE.',
        jp: 'スマートフォンおよびLINEを利用するバーンキアン・ソイ9地域の住民代表。',
      },
    },
    {
      id: 'partner-shops',
      label: {
        th: 'ตัวแทนร้านค้าพันธมิตร',
        en: 'Partner Shop Representatives',
        jp: '提携店舗代表',
      },
      count: 3,
      unit: { th: 'ร้าน', en: 'shops', jp: '店舗' },
      description: {
        th: 'ร้านค้าและผู้ประกอบการในชุมชนบางเคียนซอย 9 ที่ร่วมรับแลกคูปองส่วนลดผ่าน LINE OA โหมดร้านค้า',
        en: 'Local shops in Bang Khian Soi 9 participating in QR discount coupon verification via LINE OA Shop Mode.',
        jp: 'LINE OA店舗モードでQR割引クーポンの検証・引き換えに対応する地域内提携店舗。',
      },
    },
  ],
};

export const researchInstruments: ResearchInstrumentsData = {
  sectionNo: '3.2',
  title: {
    th: 'เครื่องมือในการวิจัยและการตรวจสอบคุณภาพเครื่องมือ',
    en: 'Research Instruments & Quality Verification',
    jp: '研究ツールおよびツール品質検証',
  },
  intro: {
    th: 'เครื่องมือที่ใช้ในการวิจัยได้รับการออกแบบให้สอดคล้องกับขอบเขตของโครงงาน และผ่านการตรวจสอบความเที่ยงตรงเชิงเนื้อหาโดยผู้เชี่ยวชาญ',
    en: 'All research instruments were designed in alignment with the project scope and validated for content validity by domain experts.',
    jp: '本研究のツールはプロジェクトの範囲に沿って設計され、専門家による内容的妥当性の検証を経て使用されました。',
  },
  items: [
    {
      id: 'community-tools',
      number: '3.2.1',
      title: {
        th: 'เครื่องมือวิเคราะห์ชุมชน',
        en: 'Community Analysis Tools (6 Tools)',
        jp: '地域分析ツール（6種）',
      },
      description: {
        th: 'ใช้สำหรับลงพื้นที่สำรวจและวิเคราะห์บริบทของชุมชนบางเคียนซอย 9 ประกอบด้วย แผนที่เดินดิน ประวัติศาสตร์ชุมชน โครงสร้างองค์กรชุมชน ระบบสุขภาพชุมชน ปฏิทินชุมชน และแผนภูมิก้างปลา',
        en: 'Used during field surveys to analyze Bang Khian Soi 9: Walking Map, Community History, Organization Structure, Community Health System, Community Calendar, and Fishbone Diagram.',
        jp: 'バーンキアン・ソイ9地域の文脈を調査・分析するために用いた6つのツール：地域踏査マップ、地域史、地域組織図、地域保健システム、地域活動カレンダー、特性要因図（フィッシュボーン図）。',
      },
    },
    {
      id: 'innovation-system',
      number: '3.2.2',
      title: {
        th: 'นวัตกรรมและระบบงานที่พัฒนา',
        en: 'Developed Innovation & System',
        jp: '開発したイノベーション・システム',
      },
      description: {
        th: 'ระบบตู้รับขวดอัจฉริยะ (Eco-Bottle) พร้อมระบบบันทึกข้อมูลของผู้รับบริการผ่านแอปพลิเคชัน LINE OA และฐานข้อมูล Google Sheets',
        en: 'The Smart Eco-Bottle Bin hardware integrated with user tracking via LINE Official Account (LINE OA) and Google Sheets cloud database.',
        jp: 'スマート・エコボトル回収機（Eco-Bottle）と、LINE OAおよびGoogle Sheetsデータベースによる利用者記録システム。',
      },
    },
    {
      id: 'interview-public',
      number: '3.2.3',
      title: {
        th: 'แบบสัมภาษณ์ (สำหรับบุคคลทั่วไป)',
        en: 'In-depth Interview Form (General Public)',
        jp: 'インタビュー調査票（一般住民向け）',
      },
      description: {
        th: 'ใช้สอบถามรายละเอียดเจาะลึกกับประชาชนทั่วไปในชุมชนบางเคียนซอย 9 เพื่อสอบถามสภาพปัญหาขยะ การบริหารจัดการขยะในชุมชน และแนวทางการใช้เทคโนโลยีตู้รับขวดอัจฉริยะเข้ามาช่วยแก้ปัญหา',
        en: 'In-depth interviews with general residents in Bang Khian Soi 9 covering waste problems, current management practices, and expectations for smart bottle bin technology.',
        jp: 'バーンキアン・ソイ9地域の一般住民に対し、ごみ問題の現状、地域の管理体制、スマート回収機導入による解決の方向性を深掘り調査するための設問票。',
      },
    },
    {
      id: 'interview-shop',
      number: '3.2.4',
      title: {
        th: 'แบบสัมภาษณ์ (สำหรับร้านค้า/ผู้ประกอบการ)',
        en: 'In-depth Interview Form (Partner Shops)',
        jp: 'インタビュー調査票（商店・事業者向け）',
      },
      description: {
        th: 'ใช้สอบถามรายละเอียดเจาะลึกกับร้านค้าในชุมชน เพื่อศึกษาสภาพปัญหาและการจัดการขยะขวดพลาสติกของร้านค้า รวมถึงความร่วมมือในการเป็นจุดแลกของรางวัลผ่านระบบ LINE OA',
        en: 'In-depth interviews with local shops examining bottle waste handling and readiness to partner as reward redemption points via LINE OA.',
        jp: '地元商店のペットボトルごみ管理の課題と、LINE OAを通じた特典引き換え拠点としての協力意向を調査する設問票。',
      },
    },
    {
      id: 'satisfaction-form',
      number: '3.2.5',
      title: {
        th: 'แบบประเมินความพึงพอใจ',
        en: 'User Satisfaction Evaluation Form',
        jp: '利用者満足度評価票',
      },
      description: {
        th: 'วัดความพึงพอใจของระบบที่พัฒนาขึ้นโดยผู้ใช้งานจริง เพื่อประเมินประสิทธิภาพการทำงาน การออกแบบ และประโยชน์ที่ได้รับของระบบตู้รับขวดอัจฉริยะ',
        en: 'Measures real-user satisfaction across operational performance, design & usability, and perceived benefits of the Smart Eco-Bottle Bin system.',
        jp: '実利用者による動作性能、デザインと使いやすさ、および得られる効果の3側面から満足度を測定する評価票。',
      },
    },
  ],
  interviewDesign: {
    sectionNo: '3.2.5.1',
    title: {
      th: 'การสร้างและการตรวจสอบคุณภาพแบบสัมภาษณ์',
      en: 'Interview Form Construction & IOC Validation',
      jp: 'インタビュー調査票の作成とIOC妥当性検証',
    },
    format: {
      th: 'แบบสัมภาษณ์เชิงลึกคำถามปลายเปิด (Open-end Form ตามแนวคิดของ ชาย โพธิสิตา, 2554) เพื่อให้ผู้ถูกสัมภาษณ์แสดงความคิดเห็นได้อย่างอิสระ ไม่จำกัดคำตอบ',
      en: 'Open-ended in-depth interview format (Chai Podhisita, 2011), allowing respondents to express detailed, unrestricted perspectives.',
      jp: '自由記述・自由回答形式の深掘りインタビュー（Chai Podhisita, 2011）を採用し、回答者が制約なく意見を述べられる構成としています。',
    },
    sets: [
      {
        id: 'set-1',
        name: {
          th: 'ชุดที่ 1: แบบสัมภาษณ์สำหรับบุคคลทั่วไป',
          en: 'Set 1: General Public Interview',
          jp: '第1セット：一般住民向けインタビュー',
        },
        partsCount: 5,
        target: {
          th: 'แบ่งทั้งหมด 5 ตอน สำหรับประชาชนในชุมชนบางเคียนซอย 9',
          en: 'Divided into 5 sections for Bang Khian Soi 9 residents.',
          jp: 'バーンキアン・ソイ9地域住民向けの全5部構成。',
        },
      },
      {
        id: 'set-2',
        name: {
          th: 'ชุดที่ 2: แบบสัมภาษณ์สำหรับร้านค้าและผู้ประกอบการ',
          en: 'Set 2: Shop & Entrepreneur Interview',
          jp: '第2セット：商店・事業者向けインタビュー',
        },
        partsCount: 4,
        target: {
          th: 'แบ่งทั้งหมด 4 ตอน สำหรับร้านค้าพันธมิตรในชุมชน',
          en: 'Divided into 4 sections for local shop operators.',
          jp: '地域内商店・事業者向けの全4部構成。',
        },
      },
    ],
    expertsCount: 3,
    iocRange: '0.50 – 1.00',
    developmentSteps: [
      {
        th: 'ศึกษาทฤษฎี หลักการสัมภาษณ์ และกำหนดประเด็นสภาพปัญหาขยะและการจัดการขยะในชุมชนเพื่อร่างคำถามปลายเปิดทั้ง 2 ชุด',
        en: 'Study interview theory and define community waste issues to draft both sets of open-ended questions.',
        jp: 'インタビュー理論と地域のごみ課題を調査し、2セットの自由回答設問を起草。',
      },
      {
        th: 'เสนออาจารย์ที่ปรึกษาตรวจสอบโครงสร้าง เนื้อหา และภาษา จากนั้นเสนอผู้เชี่ยวชาญจำนวน 3 ท่าน ตรวจสอบความตรงเชิงเนื้อหา (Content Validity) ด้วยค่าดัชนีความสอดคล้อง (IOC) ได้ค่าระหว่าง 0.50 – 1.00 ทุกข้อ',
        en: 'Review structure and language with the advisor, then submit to 3 experts for Content Validity (IOC), achieving 0.50 – 1.00 across all items.',
        jp: '指導教員による構成・内容・表現の確認後、専門家3名による内容的妥当性（IOC）検証を実施し、全項目で0.50〜1.00を達成。',
      },
      {
        th: 'ปรับปรุงและจัดพิมพ์แบบสัมภาษณ์ฉบับสมบูรณ์สำหรับใช้เก็บรวบรวมข้อมูล',
        en: 'Revise and print the finalized interview instruments for data collection.',
        jp: '修正・最終化した完全版インタビュー票を作成・印刷。',
      },
      {
        th: 'นำแบบสัมภาษณ์ฉบับสมบูรณ์ไปใช้สัมภาษณ์กลุ่มตัวอย่างลงพื้นที่จริงภาคสนาม',
        en: 'Conduct field interviews with the target sample group in the community.',
        jp: '現地フィールドにて対象サンプル群への実地インタビューを実施。',
      },
    ],
    flowchartFigureKey: 'fig-3-1',
    flowchartFigureNo: {
      th: 'รูปที่ 3.1',
      en: 'Figure 3.1',
      jp: '図 3.1',
    },
    flowchartCaption: {
      th: 'ผังงานของแบบสัมภาษณ์',
      en: 'Interview Form Development Flowchart',
      jp: 'インタビュー調査票作成フローチャート',
    },
    flowchartSteps: [
      { step: 1, type: 'start', label: { th: '1. เริ่มต้น', en: '1. Start', jp: '1. 開始' } },
      { step: 2, type: 'process', label: { th: '2. ศึกษาทฤษฎีและเอกสารที่เกี่ยวข้อง', en: '2. Study related theories & documents', jp: '2. 関連理論・文献の調査' } },
      { step: 3, type: 'process', label: { th: '3. กำหนดวัตถุประสงค์และโครงสร้างแบบสัมภาษณ์', en: '3. Define objectives & interview structure', jp: '3. 目的と調査票構成の設定' } },
      { step: 4, type: 'process', label: { th: '4. ร่างข้อคำถามแบบสัมภาษณ์', en: '4. Draft interview questions', jp: '4. 設問項目の起草' } },
      { step: 5, type: 'process', label: { th: '5. นำเสนอผู้เชี่ยวชาญเพื่อตรวจสอบความเที่ยงตรง (IOC)', en: '5. Submit to 3 experts for IOC validation', jp: '5. 専門家による妥当性検証（IOC）' } },
      {
        step: 6,
        type: 'decision',
        label: { th: '6. ผ่านการประเมินหรือไม่?', en: '6. Passed evaluation?', jp: '6. 評価基準を通過したか？' },
        branchNo: { th: 'ไม่ผ่าน / ต้องแก้ไข → กลับไปขั้นตอนที่ 4', en: 'Failed / Needs revision → Return to Step 4', jp: '不合格・要修正 → ステップ4へ戻る' },
        branchYes: { th: 'ผ่าน → ดำเนินการขั้นตอนที่ 7', en: 'Passed → Proceed to Step 7', jp: '合格 → ステップ7へ進む' },
      },
      { step: 7, type: 'process', label: { th: '7. ทดลองใช้แบบสัมภาษณ์ (Try-out)', en: '7. Pilot test interview form (Try-out)', jp: '7. 調査票の試行（トライアウト）' } },
      { step: 8, type: 'process', label: { th: '8. ปรับปรุงและจัดทำแบบสัมภาษณ์ฉบับสมบูรณ์', en: '8. Refine and finalize interview form', jp: '8. 改善および最終版の完成' } },
      { step: 9, type: 'end', label: { th: '9. สิ้นสุด', en: '9. End', jp: '9. 終了' } },
    ],
  },
  satisfactionScale: {
    sectionNo: '3.2.5.2',
    title: {
      th: 'การสร้างแบบประเมินความพึงพอใจ (Likert Scale 5 ระดับ)',
      en: 'Satisfaction Evaluation Form (5-Point Likert Scale)',
      jp: '満足度評価票の作成（5段階リッカート尺度）',
    },
    reference: {
      th: 'ประยุกต์ใช้มาตราส่วนประเมินค่า 5 ระดับตามแนวคิดของลิเคิร์ท (Likert, 1932) ตรวจสอบความตรงเชิงเนื้อหาโดยผู้เชี่ยวชาญ 3 ท่าน ได้ค่า IOC อยู่ระหว่าง 0.50 – 1.00 ทุกข้อ',
      en: 'Built on the 5-level rating scale (Likert, 1932) and verified for Content Validity (IOC) by 3 experts, achieving 0.50 – 1.00 on every question.',
      jp: 'リッカート（Likert, 1932）の5段階評価尺度を採用し、専門家3名による内容的妥当性（IOC）検証で全項目0.50〜1.00を達成しました。',
    },
    tableNo: { th: 'ตารางที่ 3.1', en: 'Table 3.1', jp: '表 3.1' },
    tableTitle: { th: 'ตารางการประเมินคะแนน', en: 'Satisfaction Scoring Matrix', jp: '満足度スコア評価表' },
    expertsCount: 3,
    iocRange: '0.50 – 1.00',
    levels: [
      { score: 5, label: { th: 'ความพึงพอใจมากที่สุด', en: 'Highest Satisfaction', jp: '非常に満足' } },
      { score: 4, label: { th: 'ความพึงพอใจมาก', en: 'High Satisfaction', jp: '満足' } },
      { score: 3, label: { th: 'ความพึงพอใจปานกลาง', en: 'Moderate Satisfaction', jp: '普通' } },
      { score: 2, label: { th: 'ความพึงพอใจน้อย', en: 'Low Satisfaction', jp: 'やや不満' } },
      { score: 1, label: { th: 'ความพึงพอใจน้อยที่สุด', en: 'Lowest Satisfaction', jp: '非常に不満' } },
    ],
    criteria: [
      {
        no: 1,
        aspect: {
          th: 'ประเมินด้านประสิทธิภาพการทำงานของระบบ',
          en: 'System Operational Performance',
          jp: 'システムの動作性能評価',
        },
        description: {
          th: 'ความแม่นยำในการนับขวด ความเสถียรในการเชื่อมต่อฐานข้อมูล ความรวดเร็วในการอัปเดตคะแนนและการแจ้งเตือน',
          en: 'Bottle counting accuracy, cloud database stability, real-time point updates, and notification responsiveness.',
          jp: 'ボトル計測の正確性、データベース接続の安定性、ポイント更新および通知の迅速性。',
        },
      },
      {
        no: 2,
        aspect: {
          th: 'ประเมินด้านการออกแบบและการใช้งาน',
          en: 'Design and Usability',
          jp: 'デザインと使いやすさ評価',
        },
        description: {
          th: 'ความสะดวกในการใช้งานแป้นกด หน้าจอ LCD เมนู LINE OA และความสวยงามน่าใช้งานของตัวตู้',
          en: 'Ease of using the keypad, TFT LCD feedback, LINE OA Rich Menu, and physical ergonomics of the bin.',
          jp: 'キーパッド・LCD画面・LINE OAリッチメニューの操作容易性、および回収機本体の親しみやすい外観設計。',
        },
      },
      {
        no: 3,
        aspect: {
          th: 'ประเมินด้านประโยชน์ที่ได้รับ',
          en: 'Perceived Benefits',
          jp: '得られるメリット・効果評価',
        },
        description: {
          th: 'แรงจูงใจในการคัดแยกขยะ ประโยชน์จากคูปองส่วนลดในร้านค้าชุมชน และการลดปัญหาขยะพลาสติกตกค้าง',
          en: 'Motivation for waste sorting, economic value of local shop coupons, and reduction of residual plastic waste.',
          jp: 'ごみ分別の動機付け、地元商店での割引クーポンによる経済的価値、およびプラスチックごみ削減効果。',
        },
      },
    ],
  },
};

export const dataCollectionPhases: DataCollectionPhasesData = {
  sectionNo: '3.3',
  title: {
    th: 'การเก็บรวบรวมข้อมูลและการดำเนินงาน 3 ระยะ',
    en: '3-Phase Data Collection & Implementation',
    jp: '3段階のデータ収集および実施プロセス',
  },
  intro: {
    th: 'คณะผู้จัดทำแบ่งขั้นตอนการเก็บรวบรวมข้อมูลและการพัฒนานวัตกรรมออกเป็น 3 ระยะอย่างต่อเนื่อง ตั้งแต่การลงพื้นที่ศึกษาบริบทชุมชน การพัฒนาระบบ ไปจนถึงการถ่ายทอดความรู้และประเมินผล',
    en: 'Data collection and implementation were organized into three sequential phases: Community Field Study, Innovation & System Development, and Knowledge Transfer & Evaluation.',
    jp: 'データ収集とシステム開発は、現地調査・システム開発・地域への技術移転および評価の3フェーズに分けて段階的に実施しました。',
  },
  phase1: {
    sectionNo: '3.3.1',
    title: {
      th: 'ระยะที่ 1 การลงพื้นที่สำรวจและวิเคราะห์ชุมชน',
      en: 'Phase 1: Field Survey & Community Context Analysis',
      jp: '第1フェーズ：現地調査および地域文脈分析',
    },
    summary: {
      th: 'ลงพื้นที่ชุมชนบางเคียนซอย 9 เพื่อศึกษาสภาพแวดล้อม ประวัติศาสตร์ สายการบริหาร ระบบสุขภาพ กิจกรรมประจำปี และรากเหง้าของปัญหาขยะขวดพลาสติกด้วยเครื่องมือวิเคราะห์ชุมชน 6 ชนิด',
      en: 'Field immersion in Bang Khian Soi 9 applying 6 community analysis tools to understand geography, history, leadership, health risks, annual rhythms, and root causes of plastic bottle waste.',
      jp: 'バーンキアン・ソイ9地域での実地踏査により、6つの地域分析ツールを用いて地理・歴史・組織・保健・年間行事・プラスチックごみ問題の根本原因を明らかにしました。',
    },
    communityTools: [
      {
        id: 'walking-map',
        no: 1,
        figureKey: 'fig-3-2',
        figureNo: { th: 'รูปที่ 3.2', en: 'Figure 3.2', jp: '図 3.2' },
        title: {
          th: 'แผนที่เดินดินชุมชนบางเคียนซอย 9',
          en: 'Bang Khian Soi 9 Community Walking Map',
          jp: 'バーンキアン・ソイ9地域 踏査マップ',
        },
        caption: {
          th: 'แผนที่เดินดินชุมชนบางเคียนซอย 9',
          en: 'Walking Map of Bang Khian Soi 9 Community',
          jp: 'バーンキアン・ソイ9地域の踏査マップ',
        },
        purpose: {
          th: 'ใช้สำหรับวิเคราะห์สภาพพื้นที่และกำหนดจุดติดตั้งตู้รับขวดอัจฉริยะให้เหมาะสมกับสภาพแวดล้อมและเส้นทางสัญจรของชุมชน',
          en: 'Used to analyze spatial layout and select the most accessible, high-impact installation point for the Smart Eco-Bottle Bin.',
          jp: '地域の空間構成を分析し、住民の動線と環境に適したスマート回収機の最適設置場所を選定するために作成しました。',
        },
        keyFindings: [
          {
            th: 'ระบุสถานที่สำคัญรอบชุมชน ได้แก่ วัดบางเคียน โรงเรียนวัดบางเคียนวิเชียรฉาย สนามกีฬาวัดบางเคียน องค์การบริหารส่วนตำบลบางกระสั้น รพ.สต.บางกระสั้น บ้านผู้ใหญ่บ้านหมู่ 9 ตลาดนัดชุมชน และแม่น้ำเจ้าพระยา',
            en: 'Mapped key landmarks: Wat Bang Khian, Wat Bang Khian Wichianchai School, sports field, Bang Krasan SAO, Subdistrict Health Promoting Hospital, Moo 9 headman house, community market, and Chao Phraya River.',
            jp: '主要拠点を特定：ワット・バーンキアン、ワット・バーンキアン・ウィチアンチャイ学校、運動場、バーンクラサン自治体事務所、地域保健所、第9村長宅、地域市場、チャオプラヤー川。',
          },
          {
            th: 'ชี้พิกัดหอพักรอบนิคมอุตสาหกรรมซึ่งเป็นแหล่งสะสมขวดน้ำพลาสติกหนาแน่น และจุดทิ้งขยะรวมที่เป็นจุดเสี่ยงขยะพลาสติกตกค้าง',
            en: 'Pinpointed worker dormitories as primary plastic bottle accumulation hotspots and shared dump points as plastic waste risk zones.',
            jp: '工業団地周辺のアパート群がペットボトルごみの高密度発生源であること、および共同ごみ集積場が滞留リスク地点であることを特定。',
          },
          {
            th: 'กำหนดพิกัดติดตั้งตู้รับขวดอัจฉริยะในจุดยุทธศาสตร์ใกล้ร้านขายของชำและเส้นทางหลักที่ชุมชนสัญจรผ่านทุกวัน',
            en: 'Identified strategic Smart Bin placement near local grocery stores along the main daily commuter path.',
            jp: '住民が日常的に通行する主要道路沿いの商店付近を戦略的設置ポイントとして決定。',
          },
        ],
        extraStructured: {
          kind: 'map',
          landmarks: [
            { th: 'วัดบางเคียน และโรงเรียนวัดบางเคียนวิเชียรฉาย', en: 'Wat Bang Khian & Wichianchai School', jp: 'ワット・バーンキアンおよび付属学校' },
            { th: 'องค์การบริหารส่วนตำบลบางกระสั้น และ รพ.สต.บางกระสั้น', en: 'Bang Krasan SAO & Health Promoting Hospital', jp: 'バーンクラサン自治体事務所・地域保健所' },
            { th: 'ร้านขายของชำและตลาดนัดชุมชน (เครือข่ายร้านค้าพันธมิตร)', en: 'Local Grocery Stores & Market (Partner Shop Network)', jp: '地元食料品店・地域市場（提携店舗ネットワーク）' },
            { th: 'โรงงานอุตสาหกรรม ช.การช่าง และแนวแม่น้ำเจ้าพระยา', en: 'CH. Karnchang Plant & Chao Phraya Riverfront', jp: '工業施設およびチャオプラヤー川沿い' },
          ],
          riskZones: [
            { th: 'กลุ่มหอพักในซอย 9 (แหล่งสะสมขวดน้ำดื่มหนาแน่น)', en: 'Soi 9 Dormitory Clusters (High PET Bottle Accumulation)', jp: 'ソイ9内のアパート群（ペットボトル密集発生源）' },
            { th: 'จุดทิ้งขยะรวมริมทาง (จุดเสี่ยงขยะพลาสติกปะปนและน้ำขัง)', en: 'Roadside Shared Bins (Mixed Plastic & Stagnant Water Risk)', jp: '道路沿いの共同ごみ置き場（分別不備・滞留リスク）' },
          ],
        },
      },
      {
        id: 'community-history',
        no: 2,
        figureKey: 'fig-3-3',
        figureNo: { th: 'รูปที่ 3.3', en: 'Figure 3.3', jp: '図 3.3' },
        title: {
          th: 'ประวัติศาสตร์ชุมชนบางเคียน',
          en: 'Bang Khian Community History Timeline',
          jp: 'バーンキアン地域の歴史年表',
        },
        caption: {
          th: 'ประวัติศาสตร์ชุมชนบางเคียน',
          en: 'Historical Timeline of Bang Khian Community',
          jp: 'バーンキアン地域の歴史的変遷',
        },
        purpose: {
          th: 'ศึกษาการเปลี่ยนแปลงของวิถีชีวิตชุมชนและจุดเริ่มต้นของปัญหาขยะขวดพลาสติกจำนวนมาก',
          en: 'Traces socio-economic transformations and identifies the historical turning point of surging plastic bottle waste.',
          jp: '地域の生活様式の変化と、ペットボトルごみが急増した歴史的転換点を解明しました。',
        },
        keyFindings: [
          {
            th: 'ชุมชนบางเคียนเริ่มประสบปัญหาขยะขวดพลาสติกจำนวนมากตั้งแต่ปี พ.ศ. 2532 ซึ่งเป็นยุคกำเนิดนิคมอุตสาหกรรมบางปะอิน ทำให้มีประชากรแฝงและแรงงานต่างถิ่นย้ายเข้ามาอาศัยเพิ่มขึ้นอย่างรวดเร็ว',
            en: 'Plastic bottle waste surged starting in B.E. 2532 (1989) with the establishment of Bang Pa-in Industrial Estate and the rapid influx of migrant workers.',
            jp: '仏暦2532年（1989年）のバーンパイン工業団地開設に伴い、外部からの労働者や転入住民が急増したことがペットボトルごみ問題の起点となっています。',
          },
          {
            th: 'ปัจจุบันเป็นยุคชุมชนวิถีใหม่ (พ.ศ. 2560–ปัจจุบัน) ที่มุ่งส่งเสริมผลิตภัณฑ์ OTOP และปรับตัวอยู่ร่วมกับภาคอุตสาหกรรมควบคู่การจัดการสิ่งแวดล้อมอย่างยั่งยืน',
            en: 'Today (2017–Present), Bang Khian is a New-Normal community balancing OTOP local enterprise, industrial coexistence, and sustainable environmental management.',
            jp: '現在（2017年〜現在）は、OTOP地域産品の振興と工業地帯との共生を図りつつ、持続可能な環境管理へ移行する新常態時代にあります。',
          },
        ],
        extraStructured: {
          kind: 'timeline',
          eras: [
            {
              year: { th: 'พ.ศ. 24XX', en: '1850s–1920s (24XX)', jp: '仏暦24XX年代' },
              title: { th: 'ยุคบุกเบิกตั้งถิ่นฐาน', en: 'Pioneer Settlement Era', jp: '開拓・定住期' },
              detail: {
                th: 'ชาวบ้านเริ่มตั้งถิ่นฐานริมแม่น้ำเจ้าพระยา ประกอบอาชีพทำนาและประมง สันนิษฐานว่าเก่าแก่ถึงสมัยกรุงธนบุรี',
                en: 'Early settlers established homes along the Chao Phraya River practicing rice farming and fishing.',
                jp: 'チャオプラヤー川沿いに定住し、稲作と漁業を中心とした強固な地域共同体を形成。',
              },
            },
            {
              year: { th: 'พ.ศ. 2476', en: '1933 (B.E. 2476)', jp: '1933年（仏暦2476年）' },
              title: { th: 'ก่อตั้งโรงเรียนวัดบางเคียน', en: 'Wat Bang Khian School Founded', jp: 'ワット・バーンキアン学校設立' },
              detail: {
                th: 'เริ่มเปิดการเรียนการสอนครั้งแรก (15 พ.ค.) โดยใช้วัดบางเคียนวิเชียรฉายเป็นสถานที่เรียน',
                en: 'First classes opened on May 15 at Wat Bang Khian Wichianchai, anchoring community education.',
                jp: '5月15日にワット・バーンキアン・ウィチアンチャイで初開校し、地域教育の礎を確立。',
              },
            },
            {
              year: { th: 'พ.ศ. 2529', en: '1986 (B.E. 2529)', jp: '1986年（仏暦2529年）' },
              title: { th: 'พัฒนาอาคารเรียนและถนน', en: 'School & Road Infrastructure', jp: '校舎・道路インフラ整備' },
              detail: {
                th: 'ได้รับงบประมาณสร้างอาคารเรียนหลังใหม่ และมีรถโรงเรียนโดยข้ามสะพานไปยังบางปะอิน',
                en: 'New school building funded and transit connectivity expanded across the bridge to Bang Pa-in.',
                jp: '新校舎建設とバーンパイン方面への橋梁・通学交通網が整備される。',
              },
            },
            {
              year: { th: 'พ.ศ. 2532', en: '1989 (B.E. 2532)', jp: '1989年（仏暦2532年）' },
              title: { th: 'กำเนิดนิคมอุตสาหกรรมบางปะอิน (จุดเริ่มต้นปัญหาขยะขวด)', en: 'Bang Pa-in Industrial Estate — Origin of Bottle Surge', jp: 'バーンパイン工業団地開設（ボトルごみ急増の起点）' },
              detail: {
                th: 'จุดเปลี่ยนวิถีชีวิตจากเกษตรกรรมสู่อุตสาหกรรม มีการจ้างงานและคนต่างถิ่นย้ายเข้ามาอาศัยในตำบลบางกระสั้นมากขึ้น เกิดขยะขวดพลาสติกสะสมจำนวนมาก',
                en: 'Shift from agriculture to industry brought rapid population influx, dormitory growth, and massive single-use plastic bottle accumulation.',
                jp: '農業から工業へ生活様式が転換し、転入者・アパート増加によりペットボトルごみが急増。',
              },
              isTurningPoint: true,
            },
            {
              year: { th: 'พ.ศ. 2554', en: '2011 (B.E. 2554)', jp: '2011年（仏暦2554年）' },
              title: { th: 'มหาอุทกภัยน้ำท่วมใหญ่', en: 'Great 2011 Flood', jp: '2011年大洪水' },
              detail: {
                th: 'น้ำท่วมหนักที่สุดในประวัติศาสตร์ นิคมฯ บางปะอินและบ้านเรือนเสียหายหนัก ชุมชนร่วมมือกันฟื้นฟูหลังน้ำลด',
                en: 'Historic flood severely impacted Bang Pa-in Industrial Estate and local homes, strengthening community resilience.',
                jp: '工業団地と住宅が甚大な被害を受け、住民協働による復興活動が地域の結束を深めた。',
              },
            },
            {
              year: { th: 'พ.ศ. 2560–ปัจจุบัน', en: '2017–Present', jp: '2017年〜現在' },
              title: { th: 'ยุคชุมชนวิถีใหม่', en: 'New-Normal Sustainable Era', jp: '新常態・持続可能コミュニティ期' },
              detail: {
                th: 'ส่งเสริมสินค้าชุมชน (OTOP) ปรับตัวอยู่ร่วมกับนิคมอุตสาหกรรม เฝ้าระวังน้ำท่วมประจำปี และริเริ่มนวัตกรรมจัดการขยะอัจฉริยะ',
                en: 'Promotes OTOP local products, industrial coexistence, flood preparedness, and smart community waste innovation.',
                jp: 'OTOP産品振興、工業地帯との共生、毎年の浸水対策に加え、スマートごみ分別イノベーションを推進。',
              },
            },
          ],
        },
      },
      {
        id: 'org-chart',
        no: 3,
        figureKey: 'fig-3-4',
        figureNo: { th: 'รูปที่ 3.4', en: 'Figure 3.4', jp: '図 3.4' },
        title: {
          th: 'โครงสร้างองค์กรชุมชนบางเคียนซอย 9',
          en: 'Bang Khian Soi 9 Organization Structure',
          jp: 'バーンキアン・ソイ9地域 組織構造',
        },
        caption: {
          th: 'โครงสร้างองค์กรชุมชนบางเคียนซอย 9',
          en: 'Community Organization Structure of Bang Khian Soi 9',
          jp: 'バーンキアン・ソイ9地域の組織構造図',
        },
        purpose: {
          th: 'ทำความเข้าใจสายการบริหารและเครือข่ายแกนนำเพื่อประสานความร่วมมือในการขับเคลื่อนการจัดการขยะอย่างยั่งยืน',
          en: 'Maps local governance and civic groups to coordinate community-wide participation and project ownership.',
          jp: '地域の指揮系統と住民組織を把握し、ごみ問題解決に向けた協働体制を構築するために分析しました。',
        },
        keyFindings: [
          {
            th: 'มีนายกเทศมนตรีตำบลบางกระสั้น (ศรัณญา สิริวัฒนะ) เป็นประธานที่ปรึกษาการพัฒนาชุมชน และผู้ใหญ่บ้านหมู่ 9 (วัลลภา พรรณสังข์) พร้อมผู้ช่วยผู้ใหญ่บ้านเป็นแกนนำหลัก',
            en: 'Guided by the Mayor of Bang Krasan Municipality (Saranya Siriwattana) as advisory chair and Moo 9 Village Headman (Wallapa Phansang) with two assistants as operational leads.',
            jp: 'バーンクラサン自治体長を顧問議長とし、第9村長および2名の副村長が中核リーダーシップを担う体制。',
          },
          {
            th: 'กลุ่มสิ่งแวดล้อมซอย 9 ทำหน้าที่เป็นแกนนำขับเคลื่อนโครงการด้านสิ่งแวดล้อมร่วมกับฝ่ายบริหารกลุ่มชุมชน (ผู้สูงอายุ, อสม.) ฝ่ายกองทุนและสวัสดิการ และกลุ่มความปลอดภัยชุมชน',
            en: 'Soi 9 Environment Group spearheads green initiatives alongside Elderly Group, Village Health Volunteers (VHV), Safety Patrol, and Village Fund committees.',
            jp: 'ソイ9環境グループが中心となり、高齢者会、地域保健ボランティア（VHV）、防犯パトロール、村落基金委員会と連携。',
          },
        ],
        extraStructured: {
          kind: 'org',
          tiers: [
            {
              level: { th: 'ที่ปรึกษาระดับเทศบาล', en: 'Municipal Advisory', jp: '自治体顧問層' },
              members: [
                { th: 'นายกเทศมนตรีตำบลบางกระสั้น (ศรัณญา สิริวัฒนะ) — ประธานที่ปรึกษาการพัฒนาชุมชน', en: 'Mayor of Bang Krasan Subdistrict Municipality (Saranya Siriwattana)', jp: 'バーンクラサン自治体長（地域開発顧問議長）' },
              ],
            },
            {
              level: { th: 'แกนนำบริหารหมู่บ้านหมู่ 9', en: 'Moo 9 Village Leadership', jp: '第9村執行部' },
              members: [
                { th: 'ผู้ใหญ่บ้านหมู่ 9 (วัลลภา พรรณสังข์)', en: 'Moo 9 Village Headman (Wallapa Phansang)', jp: '第9村長（ワンラパー氏）' },
                { th: 'ผู้ช่วยผู้ใหญ่บ้าน 1 (ชลธิชา) และผู้ช่วยผู้ใหญ่บ้าน 2 (สุริสา)', en: 'Assistant Headmen 1 (Chonthicha) & 2 (Surisa)', jp: '副村長2名（チョンティチャー氏・スリサー氏）' },
              ],
            },
            {
              level: { th: 'ฝ่ายปฏิบัติการและเครือข่ายชุมชน', en: 'Operational & Civic Groups', jp: '実働・住民ネットワーク部門' },
              members: [
                { th: 'ฝ่ายพัฒนาชุมชน: กลุ่มสิ่งแวดล้อมซอย 9, กลุ่มความปลอดภัยและสายตรวจชุมชน, กรรมการชุมชน', en: 'Development Wing: Soi 9 Environment Group, Safety Patrol, Community Committee', jp: '地域開発部門：ソイ9環境グループ、防犯パトロール、地域委員会' },
                { th: 'ฝ่ายบริหารกลุ่มชุมชน: กลุ่มผู้สูงอายุ, กลุ่ม อสม.', en: 'Community Wing: Elderly Group, Village Health Volunteers (อสม.)', jp: '住民管理部門：高齢者会、地域保健ボランティア（VHV）' },
                { th: 'ฝ่ายกองทุนและสวัสดิการ: กลุ่มกองทุนหมู่บ้าน, กลุ่มฌาปนกิจสงเคราะห์', en: 'Welfare Wing: Village Fund, Funeral Welfare Association', jp: '基金・福祉部門：村落基金グループ、相互扶助組合' },
              ],
            },
          ],
        },
      },
      {
        id: 'health-system',
        no: 4,
        figureKey: 'fig-3-5',
        figureNo: { th: 'รูปที่ 3.5', en: 'Figure 3.5', jp: '図 3.5' },
        title: {
          th: 'ระบบสุขภาพชุมชนบางเคียน',
          en: 'Bang Khian Community Health System',
          jp: 'バーンキアン地域保健システム',
        },
        caption: {
          th: 'ระบบสุขภาพชุมชนบางเคียน',
          en: 'Community Health System Impact Analysis',
          jp: '地域保健システムへの影響分析図',
        },
        purpose: {
          th: 'วิเคราะห์ผลกระทบของขยะขวดพลาสติกที่เป็นภัยคุกคามต่อสุขภาวะและคุณภาพชีวิตของประชาชนในชุมชน',
          en: 'Evaluates how mismanaged plastic bottle waste threatens public health, recreation, and local food safety.',
          jp: '放置されたペットボトルごみが地域住民の健康・生活環境・食の安全に与える脅威を分析しました。',
        },
        keyFindings: [
          {
            th: 'ขวดพลาสติกที่ตกค้างและมีน้ำขังเป็นแหล่งเพาะพันธุ์ยุงลายพาหะโรคไข้เลือดออก เพิ่มภาระการดูแลผู้ป่วยของสถานพยาบาลในพื้นที่',
            en: 'Discarded bottles collect stagnant water that breeds Aedes mosquitoes (dengue fever), increasing clinical burden on local health centers.',
            jp: '滞留したペットボトルはデング熱媒介蚊（ネッタイシマカ）の繁殖源となり、地域医療機関の負荷を増大させます。',
          },
          {
            th: 'ทำลายทัศนียภาพพื้นที่ออกกำลังกายและพื้นที่สาธารณะ รวมถึงเสี่ยงต่อการปนเปื้อนสารเคมีและไมโครพลาสติกสู่แหล่งน้ำและแปลงผักสวนครัวของชุมชน',
            en: 'Degrades public exercise areas and introduces microplastic/chemical leaching risks into local water sources and home vegetable gardens.',
            jp: '公園や運動空間の景観・安全性を損ね、さらに地域の家庭菜園や水源へのマイクロプラスチック汚染リスクを高めます。',
          },
        ],
        extraStructured: {
          kind: 'health',
          threat: {
            th: 'ภัยคุกคามจากปัญหาขยะขวดพลาสติกตกค้าง',
            en: 'Core Threat: Residual Plastic Bottle Waste',
            jp: '中核脅威：滞留ペットボトルごみ問題',
          },
          threatPoints: [
            { th: 'เป็นแหล่งน้ำขังเพาะพันธุ์ยุงลายพาหะโรคไข้เลือดออก', en: 'Stagnant water breeding sites for dengue-carrying mosquitoes', jp: 'デング熱媒介蚊の繁殖源となる溜まり水' },
            { th: 'ทำลายทัศนียภาพและความสะอาดของพื้นที่สาธารณะ', en: 'Visual pollution and degradation of public areas', jp: '公共空間の景観悪化と衛生低下' },
            { th: 'สารพิษและไมโครพลาสติกปนเปื้อนลงสู่แหล่งน้ำและผิวดิน', en: 'Microplastic and chemical contamination into water & soil', jp: '水源・土壌への有害物質およびマイクロプラスチック流出' },
          ],
          pillars: [
            {
              name: { th: 'สถานพยาบาลและยา', en: 'Healthcare & Medicine', jp: '医療機関・医薬品' },
              detail: { th: 'รพ.บางปะอิน, รพ.พระนครศรีอยุธยา, รพ.สต.บางกระสั้น ต้องรับภาระผู้ป่วยไข้เลือดออกและโรคติดต่อเพิ่มขึ้น', en: 'Bang Pa-in & Ayutthaya hospitals and Bang Krasan health center face higher dengue caseloads.', jp: 'バーンパイン病院や地域保健所でデング熱・感染症対応の負担増。' },
            },
            {
              name: { th: 'การออกกำลังกาย', en: 'Public Exercise Spaces', jp: '運動・健康維持空間' },
              detail: { th: 'พื้นที่วิ่งและปั่นจักรยานบริเวณวัดบางเคียนและหน้าบ้านขาดความสะอาดและปลอดภัย', en: 'Running and cycling paths near Wat Bang Khian become cluttered and unsafe.', jp: 'ワット・バーンキアン周辺のジョギング・自転車コースの衛生と安全性が低下。' },
            },
            {
              name: { th: 'อาหารและแหล่งน้ำ', en: 'Food & Water Sources', jp: '食料・水源' },
              detail: { th: 'แปลงผักสวนครัว ตลาดชุมชน และแหล่งน้ำเสี่ยงปนเปื้อนไมโครพลาสติก', en: 'Home vegetable gardens, local markets, and waterways risk microplastic contamination.', jp: '家庭菜園・地域市場・水源へのマイクロプラスチック混入リスク。' },
            },
            {
              name: { th: 'หมอพื้นบ้านและที่พึ่งทางใจ', en: 'Traditional Care & Spiritual Anchors', jp: '伝統医療・心の拠り所' },
              detail: { th: 'ภูมิปัญญาสมุนไพรพื้นบ้านและหลวงพ่อแก้ว วัดบางเคียน ช่วยยึดเหนี่ยวจิตใจและการดูแลสุขภาพองค์รวม', en: 'Local herbal healers and Luang Pho Kaeo Wat Bang Khian anchor holistic community well-being.', jp: '地元薬草療法やワット・バーンキアンの信仰が地域の包括的健康観を支えています。' },
            },
          ],
        },
      },
      {
        id: 'community-calendar',
        no: 5,
        figureKey: 'fig-3-6',
        figureNo: { th: 'รูปที่ 3.6', en: 'Figure 3.6', jp: '図 3.6' },
        title: {
          th: 'ปฏิทินกิจกรรมชุมชนบ้านบางเคียนหมู่ 9',
          en: 'Ban Bang Khian Moo 9 Annual Activity Calendar',
          jp: 'バーンキアン第9村 年間地域活動カレンダー',
        },
        caption: {
          th: 'ปฏิทินกิจกรรมชุมชนบางเคียน',
          en: 'Annual Community Activity Calendar of Bang Khian',
          jp: 'バーンキアン地域の年間行事カレンダー',
        },
        purpose: {
          th: 'วิเคราะห์ช่วงเวลาจัดกิจกรรมและเทศกาลตลอดทั้งปีที่มีปริมาณขวดพลาสติกเพิ่มสูง เพื่อวางแผนรอบการจัดเก็บขยะในตู้ได้อย่างแม่นยำ',
          en: 'Identifies seasonal festivals and community peaks where bottled beverage consumption spikes so administrators can schedule timely bin collection.',
          jp: '年間の祭りや地域行事に伴うペットボトル急増時期を把握し、回収機の最適な回収スケジュールを計画するために活用しました。',
        },
        keyFindings: [
          {
            th: 'ช่วงเทศกาลใหญ่ เช่น สงกรานต์ (เม.ย.) เข้าพรรษา/ออกพรรษา (ก.ค./ต.ค.) กฐินและลอยกระทง (พ.ย.) และงานประจำปีวัดบางเคียน เป็นช่วงที่ปริมาณขวดน้ำดื่มพุ่งสูงขึ้นอย่างชัดเจน',
            en: 'Major spikes occur during Songkran (Apr), Buddhist Lent (Jul/Oct), Kathin & Loy Krathong (Nov), and the Annual Wat Bang Khian Festival.',
            jp: 'ソンクラーン（4月）、入安居・出安居（7・10月）、カティン祭・ロイクラトン（11月）、ワット・バーンキアン年次祭などでペットボトル消費が顕著に増加。',
          },
          {
            th: 'กิจกรรมบำรุงรักษาแม่น้ำลำคลองและการประชุมคณะกรรมการหมู่บ้านทุกเดือน ช่วยเป็นช่องทางสื่อสารและติดตามผลการคัดแยกขยะของระบบได้อย่างต่อเนื่อง',
            en: 'Bi-monthly canal cleanups and monthly village committee meetings provide built-in governance checkpoints to monitor Eco-Bottle performance.',
            jp: '隔月の運河清掃や毎月の村落委員会が、エコボトル運用成果の継続的な確認・広報の場となります。',
          },
        ],
        extraStructured: {
          kind: 'calendar',
          categories: [
            {
              group: { th: 'กิจกรรมทางศาสนา', en: 'Religious Events', jp: '宗教行事' },
              events: [
                { name: { th: 'ทำบุญตักบาตรประจำเดือน', en: 'Monthly Merit-Making', jp: '月例托鉢法要' }, months: { th: 'ม.ค. – ธ.ค. (ทุกเดือน)', en: 'Jan – Dec (Monthly)', jp: '1月〜12月（毎月）' }, note: { th: 'จัดที่วัดบางเคียนวิเชียรฉาย', en: 'Held at Wat Bang Khian Wichianchai', jp: 'ワット・バーンキアンにて開催' } },
                { name: { th: 'ประเพณีสงกรานต์', en: 'Songkran Festival', jp: 'ソンクラーン（タイ正月）' }, months: { th: 'เม.ย.', en: 'Apr', jp: '4月' }, note: { th: 'ทำบุญ รดน้ำดำหัวผู้สูงอายุ (ขวดน้ำดื่มเพิ่มสูง)', en: 'High visitor & beverage volume', jp: '帰省客増に伴い飲料ボトル急増' } },
                { name: { th: 'เข้าพรรษา / ออกพรรษา / ทอดกฐิน / ลอยกระทง', en: 'Buddhist Lent, Kathin & Loy Krathong', jp: '入安居・出安居・カティン・ロイクラトン' }, months: { th: 'ก.ค., ต.ค., พ.ย.', en: 'Jul, Oct, Nov', jp: '7月・10月・11月' }, note: { th: 'เทศกาลสำคัญที่มีผู้ร่วมงานหนาแน่น', en: 'Major community gatherings requiring frequent bin emptying', jp: '大規模行事のため回収頻度の引き上げが必要' } },
              ],
            },
            {
              group: { th: 'กิจกรรมด้านอาชีพและภูมิปัญญา', en: 'Agriculture & OTOP', jp: '生業・地域知恵' },
              events: [
                { name: { th: 'ทำนาปลูกข้าว และฤดูเก็บเกี่ยว', en: 'Rice Farming & Harvest', jp: '稲作および収穫期' }, months: { th: 'พ.ค.–ส.ค. / พ.ย.–ธ.ค.', en: 'May–Aug / Nov–Dec', jp: '5〜8月 / 11〜12月' }, note: { th: 'ขึ้นอยู่กับน้ำฝนและชลประทาน', en: 'Dependent on rainfall & irrigation', jp: '降雨と灌漑スケジュールに依存' } },
                { name: { th: 'แปรรูปผลิตภัณฑ์ท้องถิ่น (OTOP)', en: 'OTOP Product Processing', jp: 'OTOP地域産品加工' }, months: { th: 'ตลอดปี (เด่นช่วง ก.พ., เม.ย., ก.ย.–ต.ค.)', en: 'Year-round peaks', jp: '通年（繁忙期あり）' }, note: { th: 'เช่น น้ำพริกแกง ชาสมุนไพร', en: 'Chili paste, herbal tea, etc.', jp: 'カレーペースト・ハーブティー等' } },
              ],
            },
            {
              group: { th: 'กิจกรรมชุมชน', en: 'Community Activities', jp: '地域自治活動' },
              events: [
                { name: { th: 'งานประจำปีวัดบางเคียน (นมัสการหลวงพ่อแก้ว)', en: 'Annual Wat Bang Khian Festival', jp: 'ワット・バーンキアン年次祭' }, months: { th: 'ม.ค.–ก.พ. หรือ ต.ค.–ธ.ค.', en: 'Jan–Feb or Oct–Dec', jp: '1〜2月または10〜12月' }, note: { th: 'ช่วงยอดขวดพลาสติกสูงสุดประจำปี', en: 'Peak annual bottle collection period', jp: '年間最大のボトル発生イベント' } },
                { name: { th: 'บำรุงรักษาแม่น้ำลำคลอง และประชุมคณะกรรมการหมู่บ้าน', en: 'Canal Maintenance & Village Meetings', jp: '運河清掃・村落委員会' }, months: { th: 'ทุกเดือน / เดือนเว้นเดือน', en: 'Monthly / Bi-monthly', jp: '毎月／隔月' }, note: { th: 'วางแผนและติดตามผลการจัดการขยะ', en: 'Ongoing environmental planning & review', jp: '環境管理の進捗レビューの場' } },
              ],
            },
          ],
        },
      },
      {
        id: 'fishbone',
        no: 6,
        figureKey: 'fig-3-7',
        figureNo: { th: 'รูปที่ 3.7', en: 'Figure 3.7', jp: '図 3.7' },
        title: {
          th: 'แผนภูมิก้างปลาแสดงสาเหตุของปัญหาขยะขวดพลาสติก',
          en: 'Fishbone Diagram: Root Causes of Plastic Bottle Waste',
          jp: '特性要因図（フィッシュボーン図）：ペットボトルごみ滞留の根本原因',
        },
        caption: {
          th: 'แผนภูมิก้างปลาแสดงสาเหตุของปัญหาขยะขวดพลาสติก',
          en: 'Ishikawa (Fishbone) Root-Cause Analysis of Residual Plastic Bottles',
          jp: '地域におけるペットボトルごみ滞留の6要因分析図',
        },
        purpose: {
          th: 'วิเคราะห์รากเหง้าของปัญหาขยะขวดพลาสติกตกค้างในชุมชนอย่างรอบด้านทั้ง 6 มิติ เพื่อออกแบบนวัตกรรมให้ตอบโจทย์อย่างตรงจุด',
          en: 'Deconstructs the root causes of uncollected plastic bottle waste across 6 dimensions so the Eco-Bottle solution addresses each systemic gap.',
          jp: '地域にペットボトルごみが滞留する根本原因を6つの軸で体系的に分析し、的確なイノベーション設計へ繋げました。',
        },
        keyFindings: [
          {
            th: 'พบสาเหตุหลัก 6 มิติ ได้แก่ คน (ขาดแรงจูงใจ), เทคโนโลยี (ขาดอุปกรณ์นับและแจ้งเตือนอัตโนมัติ), วัสดุ (ขวดกินพื้นที่ถัง), งบประมาณ (ขาดทุนสนับสนุน), กระบวนการ (รอบจัดเก็บไม่สอดคล้อง), และสภาพแวดล้อม (หอพักหนาแน่น พื้นที่ตั้งถังจำกัด)',
            en: 'Identified 6 interlocking root-cause pillars: People (low motivation), Technology (no automated counter/alerts), Material (bulky PET bottles), Budget (limited funding), Process (unaligned collection cycles), and Environment (dense dormitories, limited space).',
            jp: '「人」「技術」「資材」「予算」「プロセス」「環境」の6つの軸で、動機不足・自動計測/通知の欠如・容量逼迫・予算不足・回収不整合・アパート密集といった根本原因を特定。',
          },
        ],
        extraStructured: {
          kind: 'fishbone',
          effect: {
            th: 'ขยะขวดพลาสติกตกค้างในชุมชน',
            en: 'Residual Plastic Bottle Waste in the Community',
            jp: '地域におけるペットボトルごみの滞留',
          },
          branches: [
            {
              category: { th: 'คน (People)', en: 'People', jp: '人（People）' },
              causes: [
                { th: 'ขาดแรงจูงใจในการคัดแยกขยะ', en: 'Lack of motivation to sort waste', jp: 'ごみ分別の動機付け不足' },
                { th: 'ความเคยชินในการทิ้งรวมกัน', en: 'Habit of mixed waste disposal', jp: '混合廃棄の習慣化' },
                { th: 'ซื้อน้ำดื่มขวดพลาสติกทุกวัน', en: 'Daily purchase of bottled drinks', jp: 'ペットボトル飲料の日常的消費' },
              ],
            },
            {
              category: { th: 'เทคโนโลยี (Technology)', en: 'Technology', jp: '技術（Technology）' },
              causes: [
                { th: 'ขาดอุปกรณ์ช่วยนับและคัดแยกอัตโนมัติ', en: 'No automated bottle counting/sorting device', jp: '自動計測・分別機器の不在' },
                { th: 'ไม่มีระบบแจ้งเตือนเมื่อถังขยะเต็ม', en: 'No automated bin-full alert system', jp: '満杯時の自動通知システムがない' },
                { th: 'ไม่มีฐานข้อมูลปริมาณขยะที่ชัดเจน', en: 'No structured waste volume database', jp: 'ごみ発生量の明確なデータベースがない' },
              ],
            },
            {
              category: { th: 'วัสดุ (Material)', en: 'Material', jp: '資材（Material）' },
              causes: [
                { th: 'ขวดพลาสติกกั้นพื้นที่จัดเก็บในถังมาก', en: 'Uncompacted bottles occupy excessive bin volume', jp: 'ペットボトルがごみ箱容量を大きく占有' },
                { th: 'จำนวนถังขยะไม่เพียงพอกับประชากรแฝง', en: 'Insufficient bins for hidden dormitory population', jp: '転入・アパート人口に対してごみ箱が不足' },
              ],
            },
            {
              category: { th: 'งบประมาณ (Budget)', en: 'Budget', jp: '予算（Budget）' },
              causes: [
                { th: 'ขาดงบประมาณด้านคัดแยกขยะอย่างเฉพาะเจาะจง', en: 'Lack of dedicated waste-sorting budget', jp: '分別施策向けの専用予算不足' },
                { th: 'ไม่มีเงินสนับสนุนสำหรับกิจกรรมรณรงค์ต่อเนื่อง', en: 'No sustained campaign funding', jp: '継続的な啓発活動資金の不足' },
                { th: 'ค่าใช้จ่ายในการจัดการขยะมูลฝอยสูงขึ้น', en: 'Rising municipal waste management costs', jp: '廃棄物処理コストの上昇' },
              ],
            },
            {
              category: { th: 'กระบวนการ (Process)', en: 'Process', jp: 'プロセス（Process）' },
              causes: [
                { th: 'รอบการจัดเก็บขยะไม่ทันต่อปริมาณที่เพิ่มขึ้น', en: 'Collection schedule lags behind waste growth', jp: '回収サイクルが増加量に追いつかない' },
                { th: 'จุดทิ้งขยะเดิมไม่เอื้อต่อการแยกประเภท', en: 'Existing drop points do not support sorting', jp: '既存のごみ置き場が分別に適していない' },
                { th: 'ขาดระบบการติดตามผลต่อเนื่อง', en: 'Lack of continuous waste-sorting tracking', jp: '分別状況を継続追跡する仕組みがない' },
              ],
            },
            {
              category: { th: 'สภาพแวดล้อม (Environment)', en: 'Environment', jp: '環境（Environment）' },
              causes: [
                { th: 'พื้นที่วางถังขยะบริเวณหอพักมีจำกัด', en: 'Limited bin placement space near dormitories', jp: 'アパート周辺のごみ箱設置スペースが狭い' },
                { th: 'จุดทิ้งขยะส่งกลิ่นเหม็นและสกปรกไม่น่าเข้าใกล้', en: 'Foul-smelling, dirty drop points deter users', jp: '悪臭・不衛生な集積所が利用意欲を阻害' },
                { th: 'ชุมชนหอพักมีความหนาแน่นสูง ขยะสะสมเร็ว', en: 'High dormitory density causes rapid waste buildup', jp: '密集居住エリアで急速にごみが蓄積' },
              ],
            },
          ],
        },
      },
    ],
    interviewExecution: {
      sectionNo: '3.3.1.2',
      title: {
        th: 'การลงพื้นที่ศึกษาสภาพปัญหาและเก็บรวบรวมข้อมูลด้วยการสัมภาษณ์',
        en: 'Field Problem Study & Open-Ended Interviews',
        jp: '現地課題調査およびインタビューによるデータ収集',
      },
      description: {
        th: 'นัดหมายก่อนลงชุมชน แนะนำตนเองและชี้แจงจุดมุ่งหมายอย่างเป็นกันเอง สัมภาษณ์ด้วยตนเองแบบปลายเปิดเพื่อลดช่องว่างให้เกิดบทสนทนาที่เป็นธรรมชาติ ควบคู่กับการสังเกตการณ์และการจดบันทึกข้อมูลภาคสนาม',
        en: 'Appointments were arranged prior to visits. Researchers conducted personal open-ended interviews after introducing project goals to build rapport, complemented by direct field observation and structured note-taking.',
        jp: '事前アポイントの上で現地を訪問し、自己紹介と目的説明を行って自然な対話環境を整えた上で自由回答形式の対面インタビューを実施し、現地観察と記録も併用しました。',
      },
    },
    analysisMethod: {
      sectionNo: '3.3.1.3',
      title: {
        th: 'การวิเคราะห์และสังเคราะห์ข้อมูล',
        en: 'Data Analysis & Synthesis',
        jp: 'データ分析および統合',
      },
      description: {
        th: 'นำข้อมูลจากการสัมภาษณ์มาวิเคราะห์เชิงเนื้อหา (Content Analysis) และนำเสนอด้วยสถิติเชิงพรรณนา (Descriptive Statistics) ได้แก่ การแจกแจงความถี่และค่าร้อยละ เพื่อกำหนดขอบเขตการพัฒนานวัตกรรมและระบบอย่างแม่นยำ',
        en: 'Interview transcripts were analyzed via Content Analysis and summarized using Descriptive Statistics (frequency and percentage) to establish precise functional requirements for the system.',
        jp: 'インタビュー結果は内容分析（Content Analysis）および記述統計（度数分布・百分率）で整理し、システム開発要件と範囲策定の基礎としました。',
      },
    },
  },
  phase2: {
    sectionNo: '3.3.2',
    title: {
      th: 'ระยะที่ 2 การพัฒนานวัตกรรมและระบบงาน',
      en: 'Phase 2: Innovation & System Development',
      jp: '第2フェーズ：イノベーションおよびシステム開発',
    },
    description: {
      th: 'ดำเนินการพัฒนานวัตกรรมระบบตู้รับขวดอัจฉริยะ (Eco-Bottle) ควบคู่กับการพัฒนาแอปพลิเคชัน LINE OA ฐานข้อมูล Google Sheets และเว็บแดชบอร์ดผู้ดูแลระบบ จากนั้นทดสอบการเชื่อมต่อและการทำงานร่วมกันระหว่างฮาร์ดแวร์และซอฟต์แวร์เพื่อตรวจสอบประสิทธิภาพก่อนนำไปติดตั้งใช้งานจริง',
      en: 'Developed the Smart Eco-Bottle Bin hardware in parallel with the LINE OA platform, Google Sheets database, and Admin Dashboard, followed by end-to-end hardware-software integration testing prior to real-world deployment.',
      jp: 'スマート回収機（Eco-Bottle）ハードウェアと並行してLINE OA、Google Sheetsデータベース、管理者ダッシュボードを開発し、実地設置前にハードウェア・ソフトウェア統合動作テストを実施しました。',
    },
    milestones: [
      { th: 'ประกอบและเขียนโปรแกรมบอร์ด ESP32-S3 บอร์ดหลัก และบอร์ดเสียง ESP-NOW', en: 'Assemble and program Dual-ESP32 Main & Audio boards via ESP-NOW', jp: 'ESP32-S3メイン基板およびESP-NOW音声基板の組立て・ファームウェア開発' },
      { th: 'พัฒนา Google Apps Script API เชื่อมต่อฐานข้อมูล Google Sheets และ LINE Messaging API', en: 'Build Google Apps Script API linking Google Sheets DB & LINE Messaging API', jp: 'Google Apps Script APIによるGoogle SheetsおよびLINE Messaging API連携' },
      { th: 'ทดสอบการนับขวด เซอร์โวหน่วงเวลาป้องกันการโกง และการแลก/สแกน QR คูปองครบวงจร', en: 'Test IR bottle counting, anti-cheat servo delay, and end-to-end QR coupon verification', jp: 'IR計測、不正防止サーボ遅延機構、QRクーポン発行・検証の一貫テスト' },
    ],
  },
  phase3: {
    sectionNo: '3.3.3',
    title: {
      th: 'ระยะที่ 3 ถ่ายทอดองค์ความรู้ อบรมเชิงปฏิบัติการ และประเมินผล',
      en: 'Phase 3: Knowledge Transfer, Workshop & Evaluation',
      jp: '第3フェーズ：地域ワークショップ・技術移転および評価',
    },
    workshopDescription: {
      th: 'นัดหมายวัน เวลา และสถานที่กับชุมชนบางเคียนซอย 9 เพื่อติดตั้งระบบ ชี้แจง อธิบาย และสาธิตการใช้งานตู้รับขวดอัจฉริยะและเมนู LINE OA ให้กับประชาชนทั่วไปและร้านค้าพันธมิตร เพื่อให้สามารถใช้งานได้อย่างถูกต้องและมั่นใจ',
      en: 'Scheduled an on-site deployment and hands-on workshop in Bang Khian Soi 9 to demonstrate bin operation, LINE OA point tracking, and Shop Mode QR coupon verification for residents and partner shops.',
      jp: 'バーンキアン・ソイ9地域にて日時・会場を調整の上、実機設置と住民・提携店舗向けの実演ワークショップを開催し、回収機およびLINE OAの正しい操作方法を指導しました。',
    },
    evaluationDescription: {
      th: 'เมื่อสิ้นสุดการทดลองใช้งานจริง ผู้เข้าร่วมทั้ง 33 คน ทำแบบประเมินความพึงพอใจแบบมาตราส่วน 5 ระดับ และนำค่าเฉลี่ยมาแปลความหมายตามเกณฑ์ 5 ช่วงคะแนน เพื่อสรุปผลทางสถิติ',
      en: 'Following hands-on trials, all 33 participants complete the 5-point Likert satisfaction survey; mean scores are interpreted against 5 standard criteria for statistical reporting.',
      jp: '実地試用後、参加者33名全員に5段階満足度評価を実施し、平均値を5区分の判定基準に照らして統計的に分析・総括します。',
    },
    meanInterpretation: [
      { range: '4.51 – 5.00', min: 4.51, max: 5.0, meaning: { th: 'ความพึงพอใจมากที่สุด', en: 'Highest Satisfaction', jp: '非常に高い満足度' } },
      { range: '3.51 – 4.50', min: 3.51, max: 4.5, meaning: { th: 'ความพึงพอใจมาก', en: 'High Satisfaction', jp: '高い満足度' } },
      { range: '2.51 – 3.50', min: 2.51, max: 3.5, meaning: { th: 'ความพึงพอใจปานกลาง', en: 'Moderate Satisfaction', jp: '中程度の満足度' } },
      { range: '1.51 – 2.50', min: 1.51, max: 2.5, meaning: { th: 'ความพึงพอใจน้อย', en: 'Low Satisfaction', jp: '低い満足度' } },
      { range: '1.00 – 1.50', min: 1.0, max: 1.5, meaning: { th: 'ความพึงพอใจน้อยที่สุด', en: 'Lowest Satisfaction', jp: '非常に低い満足度' } },
    ],
    statisticalSummary: {
      th: 'นำผลการประเมินมาวิเคราะห์ทางสถิติ (ค่าเฉลี่ย ส่วนเบี่ยงเบนมาตรฐาน และข้อเสนอแนะ) เพื่อจัดทำข้อสรุปและแนวทางขยายผลไปยังชุมชนอื่น',
      en: 'Statistical analysis (mean, standard deviation, and qualitative feedback) yields actionable conclusions for refining the system and scaling to other communities.',
      jp: '平均値・標準偏差および自由意見の統計分析を行い、システム改善と他地域への横展開に向けた提言をまとめます。',
    },
  },
};

export const blockDiagram: BlockDiagramData = {
  sectionNo: '3.4',
  title: {
    th: 'แผนภาพบล็อก (Block Diagram)',
    en: 'System Block Diagram',
    jp: 'システム・ブロック図（Block Diagram）',
  },
  description: {
    th: 'แบ่งส่วนการทำงานของระบบตู้รับขวดรีไซเคิลอัจฉริยะออกเป็นส่วนย่อยเพื่อแสดงภาพรวมการเชื่อมต่อและทิศทางการไหลของข้อมูล ตั้งแต่ผู้ใช้และเซนเซอร์หน้าตู้ ไมโครคอนโทรลเลอร์คู่ เครือข่าย Wi-Fi ระบบคลาวด์ Google Apps Script ฐานข้อมูล Google Sheets แดชบอร์ดผู้ดูแลระบบ ไปจนถึง LINE API',
    en: 'Decomposes the Smart Eco-Bottle system into modular subsystems illustrating end-to-end data and control flow—from user input and sensors, dual ESP32 boards, Wi-Fi gateway, and Google Apps Script cloud API to Google Sheets, Admin Dashboard, and LINE API.',
    jp: 'スマート・エコボトル回収機システム全体を機能ブロックに分解し、利用者の操作・センサ入力からデュアルESP32、Wi-Fi、Google Apps Script、Google Sheets、管理者ダッシュボード、LINE APIに至るデータ・制御の流れを示します。',
  },
  figureKey: 'fig-3-8',
  figureNo: { th: 'รูปที่ 3.8', en: 'Figure 3.8', jp: '図 3.8' },
  caption: {
    th: 'แผนภาพบล็อกระบบตู้รับขวดรีไซเคิลอัจฉริยะ',
    en: 'System Block Diagram of the Smart Eco-Bottle Bin',
    jp: 'スマート・エコボトル回収機システム ブロック図',
  },
  nodes: [
    {
      id: 'user',
      layer: 'user',
      title: { th: 'ผู้ใช้งาน (User)', en: 'Community User', jp: '地域利用者（User）' },
      subtitle: { th: 'หน้าตู้และ LINE OA', en: 'Bin Front & LINE OA', jp: '回収機前面・LINE OA' },
      role: {
        th: 'กดรหัสเบอร์โทรศัพท์ที่แป้นกด หยอดขวดพลาสติก และรับข้อความแจ้งเตือนพร้อมคูปอง QR Code ผ่าน LINE',
        en: 'Enters phone number on keypad, deposits PET bottles, and receives real-time point updates and QR coupons via LINE.',
        jp: 'キーパッドで電話番号を入力してボトルを投入し、LINE経由でポイント通知やQRクーポンを受け取ります。',
      },
      connectsTo: [
        { targetId: 'input-sensors', signal: { th: 'กดรหัส / หยอดขวด', en: 'Keypad entry / Drop bottle', jp: '番号入力・ボトル投入' } },
      ],
    },
    {
      id: 'input-sensors',
      layer: 'edge',
      title: { th: 'แป้นกด Keypad & เซนเซอร์อินฟราเรด', en: '4×3 Keypad & IR Sensor', jp: '4×3キーパッド & 赤外線センサ' },
      subtitle: { th: 'หน่วยรับข้อมูลเข้าหน้าตู้', en: 'Hardware Input Module', jp: 'ハードウェア入力部' },
      role: {
        th: 'รับชุดตัวเลขเบอร์โทรศัพท์ 10 หลักและตรวจจับขวดพลาสติกที่ตกผ่านช่องรับขวด ส่งสัญญาณไฟฟ้าเข้าสู่บอร์ดหลัก',
        en: 'Captures 10-digit phone authentication and detects falling plastic bottles, sending digital signals to the Main Board.',
        jp: '10桁の電話番号入力と投入ボトルの通過検知を行い、電気信号をメイン基板へ送信します。',
      },
      connectsTo: [
        { targetId: 'esp32-main', signal: { th: 'ข้อมูลไฟฟ้า (GPIO)', en: 'Electrical signals (GPIO)', jp: '電気信号（GPIO）' } },
      ],
    },
    {
      id: 'esp32-main',
      layer: 'edge',
      title: { th: 'ESP32 (บอร์ดหลัก)', en: 'ESP32-S3 Main Board', jp: 'ESP32-S3 メイン基板' },
      subtitle: { th: 'หน่วยประมวลผล Eco-Bottle', en: 'Core IoT Controller', jp: '中枢処理コントローラ' },
      role: {
        th: 'ประมวลผลตรรกะหลัก สั่งเปิด-ปิดฝาเซอร์โว แสดงผลจอ TFT LCD & RGB LED ส่งคำสั่งเสียงผ่าน ESP-NOW และสื่อสารกับคลาวด์ผ่าน Wi-Fi',
        en: 'Executes core logic, drives TFT LCD/RGB/Servo lid, transmits wireless ESP-NOW audio triggers, and syncs HTTPS requests via Wi-Fi.',
        jp: '中枢ロジックを実行し、TFT LCD・RGB LED・サーボ開閉を制御。ESP-NOWで音声指令を送信し、Wi-Fi経由でクラウド連携します。',
      },
      connectsTo: [
        { targetId: 'actuators', signal: { th: 'สั่งการฮาร์ดแวร์', en: 'Hardware control (SPI/PWM)', jp: 'ハードウェア制御（SPI/PWM）' } },
        { targetId: 'esp32-audio', signal: { th: 'ESP-NOW (ไร้สาย 2.4GHz)', en: 'ESP-NOW (2.4GHz wireless)', jp: 'ESP-NOW（2.4GHz無線）' } },
        { targetId: 'wifi-router', signal: { th: 'เชื่อมต่อ Wi-Fi', en: 'Wi-Fi uplink', jp: 'Wi-Fi接続' } },
      ],
    },
    {
      id: 'actuators',
      layer: 'edge',
      title: { th: 'จอ TFT LCD, ไฟ RGB และเซอร์โวมอเตอร์', en: 'TFT LCD, RGB LED & Servo Lid', jp: 'TFT LCD・RGB LED・サーボ機構' },
      subtitle: { th: 'หน่วยแสดงผลและกลไกเปิด-ปิดฝา', en: 'Display & Lid Actuator', jp: '表示・開閉アクチュエータ' },
      role: {
        th: 'แสดงสถานะการใช้งาน เป้าหมายชุมชน จำนวนขวดแบบเรียลไทม์ และควบคุมฝาเปิด-ปิดพร้อมหน่วงเวลาป้องกันการโกง',
        en: 'Displays session prompts, community goal progress, real-time bottle count, and actuates the anti-cheat lid mechanism.',
        jp: '利用状態・地域目標進捗・投入本数をリアルタイム表示し、不正防止遅延付きの開閉蓋を駆動します。',
      },
      connectsTo: [],
    },
    {
      id: 'esp32-audio',
      layer: 'edge',
      title: { th: 'ESP32 (บอร์ดเสียง)', en: 'ESP32 Audio Board', jp: 'ESP32 音声基板' },
      subtitle: { th: 'I2S DAC & ลำโพง', en: 'I2S DAC & Speaker', jp: 'I2S DAC & スピーカー' },
      role: {
        th: 'รับรหัสคำสั่งแบบไร้สายผ่าน ESP-NOW อ่านไฟล์เสียง MP3 จากหน่วยความจำ SPIFFS และขับเสียงตอบกลับผ่านภาคขยาย I2S ออกลำโพง',
        en: 'Receives wireless ESP-NOW command codes, decodes MP3 clips from SPIFFS flash, and outputs clear voice feedback over I2S.',
        jp: 'ESP-NOW無線コマンドを受信し、SPIFFS内蔵MP3音声をI2Sアンプ経由でスピーカー出力します。',
      },
      connectsTo: [],
    },
    {
      id: 'wifi-router',
      layer: 'network',
      title: { th: 'Wi-Fi Router (Internet Gateway)', en: 'Wi-Fi Router Gateway', jp: 'Wi-Fiルーター（ゲートウェイ）' },
      subtitle: { th: 'ช่องทางเชื่อมต่ออินเทอร์เน็ต', en: 'Network Layer Bridge', jp: 'ネットワーク層ゲートウェイ' },
      role: {
        th: 'ส่งต่อคำร้องขอ HTTPS Request จากตู้รับขวดอัจฉริยะไปยังบริการคลาวด์ Google Apps Script อย่างเสถียร',
        en: 'Routes encrypted HTTPS requests from the Smart Bin to the Google Apps Script cloud API.',
        jp: '回収機からのHTTPSリクエストをGoogle Apps Scriptクラウドバックエンドへ中継します。',
      },
      connectsTo: [
        { targetId: 'gas-backend', signal: { th: 'HTTPS Request', en: 'HTTPS Request', jp: 'HTTPSリクエスト' } },
      ],
    },
    {
      id: 'gas-backend',
      layer: 'cloud',
      title: { th: 'Google Apps Script (Cloud Backend API)', en: 'Google Apps Script Backend API', jp: 'Google Apps Script（クラウドAPI）' },
      subtitle: { th: 'ตัวกลางประมวลผล API Middleware', en: 'Serverless API Middleware', jp: 'サーバーレスAPIミドルウェア' },
      role: {
        th: 'รับ-ส่งคำร้องขอ ประมวลผลคะแนน (1 ขวด = 2 คะแนน) สร้างและตัดสิทธิ์คูปอง อ่าน/เขียนข้อมูลใน Google Sheets และยิง Push Message ไปยัง LINE API',
        en: 'Processes HTTP requests, calculates points (1 bottle = 2 pts), manages QR coupons, reads/writes Google Sheets, and dispatches LINE push messages.',
        jp: 'ポイント計算（1本＝2pt）、クーポン発行・消込、Google Sheets読み書き、LINE通知配信を担うバックエンドAPI。',
      },
      connectsTo: [
        { targetId: 'google-sheets', signal: { th: 'อ่าน / บันทึกข้อมูล', en: 'Read / Write Records', jp: 'データ読取・保存' } },
        { targetId: 'line-api', signal: { th: 'ส่งคำสั่ง Push Message', en: 'Dispatch Push Message', jp: 'プッシュ通知指令' } },
      ],
    },
    {
      id: 'google-sheets',
      layer: 'cloud',
      title: { th: 'Google Sheets (Database)', en: 'Google Sheets Cloud Database', jp: 'Google Sheets（データベース）' },
      subtitle: { th: 'ฐานข้อมูลกลางบนคลาวด์', en: 'Structured Cloud Tables', jp: 'クラウドデータストア' },
      role: {
        th: 'จัดเก็บตารางข้อมูลผู้ใช้งาน ประวัติการหยอดขวด คูปองส่วนลด ร้านค้าพันธมิตร ผู้ดูแลระบบ และรหัสเชิญทีมงานแบบเรียลไทม์',
        en: 'Persists all 6 system tables—User, Transaction, Coupon, Store, Admin, and Invite_Key—in real time.',
        jp: '利用者・投入履歴・クーポン・提携店舗・管理者・招待キーの6テーブルをリアルタイム保存します。',
      },
      connectsTo: [
        { targetId: 'admin-dashboard', signal: { th: 'ดูสถิติ / จัดการระบบ', en: 'Analytics & Management Sync', jp: '統計表示・管理連携' } },
      ],
    },
    {
      id: 'line-api',
      layer: 'cloud',
      title: { th: 'LINE Messaging API & LINE Notify', en: 'LINE Messaging API & LINE Notify', jp: 'LINE Messaging API & LINE Notify' },
      subtitle: { th: 'ช่องทางสื่อสารและแจ้งเตือนอัตโนมัติ', en: 'Chatbot & Alert Delivery', jp: 'チャットボット・自動通知' },
      role: {
        th: 'ส่งข้อความแจ้งคะแนนสะสม คูปอง QR Code และแจ้งเตือนผู้ดูแลระบบเมื่อตู้รับขวดเต็มความจุ 150 ขวดหรือถูกรีเซ็ต',
        en: 'Delivers point alerts and QR coupons to residents and notifies administrators when bin capacity reaches 150 bottles or is reset.',
        jp: '利用者へのポイント・QRクーポン配信に加え、満杯（150本）やリセット時に管理者へ自動通知します。',
      },
      connectsTo: [
        { targetId: 'user', signal: { th: 'แจ้งเตือน / คูปอง QR Code', en: 'Alerts / QR Coupons', jp: '通知・QRクーポン配信' } },
      ],
    },
    {
      id: 'admin-dashboard',
      layer: 'admin',
      title: { th: 'ผู้ดูแลระบบ (Admin Dashboard)', en: 'Admin Dashboard Web App', jp: '管理者ダッシュボード' },
      subtitle: { th: 'เว็บแอปพลิเคชันควบคุมและรายงานผล', en: 'Command Center & Reporting', jp: '監視・権限管理・レポート出力' },
      role: {
        th: 'แสดงกราฟสถิติ ตรวจสอบความจุตู้ จัดการสมาชิกและปรับคะแนน กำหนดสิทธิ์ Admin/Moderator สร้าง Invite Key และส่งออกรายงาน PDF/CSV',
        en: 'Visualizes recycling statistics, monitors bin capacity, manages users/points, enforces Admin/Moderator RBAC, issues Invite Keys, and exports PDF/CSV reports.',
        jp: '統計グラフ表示、満杯度監視、会員・ポイント調整、Admin/Moderator権限管理、招待キー発行、PDF/CSV出力を提供。',
      },
      connectsTo: [],
    },
  ],
};

export const schematics: SchematicsData = {
  sectionNo: '3.5',
  title: {
    th: 'แผนภาพวงจรการควบคุม (Schematic Diagram)',
    en: 'Control Circuit Schematics (Dual-Board Architecture)',
    jp: '制御回路図（デュアルESP32構成）',
  },
  intro: {
    th: 'เพื่อให้ระบบทำงานได้อย่างเสถียรและลดภาระการประมวลผลเสียงออกจากหน่วยควบคุมหลัก โครงงานได้แยกวงจรออกเป็น 2 บอร์ด ได้แก่ บอร์ดหลัก (Main Board: ESP32-S3 DEVKIT) และบอร์ดเสียง (Audio Board: ESP32 Receiver) ที่สื่อสารกันแบบไร้สายผ่านโปรโตคอล ESP-NOW',
    en: 'To ensure smooth multitasking and offload MP3 audio decoding from core I/O control, the hardware is split into two ESP32 boards—a Main Board (ESP32-S3 DEVKIT) and an Audio Board (ESP32 Receiver)—communicating wirelessly via ESP-NOW.',
    jp: '処理負荷を分散して安定した動作を実現するため、ハードウェアをメイン基板（ESP32-S3 DEVKIT）と音声基板（ESP32 Receiver）の2枚に分離し、ESP-NOW無線プロトコルで連携させています。',
  },
  mainBoard: {
    title: {
      th: 'วงจรการควบคุมบอร์ดหลัก (Main Board)',
      en: 'Main Control Board Circuit (ESP32-S3 DEVKIT)',
      jp: 'メイン制御基板回路（ESP32-S3 DEVKIT）',
    },
    boardModel: 'ESP32-S3 DEVKIT',
    powerSpec: {
      th: 'รับไฟเลี้ยงกระแสตรง 5V ผ่านพอร์ต USB Type-C จ่ายไฟ 5V ตรงให้เซอร์โวมอเตอร์ และแปลงเป็น 3.3V (3V3) ให้จอ TFT LCD และเซนเซอร์ IR',
      en: 'Powered via 5V USB Type-C; supplies 5V directly to the Servo Motor and regulates 3.3V (3V3) for the TFT LCD and IR Sensor.',
      jp: 'USB Type-C経由で5V直流電源を供給。サーボモータへ5Vを直接供給し、TFT LCDおよびIRセンサへ3.3V（3V3）を供給。',
    },
    figureKey: 'fig-3-9',
    figureNo: { th: 'รูปที่ 3.9', en: 'Figure 3.9', jp: '図 3.9' },
    caption: {
      th: 'แผนภาพวงจรการควบคุมบอร์ดหลัก (Main Board) ระบบตู้รับขวดรีไซเคิลอัจฉริยะ',
      en: 'Main Board Control Schematic of the Smart Eco-Bottle Bin',
      jp: 'スマート・エコボトル回収機 メイン基板制御回路図',
    },
    subsystemDescriptions: [
      {
        sectionNo: '3.5.1',
        name: { th: 'บอร์ดประมวลผลหลัก (ESP32-S3 DEVKIT)', en: 'Main Processor (ESP32-S3 DEVKIT)', jp: 'メイン制御基板（ESP32-S3 DEVKIT）' },
        detail: {
          th: 'หน่วยประมวลผลกลางควบคุมการทำงานทั้งหมด รับไฟเลี้ยง 5V ผ่าน USB Type-C และแปลงเป็น 3.3V (3V3) จ่ายให้อุปกรณ์เซนเซอร์และหน้าจอ',
          en: 'Central microcontroller orchestrating all peripherals; receives 5V via USB Type-C and provides 3.3V regulated power to sensors and display.',
          jp: '全周辺機器を統合制御する中枢マイコン。USB Type-Cから5V受電し、センサ・画面用に3.3Vへ降圧供給します。',
        },
      },
      {
        sectionNo: '3.5.2',
        name: { th: 'จอแสดงผล (TFT ILI9341)', en: 'TFT LCD Display (ILI9341)', jp: 'TFT LCDディスプレイ（ILI9341）' },
        detail: {
          th: 'รับไฟเลี้ยง 3.3V และ GND สื่อสารแบบ SPI: TFT_RST→GPIO14, TFT_DC→GPIO9, TFT_CS→GPIO10, TFT_MOSI→GPIO11, TFT_CLK→GPIO12, TFT_MISO→GPIO13',
          en: 'Powered at 3.3V/GND over SPI: TFT_RST→GPIO14, TFT_DC→GPIO9, TFT_CS→GPIO10, TFT_MOSI→GPIO11, TFT_CLK→GPIO12, TFT_MISO→GPIO13.',
          jp: '3.3V/GND駆動のSPI接続：TFT_RST→GPIO14、TFT_DC→GPIO9、TFT_CS→GPIO10、TFT_MOSI→GPIO11、TFT_CLK→GPIO12、TFT_MISO→GPIO13。',
        },
      },
      {
        sectionNo: '3.5.3',
        name: { th: 'แป้นกด (4x3 Matrix Keypad)', en: '4×3 Matrix Keypad', jp: '4×3 マトリックスキーパッド' },
        detail: {
          th: 'เชื่อมต่อแถว ROW 1–4 เข้ากับ GPIO15, GPIO3, GPIO17, GPIO18 และคอลัมน์ COL 1–3 เข้ากับ GPIO8, GPIO16, GPIO46 ตามลำดับ',
          en: 'Rows ROW1–ROW4 wired to GPIO15, GPIO3, GPIO17, GPIO18; Columns COL1–COL3 wired to GPIO8, GPIO16, GPIO46.',
          jp: '行ピンROW1〜4をGPIO15・GPIO3・GPIO17・GPIO18、列ピンCOL1〜3をGPIO8・GPIO16・GPIO46へ接続。',
        },
      },
      {
        sectionNo: '3.5.4',
        name: { th: 'เซนเซอร์ตรวจจับวัตถุ (IR Sensor)', en: 'Infrared Object Sensor (IR)', jp: '赤外線物体検知センサ（IR）' },
        detail: {
          th: 'ตรวจจับขวดพลาสติกที่หยอดผ่านช่องรับ รับไฟเลี้ยง 3.3V และ GND ส่งสัญญาณข้อมูลเข้าสู่บอร์ดหลักที่พิน GPIO7',
          en: 'Detects plastic bottles passing through the chute; powered by 3.3V/GND and outputs detection signal to GPIO7.',
          jp: '投入口を通過するペットボトルを検知。3.3V/GNDで動作し、検知信号をGPIO7へ入力します。',
        },
      },
      {
        sectionNo: '3.5.5',
        name: { th: 'เซอร์โวมอเตอร์ (Servo Motor)', en: 'Servo Motor (Lid Mechanism)', jp: 'サーボモータ（蓋開閉機構）' },
        detail: {
          th: 'ขับเคลื่อนกลไกเปิด-ปิดฝาตู้รับขวด รับไฟเลี้ยง 5V โดยตรงจากพอร์ต Type-C และรับสัญญาณควบคุม PWM จากพิน GPIO6',
          en: 'Actuates the automated bin lid; powered directly from 5V Type-C rail with PWM control signal on GPIO6.',
          jp: '自動開閉蓋を駆動。Type-Cからの5V直接給電を受け、GPIO6のPWM信号で角度制御します。',
        },
      },
      {
        sectionNo: '3.5.6',
        name: { th: 'การส่งคำสั่งเสียงไร้สาย (ESP-NOW)', en: 'Wireless Audio Trigger (ESP-NOW)', jp: '無線音声コマンド送信（ESP-NOW）' },
        detail: {
          th: 'บอร์ดหลักส่งรหัสคำสั่งเสียงผ่านคลื่นวิทยุไร้สาย 2.4GHz ด้วยโปรโตคอล ESP-NOW ไปยังบอร์ดประมวลผลเสียงโดยตรง',
          en: 'Main Board dispatches low-latency numeric audio triggers over 2.4 GHz ESP-NOW directly to the dedicated Audio Board.',
          jp: 'メイン基板が2.4GHz帯のESP-NOWプロトコルにより、音声再生用の数値コマンドを音声基板へ低遅延送信します。',
        },
      },
    ],
    pinout: [
      { component: { th: 'จอ TFT ILI9341', en: 'TFT LCD ILI9341', jp: 'TFT LCD ILI9341' }, componentPin: 'TFT_RST', espPin: 'GPIO14', protocolOrRole: { th: 'SPI Reset', en: 'SPI Reset', jp: 'SPIリセット' }, voltage: '3.3V', group: 'display' },
      { component: { th: 'จอ TFT ILI9341', en: 'TFT LCD ILI9341', jp: 'TFT LCD ILI9341' }, componentPin: 'TFT_DC', espPin: 'GPIO9', protocolOrRole: { th: 'SPI Data/Command', en: 'SPI Data/Command', jp: 'SPIデータ/コマンド' }, voltage: '3.3V', group: 'display' },
      { component: { th: 'จอ TFT ILI9341', en: 'TFT LCD ILI9341', jp: 'TFT LCD ILI9341' }, componentPin: 'TFT_CS', espPin: 'GPIO10', protocolOrRole: { th: 'SPI Chip Select', en: 'SPI Chip Select', jp: 'SPIチップセレクト' }, voltage: '3.3V', group: 'display' },
      { component: { th: 'จอ TFT ILI9341', en: 'TFT LCD ILI9341', jp: 'TFT LCD ILI9341' }, componentPin: 'TFT_MOSI', espPin: 'GPIO11', protocolOrRole: { th: 'SPI Data Out (MOSI)', en: 'SPI Data Out (MOSI)', jp: 'SPIデータ出力（MOSI）' }, voltage: '3.3V', group: 'display' },
      { component: { th: 'จอ TFT ILI9341', en: 'TFT LCD ILI9341', jp: 'TFT LCD ILI9341' }, componentPin: 'TFT_CLK', espPin: 'GPIO12', protocolOrRole: { th: 'SPI Clock (SCK)', en: 'SPI Clock (SCK)', jp: 'SPIクロック（SCK）' }, voltage: '3.3V', group: 'display' },
      { component: { th: 'จอ TFT ILI9341', en: 'TFT LCD ILI9341', jp: 'TFT LCD ILI9341' }, componentPin: 'TFT_MISO', espPin: 'GPIO13', protocolOrRole: { th: 'SPI Data In (MISO)', en: 'SPI Data In (MISO)', jp: 'SPIデータ入力（MISO）' }, voltage: '3.3V', group: 'display' },
      { component: { th: 'แป้นกด 4x3 Keypad', en: '4×3 Matrix Keypad', jp: '4×3 キーパッド' }, componentPin: 'ROW1', espPin: 'GPIO15', protocolOrRole: { th: 'สัญญาณแถว 1 (1, 2, 3)', en: 'Matrix Row 1 (1, 2, 3)', jp: 'マトリックス行1（1,2,3）' }, voltage: '3.3V', group: 'keypad' },
      { component: { th: 'แป้นกด 4x3 Keypad', en: '4×3 Matrix Keypad', jp: '4×3 キーパッド' }, componentPin: 'ROW2', espPin: 'GPIO3', protocolOrRole: { th: 'สัญญาณแถว 2 (4, 5, 6)', en: 'Matrix Row 2 (4, 5, 6)', jp: 'マトリックス行2（4,5,6）' }, voltage: '3.3V', group: 'keypad' },
      { component: { th: 'แป้นกด 4x3 Keypad', en: '4×3 Matrix Keypad', jp: '4×3 キーパッド' }, componentPin: 'ROW3', espPin: 'GPIO17', protocolOrRole: { th: 'สัญญาณแถว 3 (7, 8, 9)', en: 'Matrix Row 3 (7, 8, 9)', jp: 'マトリックス行3（7,8,9）' }, voltage: '3.3V', group: 'keypad' },
      { component: { th: 'แป้นกด 4x3 Keypad', en: '4×3 Matrix Keypad', jp: '4×3 キーパッド' }, componentPin: 'ROW4', espPin: 'GPIO18', protocolOrRole: { th: 'สัญญาณแถว 4 (*, 0, #)', en: 'Matrix Row 4 (*, 0, #)', jp: 'マトリックス行4（*,0,#）' }, voltage: '3.3V', group: 'keypad' },
      { component: { th: 'แป้นกด 4x3 Keypad', en: '4×3 Matrix Keypad', jp: '4×3 キーパッド' }, componentPin: 'COL1', espPin: 'GPIO8', protocolOrRole: { th: 'สัญญาณคอลัมน์ 1', en: 'Matrix Column 1', jp: 'マトリックス列1' }, voltage: '3.3V', group: 'keypad' },
      { component: { th: 'แป้นกด 4x3 Keypad', en: '4×3 Matrix Keypad', jp: '4×3 キーパッド' }, componentPin: 'COL2', espPin: 'GPIO16', protocolOrRole: { th: 'สัญญาณคอลัมน์ 2', en: 'Matrix Column 2', jp: 'マトリックス列2' }, voltage: '3.3V', group: 'keypad' },
      { component: { th: 'แป้นกด 4x3 Keypad', en: '4×3 Matrix Keypad', jp: '4×3 キーパッド' }, componentPin: 'COL3', espPin: 'GPIO46', protocolOrRole: { th: 'สัญญาณคอลัมน์ 3', en: 'Matrix Column 3', jp: 'マトリックス列3' }, voltage: '3.3V', group: 'keypad' },
      { component: { th: 'เซนเซอร์อินฟราเรด (IR Sensor)', en: 'IR Obstacle Sensor', jp: '赤外線センサ（IR）' }, componentPin: 'OUT (IRPin)', espPin: 'GPIO7', protocolOrRole: { th: 'สัญญาณตรวจจับขวดพลาสติก', en: 'Bottle Detection Digital Input', jp: 'ボトル検知デジタル入力' }, voltage: '3.3V', group: 'sensor' },
      { component: { th: 'เซอร์โวมอเตอร์ (Servo Motor)', en: 'Servo Motor', jp: 'サーボモータ' }, componentPin: 'Signal (SERVO_PIN)', espPin: 'GPIO6', protocolOrRole: { th: 'สัญญาณ PWM ควบคุมฝาเปิด-ปิด', en: 'PWM Lid Open/Close Signal', jp: '蓋開閉PWM制御信号' }, voltage: '5V (Type-C)', group: 'actuator' },
      { component: { th: 'บอร์ดเสียง (Audio Board)', en: 'Audio Board (ESP32)', jp: '音声基板（ESP32）' }, componentPin: 'Wireless Link', espPin: 'ESP-NOW', protocolOrRole: { th: 'ส่งคำสั่งเสียงไร้สาย 2.4GHz', en: '2.4 GHz Peer-to-Peer Audio Command', jp: '2.4GHz無線音声コマンド送信' }, voltage: 'Wireless', group: 'wireless' },
    ],
    workflowSteps: [
      { th: 'กดปุ่มหรือเซนเซอร์ตรวจจับสัญญาณ', en: 'Keypad input or IR sensor triggers', jp: 'キー入力またはIRセンサ検知' },
      { th: 'บอร์ดหลักประมวลผลและสั่งการเซอร์โว', en: 'Main Board processes logic & drives Servo', jp: 'メイン基板が判定・サーボ駆動' },
      { th: 'อัปเดตผลบนจอ TFT LCD', en: 'Updates real-time status on TFT LCD', jp: 'TFT LCD画面をリアルタイム更新' },
      { th: 'ส่งรหัสคำสั่งไร้สายผ่าน ESP-NOW', en: 'Dispatches command via ESP-NOW', jp: 'ESP-NOWで音声指令を無線送信' },
      { th: 'บอร์ดเสียงเล่นไฟล์ MP3 ตอบกลับ', en: 'Audio Board plays MP3 voice prompt', jp: '音声基板がMP3音声を再生' },
    ],
  },
  audioBoard: {
    title: {
      th: 'วงจรการควบคุมบอร์ดเสียง (Audio Board)',
      en: 'Dedicated Audio Board Circuit (ESP32 Receiver)',
      jp: '専用音声基板回路（ESP32 Receiver）',
    },
    boardModel: 'ESP32 (Receiver)',
    powerSpec: {
      th: 'รับไฟเลี้ยง 5V ผ่านพอร์ต USB Type-C ทำงานแยกอิสระจากบอร์ดหลักเพื่อลดภาระการประมวลผลเสียง',
      en: 'Independently powered via 5V USB Type-C, isolating MP3 playback from main control timing.',
      jp: 'USB Type-Cから5V給電。メイン基板から分離することで音声再生時の処理遅延を防止。',
    },
    storage: 'SPIFFS Internal Flash (MP3)',
    figureKey: 'fig-3-10',
    figureNo: { th: 'รูปที่ 3.10', en: 'Figure 3.10', jp: '図 3.10' },
    caption: {
      th: 'แผนภาพวงจรการควบคุมบอร์ดเสียง (Audio Board)',
      en: 'Audio Board Control Schematic (ESP-NOW & I2S DAC)',
      jp: '音声基板（Audio Board）制御回路図',
    },
    subsystemDescriptions: [
      {
        sectionNo: '3.5.7',
        name: { th: 'บอร์ดประมวลผลเสียง (ESP32 Receiver)', en: 'Audio Processor (ESP32 Receiver)', jp: '音声処理基板（ESP32 Receiver）' },
        detail: {
          th: 'ทำหน้าที่รับคำสั่งตัวเลขจากบอร์ดหลัก (ESP32 Sender) ผ่านเครือข่ายไร้สาย ESP-NOW โดยรับแหล่งจ่ายไฟเลี้ยง 5V ผ่านพอร์ต USB Type-C',
          en: 'Receives numeric command packets wirelessly via ESP-NOW from the Main Board (ESP32 Sender), powered by 5V USB Type-C.',
          jp: 'メイン基板（送信側）からESP-NOW無線経由で数値コマンドを受信し、USB Type-C（5V）で動作します。',
        },
      },
      {
        sectionNo: '3.5.8',
        name: { th: 'ระบบจัดการไฟล์เสียง (SPIFFS Internal Flash)', en: 'Audio Storage (SPIFFS Internal Flash)', jp: '音声ファイル管理（SPIFFS内蔵フラッシュ）' },
        detail: {
          th: 'จัดเก็บและอ่านไฟล์เสียง MP3 ภายในหน่วยความจำแฟลชของบอร์ด รองรับ 6 สถานะคำสั่ง: 1 (verify.mp3), 2 (success.mp3), 3 (drop.mp3), 4 (finish.mp3), 5 (error.mp3), และ 10 (welcome.mp3)',
          en: 'Stores and streams 6 embedded MP3 prompts directly from SPIFFS internal flash memory mapped to command IDs 1, 2, 3, 4, 5, and 10.',
          jp: '内蔵SPIFFSフラッシュに格納された6種類のMP3音声を、コマンド番号1・2・3・4・5・10に応じて即時再生します。',
        },
      },
      {
        sectionNo: '3.5.9',
        name: { th: 'สัญญาณเสียงดิจิทัล I2S (ไปยังภาคขยายเสียงและลำโพง)', en: 'I2S Digital Audio Output (DAC & Speaker)', jp: 'I2Sデジタル音声出力（アンプ・スピーカー）' },
        detail: {
          th: 'ส่งสัญญาณเสียงดิจิทัลผ่านโปรโตคอล I2S ไปยังภาคขยายเสียง (Audio Amplifier / MAX98357A) และลำโพง: LRC (WS)→GPIO4, BCLK→GPIO5, DOUT (SDIN)→GPIO6',
          en: 'Streams synchronous digital audio via I2S to the amplifier/DAC and speaker: LRC (WS)→GPIO4, BCLK→GPIO5, DOUT (SDIN)→GPIO6.',
          jp: 'I2S規格でデジタル音声信号をアンプ（MAX98357A等）とスピーカーへ出力：LRC(WS)→GPIO4、BCLK→GPIO5、DOUT(SDIN)→GPIO6。',
        },
      },
    ],
    pinout: [
      { component: { th: 'ภาคขยายเสียง I2S DAC', en: 'I2S Audio Amplifier / DAC', jp: 'I2S音声アンプ／DAC' }, componentPin: 'LRC (WS)', espPin: 'GPIO4', protocolOrRole: { th: 'I2S Word Select (Left/Right Clock)', en: 'I2S Word Select (Left/Right Clock)', jp: 'I2Sワードセレクト（LRC）' }, voltage: '3.3V', group: 'audio' },
      { component: { th: 'ภาคขยายเสียง I2S DAC', en: 'I2S Audio Amplifier / DAC', jp: 'I2S音声アンプ／DAC' }, componentPin: 'BCLK', espPin: 'GPIO5', protocolOrRole: { th: 'I2S Bit Clock', en: 'I2S Bit Clock', jp: 'I2Sビットクロック（BCLK）' }, voltage: '3.3V', group: 'audio' },
      { component: { th: 'ภาคขยายเสียง I2S DAC', en: 'I2S Audio Amplifier / DAC', jp: 'I2S音声アンプ／DAC' }, componentPin: 'DOUT (SDIN)', espPin: 'GPIO6', protocolOrRole: { th: 'I2S Digital Audio Data Out', en: 'I2S Digital Audio Data Out', jp: 'I2Sデジタル音声データ出力' }, voltage: '3.3V', group: 'audio' },
    ],
    audioCommands: [
      {
        commandId: 1,
        filename: 'verify.mp3',
        label: { th: 'เสียงยืนยัน', en: 'Verification Prompt', jp: '確認音声' },
        triggerEvent: { th: 'เมื่อผู้ใช้กดยืนยันหมายเลขโทรศัพท์เพื่อตรวจสอบสิทธิ์', en: 'Triggered when user submits phone number for verification', jp: '利用者が電話番号を入力し本人確認を行う時' },
      },
      {
        commandId: 2,
        filename: 'success.mp3',
        label: { th: 'เสียงสำเร็จ', en: 'Success Chime', jp: '成功通知音' },
        triggerEvent: { th: 'เมื่อตรวจสอบบัญชีผ่านและเปิดฝาพร้อมรับขวด', en: 'Triggered when account passes verification and lid unlocks', jp: 'アカウント認証成功・投入口開錠時' },
      },
      {
        commandId: 3,
        filename: 'drop.mp3',
        label: { th: 'เสียงหยอด / หย่อน', en: 'Bottle Drop Sound', jp: 'ボトル投入音' },
        triggerEvent: { th: 'เมื่อเซนเซอร์ IR ตรวจจับขวดพลาสติกที่หยอดลงในตู้แต่ละใบ', en: 'Triggered each time the IR sensor counts an inserted bottle', jp: 'IRセンサが投入されたペットボトルを1本検知する毎' },
      },
      {
        commandId: 4,
        filename: 'finish.mp3',
        label: { th: 'เสียงเสร็จสิ้น', en: 'Session Complete Sound', jp: '完了通知音' },
        triggerEvent: { th: 'เมื่อผู้ใช้กดปุ่ม (*) เสร็จสิ้นและบันทึกคะแนนลงคลาวด์สำเร็จ', en: 'Triggered when user presses (*) to finish and points save', jp: '利用者が（*）を押して終了しポイント保存が完了した時' },
      },
      {
        commandId: 5,
        filename: 'error.mp3',
        label: { th: 'เสียงผิดพลาด', en: 'Error Alert Sound', jp: 'エラー警告音' },
        triggerEvent: { th: 'เมื่อไม่พบหมายเลขโทรศัพท์ ข้อมูลผิดพลาด หรือตู้เต็มงดให้บริการ', en: 'Triggered on unregistered number, invalid input, or full bin', jp: '未登録番号・入力不備・満杯停止などの異常発生時' },
      },
      {
        commandId: 10,
        filename: 'welcome.mp3',
        label: { th: 'เสียงต้อนรับ', en: 'Welcome Greeting', jp: 'ウェルカム音声' },
        triggerEvent: { th: 'เมื่อเปิดเครื่องหรือเริ่มรอบการใช้งานต้อนรับประชาชนหน้าตู้', en: 'Played on system boot or when greeting a recycler at the bin', jp: 'システム起動時および利用者への開始案内時' },
      },
    ],
  },
};

export const outputDesigns: OutputDesignsData = {
  sectionNo: '3.11',
  title: {
    th: 'การออกแบบสิ่งนำออก (Output Design)',
    en: 'Output Design (Hard Copy & Soft Copy)',
    jp: '出力設計（ハードコピーおよびソフトコピー）',
  },
  hardCopyIntro: {
    th: 'สำเนาถาวร (Hard Copy) คือรายงานที่พิมพ์ออกทางเครื่องพิมพ์หรือบันทึกเป็นไฟล์เอกสาร (PDF และ CSV) จากหน้าแดชบอร์ดผู้ดูแลระบบ เพื่อสรุปผลการดำเนินงานและวิเคราะห์สถิติต่อในโปรแกรมตารางคำนวณ',
    en: 'Hard Copy outputs include printable/downloadable PDF statistical summary reports and CSV user/points datasets exported directly from the Admin Dashboard.',
    jp: 'ハードコピー出力として、管理者ダッシュボードから統計サマリーをPDF形式で印刷・保存できるほか、利用者・ポイント一覧をCSV形式でエクスポートできます。',
  },
  softCopyIntro: {
    th: 'สำเนาชั่วคราว (Soft Copy) คือการแสดงผลแบบเรียลไทม์ผ่าน 3 ช่องทาง ได้แก่ จอ TFT LCD หน้าตู้รับขวด แอปพลิเคชัน LINE OA และเว็บแดชบอร์ดตามระดับสิทธิ์ (Admin / Moderator)',
    en: 'Soft Copy outputs provide real-time feedback across three live surfaces: the bin-mounted TFT LCD screen, LINE Official Account chat UI, and the Role-Based Admin Dashboard.',
    jp: 'ソフトコピー出力は、回収機前面のTFT LCD画面、LINE公式アカウント画面、および権限別管理者ダッシュボードの3チャネルでリアルタイム表示されます。',
  },
  items: [
    {
      id: 'out-pdf-csv',
      sectionNo: '3.11.1.1',
      category: 'hard-copy',
      figureKey: 'fig-3-32',
      figureNo: { th: 'รูปที่ 3.32', en: 'Figure 3.32', jp: '図 3.32' },
      title: { th: 'รายงานสรุปสถิติและส่งออกไฟล์ PDF / CSV', en: 'Dashboard Statistical Summary & PDF/CSV Export', jp: '統計ダッシュボードおよびPDF/CSV出力機能' },
      caption: { th: 'หน้าปุ่มคำสั่งสำหรับพิมพ์รายงานและบันทึกไฟล์เอกสาร (PDF) บริเวณหน้าแดชบอร์ด', en: 'Print/Save PDF report command button on Eco-Hub Command Center', jp: 'ダッシュボード上のレポート印刷・PDF保存ボタン画面' },
      description: {
        th: 'ผู้ดูแลระบบสามารถพิมพ์หรือบันทึกกราฟสถิติภาพรวม (จำนวนผู้ใช้ ร้านค้าพันธมิตร คะแนนรวม สัดส่วนผู้ใช้ และ Top 5 นักรีไซเคิล) เป็นไฟล์ PDF พร้อมดาวน์โหลดข้อมูลผู้ใช้เป็น CSV',
        en: 'Enables Admins to print/save visual analytics (users, partner shops, total points, user ratio chart, Top 5 recyclers) as PDF and export member datasets to CSV.',
        jp: '利用者数・提携店舗数・総ポイント・利用者構成比・上位5名ランキングなどの統計をPDF保存し、会員データをCSV出力できます。',
      },
    },
    {
      id: 'out-lcd-standby',
      sectionNo: '3.11.2.1',
      category: 'soft-copy-lcd',
      figureKey: 'fig-3-33',
      figureNo: { th: 'รูปที่ 3.33', en: 'Figure 3.33', jp: '図 3.33' },
      title: { th: 'หน้าจอ LCD สถานะรอรับคำสั่ง (Standby)', en: 'Hardware LCD Standby Screen', jp: 'LCD待機画面（Standby）' },
      caption: { th: 'หน้าจอ LCD สถานะรอรับคำสั่งและสรุปความคืบหน้าเป้าหมายของชุมชน', en: 'LCD Standby screen displaying BANG KHIAN ECO-HUB & Village Goal bar', jp: '待機状態および地域目標進捗バーを表示するLCD画面' },
      description: {
        th: 'แสดงชื่อโครงการ "BANG KHIAN ECO-HUB" ช่องกรอกหมายเลขโทรศัพท์ แถบความคืบหน้าเป้าหมายชุมชน (เช่น VILLAGE GOAL: 850/1500) และคำแนะนำเริ่มใช้งาน',
        en: 'Displays the "BANG KHIAN ECO-HUB" header, masked phone input slots, community goal progress bar (e.g., VILLAGE GOAL: 850/1500), and start prompt.',
        jp: '「BANG KHIAN ECO-HUB」タイトル、電話番号入力欄、地域目標進捗バー（例：850/1500）、開始案内を表示します。',
      },
    },
    {
      id: 'out-lcd-active',
      sectionNo: '3.11.2.1',
      category: 'soft-copy-lcd',
      figureKey: 'fig-3-34',
      figureNo: { th: 'รูปที่ 3.34', en: 'Figure 3.34', jp: '図 3.34' },
      title: { th: 'หน้าจอ LCD สถานะกำลังทำรายการ (HERO SESSION ACTIVE)', en: 'Hardware LCD Active Session Counter', jp: 'LCD投入受付画面（HERO SESSION ACTIVE）' },
      caption: { th: 'หน้าจอ LCD สถานะกำลังทำรายการและนับจำนวนขวดแบบเรียลไทม์', en: 'LCD active counting state with masked Recycler ID and real-time bottle counter', jp: 'マスク済み利用者IDとリアルタイム投入本数を表示するLCD画面' },
      description: {
        th: 'แสดงหัวข้อ "HERO SESSION ACTIVE" พร้อมเซ็นเซอร์เบอร์โทรศัพท์เพื่อความเป็นส่วนตัว (เช่น 083-XXX-237) ตัวเลขจำนวนขวดขนาดใหญ่แบบเรียลไทม์ และคำสั่งกด [*] เมื่อเสร็จสิ้น',
        en: 'Displays "HERO SESSION ACTIVE", privacy-masked phone ID (e.g., 083-XXX-237), large real-time bottle counter, and "[*] FINISH" instruction.',
        jp: 'プライバシー保護のため電話番号の一部を伏せたID（083-XXX-237）と大きなリアルタイム本数カウント、「[*] FINISH」案内を表示。',
      },
    },
    {
      id: 'out-lcd-perspective',
      sectionNo: '3.11.2.1',
      category: 'soft-copy-lcd',
      figureKey: 'fig-3-35',
      figureNo: { th: 'รูปที่ 3.35', en: 'Figure 3.35', jp: '図 3.35' },
      title: { th: 'มุมมองหน้าตู้จริงขณะหยอดขวด', en: 'Physical Bin User Perspective', jp: '実機投入時の利用者視点' },
      caption: { th: 'หน้าจอ LCD สรุปจำนวนขวดในมุมมองของผู้ใช้งานขณะทำการหยอดขวด', en: 'Top-down user view of the yellow Eco-Bottle bin showing chute, keypad, QR sticker, and LCD', jp: '投入口・キーパッド・QR案内・LCDを一体配置した実機上面ビュー' },
      description: {
        th: 'การจัดวางช่องรับขวดพร้อมฝาเปิด-ปิด แป้นกดรหัส หน้าจอ LCD และคิวอาร์โค้ดสแกนเพิ่มเพื่อน LINE OA บริเวณฝาตู้สีเหลืองให้มองเห็นและใช้งานได้สะดวก',
        en: 'Ergonomic top-deck layout integrating the motorized bottle chute, 4×3 keypad, TFT LCD screen, and LINE OA QR code on the bright yellow enclosure.',
        jp: '鮮やかな黄色の筐体上面に、自動開閉投入口・キーパッド・LCD・LINE OA登録用QRコードを分かりやすく配置しています。',
      },
    },
    {
      id: 'out-lcd-saving',
      sectionNo: '3.11.2.1',
      category: 'soft-copy-lcd',
      figureKey: 'fig-3-36',
      figureNo: { th: 'รูปที่ 3.36', en: 'Figure 3.36', jp: '図 3.36' },
      title: { th: 'หน้าจอ LCD สถานะกำลังบันทึกข้อมูล', en: 'Hardware LCD Saving State', jp: 'LCDデータ保存中画面（SAVING...）' },
      caption: { th: 'หน้าจอ LCD ในสถานะกำลังบันทึกข้อมูล', en: 'LCD "SAVING..." state while syncing session data to Google Sheets', jp: 'クラウドへデータ送信・保存中のLCD表示画面' },
      description: {
        th: 'แสดงข้อความ "SAVING..." ขณะที่บอร์ด ESP32 ส่งแพ็กเกจข้อมูลจำนวนขวดและหมายเลขโทรศัพท์ขึ้นสู่ฐานข้อมูลคลาวด์ Google Sheets ผ่าน HTTPS',
        en: 'Displays "SAVING..." while ESP32 transmits the finalized bottle tally and user phone ID to Google Sheets over HTTPS.',
        jp: 'ESP32が確定した本数と電話番号をHTTPS経由でGoogle Sheetsへ送信・保存している間「SAVING...」と表示します。',
      },
    },
    {
      id: 'out-line-oa',
      sectionNo: '3.11.2.2',
      category: 'soft-copy-line',
      figureKey: 'fig-3-37',
      figureNo: { th: 'รูปที่ 3.37', en: 'Figure 3.37', jp: '図 3.37' },
      title: { th: 'หน้าจอแสดงผลผ่านแอปพลิเคชัน LINE OA', en: 'LINE Official Account Interactive Output', jp: 'LINE公式アカウント画面出力' },
      caption: { th: 'แสดงสิ่งนำออกประเภทหน้าจอบนแอปพลิเคชัน LINE', en: 'LINE OA chat interface displaying registration guide, point updates, QR coupons, and Rich Menu', jp: 'LINE OAチャット上の登録手順・ポイント通知・リッチメニュー表示' },
      description: {
        th: 'โต้ตอบและแสดงข้อมูลส่วนบุคคลทางสมาร์ตโฟน ทั้งวิธีลงทะเบียน ยอดคะแนนสะสม คิวอาร์โค้ดคูปองส่วนลด และกระดานผู้นำ (Leaderboard) 5 อันดับแรก',
        en: 'Delivers personal account instructions, live point balances, redeemable QR coupons, and a graphical Top 5 Recycler Leaderboard right inside LINE.',
        jp: 'LINEチャット上で登録方法、リアルタイムポイント残高、QR割引クーポン、上位5名リーダーボードを分かりやすく表示します。',
      },
    },
    {
      id: 'out-admin-popup',
      sectionNo: '3.11.2.3',
      category: 'soft-copy-admin',
      figureKey: 'fig-3-38',
      figureNo: { th: 'รูปที่ 3.38', en: 'Figure 3.38', jp: '図 3.38' },
      title: { th: 'หน้าต่างแจ้งเตือนสร้างบัญชีทีมงานสำเร็จ', en: 'Staff Account Created Notification Popup', jp: 'スタッフアカウント作成完了通知ポップアップ' },
      caption: { th: 'หน้าต่างแจ้งเตือน (Popup) การสร้างบัญชีทีมงานสำเร็จ', en: 'Eco-Hub Command Center confirmation toast after Invite-Key registration', jp: '招待キー登録成功時のEco-Hub Command Center通知ポップアップ' },
      description: {
        th: 'แสดงแถบแจ้งเตือนยืนยันเมื่อทีมงานสมัครบัญชีด้วยรหัสเชิญสำเร็จ พร้อมนำกลับสู่หน้าเข้าสู่ระบบ Command Center',
        en: 'Displays an instant confirmation toast upon successful staff registration via Invite Key and prompts login to Command Center.',
        jp: '招待キーによるスタッフ登録完了時に確認トーストを表示し、Command Centerへのログインを促します。',
      },
    },
    {
      id: 'out-admin-rbac',
      sectionNo: '3.11.2.3',
      category: 'soft-copy-admin',
      figureKey: 'fig-3-39',
      figureNo: { th: 'รูปที่ 3.39', en: 'Figure 3.39', jp: '図 3.39' },
      title: { th: 'หน้าจอจัดการผู้ใช้งานมุมมอง Admin (มีสิทธิ์ลบข้อมูล)', en: 'Admin Role User Table (Full Delete Permission)', jp: 'Admin権限の会員管理画面（削除権限あり）' },
      caption: { th: 'หน้าจอระบบจัดการผู้ใช้งานในมุมมองของ Admin ที่มีสิทธิ์ลบข้อมูล', en: 'Admin (STF-003) view with active point adjustments, CSV download, and red Delete controls', jp: 'Admin（STF-003）視点：ポイント調整・CSV出力・赤色削除ボタン有効' },
      description: {
        th: 'ผู้ดูแลระบบระดับ Admin (เช่น STF-003) สามารถเข้าถึงทุกเมนู รวมถึงแท็บ "ระบบแอดมิน" ปุ่มปรับคะแนน และปุ่ม "ลบ" ข้อมูลบัญชีผู้ใช้งานได้ครบถ้วน',
        en: 'Admin-level accounts (e.g., STF-003) see the Admin Settings tab, live point controls (+1/+10/-1), CSV export, and active Delete buttons.',
        jp: 'Admin権限アカウント（STF-003等）は管理者設定タブ、ポイント調整、CSV出力、および会員削除ボタンすべてを利用可能です。',
      },
    },
    {
      id: 'out-mod-rbac',
      sectionNo: '3.11.2.3',
      category: 'soft-copy-admin',
      figureKey: 'fig-3-40',
      figureNo: { th: 'รูปที่ 3.40', en: 'Figure 3.40', jp: '図 3.40' },
      title: { th: 'หน้าจอจัดการผู้ใช้งานมุมมอง Moderator (จำกัดสิทธิ์)', en: 'Moderator Role User Table (Restricted Delete)', jp: 'Moderator権限の会員管理画面（削除制限）' },
      caption: { th: 'หน้าจอระบบจัดการผู้ใช้งานในมุมมองของผู้ช่วย (Moderator) ที่ถูกจำกัดสิทธิ์การลบข้อมูล', en: 'Moderator (STF-002) view displaying disabled "No Permission" delete controls', jp: 'Moderator（STF-002）視点：削除ボタンが「権限なし」無効化' },
      description: {
        th: 'ผู้ช่วยผู้ดูแลระบบระดับ Moderator (เช่น STF-002) สามารถดูสถิติและปรับคะแนนได้ แต่ระบบซ่อนแท็บตั้งค่าแอดมินและปิดปุ่มลบเป็นสถานะ "ไม่มีสิทธิ์" (Disabled) เพื่อความปลอดภัยของข้อมูล',
        en: 'Moderator accounts (e.g., STF-002) can view dashboards and adjust points, while Admin Settings are hidden and Delete actions are locked as "No Permission" (Disabled).',
        jp: 'Moderator権限（STF-002等）は統計閲覧とポイント調整のみ可能で、管理設定タブは非表示、削除操作は「権限なし」で無効化されます。',
      },
    },
  ],
};

export const inputDesigns: InputDesignsData = {
  sectionNo: '3.12',
  title: {
    th: 'การออกแบบสิ่งนำเข้า (Input Design)',
    en: 'Input Design (Data & Screen Interfaces)',
    jp: '入力設計（データ設計および画面インターフェース）',
  },
  dataDesignTitle: {
    th: '3.12.1 การออกแบบข้อมูลนำเข้า (Input Data Design)',
    en: '3.12.1 Input Data Specifications',
    jp: '3.12.1 入力データ設計',
  },
  dataSpecs: [
    {
      sectionNo: '3.12.1.1',
      title: { th: 'ข้อมูลหมายเลขโทรศัพท์และข้อมูลฮาร์ดแวร์ (Hardware Input)', en: 'Phone Number & Sensor Hardware Input', jp: '電話番号およびハードウェア入力' },
      dataType: { th: 'ตัวเลข (Numeric / 10 หลัก + สัญญาณนับขวด)', en: 'Numeric (10-digit phone + digital bottle pulse)', jp: '数値データ（10桁電話番号＋IR検知パルス）' },
      description: {
        th: 'หมายเลขโทรศัพท์ที่ผู้ใช้งานป้อนผ่านแป้นกด (Keypad) หน้าตู้เพื่อยืนยันตัวตน และจำนวนขวดที่รับเข้าอัตโนมัติผ่านเซนเซอร์อินฟราเรดภายในตู้',
        en: '10-digit phone numbers entered on the physical keypad for identification, paired with automated bottle counts captured by the internal IR sensor.',
        jp: '本人確認用に前面キーパッドから入力される電話番号と、内部IRセンサにより自動計測されるボトル本数データ。',
      },
    },
    {
      sectionNo: '3.12.1.2',
      title: { th: 'ข้อมูลการเข้าสู่ระบบและรหัสเชิญ (Login & Invite Key)', en: 'Authentication & Invite Key Input', jp: 'ログイン情報および招待キー入力' },
      dataType: { th: 'ตัวอักษรและตัวเลข (String / ECO-XXXXX)', en: 'Alphanumeric String (Username, Password, ECO-XXXXX)', jp: '英数字文字列（ユーザー名・パスワード・ECO-XXXXX）' },
      description: {
        th: 'ชื่อผู้ใช้และรหัสผ่านสำหรับทีมงานเข้าสู่ระบบแดชบอร์ด และรหัสเชิญ (Invite Key) ที่กำหนดระดับสิทธิ์สำหรับการสมัครสมาชิกทีมงานใหม่',
        en: 'Staff credentials (username/password) for Command Center access, plus role-bound Invite Keys (ECO-XXXXX) required to register new staff accounts.',
        jp: '管理画面ログイン用のID・パスワード、および新規スタッフ登録時に権限レベルを紐付ける招待キー（ECO-XXXXX）。',
      },
    },
    {
      sectionNo: '3.12.1.3',
      title: { th: 'ข้อมูลคำสั่งจัดการหลังบ้านและแอปพลิเคชัน (Management & App Input)', en: 'Admin & LINE App Command Input', jp: '管理操作およびLINEアプリコマンド入力' },
      dataType: { th: 'คำสั่งโต้ตอบ (Action Commands / Touch Events)', en: 'Action Commands & Rich Menu Tap Events', jp: '操作コマンドおよびリッチメニュータップイベント' },
      description: {
        th: 'คำสั่งปรับเพิ่ม/ลดคะแนนและจัดการสมาชิกของผู้ดูแลระบบผ่านเว็บแอป รวมถึงคำสั่งที่ประชาชนและร้านค้ากดผ่านเมนูกราฟิก (Rich Menu) บน LINE OA',
        en: 'Point adjustment and user-management commands entered by admins in the web dashboard, plus single-tap Rich Menu commands sent by residents and shops in LINE.',
        jp: '管理者によるポイント増減・アカウント管理操作、ならびに住民・店舗がLINEリッチメニューから送信するワンタップコマンド。',
      },
    },
  ],
  screenDesignTitle: {
    th: '3.12.2 การออกแบบจอภาพรับข้อมูล (Screen Design)',
    en: '3.12.2 Input Screen & Interface Design',
    jp: '3.12.2 入力画面・インターフェース設計',
  },
  screens: [
    {
      id: 'in-keypad',
      sectionNo: '3.12.2.1',
      category: 'input-hardware',
      figureKey: 'fig-3-41',
      figureNo: { th: 'รูปที่ 3.41', en: 'Figure 3.41', jp: '図 3.41' },
      title: { th: 'ส่วนรับข้อมูลแป้นกด 4x3 บริเวณหน้าตู้', en: 'Physical 4×3 Keypad Input Module', jp: '回収機前面 4×3物理キーパッド入力部' },
      caption: { th: 'ส่วนควบคุมแป้นกดเพื่อรับข้อมูลบริเวณหน้าตู้รับขวด', en: 'Real-world user entering phone number on the tactile 4×3 keypad next to LCD', jp: '前面の物理4×3キーパッドで電話番号を入力する実機操作画面' },
      description: {
        th: 'แป้นกดปุ่มจริงขนาด 4×3 ติดตั้งคู่กับหน้าจอ LCD แยกสัดส่วนชัดเจน ผู้ใช้กดเบอร์โทรศัพท์ 10 หลักแล้วกดปุ่มดอกจัน (*) เพื่อยืนยันคำสั่งโดยไม่ต้องใช้บัตรหรือแอปเพิ่มเติม',
        en: 'Tactile 4×3 physical keypad mounted beside the LCD; residents key in their 10-digit phone number and press (*) to confirm—familiar like an ATM.',
        jp: 'LCD横に配置された物理4×3キーパッド。ATM感覚で10桁の電話番号を入力し、（*）キーで確定するだけで本人確認が完了します。',
      },
    },
    {
      id: 'in-login',
      sectionNo: '3.12.2.2',
      category: 'input-admin',
      figureKey: 'fig-3-42',
      figureNo: { th: 'รูปที่ 3.42', en: 'Figure 3.42', jp: '図 3.42' },
      title: { th: 'หน้าจอเข้าสู่ระบบ (Login) สำหรับทีมงาน', en: 'Eco-Hub Center Staff Login Form', jp: 'スタッフ用ログイン画面（Eco-Hub Center）' },
      caption: { th: 'การออกแบบหน้าจอรับข้อมูลเพื่อเข้าสู่ระบบ (Login) สำหรับทีมงาน', en: 'Clean staff login form with Username, Password, Login button, and Invite Key registration link', jp: 'ユーザー名・パスワード・招待キー登録リンクを備えたログイン画面' },
      description: {
        th: 'ออกแบบในรูปแบบกล่องรับข้อมูล (Form) ที่เรียบง่าย ประกอบด้วยช่องชื่อผู้ใช้ รหัสผ่าน ปุ่มเข้าสู่ระบบสีเขียว และปุ่มสมัครสมาชิกด้วยรหัสเชิญ',
        en: 'Structured authentication card featuring Username and Password fields, a high-contrast green Login CTA, and a secondary Invite Key registration option.',
        jp: 'ユーザー名・パスワード入力欄、視認性の高い緑色のログインボタン、および招待キー登録ボタンを備えたシンプルなフォーム設計。',
      },
    },
    {
      id: 'in-invite-key',
      sectionNo: '3.12.2.2',
      category: 'input-admin',
      figureKey: 'fig-3-43',
      figureNo: { th: 'รูปที่ 3.43', en: 'Figure 3.43', jp: '図 3.43' },
      title: { th: 'หน้าจอยืนยันรหัสเชิญ (Invite Key)', en: 'Invite Key Verification Screen', jp: '招待キー（Invite Key）認証画面' },
      caption: { th: 'การออกแบบหน้าจอรับข้อมูลรหัสเชิญ (Invite Key) สำหรับการสมัครสมาชิกใหม่', en: 'Invite Key verification prompt accepting ECO-XXXXX format with yellow Verify CTA', jp: 'ECO-XXXXX形式の招待キー入力欄と黄色検証ボタンの認証画面' },
      description: {
        th: 'มีช่องกรอกรหัสเชิญรูปแบบ "ECO-XXXXX" และปุ่มตรวจสอบรหัสสีเหลือง เพื่อคัดกรองสิทธิ์ก่อนเปิดให้สร้างบัญชีทีมงานใหม่ได้อย่างปลอดภัย',
        en: 'Dedicated verification gate prompting for an admin-issued "ECO-XXXXX" code with a prominent yellow Verify button to prevent unauthorized staff signups.',
        jp: '管理者が発行した「ECO-XXXXX」コードを入力し、黄色の検証ボタンで確認することで不正なスタッフ登録を防止します。',
      },
    },
    {
      id: 'in-admin-points',
      sectionNo: '3.12.2.3',
      category: 'input-admin',
      figureKey: 'fig-3-44',
      figureNo: { th: 'รูปที่ 3.44', en: 'Figure 3.44', jp: '図 3.44' },
      title: { th: 'หน้าจอปรับคะแนนและจัดการผู้ใช้งานหลังบ้าน', en: 'Web Management Point Adjustment Controls', jp: '管理画面のポイント調整・会員管理ツール' },
      caption: { th: 'การออกแบบหน้าจอรับข้อมูลเพื่อปรับคะแนนและจัดการผู้ใช้งานในมุมมองผู้ดูแลระบบ', en: 'User table with right-aligned +1, +10, -1 point adjustment buttons and Delete actions', jp: 'テーブル右端に+1・+10・-1ポイント調整および削除ツールを配置した画面' },
      description: {
        th: 'จัดวางปุ่มปรับคะแนน (+1, +10, -1) และปุ่มลบข้อมูลไว้ด้านขวาสุดของตารางรายชื่อ พร้อมช่องค้นหาเบอร์โทรศัพท์หรือ LINE ID เพื่อให้ผู้ดูแลแก้ไขข้อผิดพลาดได้ทันที',
        en: 'Places quick point-adjustment buttons (+1, +10, -1) and Delete controls on the right edge of the searchable user table for immediate error correction.',
        jp: '検索可能な会員テーブルの右端に+1・+10・-1ポイント調整ボタンと削除ボタンを配置し、トラブル時の迅速な修正を実現します。',
      },
    },
    {
      id: 'in-richmenu-user',
      sectionNo: '3.12.2.4',
      category: 'input-line',
      figureKey: 'fig-3-45',
      figureNo: { th: 'รูปที่ 3.45', en: 'Figure 3.45', jp: '図 3.45' },
      title: { th: 'เมนูกราฟิก (Rich Menu) โหมดชาวบ้านทั่วไป', en: 'LINE OA Resident Mode Rich Menu', jp: 'LINE OA 住民モード・リッチメニュー' },
      caption: { th: 'การออกแบบเมนูรับคำสั่ง (Rich Menu) ของชาวบ้านทั่วไปบนแอปพลิเคชัน LINE', en: '5-tile graphical Rich Menu for residents: Check Points, Redeem Coupon, Leaderboard, Register Guide, Shop Mode', jp: 'ポイント確認・クーポン交換・ランキング・登録方法・店舗モードの5ボタン構成' },
      description: {
        th: 'ใช้ปุ่มไอคอนขนาดใหญ่ 5 ปุ่มที่เข้าใจง่ายสำหรับทุกช่วงวัย ได้แก่ เช็คคะแนน, แลกคูปอง, อันดับ, วิธีลงทะเบียน (สำหรับสมาชิกใหม่), และสลับไปโหมดร้านค้า',
        en: 'Large, age-friendly 5-tile menu offering one-tap access to Check Points, Redeem Coupon, Leaderboard, How to Register, and Switch to Shop Mode.',
        jp: '全世代が直感的に押せる大型アイコンの5タイル構成：ポイント確認、クーポン交換、ランキング、登録方法、店舗モード切替。',
      },
    },
    {
      id: 'in-richmenu-shop',
      sectionNo: '3.12.2.4',
      category: 'input-line',
      figureKey: 'fig-3-46',
      figureNo: { th: 'รูปที่ 3.46', en: 'Figure 3.46', jp: '図 3.46' },
      title: { th: 'เมนูกราฟิก (Rich Menu) โหมดร้านค้าพันธมิตร', en: 'LINE OA Partner Shop Mode Rich Menu', jp: 'LINE OA 提携店舗モード・リッチメニュー' },
      caption: { th: 'การออกแบบเมนูรับคำสั่ง (Rich Menu) ของร้านค้าบนแอปพลิเคชัน LINE', en: '3-tile Shop Mode Rich Menu: Scan Coupon QR Code, Redemption Guide, Switch to Resident Mode', jp: 'QRクーポン読取・受取手順・住民モード切替の3ボタン構成' },
      description: {
        th: 'ออกแบบให้ร้านค้าพันธมิตรใช้งานได้รวดเร็วใน 3 ปุ่มหลัก ได้แก่ สแกนคูปอง QR Code (ปุ่มใหญ่ด้านบน), วิธีรับคูปอง, และสลับกลับโหมดชาวบ้าน',
        en: 'Streamlined 3-button shop interface highlighting a wide "Scan Coupon QR Code" button, Redemption Guide, and Return to Resident Mode.',
        jp: '店頭での素早い対応に特化した3ボタン構成：大型の「QRクーポンスキャン」、受取手順、住民モードへ戻るボタン。',
      },
    },
  ],
};

export const devEnvironment: DevEnvironmentData = {
  hardwareSectionNo: '3.14',
  hardwareTitle: {
    th: 'ระบบเครื่องและอุปกรณ์ที่ใช้ในการพัฒนา',
    en: 'Development Hardware & Equipment',
    jp: '開発に使用したハードウェア・機器構成',
  },
  hardwareItems: [
    {
      id: 'hw-laptop',
      sectionNo: '3.14.1',
      category: 'Laptop',
      name: 'Lenovo Legion 5',
      detail: { th: 'เครื่องคอมพิวเตอร์พกพาหลักสำหรับพัฒนาเฟิร์มแวร์ เว็บแอปพลิเคชัน และจัดทำแผนภาพ', en: 'Primary workstation for firmware coding, web app development, and diagramming.', jp: 'ファームウェア開発・Webアプリ開発・図表作成用のメイン開発機。' },
    },
    {
      id: 'hw-cpu',
      sectionNo: '3.14.2',
      category: 'CPU',
      name: 'AMD Ryzen 7 5800H 3.20 GHz',
      detail: { th: 'หน่วยประมวลผลกลางความเร็วสูงรองรับการคอมไพล์เฟิร์มแวร์ ESP32 และการทดสอบเว็บ', en: 'High-speed 8-core processor for rapid ESP32 compilation and local web testing.', jp: 'ESP32の高速コンパイルとローカルテストを支える8コアCPU。' },
    },
    {
      id: 'hw-ram',
      sectionNo: '3.14.3',
      category: 'RAM',
      name: '16.0 GB',
      detail: { th: 'หน่วยความจำหลักสำหรับเปิด IDE เครื่องมือจำลอง และเบราว์เซอร์ทดสอบหลายหน้าต่างพร้อมกัน', en: 'System memory supporting concurrent IDEs, API testing, and browser debugging.', jp: '複数IDE・APIテスト・ブラウザデバッグの同時実行に対応。' },
    },
    {
      id: 'hw-mcu',
      sectionNo: '3.14.4',
      category: 'Microcontroller',
      name: 'ESP32 × 2 Boards',
      detail: { th: 'แผงวงจรไมโครคอนโทรลเลอร์ ESP32 จำนวน 2 ชุด แบ่งเป็นบอร์ดประมวลผลหลัก (ESP32-S3) และบอร์ดควบคุมระบบเสียง', en: 'Two ESP32 boards separated into the Main Control Board (ESP32-S3) and dedicated Audio Board.', jp: 'メイン制御基板（ESP32-S3）と専用音声制御基板の2枚のESP32マイコン構成。' },
    },
    {
      id: 'hw-modules',
      sectionNo: '3.14.5',
      category: 'Modules',
      name: 'TFT ILI9341, 4×3 Keypad, IR Sensor, I2S DAC + Speaker',
      detail: { th: 'จอแสดงผล TFT LCD รุ่น ILI9341, แป้นกดรหัส Matrix Keypad 4×3, เซนเซอร์อินฟราเรด และโมดูลถอดรหัสเสียง I2S DAC พร้อมลำโพง', en: 'ILI9341 240×320 SPI TFT LCD, 4×3 Matrix Keypad, Infrared object sensor, and I2S DAC amplifier with speaker.', jp: 'ILI9341 TFT LCD、4×3キーパッド、赤外線センサ、I2S DAC音声アンプ＋スピーカー。' },
    },
    {
      id: 'hw-motor',
      sectionNo: '3.14.6',
      category: 'Motor',
      name: 'Servo Motor',
      detail: { th: 'เซอร์โวมอเตอร์สำหรับควบคุมกลไกเปิด-ปิดฝาช่องรับขวดพลาสติกอัตโนมัติพร้อมหน่วงเวลา', en: 'PWM Servo Motor actuating the automated bottle chute lid with anti-cheat timing.', jp: '不正防止遅延付きの自動開閉投入口を駆動するPWMサーボモータ。' },
    },
    {
      id: 'hw-mobile',
      sectionNo: '3.14.7',
      category: 'Mobile',
      name: 'iPhone 16',
      detail: { th: 'สมาร์ตโฟนสำหรับทดสอบการแสดงผลแอปพลิเคชัน LINE OA, Rich Menu และการสแกนคูปอง QR Code', en: 'Test smartphone for validating LINE OA responsiveness, Rich Menus, and QR code scanning.', jp: 'LINE OA画面表示・リッチメニュー・QRコードスキャン検証用の実機スマートフォン。' },
    },
  ],
  softwareSectionNo: '3.15',
  softwareTitle: {
    th: 'โปรแกรมและแพลตฟอร์มทั้งหมดที่ใช้ในการพัฒนา',
    en: 'Development Software & Cloud Platforms',
    jp: '開発に使用したソフトウェア・プラットフォーム一覧',
  },
  softwareItems: [
    {
      id: 'sw-arduino',
      sectionNo: '3.15.1',
      category: 'Embedded IDE',
      name: 'Arduino IDE',
      detail: { th: 'ใช้สำหรับเขียนชุดคำสั่งควบคุมด้วยภาษา C/C++ คอมไพล์ และอัปโหลดเฟิร์มแวร์ลงบอร์ด ESP32 ทั้งสองชุด', en: 'Used to write C/C++ firmware, compile, and flash both Main and Audio ESP32 boards.', jp: 'C/C++ファームウェアの記述・コンパイルおよび両ESP32基板への書き込みに使用。' },
    },
    {
      id: 'sw-gas',
      sectionNo: '3.15.2',
      category: 'Cloud API & Web App',
      name: 'Google Apps Script',
      detail: { th: 'ใช้เขียน API ด้วยภาษา JavaScript เชื่อมต่อฮาร์ดแวร์เข้ากับฐานข้อมูล และสร้างเว็บแอปพลิเคชันระบบจัดการหลังบ้าน (Admin Dashboard)', en: 'JavaScript serverless API bridging ESP32 hardware, Google Sheets, and hosting the Admin Dashboard web app.', jp: 'ハードウェアとDBを接続するJavaScript製API、および管理者ダッシュボードの構築基盤。' },
    },
    {
      id: 'sw-sheets',
      sectionNo: '3.15.3',
      category: 'Cloud Database',
      name: 'Google Sheets',
      detail: { th: 'ใช้เป็นฐานข้อมูลกลาง (Database) จัดเก็บข้อมูลบัญชีผู้ใช้งาน คะแนนสะสม ประวัติการหยอดขวด คูปอง และสิทธิ์ทีมงาน', en: 'Cloud spreadsheet database storing user accounts, point balances, bottle transactions, coupons, and staff roles.', jp: '利用者アカウント、ポイント残高、投入履歴、クーポン、管理権限を一元保存するクラウドDB。' },
    },
    {
      id: 'sw-line',
      sectionNo: '3.15.4',
      category: 'Messaging Platform',
      name: 'LINE Messaging API',
      detail: { th: 'ใช้พัฒนาระบบแชทบอท สร้างเมนูกราฟิก (Rich Menu) ทั้งโหมดชาวบ้านและร้านค้า รวมถึงส่งข้อความแจ้งเตือนอัตโนมัติ', en: 'Powers the interactive chatbot, dual Resident/Shop Rich Menus, and real-time push notifications.', jp: '双方向チャットボット、住民／店舗向けリッチメニュー、および自動プッシュ通知を実現。' },
    },
    {
      id: 'sw-github',
      sectionNo: '3.15.5',
      category: 'OTA & Hosting',
      name: 'GitHub',
      detail: { th: 'ใช้สำหรับฝากไฟล์เฟิร์มแวร์ (.bin) เพื่อรองรับระบบอัปเดตชุดคำสั่งไร้สายผ่าน Wi-Fi (OTA Update) ให้กับตัวเครื่องโดยไม่ต้องถอดสาย', en: 'Hosts compiled firmware binaries (.bin) enabling wireless Over-The-Air (OTA) updates over Wi-Fi.', jp: 'コンパイル済みファームウェア（.bin）をホストし、Wi-Fi経由の無線OTAアップデートを実現。' },
    },
    {
      id: 'sw-drawio',
      sectionNo: '3.15.6',
      category: 'System Modeling',
      name: 'Draw.io',
      detail: { th: 'ใช้สำหรับออกแบบและวาดแผนภาพการทำงาน (UML Diagram) รวมถึงแผนภาพความสัมพันธ์ฐานข้อมูล (ER Diagram) ประกอบเล่มวิจัย', en: 'Used to author all UML diagrams (Use Case, Class, Sequence, Activity, State) and the ER Database Diagram.', jp: '各種UML図（ユースケース・クラス・シーケンス・アクティビティ・状態遷移）およびER図の作成に使用。' },
    },
  ],
};
