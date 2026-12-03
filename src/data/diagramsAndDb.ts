export type Lang = 'th' | 'en' | 'jp';

export interface LocalizedText {
  th: string;
  en: string;
  jp: string;
}

export interface UseCaseActor {
  id: string;
  name: LocalizedText;
  role: LocalizedText;
}

export interface UseCaseItem {
  id: string;
  tableNo: LocalizedText;
  title: LocalizedText;
  primaryActor: LocalizedText;
  stakeholderActor: LocalizedText;
  relationships?: LocalizedText[];
  mainFlow: LocalizedText[];
  preCondition: LocalizedText;
  postCondition: LocalizedText;
}

export interface UseCaseOverviewData {
  sectionNo: string;
  title: LocalizedText;
  description: LocalizedText;
  figureKey: string;
  figureNo: LocalizedText;
  caption: LocalizedText;
  actors: UseCaseActor[];
  useCases: UseCaseItem[];
}

export interface ClassAttribute {
  name: string;
  type: string;
  description: LocalizedText;
}

export interface ClassEntity {
  no: number;
  name: string;
  role: LocalizedText;
  attributes: ClassAttribute[];
  methods: string[];
}

export interface ClassRelationship {
  from: string;
  to: string;
  type: 'Association' | 'Composition' | 'Dependency';
  multiplicity: string;
  label: LocalizedText;
}

export interface ClassDiagramData {
  sectionNo: string;
  title: LocalizedText;
  description: LocalizedText;
  figureKey: string;
  figureNo: LocalizedText;
  caption: LocalizedText;
  classes: ClassEntity[];
  relationships: ClassRelationship[];
}

export interface SequenceDiagramItem {
  id: string;
  ucId: string;
  figureKey: string;
  figureNo: LocalizedText;
  title: LocalizedText;
  caption: LocalizedText;
  participants: LocalizedText[];
  steps: LocalizedText[];
  hasLoopNote?: LocalizedText;
}

export interface ActivityDiagramItem {
  id: string;
  ucId: string;
  figureKey: string;
  figureNo: LocalizedText;
  title: LocalizedText;
  caption: LocalizedText;
  swimlanes: LocalizedText[];
  steps: LocalizedText[];
}

export interface StateTransition {
  event: LocalizedText;
  guard?: LocalizedText;
  target: string;
}

export interface StateNode {
  id: string;
  label: LocalizedText;
  badgeColor: 'emerald' | 'amber' | 'sky' | 'violet' | 'rose' | 'slate';
  description: LocalizedText;
  transitions: StateTransition[];
}

export interface StateDiagramData {
  sectionNo: string;
  title: LocalizedText;
  description: LocalizedText;
  narrative: LocalizedText;
  figureKey: string;
  figureNo: LocalizedText;
  caption: LocalizedText;
  states: StateNode[];
}

export interface DbColumn {
  field: string;
  type: string;
  size: string;
  description: LocalizedText;
  key: 'PK' | 'FK' | '-';
  linkedTable: string;
}

export interface DbTableSpec {
  id: string;
  sectionNo: string;
  tableNo: LocalizedText;
  tableName: string;
  displayName: LocalizedText;
  description: LocalizedText;
  columns: DbColumn[];
}

export interface DatabaseDesignData {
  sectionNo: string;
  title: LocalizedText;
  erSectionNo: string;
  erTitle: LocalizedText;
  erDescription: LocalizedText;
  erFigureKey: string;
  erFigureNo: LocalizedText;
  erCaption: LocalizedText;
  erRelationships: {
    from: string;
    to: string;
    cardinality: string;
    label: LocalizedText;
  }[];
  tablesSectionNo: string;
  tablesTitle: LocalizedText;
  tables: DbTableSpec[];
}

export const useCaseOverview: UseCaseOverviewData = {
  sectionNo: '3.6',
  title: {
    th: 'Use Case Diagram และ Use Case Description',
    en: 'Use Case Diagram & Descriptions (UC01–UC09)',
    jp: 'ユースケース図およびユースケース記述（UC01〜UC09）',
  },
  description: {
    th: 'แผนภาพระบุเหตุการณ์ (Event) และสถานการณ์การทำงานต่อเนื่อง (Scenario) แสดงผู้กระทำ (Actor) และการตอบสนองของระบบตู้รับขวดรีไซเคิลอัจฉริยะ (Community Eco-Bottle) ครอบคลุม 9 กระบวนการหลัก',
    en: 'Defines system requirements from an external actor perspective, mapping all 9 core operational scenarios, actor interactions, and include/extend relationships of the Community Eco-Bottle system.',
    jp: '外部アクターの視点からシステム要件を定義し、Community Eco-Bottleの9つの主要業務シナリオおよびinclude/extend関係を網羅したユースケース設計です。',
  },
  figureKey: 'fig-3-11',
  figureNo: { th: 'รูปที่ 3.11', en: 'Figure 3.11', jp: '図 3.11' },
  caption: {
    th: 'แผนภาพ Use Case ระบบตู้รับขวดรีไซเคิลอัจฉริยะ (Community Eco-Bottle)',
    en: 'Use Case Diagram of the Community Eco-Bottle System',
    jp: 'スマート・エコボトル回収機システム ユースケース図',
  },
  actors: [
    {
      id: 'user',
      name: { th: 'ผู้ใช้งาน (User)', en: 'User (Resident)', jp: '利用者（User）' },
      role: { th: 'สมัครสมาชิก เข้าสู่ระบบ หยอดขวดสะสมคะแนน ตรวจสอบคะแนน และแลกคูปองส่วนลด', en: 'Registers, logs in, deposits bottles for points, checks points, and redeems discount coupons.', jp: '会員登録、ログイン、ボトル投入によるポイント獲得、残高確認、割引クーポン交換を行う。' },
    },
    {
      id: 'shop',
      name: { th: 'ร้านค้าพันธมิตร (Shop)', en: 'Partner Shop', jp: '提携店舗（Shop）' },
      role: { th: 'เข้าใช้งานโหมดร้านค้า สแกน QR Code เพื่อตรวจสอบและยืนยันการใช้คูปองส่วนลด', en: 'Uses LINE OA Shop Mode to scan, verify, and confirm customer QR discount coupons.', jp: 'LINE OA店舗モードで顧客のQR割引クーポンをスキャン・検証・使用確定する。' },
    },
    {
      id: 'admin',
      name: { th: 'ผู้ดูแลระบบ (Admin)', en: 'System Administrator', jp: 'システム管理者（Admin）' },
      role: { th: 'เข้าสู่ระบบหลังบ้าน จัดการข้อมูลระบบและสมาชิก ดูรายงานสถิติ และส่งออกไฟล์ PDF/CSV', en: 'Logs into Admin Dashboard, manages members/settings, views analytics, and exports PDF/CSV reports.', jp: '管理画面にログインし、システム・会員管理、統計レポート閲覧、PDF/CSV出力を行う。' },
    },
    {
      id: 'line-api',
      name: { th: 'ระบบ LINE API (System Actor)', en: 'LINE API (System Actor)', jp: 'LINE API（システムアクター）' },
      role: { th: 'รับ Webhook/Payload จากระบบหลักและส่งข้อความแจ้งเตือนคะแนน คูปอง และสถานะตู้ผ่าน LINE', en: 'Receives webhook payloads and delivers real-time point, coupon, and bin alerts via LINE.', jp: 'メインシステムからのWebhookを受信し、ポイント・クーポン・満杯通知をLINEへ配信する。' },
    },
  ],
  useCases: [
    {
      id: 'UC01',
      tableNo: { th: 'ตารางที่ 3.2', en: 'Table 3.2', jp: '表 3.2' },
      title: { th: 'สมัครสมาชิก (Register)', en: 'Register Account', jp: '会員登録（Register）' },
      primaryActor: { th: 'ผู้ใช้งาน (User)', en: 'User', jp: '利用者（User）' },
      stakeholderActor: { th: 'ผู้ดูแลระบบ (Admin)', en: 'Admin', jp: '管理者（Admin）' },
      relationships: [{ th: '<<extend>> เข้าสู่ระบบ (UC02)', en: '<<extend>> Login (UC02)', jp: '<<extend>> ログイン（UC02）' }],
      mainFlow: [
        { th: 'ผู้ใช้งานเข้าหน้าต่างเข้าสู่ระบบ แต่พบว่ายังไม่มีบัญชี จึงเลือกเมนูสมัครสมาชิก (Extend)', en: 'User opens Login screen without an existing account and selects Register (Extend).', jp: '利用者がログイン画面から未登録のため会員登録メニューを選択する（Extend）。' },
        { th: 'ผู้ใช้งานกรอกหมายเลขโทรศัพท์ 10 หลักและข้อมูลพื้นฐาน', en: 'User enters their 10-digit phone number and basic profile information.', jp: '利用者が10桁の電話番号と基本情報を入力する。' },
        { th: 'ระบบตรวจสอบว่าหมายเลขโทรศัพท์นี้ยังไม่เคยถูกลงทะเบียนในระบบ', en: 'System verifies that the phone number has not been registered previously.', jp: 'システムが電話番号の重複登録がないかを照合する。' },
        { th: 'ระบบบันทึกข้อมูลและสร้างบัญชีใหม่ให้ผู้ใช้งาน', en: 'System saves the record and creates a new user account.', jp: 'システムがデータを保存し、新規利用者アカウントを作成する。' },
      ],
      preCondition: { th: 'ผู้ใช้งานยังไม่มีข้อมูลบัญชีในฐานข้อมูลของระบบ', en: 'User does not yet have an account record in the system database.', jp: '利用者のアカウント情報がデータベースに未登録であること。' },
      postCondition: { th: 'บัญชีผู้ใช้งานถูกสร้างสำเร็จและพร้อมสำหรับการเข้าสู่ระบบ', en: 'User account is successfully created and ready for login.', jp: '新規アカウントが正常に作成され、ログイン可能な状態になること。' },
    },
    {
      id: 'UC02',
      tableNo: { th: 'ตารางที่ 3.3', en: 'Table 3.3', jp: '表 3.3' },
      title: { th: 'เข้าสู่ระบบ (Login)', en: 'System Login', jp: 'ログイン（Login）' },
      primaryActor: { th: 'ผู้ใช้งาน (User), ผู้ดูแลระบบ (Admin)', en: 'User, Admin', jp: '利用者（User）、管理者（Admin）' },
      stakeholderActor: { th: 'ผู้ดูแลระบบ (Admin)', en: 'Admin', jp: '管理者（Admin）' },
      mainFlow: [
        { th: 'ผู้กระทำกรอกข้อมูลยืนยันตัวตน (เช่น หมายเลขโทรศัพท์ หรือ Username/Password)', en: 'Actor enters authentication credentials (phone number or Username/Password).', jp: 'アクターが認証情報（電話番号またはユーザー名・パスワード）を入力する。' },
        { th: 'ระบบส่งข้อมูลไปตรวจสอบกับฐานข้อมูลส่วนกลาง', en: 'System validates credentials against the central cloud database.', jp: 'システムが中央データベースでアカウント情報と権限を照合する。' },
        { th: 'ระบบอนุญาตให้เข้าสู่ระบบและแสดงหน้าจอตามสิทธิ์ (Role) ของผู้กระทำนั้นๆ', en: 'System grants access and loads the interface matching the actor\'s role.', jp: '認証成功後、アクターの権限（Role）に応じた画面を表示する。' },
      ],
      preCondition: { th: 'ผู้กระทำต้องมีข้อมูลบัญชีอยู่ในระบบเรียบร้อยแล้ว', en: 'Actor must already possess a registered account in the system.', jp: 'アクターのアカウントがシステムに登録済みであること。' },
      postCondition: { th: 'ยืนยันตัวตนสำเร็จ และผู้กระทำสามารถเข้าใช้งานฟังก์ชันต่างๆ ได้', en: 'Identity is verified and the actor can access authorized functions.', jp: '本人認証が完了し、権限内の各機能を利用できる状態になること。' },
    },
    {
      id: 'UC03',
      tableNo: { th: 'ตารางที่ 3.4', en: 'Table 3.4', jp: '表 3.4' },
      title: { th: 'หยอดขวดเพื่อสะสมคะแนน', en: 'Deposit Bottles for Points', jp: 'ボトル投入・ポイント獲得' },
      primaryActor: { th: 'ผู้ใช้งาน (User)', en: 'User', jp: '利用者（User）' },
      stakeholderActor: { th: 'ระบบ LINE API, ผู้ดูแลระบบ (Admin)', en: 'LINE API, Admin', jp: 'LINE API、管理者（Admin）' },
      relationships: [{ th: '<<include>> ส่งข้อความแจ้งเตือนผ่าน LINE (UC09)', en: '<<include>> Send LINE Notification (UC09)', jp: '<<include>> LINE通知送信（UC09）' }],
      mainFlow: [
        { th: 'ผู้ใช้งานป้อนหมายเลขโทรศัพท์ผ่าน Keypad หน้าตู้', en: 'User enters phone number via the bin\'s physical Keypad.', jp: '利用者が回収機前面のキーパッドで電話番号を入力する。' },
        { th: 'ระบบตรวจสอบสถานะและส่งให้กลไกเปิดฝาช่องรับขวด', en: 'System verifies status and activates the servo motor to open the bottle chute lid.', jp: 'システムが状態を確認し、サーボ機構で投入口の蓋を開ける。' },
        { th: 'ผู้ใช้งานทำการหยอดขวดพลาสติกลงในตู้', en: 'User inserts plastic bottles into the bin chute.', jp: '利用者がペットボトルを回収機へ投入する。' },
        { th: 'เซนเซอร์ (IR Sensor) ตรวจจับและนับจำนวนขวดที่ร่วงผ่าน', en: 'IR Sensor detects and counts each plastic bottle passing through.', jp: '赤外線センサ（IR）が通過するボトルを検知・カウントする。' },
        { th: 'ระบบประมวลผลเพิ่มคะแนนสะสมและบันทึกลงฐานข้อมูล', en: 'System computes earned points (2 pts/bottle) and saves the transaction to the database.', jp: 'システムが獲得ポイントを加算処理し、データベースへ保存する。' },
        { th: 'ระบบเรียกใช้ฟังก์ชันส่งข้อความแจ้งเตือนผ่าน LINE (Include)', en: 'System invokes LINE Notification (Include UC09) to inform the user.', jp: 'システムがLINE通知機能（Include UC09）を呼び出し結果を通知する。' },
      ],
      preCondition: { th: 'ตู้รับขวดอยู่ในสถานะพร้อมใช้งานและพื้นที่จัดเก็บภายในยังไม่เต็ม', en: 'Smart Bin is Ready and internal storage capacity is not full.', jp: '回収機が待機可能状態であり、内部収容量が満杯でないこと。' },
      postCondition: { th: 'แต้มสะสมถูกอัปเดต ประวัติการหยอดถูกบันทึก และฝาตู้ปิดลง', en: 'Points balance is updated, transaction history is logged, and bin lid closes.', jp: '累計ポイントが更新され、投入履歴が記録され、蓋が閉じること。' },
    },
    {
      id: 'UC04',
      tableNo: { th: 'ตารางที่ 3.5', en: 'Table 3.5', jp: '表 3.5' },
      title: { th: 'ตรวจสอบคะแนน', en: 'Check Points Balance', jp: 'ポイント残高確認' },
      primaryActor: { th: 'ผู้ใช้งาน (User)', en: 'User', jp: '利用者（User）' },
      stakeholderActor: { th: 'ผู้ดูแลระบบ (Admin)', en: 'Admin', jp: '管理者（Admin）' },
      relationships: [{ th: '<<include>> เข้าสู่ระบบ (UC02)', en: '<<include>> Login (UC02)', jp: '<<include>> ログイン（UC02）' }],
      mainFlow: [
        { th: 'ระบบตรวจสอบสถานะการเข้าสู่ระบบของผู้ใช้งาน (Include UC02) หากเข้าสู่ระบบอยู่แล้วจะดำเนินการต่ออัตโนมัติ', en: 'System checks user login state (Include UC02); if authenticated, proceeds automatically.', jp: 'システムがログイン状態を確認（Include UC02）し、認証済みなら自動的に次へ進む。' },
        { th: 'ผู้ใช้งานเลือกเมนูตรวจสอบคะแนน', en: 'User taps "Check Points" on the LINE OA Rich Menu.', jp: '利用者がLINE OAから「ポイント確認」メニューを選択する。' },
        { th: 'ระบบดึงข้อมูลคะแนนสะสมและประวัติการหยอดขวดจากฐานข้อมูล', en: 'System retrieves current accumulated points and deposit history from the database.', jp: 'システムがデータベースから累計ポイントと投入履歴を取得する。' },
        { th: 'ระบบแสดงผลคะแนนสะสมปัจจุบันบนหน้าจอ', en: 'System displays the user\'s up-to-date points balance on screen.', jp: 'システムが現在の累計ポイントを画面に表示する。' },
      ],
      preCondition: { th: 'ผู้ใช้งานมีบัญชีในระบบและเข้าสู่ระบบสำเร็จ', en: 'User has an active account and is authenticated.', jp: '利用者がアカウントを保有し認証済みであること。' },
      postCondition: { th: 'ผู้ใช้งานทราบยอดคะแนนสะสมปัจจุบันของตนเองอย่างถูกต้อง', en: 'User accurately views their current point total.', jp: '利用者が自身の最新ポイント残高を正確に確認できること。' },
    },
    {
      id: 'UC05',
      tableNo: { th: 'ตารางที่ 3.6', en: 'Table 3.6', jp: '表 3.6' },
      title: { th: 'แลกคูปองส่วนลด', en: 'Redeem Discount Coupon', jp: '割引クーポン交換' },
      primaryActor: { th: 'ผู้ใช้งาน (User)', en: 'User', jp: '利用者（User）' },
      stakeholderActor: { th: 'ร้านค้าพันธมิตร (Shop), ระบบ LINE API', en: 'Partner Shop, LINE API', jp: '提携店舗（Shop）、LINE API' },
      relationships: [
        { th: '<<include>> เข้าสู่ระบบ (UC02)', en: '<<include>> Login (UC02)', jp: '<<include>> ログイン（UC02）' },
        { th: '<<include>> ส่งข้อความแจ้งเตือนผ่าน LINE (UC09)', en: '<<include>> Send LINE Notification (UC09)', jp: '<<include>> LINE通知送信（UC09）' },
      ],
      mainFlow: [
        { th: 'ผู้ใช้งานเรียกใช้ฟังก์ชันเข้าสู่ระบบหากยังไม่ได้เข้าจากไลน์ (Include)', en: 'User authenticates if not already linked via LINE (Include UC02).', jp: 'LINE未連携の場合はログインを実行する（Include UC02）。' },
        { th: 'ผู้ใช้งานกดแลกคูปองที่ริชเมนู', en: 'User taps "Redeem Coupon" on the LINE Rich Menu.', jp: '利用者がリッチメニューから「クーポン交換」をタップする。' },
        { th: 'ระบบทำการหักคะแนนสะสมและสร้างรหัส QR Code คูปอง', en: 'System deducts 100 points and generates a unique 5-THB QR Code coupon.', jp: 'システムが100ポイントを差し引き、5バーツ割引QRクーポンコードを生成する。' },
        { th: 'ระบบเรียกใช้ฟังก์ชันส่งข้อความแจ้งเตือนผ่าน LINE (Include)', en: 'System invokes LINE Notification (Include UC09) to deliver the coupon.', jp: 'システムがLINE通知（Include UC09）でクーポンを配信する。' },
      ],
      preCondition: { th: 'ผู้ใช้งานต้องมีคะแนนสะสมเพียงพอตามเงื่อนไขของคูปอง (≥ 100 คะแนน)', en: 'User must hold sufficient accumulated points (≥ 100 points).', jp: '交換条件（100ポイント以上）を満たすポイント残高を保有していること。' },
      postCondition: { th: 'คะแนนสะสมถูกหักออก และระบบออกสิทธิ์คูปองให้ผู้ใช้งานสำเร็จ', en: 'Points are deducted and a valid QR discount coupon is issued to the user.', jp: 'ポイントが減算され、有効な割引クーポン権利が正常に発行されること。' },
    },
    {
      id: 'UC06',
      tableNo: { th: 'ตารางที่ 3.7', en: 'Table 3.7', jp: '表 3.7' },
      title: { th: 'ตรวจสอบและยืนยันคูปอง', en: 'Verify & Confirm Coupon', jp: 'クーポン検証および使用確定' },
      primaryActor: { th: 'ร้านค้าพันธมิตร (Shop)', en: 'Partner Shop', jp: '提携店舗（Shop）' },
      stakeholderActor: { th: 'ผู้ใช้งาน (User), ผู้ดูแลระบบ (Admin)', en: 'User, Admin', jp: '利用者（User）、管理者（Admin）' },
      mainFlow: [
        { th: 'ร้านค้าพันธมิตรเรียกใช้ฟังก์ชันเข้าสู่ระบบหากยังไม่ได้เข้าในไลน์ (Include)', en: 'Partner shop logs into Shop Mode if not yet authenticated in LINE.', jp: '提携店舗がLINE店舗モードで未認証の場合はログインする。' },
        { th: 'ร้านค้าใช้โหมดกล้องในระบบสแกน QR Code คูปองของลูกค้า', en: 'Shop opens the built-in camera scanner to scan the customer\'s QR coupon.', jp: '店舗がスキャン機能で顧客のQRクーポンを読み取る。' },
        { th: 'ระบบนำรหัสที่ได้ไปตรวจสอบความถูกต้อง (สถานะ/วันหมดอายุ)', en: 'System checks the coupon code validity (status and expiration) against the database.', jp: 'システムがデータベースと照合し、クーポンの有効状態・期限を検証する。' },
        { th: 'ระบบแสดงข้อมูลคูปองและมูลค่าส่วนลดบนหน้าจอร้านค้า', en: 'System displays coupon details and 5-THB discount value on the shop screen.', jp: 'システムがクーポン情報と割引額（5バーツ）を店舗画面に表示する。' },
        { th: 'ร้านค้ากดยืนยันการให้ส่วนลดแก่ผู้ใช้งาน', en: 'Shop taps Confirm to grant the discount to the customer.', jp: '店舗が割引適用を確定する。' },
        { th: 'ระบบเปลี่ยนสถานะคูปองเป็น "ถูกใช้งานแล้ว" และบันทึกประวัติให้ร้านค้า', en: 'System updates coupon status to "Used" and logs the redemption for the shop.', jp: 'システムがステータスを「使用済み」へ更新し、店舗の受取履歴を記録する。' },
      ],
      preCondition: { th: 'ลูกค้าแสดง QR Code คูปองที่ยังไม่ถูกตัดสิทธิ์หรือหมดอายุ', en: 'Customer presents an active, unredeemed, non-expired QR coupon.', jp: '顧客が未使用かつ有効期限内のQRクーポンを提示していること。' },
      postCondition: { th: 'คูปองถูกตัดสิทธิ์ไม่สามารถใช้ซ้ำได้ และร้านค้าได้รับบันทึกยอดการรับคูปอง', en: 'Coupon is permanently voided against reuse and shop redemption tally is recorded.', jp: 'クーポンが消込済みとなり再利用不可となり、店舗の受取実績が記録されること。' },
    },
    {
      id: 'UC07',
      tableNo: { th: 'ตารางที่ 3.8', en: 'Table 3.8', jp: '表 3.8' },
      title: { th: 'จัดการข้อมูลระบบและสมาชิก', en: 'Manage System & Members', jp: 'システムおよび会員データ管理' },
      primaryActor: { th: 'ผู้ดูแลระบบ (Admin)', en: 'Admin', jp: '管理者（Admin）' },
      stakeholderActor: { th: 'ผู้ใช้งาน (User), ร้านค้าพันธมิตร (Shop)', en: 'User, Partner Shop', jp: '利用者（User）、提携店舗（Shop）' },
      relationships: [{ th: '<<include>> เข้าสู่ระบบ (UC02)', en: '<<include>> Login (UC02)', jp: '<<include>> ログイン（UC02）' }],
      mainFlow: [
        { th: 'ผู้ดูแลระบบเรียกใช้ฟังก์ชันเข้าสู่ระบบ (Include)', en: 'Administrator authenticates via Login (Include UC02).', jp: '管理者がログイン機能を実行する（Include UC02）。' },
        { th: 'ผู้ดูแลระบบเลือกเมนูจัดการข้อมูลระบบ', en: 'Administrator opens the Data & Member Management menu.', jp: '管理者がデータ管理メニューを選択する。' },
        { th: 'ทำการเพิ่ม ลบ หรือแก้ไข ข้อมูลสมาชิก ข้อมูลร้านค้า หรือการตั้งค่าตู้', en: 'Performs Create, Edit, Delete, or point-adjustment actions on users, shops, or bin settings.', jp: '会員情報、提携店舗情報、ポイント調整、回収機設定の追加・編集・削除を実行する。' },
        { th: 'ระบบบันทึกการเปลี่ยนแปลงทั้งหมดลงในฐานข้อมูลส่วนกลาง', en: 'System commits all updates to the central Google Sheets database.', jp: 'システムがすべての変更を中央データベースへ保存する。' },
      ],
      preCondition: { th: 'ผู้ใช้งานต้องได้รับสิทธิ์ (Role) ในระดับผู้ดูแลระบบ (Admin)', en: 'User must hold Admin-level role privileges.', jp: '操作者が管理者（Admin）レベルの権限を保有していること。' },
      postCondition: { th: 'ข้อมูลต่างๆ ภายในระบบถูกอัปเดตแก้ไขให้เป็นปัจจุบันและถูกต้อง', en: 'All system records are accurately updated in real time.', jp: 'システム内の各種データが最新かつ正確な状態に更新されること。' },
    },
    {
      id: 'UC08',
      tableNo: { th: 'ตารางที่ 3.9', en: 'Table 3.9', jp: '表 3.9' },
      title: { th: 'ดูรายงานและสถิติ', en: 'View Reports & Statistics', jp: 'レポートおよび統計閲覧' },
      primaryActor: { th: 'ผู้ดูแลระบบ (Admin)', en: 'Admin', jp: '管理者（Admin）' },
      stakeholderActor: { th: 'ผู้บริหารโครงการ (Project Owner)', en: 'Project Owner', jp: 'プロジェクト責任者（Project Owner）' },
      relationships: [{ th: '<<include>> เข้าสู่ระบบ (UC02)', en: '<<include>> Login (UC02)', jp: '<<include>> ログイン（UC02）' }],
      mainFlow: [
        { th: 'ผู้ดูแลระบบเรียกใช้ฟังก์ชันเข้าสู่ระบบ (Include)', en: 'Administrator authenticates via Login (Include UC02).', jp: '管理者がログイン機能を実行する（Include UC02）。' },
        { th: 'ผู้ดูแลระบบเลือกเข้าเมนูดูข้อมูลหรือรายงานสถิติ', en: 'Administrator navigates to the Reports & Statistics dashboard.', jp: '管理者がレポート・統計メニューを開く。' },
        { th: 'ระบบประมวลผลดึงข้อมูลยอดผู้ใช้งาน ปริมาณขวด ยอดใช้คูปอง จากฐานข้อมูล', en: 'System aggregates total users, bottle volume, and coupon redemptions from the database.', jp: 'システムがデータベースから利用者数・ボトル回収数・クーポン利用数を集計する。' },
        { th: 'ระบบนำข้อมูลมาแสดงผลในรูปแบบตารางและกราฟ', en: 'System renders the results as interactive tables and charts (with PDF/CSV export).', jp: 'システムが集計結果を表およびグラフで可視化表示する（PDF/CSV出力対応）。' },
      ],
      preCondition: { th: 'ระบบต้องมีข้อมูลประวัติการทำรายการต่างๆ ไว้ในฐานข้อมูล', en: 'Historical transaction records exist in the database.', jp: 'データベースに取引履歴データが蓄積されていること。' },
      postCondition: { th: 'ผู้ดูแลระบบได้รับข้อมูลสถิติเพื่อนำไปใช้ในการบริหารจัดการ', en: 'Administrator obtains actionable statistical reports for community management.', jp: '管理者が運用判断に活用できる統計レポートを取得できること。' },
    },
    {
      id: 'UC09',
      tableNo: { th: 'ตารางที่ 3.10', en: 'Table 3.10', jp: '表 3.10' },
      title: { th: 'ส่งข้อความแจ้งเตือนผ่าน LINE', en: 'Send LINE Notification', jp: 'LINE通知メッセージ送信' },
      primaryActor: { th: 'ระบบ LINE API (System Actor)', en: 'LINE API (System Actor)', jp: 'LINE API（システムアクター）' },
      stakeholderActor: { th: 'ผู้ใช้งาน (User)', en: 'User', jp: '利用者（User）' },
      mainFlow: [
        { th: 'ระบบตู้รับขวดส่งคำสั่ง (Webhook/Payload) ออกไปยัง LINE API เมื่อมีเหตุการณ์เกิดขึ้น', en: 'Eco-Bottle system dispatches a Webhook/Payload to LINE API whenever a trigger event occurs.', jp: 'イベント発生時、回収機システムがWebhook/PayloadをLINE APIへ送信する。' },
        { th: 'ระบบ LINE API รับคำสั่งและสร้างรูปแบบข้อความแจ้งเตือน', en: 'LINE API receives the request and formats the structured notification message.', jp: 'LINE APIが指令を受信し、通知メッセージを生成する。' },
        { th: 'ข้อความแจ้งเตือนถูกส่งและแสดงบนแอปพลิเคชัน LINE ของผู้ใช้งาน', en: 'Notification is delivered and displayed inside the user\'s LINE app.', jp: '通知メッセージが利用者のLINEアプリに配信・表示される。' },
      ],
      preCondition: { th: 'ผู้ใช้งานต้องเป็นเพื่อน (Add Friend) กับ LINE Official Account ของระบบแล้ว', en: 'User has added the system\'s LINE Official Account as a friend.', jp: '利用者がシステムのLINE公式アカウントを友だち追加済みであること。' },
      postCondition: { th: 'ผู้ใช้งานได้รับข้อความแจ้งเตือนสถานะหรือคะแนนผ่านทาง LINE สำเร็จ', en: 'User successfully receives status or point notification via LINE.', jp: '利用者がLINE上でステータスまたはポイント通知を正常に受信すること。' },
    },
  ],
};

export const classDiagram: ClassDiagramData = {
  sectionNo: '3.7',
  title: {
    th: 'Class Diagram (แผนภาพคลาส)',
    en: 'Class Diagram (8 Domain Classes)',
    jp: 'クラス図（8ドメインクラス）',
  },
  description: {
    th: 'แผนภาพแสดงโครงสร้างความสัมพันธ์เชิงสถิต (Static Relationship) ระหว่างคลาสทั้ง 8 ของระบบตู้รับขวดรีไซเคิลอัจฉริยะ ประกอบด้วยแอตทริบิวต์ เมธอด และความสัมพันธ์แบบ Association, Composition และ Dependency',
    en: 'Illustrates the static object-oriented architecture of the Community Eco-Bottle system across 8 classes, detailing attributes, methods, and Association, Composition, and Dependency links.',
    jp: 'Community Eco-Bottleシステムの静的構造を8つのクラスで表現し、属性・メソッドおよび関連（Association）・コンポジション（Composition）・依存（Dependency）を定義します。',
  },
  figureKey: 'fig-3-12',
  figureNo: { th: 'รูปที่ 3.12', en: 'Figure 3.12', jp: '図 3.12' },
  caption: {
    th: 'แผนภาพ Class ระบบตู้รับขวดรีไซเคิลอัจฉริยะ (Community Eco-Bottle)',
    en: 'Class Diagram of the Community Eco-Bottle System',
    jp: 'スマート・エコボトル回収機システム クラス図',
  },
  classes: [
    {
      no: 1,
      name: 'Admin',
      role: { th: 'ผู้ดูแลระบบและบริหารจัดการตู้รับขวด', en: 'System administrator managing users and bin resets', jp: '会員管理および回収機リセットを担う管理者' },
      attributes: [
        { name: 'adminID', type: 'int', description: { th: 'รหัสผู้ดูแลระบบ', en: 'Unique administrator ID', jp: '管理者ID' } },
        { name: 'username', type: 'string', description: { th: 'ชื่อบัญชีผู้ดูแลระบบ', en: 'Administrator login username', jp: '管理者アカウント名' } },
      ],
      methods: ['+login()', '+manageUser()', '+resetBin()'],
    },
    {
      no: 2,
      name: 'User',
      role: { th: 'สมาชิกชุมชนผู้หยอดขวดและแลกคูปอง', en: 'Community member earning points and redeeming coupons', jp: 'ボトル投入・ポイント獲得・クーポン交換を行う地域会員' },
      attributes: [
        { name: 'userID', type: 'int', description: { th: 'รหัสผู้ใช้งาน', en: 'Unique user ID', jp: '利用者ID' } },
        { name: 'phone', type: 'string', description: { th: 'หมายเลขโทรศัพท์มือถือ', en: '10-digit mobile phone number', jp: '携帯電話番号' } },
        { name: 'lineID', type: 'string', description: { th: 'ไอดี LINE ของผู้ใช้งาน', en: 'Linked LINE user identifier', jp: '連携LINE ID' } },
        { name: 'points', type: 'int', description: { th: 'คะแนนสะสมปัจจุบัน', en: 'Current accumulated points', jp: '現在の累計ポイント' } },
      ],
      methods: ['+register()', '+checkPoints()', '+redeemCoupon()'],
    },
    {
      no: 3,
      name: 'Shop',
      role: { th: 'ร้านค้าพันธมิตรผู้ตรวจสอบและยืนยันคูปอง', en: 'Partner shop verifying customer discount coupons', jp: '割引クーポンを検証・消込する提携店舗' },
      attributes: [
        { name: 'shopID', type: 'int', description: { th: 'รหัสร้านค้าพันธมิตร', en: 'Unique partner shop ID', jp: '提携店舗ID' } },
        { name: 'shopName', type: 'string', description: { th: 'ชื่อร้านค้า', en: 'Partner shop name', jp: '店舗名' } },
      ],
      methods: ['+login()', '+verifyCoupon()'],
    },
    {
      no: 4,
      name: 'EcoBottleBin',
      role: { th: 'อุปกรณ์ตู้รับขวดรีไซเคิลอัจฉริยะ', en: 'Physical IoT Smart Eco-Bottle Bin unit', jp: 'IoTスマート・エコボトル回収機本体' },
      attributes: [
        { name: 'binID', type: 'int', description: { th: 'รหัสประจำตู้รับขวด', en: 'Unique bin hardware ID', jp: '回収機ID' } },
        { name: 'location', type: 'string', description: { th: 'สถานที่ตั้งของตู้', en: 'Installation site location', jp: '設置場所' } },
        { name: 'capacity', type: 'int', description: { th: 'ความจุสูงสุดของตู้ (150 ขวด)', en: 'Maximum bottle capacity (150)', jp: '最大収容量（150本）' } },
        { name: 'status', type: 'string', description: { th: 'สถานะการทำงานของตู้', en: 'Current operational state', jp: '稼働ステータス' } },
      ],
      methods: ['+countBottle()', '+openLid()', '+checkCapacity()'],
    },
    {
      no: 5,
      name: 'BottleTransaction',
      role: { th: 'บันทึกรายการหยอดขวดแต่ละครั้ง', en: 'Log record of each bottle deposit session', jp: '各回のボトル投入セッション記録' },
      attributes: [
        { name: 'transactionID', type: 'int', description: { th: 'รหัสรายการหยอดขวด', en: 'Unique transaction ID', jp: '取引ID' } },
        { name: 'userID', type: 'int', description: { th: 'รหัสผู้ใช้งานที่ทำรายการ', en: 'Depositing user ID', jp: '投入利用者ID' } },
        { name: 'bottleCount', type: 'int', description: { th: 'จำนวนขวดในรายการนั้น', en: 'Number of bottles deposited', jp: '投入本数' } },
        { name: 'dateTime', type: 'datetime', description: { th: 'วันและเวลาที่ทำรายการ', en: 'Timestamp of transaction', jp: '取引日時' } },
      ],
      methods: ['+recordTransaction()', '+calculatePoints()'],
    },
    {
      no: 6,
      name: 'Coupon',
      role: { th: 'คูปองส่วนลดรูปแบบ QR Code มูลค่า 5 บาท', en: '5-THB QR discount coupon redeemed from 100 points', jp: '100ポイント交換で発行される5バーツQR割引クーポン' },
      attributes: [
        { name: 'couponID', type: 'int', description: { th: 'รหัสคูปอง', en: 'Unique coupon ID', jp: 'クーポンID' } },
        { name: 'qrCode', type: 'string', description: { th: 'ชุดรหัสสำหรับสร้าง QR Code', en: 'Encoded QR payload string', jp: 'QRコード生成用文字列' } },
        { name: 'status', type: 'string', description: { th: 'สถานะของคูปอง', en: 'Redemption status (Active/Used)', jp: '利用ステータス' } },
        { name: 'issueDate', type: 'date', description: { th: 'วันที่ออกคูปอง', en: 'Coupon issuance date', jp: '発行日' } },
      ],
      methods: ['+generateCoupon()', '+verifyCoupon()', '+redeemCoupon()'],
    },
    {
      no: 7,
      name: 'Sensor',
      role: { th: 'เซนเซอร์อินฟราเรดตรวจจับขวดภายในตู้', en: 'Internal IR sensor detecting bottle drops', jp: '回収機内部の赤外線ボトル検知センサ' },
      attributes: [
        { name: 'sensorID', type: 'int', description: { th: 'รหัสเซนเซอร์', en: 'Unique sensor ID', jp: 'センサID' } },
        { name: 'type', type: 'string', description: { th: 'ประเภทของเซนเซอร์ (IR)', en: 'Sensor type (Infrared)', jp: 'センサ種別（赤外線）' } },
      ],
      methods: ['+detectBottle()'],
    },
    {
      no: 8,
      name: 'Notification',
      role: { th: 'ข้อความแจ้งเตือนอัตโนมัติผ่าน LINE', en: 'Automated LINE message payload & delivery', jp: 'LINE経由の自動通知メッセージ' },
      attributes: [
        { name: 'message', type: 'string', description: { th: 'ข้อความแจ้งเตือน', en: 'Notification message body', jp: '通知本文' } },
        { name: 'dateTime', type: 'datetime', description: { th: 'วันเวลาที่ส่งการแจ้งเตือน', en: 'Delivery timestamp', jp: '送信日時' } },
        { name: 'recipient', type: 'string', description: { th: 'ผู้รับข้อความ', en: 'Target recipient LINE ID', jp: '宛先（受信者）' } },
      ],
      methods: ['+sendNotification()'],
    },
  ],
  relationships: [
    { from: 'Admin', to: 'EcoBottleBin', type: 'Association', multiplicity: '1 → 0..*', label: { th: 'ดูแลจัดการ', en: 'Manages', jp: '管理する' } },
    { from: 'EcoBottleBin', to: 'Sensor', type: 'Composition', multiplicity: '1 ◆→ 1', label: { th: 'ประกอบด้วย', en: 'Composed of', jp: '構成要素として含む' } },
    { from: 'EcoBottleBin', to: 'Notification', type: 'Dependency', multiplicity: 'Dynamic', label: { th: 'ส่งแจ้งเตือน', en: 'Triggers alert', jp: '通知をトリガー' } },
    { from: 'EcoBottleBin', to: 'BottleTransaction', type: 'Association', multiplicity: '1 → 0..*', label: { th: 'บันทึก', en: 'Records', jp: '記録する' } },
    { from: 'User', to: 'BottleTransaction', type: 'Association', multiplicity: '1 → 0..*', label: { th: 'หยอดขวด', en: 'Deposits bottles', jp: 'ボトルを投入' } },
    { from: 'User', to: 'Coupon', type: 'Association', multiplicity: '1 → 0..*', label: { th: 'แลกคูปอง', en: 'Redeems coupon', jp: 'クーポンを交換' } },
    { from: 'Shop', to: 'Coupon', type: 'Association', multiplicity: '1 → 0..*', label: { th: 'ตรวจสอบ', en: 'Verifies coupon', jp: 'クーポンを検証' } },
  ],
};

export const sequenceDiagrams: SequenceDiagramItem[] = [
  {
    id: 'SD01',
    ucId: 'UC01',
    figureKey: 'fig-3-13',
    figureNo: { th: 'รูปที่ 3.13', en: 'Figure 3.13', jp: '図 3.13' },
    title: { th: 'Sequence 01: กระบวนการสมัครสมาชิก (Register)', en: 'Sequence 01: Member Registration', jp: 'シーケンス01：会員登録' },
    caption: { th: 'แผนภาพ Sequence กระบวนการสมัครสมาชิก (Register)', en: 'Sequence Diagram for Member Registration (Register)', jp: '会員登録プロセスのシーケンス図' },
    participants: [
      { th: 'ผู้ใช้งาน', en: 'User', jp: '利用者' },
      { th: 'LINE OA', en: 'LINE OA', jp: 'LINE OA' },
      { th: 'ระบบหลัก', en: 'Core System', jp: 'メインシステム' },
      { th: 'ฐานข้อมูลผู้ใช้งาน', en: 'User Database', jp: '利用者DB' },
    ],
    steps: [
      { th: 'ผู้ใช้งานเลือกเมนูสมัครสมาชิกผ่าน LINE OA', en: 'User selects Register menu via LINE OA.', jp: '利用者がLINE OAから会員登録メニューを選択。' },
      { th: 'LINE OA แสดงแบบฟอร์มสมัครสมาชิกให้ผู้ใช้งาน', en: 'LINE OA displays the registration form.', jp: 'LINE OAが会員登録フォームを表示。' },
      { th: 'ผู้ใช้งานกรอกหมายเลขโทรศัพท์และข้อมูลพื้นฐานที่กำหนด', en: 'User submits phone number and basic details.', jp: '利用者が電話番号と基本情報を入力。' },
      { th: 'LINE OA ส่งข้อมูลการสมัครสมาชิกไปยังระบบหลัก', en: 'LINE OA forwards registration data to Core System.', jp: 'LINE OAが登録データをメインシステムへ送信。' },
      { th: 'ระบบหลักส่งหมายเลขโทรศัพท์ไปยังฐานข้อมูลผู้ใช้งานเพื่อตรวจสอบว่ามีข้อมูลอยู่ในระบบแล้วหรือไม่', en: 'Core System queries User Database to check for existing phone number.', jp: 'メインシステムが利用者DBへ電話番号の重複照会を送信。' },
      { th: 'ฐานข้อมูลผู้ใช้งานส่งผลการตรวจสอบกลับไปยังระบบหลัก', en: 'User Database returns verification result to Core System.', jp: '利用者DBが照合結果をメインシステムへ返却。' },
      { th: 'เมื่อข้อมูลผ่านการตรวจสอบ ระบบหลักบันทึกข้อมูลสมาชิกใหม่ลงในฐานข้อมูลผู้ใช้งาน', en: 'Upon passing validation, Core System saves the new member record.', jp: '検証通過後、メインシステムが新規会員情報をDBへ保存。' },
      { th: 'ฐานข้อมูลผู้ใช้งานส่งผลยืนยันการบันทึกข้อมูลกลับไปยังระบบหลัก', en: 'User Database confirms successful record persistence.', jp: '利用者DBが保存完了の確認を返却。' },
      { th: 'ระบบหลักแจ้งผลการสมัครสมาชิกสำเร็จกลับไปยัง LINE OA', en: 'Core System sends registration success status back to LINE OA.', jp: 'メインシステムが登録成功をLINE OAへ通知。' },
      { th: 'LINE OA แสดงผลการสมัครสมาชิกให้ผู้ใช้งานทราบ', en: 'LINE OA displays registration confirmation to the user.', jp: 'LINE OAが会員登録完了を利用者へ表示。' },
    ],
  },
  {
    id: 'SD02',
    ucId: 'UC02',
    figureKey: 'fig-3-14',
    figureNo: { th: 'รูปที่ 3.14', en: 'Figure 3.14', jp: '図 3.14' },
    title: { th: 'Sequence 02: กระบวนการเข้าสู่ระบบ (Login)', en: 'Sequence 02: User / Admin Login', jp: 'シーケンス02：ログイン' },
    caption: { th: 'แผนภาพ Sequence กระบวนการเข้าสู่ระบบ (Login)', en: 'Sequence Diagram for System Login', jp: 'ログインプロセスのシーケンス図' },
    participants: [
      { th: 'ผู้ใช้งาน / ผู้ดูแลระบบ', en: 'User / Admin', jp: '利用者／管理者' },
      { th: 'หน้าล็อกอิน', en: 'Login Screen', jp: 'ログイン画面' },
      { th: 'ระบบยืนยันตัวตน', en: 'Auth Service', jp: '認証システム' },
      { th: 'ฐานข้อมูล', en: 'Database', jp: 'データベース' },
    ],
    steps: [
      { th: 'ผู้ใช้งานหรือผู้ดูแลระบบเลือกเมนูเข้าสู่ระบบ', en: 'User or Admin selects the Login menu.', jp: '利用者または管理者がログインメニューを選択。' },
      { th: 'หน้าล็อกอินแสดงแบบฟอร์มสำหรับเข้าสู่ระบบ', en: 'Login Screen renders the authentication form.', jp: 'ログイン画面が認証フォームを表示。' },
      { th: 'ผู้ใช้งานหรือผู้ดูแลระบบกรอกข้อมูลสำหรับยืนยันตัวตน', en: 'User or Admin enters credentials.', jp: '利用者または管理者が認証情報を入力。' },
      { th: 'หน้าล็อกอินส่งข้อมูลเข้าสู่ระบบไปยังระบบยืนยันตัวตน', en: 'Login Screen sends credentials to Auth Service.', jp: 'ログイン画面が認証情報を認証システムへ送信。' },
      { th: 'ระบบยืนยันตัวตนส่งข้อมูลไปยังฐานข้อมูลเพื่อตรวจสอบข้อมูลบัญชีและสิทธิ์การใช้งาน', en: 'Auth Service queries Database to validate account and role.', jp: '認証システムがDBでアカウントと権限レベルを照合。' },
      { th: 'ฐานข้อมูลส่งผลการตรวจสอบกลับไปยังระบบยืนยันตัวตน', en: 'Database returns validation result and assigned role.', jp: 'DBが照合結果と権限情報を返却。' },
      { th: 'ระบบยืนยันตัวตนแจ้งผลการเข้าสู่ระบบสำเร็จกลับไปยังหน้าล็อกอิน', en: 'Auth Service confirms successful login to Login Screen.', jp: '認証システムがログイン成功をログイン画面へ通知。' },
      { th: 'หน้าล็อกอินแสดงหน้าจอให้ผู้ใช้งานตามสิทธิ์การใช้งานที่ได้รับ', en: 'Login Screen redirects to the role-appropriate dashboard/menu.', jp: 'ログイン画面が権限に応じた操作画面を表示。' },
    ],
  },
  {
    id: 'SD03',
    ucId: 'UC03',
    figureKey: 'fig-3-15',
    figureNo: { th: 'รูปที่ 3.15', en: 'Figure 3.15', jp: '図 3.15' },
    title: { th: 'Sequence 03: กระบวนการหยอดขวดเพื่อสะสมคะแนน', en: 'Sequence 03: Deposit Bottles for Points', jp: 'シーケンス03：ボトル投入・ポイント加算' },
    caption: { th: 'แผนภาพ Sequence กระบวนการหยอดขวดเพื่อสะสมคะแนน', en: 'Sequence Diagram for Bottle Deposit & Point Accumulation', jp: 'ボトル投入およびポイント加算のシーケンス図' },
    participants: [
      { th: 'ผู้ใช้งาน', en: 'User', jp: '利用者' },
      { th: 'ตู้รับขวดอัจฉริยะ', en: 'Smart Bin', jp: 'スマート回収機' },
      { th: 'ระบบหลัก', en: 'Core System', jp: 'メインシステム' },
      { th: 'ฐานข้อมูล', en: 'Database', jp: 'データベース' },
      { th: 'LINE OA', en: 'LINE OA', jp: 'LINE OA' },
    ],
    hasLoopNote: {
      th: 'ขั้นตอนที่ 6–7 ทำงานแบบวนซ้ำ (loop [หยอดขวดแต่ละขวด]) จนกว่าผู้ใช้กดเสร็จสิ้น',
      en: 'Steps 6–7 execute in a loop [per inserted bottle] until the user finishes the session.',
      jp: 'ステップ6〜7は利用者が完了ボタンを押すまで「各ボトル投入」のループ処理を実行します。',
    },
    steps: [
      { th: 'ผู้ใช้งานป้อนหมายเลขโทรศัพท์ผ่านแป้นกด (Keypad) ที่ตู้รับขวดอัจฉริยะ', en: 'User enters phone number via the Smart Bin keypad.', jp: '利用者がスマート回収機のキーパッドで電話番号を入力。' },
      { th: 'ตู้รับขวดอัจฉริยะส่งคำขอตรวจสอบผู้ใช้งานไปยังระบบหลัก', en: 'Smart Bin sends user verification request to Core System.', jp: '回収機が利用者確認リクエストをメインシステムへ送信。' },
      { th: 'ระบบหลักส่งข้อมูลไปยังฐานข้อมูลเพื่อตรวจสอบข้อมูลผู้ใช้งาน', en: 'Core System queries Database to validate the phone account.', jp: 'メインシステムがDBで利用者登録を照合。' },
      { th: 'ฐานข้อมูลส่งผลการตรวจสอบกลับไปยังระบบหลัก', en: 'Database returns user lookup result.', jp: 'DBが照合結果を返却。' },
      { th: 'เมื่อข้อมูลผู้ใช้งานถูกต้อง ระบบหลักอนุญาตให้ตู้รับขวดอัจฉริยะเปิดฝาตู้', en: 'When verified, Core System authorizes Smart Bin to unlock the lid.', jp: '照合成功時、メインシステムが回収機の蓋開放を許可。' },
      { th: '[Loop] ผู้ใช้งานหยอดขวดพลาสติกลงในตู้ โดยทำซ้ำได้สำหรับขวดแต่ละขวด', en: '[Loop] User inserts plastic bottles repeatedly one by one.', jp: '【ループ】利用者がペットボトルを1本ずつ投入。' },
      { th: '[Loop] ตู้รับขวดอัจฉริยะตรวจจับขวดและส่งจำนวนขวดที่ตรวจจับได้ไปยังระบบหลัก', en: '[Loop] Smart Bin detects each bottle via IR sensor and reports count to Core System.', jp: '【ループ】回収機がIRセンサで本数を検知しメインシステムへ送信。' },
      { th: 'ระบบหลักบันทึกรายการหยอดขวดลงในฐานข้อมูล', en: 'Core System logs the bottle deposit transaction in Database.', jp: 'メインシステムが投入取引履歴をDBに記録。' },
      { th: 'ระบบหลักอัปเดตคะแนนสะสมของผู้ใช้งานในฐานข้อมูล', en: 'Core System updates the user\'s accumulated points in Database.', jp: 'メインシステムが利用者の累計ポイントをDBで更新。' },
      { th: 'ฐานข้อมูลส่งผลยืนยันการบันทึกข้อมูลกลับไปยังระบบหลัก', en: 'Database confirms transaction and point update.', jp: 'DBが記録・更新完了の確認を返却。' },
      { th: 'ระบบหลักส่งข้อความแจ้งคะแนนสะสมไปยัง LINE OA', en: 'Core System sends point summary notification to LINE OA.', jp: 'メインシステムが獲得ポイント通知をLINE OAへ送信。' },
      { th: 'LINE OA แสดงผลรายการและคะแนนสะสมให้ผู้ใช้งานทราบ', en: 'LINE OA displays transaction summary and updated points to the user.', jp: 'LINE OAが投入結果と最新ポイントを利用者へ表示。' },
    ],
  },
  {
    id: 'SD04',
    ucId: 'UC04',
    figureKey: 'fig-3-16',
    figureNo: { th: 'รูปที่ 3.16', en: 'Figure 3.16', jp: '図 3.16' },
    title: { th: 'Sequence 04: กระบวนการตรวจสอบคะแนน', en: 'Sequence 04: Check Points', jp: 'シーケンス04：ポイント残高確認' },
    caption: { th: 'แผนภาพ Sequence กระบวนการตรวจสอบคะแนน', en: 'Sequence Diagram for Checking Accumulated Points', jp: 'ポイント残高確認のシーケンス図' },
    participants: [
      { th: 'ผู้ใช้งาน', en: 'User', jp: '利用者' },
      { th: 'LINE OA', en: 'LINE OA', jp: 'LINE OA' },
      { th: 'ระบบหลัก', en: 'Core System', jp: 'メインシステム' },
      { th: 'ฐานข้อมูล', en: 'Database', jp: 'データベース' },
    ],
    steps: [
      { th: 'ผู้ใช้งานเลือกเมนูตรวจสอบคะแนนผ่าน LINE OA', en: 'User taps "Check Points" in LINE OA.', jp: '利用者がLINE OAでポイント確認メニューを選択。' },
      { th: 'LINE OA ส่งคำขอตรวจสอบคะแนนไปยังระบบหลัก', en: 'LINE OA sends point inquiry request to Core System.', jp: 'LINE OAがポイント照会リクエストをメインシステムへ送信。' },
      { th: 'ระบบหลักส่งคำขอไปยังฐานข้อมูลเพื่อดึงข้อมูลคะแนนสะสมและประวัติของผู้ใช้งาน', en: 'Core System queries Database for user points and deposit history.', jp: 'メインシステムがDBから累計ポイントと履歴を取得。' },
      { th: 'ฐานข้อมูลส่งข้อมูลคะแนนและประวัติกลับไปยังระบบหลัก', en: 'Database returns points and history payload.', jp: 'DBがポイント残高と履歴データを返却。' },
      { th: 'ระบบหลักส่งข้อมูลคะแนนสะสมกลับไปยัง LINE OA', en: 'Core System formats and returns points summary to LINE OA.', jp: 'メインシステムがポイント情報をLINE OAへ送信。' },
      { th: 'LINE OA แสดงผลคะแนนสะสมให้ผู้ใช้งานทราบ', en: 'LINE OA displays current points to the user.', jp: 'LINE OAが現在のポイント残高を利用者へ表示。' },
    ],
  },
  {
    id: 'SD05',
    ucId: 'UC05',
    figureKey: 'fig-3-17',
    figureNo: { th: 'รูปที่ 3.17', en: 'Figure 3.17', jp: '図 3.17' },
    title: { th: 'Sequence 05: กระบวนการแลกคูปองส่วนลด', en: 'Sequence 05: Redeem Discount Coupon', jp: 'シーケンス05：割引クーポン交換' },
    caption: { th: 'แผนภาพ Sequence กระบวนการแลกคูปองส่วนลด', en: 'Sequence Diagram for Redeeming a Discount Coupon', jp: '割引クーポン交換プロセスのシーケンス図' },
    participants: [
      { th: 'ผู้ใช้งาน', en: 'User', jp: '利用者' },
      { th: 'LINE OA', en: 'LINE OA', jp: 'LINE OA' },
      { th: 'ระบบหลัก', en: 'Core System', jp: 'メインシステム' },
      { th: 'ฐานข้อมูล', en: 'Database', jp: 'データベース' },
    ],
    steps: [
      { th: 'ผู้ใช้งานเลือกเมนูแลกคูปองผ่าน LINE OA', en: 'User selects "Redeem Coupon" via LINE OA.', jp: '利用者がLINE OAでクーポン交換メニューを選択。' },
      { th: 'LINE OA ส่งคำขอแลกคูปองไปยังระบบหลัก', en: 'LINE OA forwards redemption request to Core System.', jp: 'LINE OAがクーポン交換リクエストをメインシステムへ送信。' },
      { th: 'ระบบหลักส่งคำขอไปยังฐานข้อมูลเพื่อตรวจสอบคะแนนสะสมของผู้ใช้งาน', en: 'Core System checks user\'s available points in Database.', jp: 'メインシステムがDBで利用者の保有ポイントを確認。' },
      { th: 'ฐานข้อมูลส่งผลการตรวจสอบคะแนนกลับไปยังระบบหลัก', en: 'Database returns current point balance.', jp: 'DBがポイント確認結果を返却。' },
      { th: 'เมื่อผู้ใช้งานมีคะแนนเพียงพอ ระบบหลักดำเนินการหักคะแนนสะสมในฐานข้อมูล', en: 'If balance ≥ 100 pts, Core System deducts points in Database.', jp: 'ポイント充足時、メインシステムがDBのポイントを減算。' },
      { th: 'ระบบหลักบันทึกข้อมูลคูปองที่สร้างขึ้นลงในฐานข้อมูล', en: 'Core System saves newly generated coupon record in Database.', jp: 'メインシステムが新規生成クーポン情報をDBへ保存。' },
      { th: 'ฐานข้อมูลส่งผลยืนยันการบันทึกข้อมูลกลับไปยังระบบหลัก', en: 'Database confirms coupon creation.', jp: 'DBが保存完了の確認を返却。' },
      { th: 'ระบบหลักส่งคูปองส่วนลดในรูปแบบ QR Code กลับไปยัง LINE OA', en: 'Core System sends the QR Code coupon back to LINE OA.', jp: 'メインシステムがQRコード割引クーポンをLINE OAへ送信。' },
      { th: 'LINE OA แสดง QR Code คูปองส่วนลดให้ผู้ใช้งาน', en: 'LINE OA presents the scannable QR discount coupon to the user.', jp: 'LINE OAがQR割引クーポンを利用者画面に表示。' },
    ],
  },
  {
    id: 'SD06',
    ucId: 'UC06',
    figureKey: 'fig-3-18',
    figureNo: { th: 'รูปที่ 3.18', en: 'Figure 3.18', jp: '図 3.18' },
    title: { th: 'Sequence 06: กระบวนการตรวจสอบและยืนยันคูปอง', en: 'Sequence 06: Verify & Confirm Coupon', jp: 'シーケンス06：クーポン検証・使用確定' },
    caption: { th: 'แผนภาพ Sequence กระบวนการตรวจสอบและยืนยันคูปอง', en: 'Sequence Diagram for Partner Shop Coupon Verification', jp: '提携店舗によるクーポン検証・確定のシーケンス図' },
    participants: [
      { th: 'ร้านค้าพันธมิตร', en: 'Partner Shop', jp: '提携店舗' },
      { th: 'LINE OA โหมดร้านค้า', en: 'LINE OA Shop Mode', jp: 'LINE OA店舗モード' },
      { th: 'ระบบหลัก', en: 'Core System', jp: 'メインシステム' },
      { th: 'ฐานข้อมูลคูปอง', en: 'Coupon Database', jp: 'クーポンDB' },
    ],
    steps: [
      { th: 'ร้านค้าพันธมิตรเลือกเมนูสแกนคูปองผ่าน LINE OA ในโหมดร้านค้า', en: 'Partner Shop selects Scan Coupon in LINE OA Shop Mode.', jp: '提携店舗がLINE OA店舗モードでクーポンスキャンを選択。' },
      { th: 'LINE OA เปิดกล้องสำหรับสแกน QR Code ให้ร้านค้าพันธมิตร', en: 'LINE OA launches the QR Code camera scanner.', jp: 'LINE OAがQRコード読み取りカメラを起動。' },
      { th: 'ร้านค้าพันธมิตรทำการสแกน QR Code คูปองของผู้ใช้งาน', en: 'Shop scans the customer\'s coupon QR Code.', jp: '店舗が顧客のクーポンQRコードをスキャン。' },
      { th: 'LINE OA ส่งข้อมูลคูปองไปยังระบบหลัก', en: 'LINE OA sends scanned coupon ID to Core System.', jp: 'LINE OAが読み取ったクーポンIDをメインシステムへ送信。' },
      { th: 'ระบบหลักส่งข้อมูลไปยังฐานข้อมูลคูปองเพื่อตรวจสอบสถานะของคูปอง', en: 'Core System queries Coupon Database for validity status.', jp: 'メインシステムがクーポンDBへステータス照会を送信。' },
      { th: 'ฐานข้อมูลคูปองส่งผลการตรวจสอบกลับไปยังระบบหลัก', en: 'Coupon Database returns status check result.', jp: 'クーポンDBが検証結果を返却。' },
      { th: 'ระบบหลักส่งรายละเอียดคูปองกลับไปแสดงผ่าน LINE OA โหมดร้านค้า', en: 'Core System sends coupon details back to Shop Mode UI.', jp: 'メインシステムがクーポン詳細を店舗モード画面へ表示。' },
      { th: 'ร้านค้าพันธมิตรยืนยันการใช้คูปอง', en: 'Partner Shop taps Confirm Redemption.', jp: '提携店舗がクーポン使用を確定。' },
      { th: 'LINE OA ส่งคำสั่งยืนยันคูปองไปยังระบบหลัก', en: 'LINE OA transmits confirmation command to Core System.', jp: 'LINE OAが使用確定コマンドをメインシステムへ送信。' },
      { th: 'ระบบหลักส่งคำสั่งไปยังฐานข้อมูลคูปองเพื่อเปลี่ยนสถานะคูปองเป็นใช้งานแล้ว', en: 'Core System updates coupon status to "Used" in Coupon Database.', jp: 'メインシステムがクーポンDBのステータスを「使用済み」へ更新。' },
      { th: 'ฐานข้อมูลคูปองส่งผลยืนยันการเปลี่ยนสถานะกลับไปยังระบบหลัก', en: 'Coupon Database confirms status update.', jp: 'クーポンDBがステータス更新完了を返却。' },
      { th: 'ระบบหลักแจ้งผลการยืนยันคูปองกลับไปยัง LINE OA โหมดร้านค้า', en: 'Core System sends confirmation receipt to Shop Mode.', jp: 'メインシステムが確定完了通知を店舗モードへ表示。' },
    ],
  },
  {
    id: 'SD07',
    ucId: 'UC07',
    figureKey: 'fig-3-19',
    figureNo: { th: 'รูปที่ 3.19', en: 'Figure 3.19', jp: '図 3.19' },
    title: { th: 'Sequence 07: กระบวนการจัดการข้อมูลระบบและสมาชิก', en: 'Sequence 07: Manage System & Members', jp: 'シーケンス07：システム・会員データ管理' },
    caption: { th: 'แผนภาพ Sequence กระบวนการจัดการข้อมูลระบบและสมาชิก', en: 'Sequence Diagram for Admin Data & Member Management', jp: '管理者によるデータ・会員管理のシーケンス図' },
    participants: [
      { th: 'ผู้ดูแลระบบ', en: 'Admin', jp: '管理者' },
      { th: 'Admin Dashboard', en: 'Admin Dashboard', jp: '管理者ダッシュボード' },
      { th: 'ระบบหลังบ้าน', en: 'Backend API', jp: 'バックエンドAPI' },
      { th: 'ฐานข้อมูล', en: 'Database', jp: 'データベース' },
    ],
    steps: [
      { th: 'ผู้ดูแลระบบเข้าสู่ระบบ โดยอ้างอิงกระบวนการเข้าสู่ระบบจาก UC02', en: 'Admin signs in referencing Login process (UC02).', jp: '管理者がUC02に基づきログイン。' },
      { th: 'Admin Dashboard แสดงหน้าแดชบอร์ดให้ผู้ดูแลระบบ', en: 'Admin Dashboard renders the management workspace.', jp: '管理者ダッシュボードが管理画面を表示。' },
      { th: 'ผู้ดูแลระบบเลือกเมนูจัดการข้อมูลที่ต้องการ', en: 'Admin selects the target data management module.', jp: '管理者が対象のデータ管理メニューを選択。' },
      { th: 'Admin Dashboard ส่งคำสั่งเพิ่ม แก้ไข ลบ หรือปรับคะแนนไปยังระบบหลังบ้าน', en: 'Dashboard sends Add/Edit/Delete/Point-Adjust request to Backend API.', jp: 'ダッシュボードが追加・編集・削除・ポイント調整指令をバックエンドへ送信。' },
      { th: 'ระบบหลังบ้านส่งข้อมูลการเปลี่ยนแปลงไปบันทึกในฐานข้อมูล', en: 'Backend API commits changes to Database.', jp: 'バックエンドAPIが変更内容をDBへ書き込み。' },
      { th: 'ฐานข้อมูลส่งผลยืนยันการบันทึกข้อมูลกลับไปยังระบบหลังบ้าน', en: 'Database returns save confirmation.', jp: 'DBが保存完了の確認を返却。' },
      { th: 'ระบบหลังบ้านแจ้งผลการจัดการข้อมูลกลับไปยัง Admin Dashboard', en: 'Backend API notifies Dashboard of updated records.', jp: 'バックエンドAPIが更新結果をダッシュボードへ通知。' },
      { th: 'Admin Dashboard แสดงผลการจัดการข้อมูลให้ผู้ดูแลระบบทราบ', en: 'Admin Dashboard displays updated state and confirmation.', jp: '管理者ダッシュボードが処理完了結果を画面表示。' },
    ],
  },
  {
    id: 'SD08',
    ucId: 'UC08',
    figureKey: 'fig-3-20',
    figureNo: { th: 'รูปที่ 3.20', en: 'Figure 3.20', jp: '図 3.20' },
    title: { th: 'Sequence 08: กระบวนการดูรายงานและสถิติ', en: 'Sequence 08: View Reports & Export', jp: 'シーケンス08：レポート・統計閲覧および出力' },
    caption: { th: 'แผนภาพ Sequence กระบวนการดูรายงานและสถิติ', en: 'Sequence Diagram for Viewing Statistics & Exporting PDF/CSV', jp: '統計レポート閲覧およびPDF/CSV出力のシーケンス図' },
    participants: [
      { th: 'ผู้ดูแลระบบ', en: 'Admin', jp: '管理者' },
      { th: 'Admin Dashboard', en: 'Admin Dashboard', jp: '管理者ダッシュボード' },
      { th: 'ระบบรายงาน', en: 'Reporting Service', jp: 'レポート処理部' },
      { th: 'ฐานข้อมูล', en: 'Database', jp: 'データベース' },
    ],
    steps: [
      { th: 'ผู้ดูแลระบบเลือกเมนูรายงานและสถิติผ่าน Admin Dashboard', en: 'Admin opens Reports & Statistics in Admin Dashboard.', jp: '管理者がダッシュボードでレポート・統計メニューを選択。' },
      { th: 'Admin Dashboard ส่งคำขอข้อมูลรายงานไปยังระบบรายงาน', en: 'Dashboard requests analytics data from Reporting Service.', jp: 'ダッシュボードがレポート処理部へ集計リクエストを送信。' },
      { th: 'ระบบรายงานส่งคำขอไปยังฐานข้อมูลเพื่อดึงข้อมูลผู้ใช้งาน ปริมาณขวด และข้อมูลคูปอง', en: 'Reporting Service queries Database for users, bottles, and coupons.', jp: 'レポート処理部がDBから利用者・ボトル数・クーポンデータを取得。' },
      { th: 'ฐานข้อมูลส่งข้อมูลรายงานกลับไปยังระบบรายงาน', en: 'Database returns raw report dataset.', jp: 'DBが集計元データを返却。' },
      { th: 'ระบบรายงานประมวลผลข้อมูลและส่งผลในรูปแบบตารางและกราฟกลับไปยัง Admin Dashboard', en: 'Reporting Service aggregates metrics into tables and charts.', jp: 'レポート処理部がデータを表とグラフ形式へ集計。' },
      { th: 'Admin Dashboard แสดงรายงานและสถิติให้ผู้ดูแลระบบทราบ', en: 'Dashboard displays visual statistics to the Admin.', jp: 'ダッシュボードが統計・グラフを管理者へ表示。' },
      { th: 'ผู้ดูแลระบบสามารถเลือกส่งออกรายงานในรูปแบบ PDF หรือ CSV', en: 'Admin optionally selects PDF or CSV export.', jp: '管理者が必要に応じてPDFまたはCSV出力を選択。' },
      { th: 'Admin Dashboard ส่งคำขอสร้างไฟล์รายงานไปยังระบบรายงาน', en: 'Dashboard requests file generation from Reporting Service.', jp: 'ダッシュボードがファイル生成をレポート処理部へ依頼。' },
      { th: 'ระบบรายงานสร้างไฟล์และส่งไฟล์รายงานกลับไปยัง Admin Dashboard', en: 'Reporting Service builds and returns the export file.', jp: 'レポート処理部がファイルを生成しダッシュボードへ返却。' },
      { th: 'Admin Dashboard ให้ผู้ดูแลระบบดาวน์โหลดไฟล์รายงานที่สร้างขึ้น', en: 'Dashboard delivers the generated PDF/CSV file for download.', jp: 'ダッシュボードが生成されたPDF/CSVファイルをダウンロード提供。' },
    ],
  },
  {
    id: 'SD09',
    ucId: 'UC09',
    figureKey: 'fig-3-21',
    figureNo: { th: 'รูปที่ 3.21', en: 'Figure 3.21', jp: '図 3.21' },
    title: { th: 'Sequence 09: กระบวนการส่งข้อความแจ้งเตือนผ่าน LINE', en: 'Sequence 09: Send LINE Notification', jp: 'シーケンス09：LINE通知送信' },
    caption: { th: 'แผนภาพ Sequence กระบวนการส่งข้อความแจ้งเตือนผ่าน LINE', en: 'Sequence Diagram for Automated LINE Messaging Notifications', jp: 'LINE自動通知送信のシーケンス図' },
    participants: [
      { th: 'ระบบหลัก', en: 'Core System', jp: 'メインシステム' },
      { th: 'LINE Messaging API', en: 'LINE Messaging API', jp: 'LINE Messaging API' },
      { th: 'LINE OA', en: 'LINE OA', jp: 'LINE OA' },
      { th: 'ผู้ใช้งาน', en: 'User', jp: '利用者' },
    ],
    steps: [
      { th: 'ระบบหลักสร้างข้อความและส่งคำขอแจ้งเตือนไปยัง LINE Messaging API', en: 'Core System composes payload and sends push request to LINE Messaging API.', jp: 'メインシステムが通知メッセージを作成しLINE Messaging APIへ送信。' },
      { th: 'LINE Messaging API ตอบรับคำขอส่งข้อความกลับไปยังระบบหลัก', en: 'LINE Messaging API acknowledges the push request.', jp: 'LINE Messaging APIが送信リクエストの受理応答を返却。' },
      { th: 'LINE Messaging API ส่งข้อความแจ้งเตือนไปยัง LINE OA', en: 'LINE Messaging API delivers the alert message via LINE OA.', jp: 'LINE Messaging APIがLINE OA経由で通知を配信。' },
      { th: 'LINE OA แสดงข้อความแจ้งเตือนให้ผู้ใช้งาน', en: 'LINE OA renders the notification card in the user\'s chat.', jp: 'LINE OAが利用者のトーク画面に通知を表示。' },
      { th: 'ผู้ใช้งานรับทราบข้อความแจ้งเตือนที่ได้รับผ่าน LINE', en: 'User reads and acknowledges the LINE notification.', jp: '利用者がLINE上の通知内容を確認。' },
    ],
  },
];

export const activityDiagrams: ActivityDiagramItem[] = [
  {
    id: 'AD01',
    ucId: 'UC01',
    figureKey: 'fig-3-22',
    figureNo: { th: 'รูปที่ 3.22', en: 'Figure 3.22', jp: '図 3.22' },
    title: { th: 'Activity 01: กระบวนการสมัครสมาชิก (Register)', en: 'Activity 01: Member Registration (Swimlane)', jp: 'アクティビティ01：会員登録（スイムレーン）' },
    caption: { th: 'แผนภาพ Activity กระบวนการสมัครสมาชิก (Register)', en: 'Swimlane Activity Diagram for Member Registration', jp: '会員登録のスイムレーン・アクティビティ図' },
    swimlanes: [
      { th: 'ผู้ใช้งาน', en: 'User', jp: '利用者' },
      { th: 'LINE OA', en: 'LINE OA', jp: 'LINE OA' },
      { th: 'ระบบหลัก', en: 'Core System', jp: 'メインシステム' },
      { th: 'ฐานข้อมูลผู้ใช้งาน', en: 'User Database', jp: '利用者DB' },
    ],
    steps: [
      { th: 'ผู้ใช้งานเลือกเมนูสมัครสมาชิกผ่าน LINE OA', en: 'User selects Register menu via LINE OA.', jp: '利用者がLINE OAから会員登録メニューを選択。' },
      { th: 'LINE OA แสดงแบบฟอร์มสมัครสมาชิก และผู้ใช้งานกรอกหมายเลขโทรศัพท์', en: 'LINE OA shows the registration form and user enters phone number.', jp: 'LINE OAが登録フォームを表示し利用者が電話番号を入力。' },
      { th: 'LINE OA ส่งข้อมูลสมัครสมาชิกไปยังระบบหลักเพื่อตรวจสอบหมายเลขโทรศัพท์', en: 'LINE OA submits registration details to Core System.', jp: 'LINE OAが登録情報をメインシステムへ送信。' },
      { th: 'ระบบค้นหาข้อมูลผู้ใช้งานจากฐานข้อมูลและตรวจสอบว่ามีหมายเลขโทรศัพท์ซ้ำหรือไม่', en: 'System queries User Database to check for duplicate phone numbers.', jp: 'システムがDBを検索し電話番号の重複有無を判定。' },
      { th: 'หากพบข้อมูลซ้ำ ระบบจะแจ้งว่าหมายเลขโทรศัพท์ถูกใช้งานแล้ว (ให้กรอกใหม่)', en: 'If duplicate exists, system notifies that the number is already taken and prompts re-entry.', jp: '重複ありの場合、登録済みエラーを通知し再入力を促す。' },
      { th: 'หากไม่พบข้อมูลซ้ำ ระบบจะบันทึกข้อมูลสมาชิกใหม่ลงในฐานข้อมูล', en: 'If unique, system stores the new member record in Database.', jp: '重複なしの場合、新規会員情報をDBへ登録。' },
      { th: 'LINE OA แสดงผลการสมัครสมาชิกสำเร็จ และสิ้นสุดกระบวนการ', en: 'LINE OA displays registration success and ends workflow.', jp: 'LINE OAが登録完了を表示しプロセス終了。' },
    ],
  },
  {
    id: 'AD02',
    ucId: 'UC02',
    figureKey: 'fig-3-23',
    figureNo: { th: 'รูปที่ 3.23', en: 'Figure 3.23', jp: '図 3.23' },
    title: { th: 'Activity 02: กระบวนการเข้าสู่ระบบ (Login)', en: 'Activity 02: System Login (Swimlane)', jp: 'アクティビティ02：ログイン（スイムレーン）' },
    caption: { th: 'แผนภาพ Activity กระบวนการเข้าสู่ระบบ (Login)', en: 'Swimlane Activity Diagram for User/Admin Login', jp: 'ログインのスイムレーン・アクティビティ図' },
    swimlanes: [
      { th: 'ผู้ใช้งาน / ผู้ดูแลระบบ', en: 'User / Admin', jp: '利用者／管理者' },
      { th: 'หน้าล็อกอิน', en: 'Login Screen', jp: 'ログイン画面' },
      { th: 'ระบบยืนยันตัวตน', en: 'Auth Service', jp: '認証システム' },
      { th: 'ฐานข้อมูล', en: 'Database', jp: 'データベース' },
    ],
    steps: [
      { th: 'ผู้ใช้งานเข้าสู่ระบบผ่าน LINE OA หรือผู้ดูแลระบบเข้าสู่ระบบผ่าน Admin Dashboard', en: 'User logs in via LINE OA or Admin logs in via Admin Dashboard.', jp: '利用者はLINE OA、管理者はダッシュボードからログインを開始。' },
      { th: 'ระบบแสดงแบบฟอร์มสำหรับกรอกข้อมูลยืนยันตัวตน', en: 'System displays the credential entry form.', jp: 'システムが認証入力フォームを表示。' },
      { th: 'ผู้ใช้งานหรือผู้ดูแลระบบกรอกข้อมูลยืนยันตัวตนตามประเภทบัญชี', en: 'Actor enters credentials matching account type.', jp: 'アカウント種別に応じた認証情報を入力。' },
      { th: 'ระบบส่งข้อมูลไปตรวจสอบกับฐานข้อมูลบัญชีและสิทธิ์การใช้งาน', en: 'Auth Service queries Database to verify credentials.', jp: '認証システムがDBでアカウント情報を照合。' },
      { th: 'หากข้อมูลไม่ถูกต้อง ระบบจะแจ้งเตือนและให้กรอกข้อมูลใหม่', en: 'If invalid, system alerts error and loops back for re-entry.', jp: '不一致の場合、エラー警告を表示し再入力へ戻る。' },
      { th: 'หากข้อมูลถูกต้อง ระบบจะตรวจสอบระดับสิทธิ์ (Role) ของบัญชี', en: 'If valid, system resolves the account\'s Role privilege.', jp: '一致した場合、アカウントの権限レベル（Role）を判定。' },
      { th: 'ระบบแสดงหน้าจอตามสิทธิ์การใช้งาน และสิ้นสุดกระบวนการ', en: 'System displays the role-appropriate interface and ends workflow.', jp: '権限に応じた画面を表示してプロセス終了。' },
    ],
  },
  {
    id: 'AD03',
    ucId: 'UC03',
    figureKey: 'fig-3-24',
    figureNo: { th: 'รูปที่ 3.24', en: 'Figure 3.24', jp: '図 3.24' },
    title: { th: 'Activity 03: กระบวนการหยอดขวดเพื่อสะสมคะแนน', en: 'Activity 03: Bottle Deposit Workflow', jp: 'アクティビティ03：ボトル投入・ポイント加算' },
    caption: { th: 'แผนภาพ Activity กระบวนการหยอดขวดเพื่อสะสมคะแนน', en: 'Swimlane Activity Diagram for Smart Bin Bottle Deposit', jp: 'ボトル投入プロセスのスイムレーン・アクティビティ図' },
    swimlanes: [
      { th: 'ผู้ใช้งาน', en: 'User', jp: '利用者' },
      { th: 'ตู้รับขวดอัจฉริยะ', en: 'Smart Bin', jp: 'スマート回収機' },
      { th: 'ระบบหลัก', en: 'Core System', jp: 'メインシステム' },
      { th: 'ฐานข้อมูล', en: 'Database', jp: 'データベース' },
      { th: 'LINE OA', en: 'LINE OA', jp: 'LINE OA' },
    ],
    steps: [
      { th: 'ผู้ใช้งานป้อนหมายเลขโทรศัพท์ผ่านแป้นกด (Keypad) ที่ตู้รับขวดอัจฉริยะ', en: 'User keys in phone number on the Smart Bin keypad.', jp: '利用者が回収機のキーパッドに電話番号を入力。' },
      { th: 'ตู้รับขวดอัจฉริยะส่งคำขอตรวจสอบผู้ใช้งานไปยังระบบหลัก', en: 'Smart Bin sends verification request to Core System.', jp: '回収機が利用者照会をメインシステムへ送信。' },
      { th: 'ระบบหลักตรวจสอบข้อมูลผู้ใช้งานจากฐานข้อมูล', en: 'Core System searches member record in Database.', jp: 'メインシステムがDBで会員情報を検索。' },
      { th: 'หากไม่พบข้อมูลผู้ใช้งาน ระบบจะแจ้งให้สมัครสมาชิกผ่าน LINE OA และสิ้นสุดกระบวนการ', en: 'If not found, LINE OA prompts registration and workflow ends.', jp: '未登録の場合、LINE OAでの登録を案内して終了。' },
      { th: 'หากพบข้อมูลในระบบ ตู้รับขวดอัจฉริยะจะเปิดฝาตู้ให้ผู้ใช้งานหยอดขวดพลาสติก', en: 'If found, Smart Bin opens its lid for bottle insertion.', jp: '登録確認後、回収機が蓋を開けてボトル投入を受付。' },
      { th: 'ระบบตรวจจับและนับจำนวนขวด โดยผู้ใช้งานสามารถหยอดขวดเพิ่มเติมได้จนกว่าจะเสร็จสิ้น', en: 'IR sensor detects and counts bottles; user may continue inserting until finished.', jp: 'IRセンサで本数をカウントし、完了まで追加投入を繰り返す。' },
      { th: 'เมื่อเสร็จสิ้น ระบบจะปิดฝาตู้และสรุปรายการ', en: 'Upon finishing, system closes the lid and summarizes session.', jp: '完了操作後、蓋を閉じて投入集計を実行。' },
      { th: 'ระบบบันทึกรายการหยอดขวดและอัปเดตคะแนนสะสมในฐานข้อมูล', en: 'Database records transaction and updates accumulated points.', jp: 'DBに投入履歴を保存し累計ポイントを更新。' },
      { th: 'LINE OA แจ้งผลรายการและคะแนนสะสมให้ผู้ใช้งานทราบ และสิ้นสุดกระบวนการ', en: 'LINE OA notifies user of earned points and ends workflow.', jp: 'LINE OAが結果と累計ポイントを通知して終了。' },
    ],
  },
  {
    id: 'AD04',
    ucId: 'UC04',
    figureKey: 'fig-3-25',
    figureNo: { th: 'รูปที่ 3.25', en: 'Figure 3.25', jp: '図 3.25' },
    title: { th: 'Activity 04: กระบวนการตรวจสอบคะแนน', en: 'Activity 04: Check Points Workflow', jp: 'アクティビティ04：ポイント残高確認' },
    caption: { th: 'แผนภาพ Activity กระบวนการตรวจสอบคะแนน', en: 'Swimlane Activity Diagram for Checking Points', jp: 'ポイント残高確認のスイムレーン・アクティビティ図' },
    swimlanes: [
      { th: 'ผู้ใช้งาน', en: 'User', jp: '利用者' },
      { th: 'LINE OA', en: 'LINE OA', jp: 'LINE OA' },
      { th: 'ระบบหลัก', en: 'Core System', jp: 'メインシステム' },
      { th: 'ฐานข้อมูล', en: 'Database', jp: 'データベース' },
    ],
    steps: [
      { th: 'ผู้ใช้งานเลือกเมนูตรวจสอบคะแนนผ่าน LINE OA หากยังไม่ได้ยืนยันตัวตน ระบบจะดำเนินการเข้าสู่ระบบก่อน', en: 'User taps Check Points in LINE OA (authenticating first if needed).', jp: '利用者がLINE OAでポイント確認を選択（未認証時は先にログイン）。' },
      { th: 'LINE OA ส่งคำขอตรวจสอบคะแนนไปยังระบบหลัก', en: 'LINE OA sends inquiry request to Core System.', jp: 'LINE OAが照会リクエストをメインシステムへ送信。' },
      { th: 'ระบบหลักขอข้อมูลคะแนนสะสมและประวัติของผู้ใช้งานจากฐานข้อมูล', en: 'Core System requests points & history from Database.', jp: 'メインシステムがDBへポイントと履歴を要求。' },
      { th: 'ฐานข้อมูลดึงข้อมูลและส่งกลับไปยังระบบหลัก', en: 'Database fetches and returns user records.', jp: 'DBが利用者データを抽出し返却。' },
      { th: 'ระบบหลักส่งข้อมูลคะแนนกลับไปยัง LINE OA', en: 'Core System sends formatted points back to LINE OA.', jp: 'メインシステムがポイント情報をLINE OAへ返送。' },
      { th: 'LINE OA แสดงคะแนนสะสมให้ผู้ใช้งานทราบ และสิ้นสุดกระบวนการ', en: 'LINE OA renders points balance and ends workflow.', jp: 'LINE OAがポイント残高を表示して終了。' },
    ],
  },
  {
    id: 'AD05',
    ucId: 'UC05',
    figureKey: 'fig-3-26',
    figureNo: { th: 'รูปที่ 3.26', en: 'Figure 3.26', jp: '図 3.26' },
    title: { th: 'Activity 05: กระบวนการแลกคูปองส่วนลด', en: 'Activity 05: Coupon Redemption Workflow', jp: 'アクティビティ05：割引クーポン交換' },
    caption: { th: 'แผนภาพ Activity กระบวนการแลกคูปองส่วนลด', en: 'Swimlane Activity Diagram for Redeeming Discount Coupons', jp: '割引クーポン交換のスイムレーン・アクティビティ図' },
    swimlanes: [
      { th: 'ผู้ใช้งาน', en: 'User', jp: '利用者' },
      { th: 'LINE OA', en: 'LINE OA', jp: 'LINE OA' },
      { th: 'ระบบหลัก', en: 'Core System', jp: 'メインシステム' },
      { th: 'ฐานข้อมูล', en: 'Database', jp: 'データベース' },
    ],
    steps: [
      { th: 'ผู้ใช้งานเลือกเมนูแลกคูปองส่วนลดผ่าน LINE OA หากยังไม่ได้ยืนยันตัวตน ระบบจะดำเนินการเข้าสู่ระบบก่อน', en: 'User taps Redeem Coupon in LINE OA (authenticating first if needed).', jp: '利用者がLINE OAでクーポン交換を選択（未認証時は先にログイン）。' },
      { th: 'LINE OA ส่งคำขอแลกคูปองไปยังระบบหลัก', en: 'LINE OA sends coupon redemption request to Core System.', jp: 'LINE OAが交換リクエストをメインシステムへ送信。' },
      { th: 'ระบบหลักตรวจสอบคะแนนสะสมของผู้ใช้งานจากฐานข้อมูล', en: 'Core System checks current point total in Database.', jp: 'メインシステムがDBの保有ポイントを確認。' },
      { th: 'หากคะแนนไม่ถึงเกณฑ์ ระบบจะแจ้งว่าคะแนนสะสมไม่เพียงพอ และสิ้นสุดกระบวนการ', en: 'If below 100 pts, system notifies insufficient points and ends.', jp: '100ポイント未満の場合、残高不足を通知して終了。' },
      { th: 'หากมีคะแนนเพียงพอ ระบบจะหักคะแนนสะสมจำนวน 100 คะแนน', en: 'If sufficient, Database deducts 100 points.', jp: '残高充足の場合、100ポイントを減算。' },
      { th: 'ระบบสร้างคูปองส่วนลดมูลค่า 5 บาท พร้อม QR Code', en: 'Core System generates a 5-THB discount coupon with QR Code.', jp: '5バーツ割引クーポンとQRコードを生成。' },
      { th: 'ระบบบันทึกข้อมูลคูปองลงในฐานข้อมูล', en: 'Database persists the newly issued coupon record.', jp: 'クーポン情報をDBへ保存。' },
      { th: 'LINE OA แสดง QR Code คูปองให้ผู้ใช้งาน และสิ้นสุดกระบวนการ', en: 'LINE OA displays the QR coupon to the user and ends workflow.', jp: 'LINE OAがQRクーポンを表示して終了。' },
    ],
  },
  {
    id: 'AD06',
    ucId: 'UC06',
    figureKey: 'fig-3-27',
    figureNo: { th: 'รูปที่ 3.27', en: 'Figure 3.27', jp: '図 3.27' },
    title: { th: 'Activity 06: กระบวนการตรวจสอบและยืนยันคูปอง', en: 'Activity 06: Shop Coupon Verification Workflow', jp: 'アクティビティ06：店舗クーポン検証・確定' },
    caption: { th: 'แผนภาพ Activity กระบวนการตรวจสอบและยืนยันคูปอง', en: 'Swimlane Activity Diagram for Shop QR Coupon Verification', jp: '店舗によるQRクーポン検証・確定のアクティビティ図' },
    swimlanes: [
      { th: 'ร้านค้าพันธมิตร', en: 'Partner Shop', jp: '提携店舗' },
      { th: 'LINE OA โหมดร้านค้า', en: 'LINE OA Shop Mode', jp: 'LINE OA店舗モード' },
      { th: 'ระบบหลัก', en: 'Core System', jp: 'メインシステム' },
      { th: 'ฐานข้อมูลคูปอง', en: 'Coupon Database', jp: 'クーポンDB' },
    ],
    steps: [
      { th: 'ร้านค้าพันธมิตรเลือกเมนูสแกนคูปองผ่าน LINE OA โหมดร้านค้า (ยืนยันตัวตนก่อนหากยังไม่เข้าสู่ระบบ)', en: 'Partner Shop taps Scan Coupon in Shop Mode (authenticating if needed).', jp: '提携店舗が店舗モードでクーポンスキャンを選択（未認証時は本人確認）。' },
      { th: 'LINE OA เปิดกล้องสำหรับสแกน QR Code และร้านค้าทำการสแกนคูปอง', en: 'LINE OA opens QR scanner and shop scans the coupon.', jp: 'LINE OAがQRスキャナーを起動し店舗が読み取りを実行。' },
      { th: 'LINE OA ส่งข้อมูลคูปองไปยังระบบหลักเพื่อตรวจสอบสถานะ', en: 'LINE OA forwards scanned payload to Core System.', jp: 'LINE OAがクーポン情報をメインシステムへ送信。' },
      { th: 'ระบบค้นหาและตรวจสอบข้อมูลคูปองจากฐานข้อมูลคูปอง', en: 'Core System verifies coupon record in Coupon Database.', jp: 'メインシステムがクーポンDBを検索・照合。' },
      { th: 'หากคูปองไม่ถูกต้อง ถูกใช้งานแล้ว หรือหมดอายุ ระบบจะแจ้งผลให้ร้านค้าทราบ', en: 'If invalid, already used, or expired, system alerts the shop.', jp: '無効・使用済み・期限切れの場合、店舗へ警告表示。' },
      { th: 'หากคูปองถูกต้อง ระบบจะแสดงรายละเอียดคูปองให้ร้านค้าตรวจสอบ', en: 'If valid, system displays coupon details for review.', jp: '有効な場合、クーポン詳細を店舗画面へ表示。' },
      { th: 'ร้านค้าสามารถยืนยันหรือยกเลิกการใช้คูปองได้', en: 'Shop decides to confirm or cancel redemption.', jp: '店舗が使用確定またはキャンセルを選択。' },
      { th: 'หากร้านค้ายืนยัน ระบบจะเปลี่ยนสถานะคูปองเป็นใช้งานแล้ว', en: 'If confirmed, Coupon Database marks the coupon as "Used".', jp: '確定時、クーポンDBのステータスを「使用済み」へ変更。' },
      { th: 'ระบบแจ้งผลการใช้คูปองสำเร็จ และสิ้นสุดกระบวนการ', en: 'System notifies redemption success and ends workflow.', jp: '使用完了を通知してプロセス終了。' },
    ],
  },
  {
    id: 'AD07',
    ucId: 'UC07',
    figureKey: 'fig-3-28',
    figureNo: { th: 'รูปที่ 3.28', en: 'Figure 3.28', jp: '図 3.28' },
    title: { th: 'Activity 07: กระบวนการจัดการข้อมูลระบบและสมาชิก', en: 'Activity 07: Admin Management Workflow', jp: 'アクティビティ07：システム・会員管理' },
    caption: { th: 'แผนภาพ Activity กระบวนการจัดการข้อมูลระบบและสมาชิก', en: 'Swimlane Activity Diagram for Admin Data Management', jp: '管理者によるデータ管理のスイムレーン・アクティビティ図' },
    swimlanes: [
      { th: 'ผู้ดูแลระบบ', en: 'Admin', jp: '管理者' },
      { th: 'Admin Dashboard', en: 'Admin Dashboard', jp: '管理者ダッシュボード' },
      { th: 'ระบบหลังบ้าน', en: 'Backend API', jp: 'バックエンドAPI' },
      { th: 'ฐานข้อมูล', en: 'Database', jp: 'データベース' },
    ],
    steps: [
      { th: 'ผู้ดูแลระบบเข้าสู่ระบบผ่าน Admin Dashboard', en: 'Admin logs into Admin Dashboard.', jp: '管理者が管理者ダッシュボードへログイン。' },
      { th: 'ระบบแสดงหน้าแดชบอร์ดให้ผู้ดูแลระบบ', en: 'Dashboard renders the administrative workspace.', jp: 'システムが管理ダッシュボードを表示。' },
      { th: 'ผู้ดูแลระบบเลือกเมนูจัดการข้อมูล', en: 'Admin selects Data Management.', jp: '管理者がデータ管理メニューを選択。' },
      { th: 'ผู้ดูแลระบบเลือกคำสั่งที่ต้องการ เช่น เพิ่ม แก้ไข ลบข้อมูล หรือปรับคะแนนสะสม', en: 'Admin chooses an action: Add, Edit, Delete, or Adjust Points.', jp: '追加・編集・削除・ポイント調整のいずれかの操作を実行。' },
      { th: 'ระบบหลังบ้านดำเนินการตามคำสั่งและส่งข้อมูลไปบันทึกในฐานข้อมูล', en: 'Backend API processes command and writes to Database.', jp: 'バックエンドがコマンドを実行しDBへ反映。' },
      { th: 'ฐานข้อมูลบันทึกการเปลี่ยนแปลงข้อมูล', en: 'Database persists the updated records.', jp: 'DBが変更内容を確定保存。' },
      { th: 'ระบบหลังบ้านแจ้งผลการจัดการข้อมูลกลับไปยัง Admin Dashboard', en: 'Backend API returns result to Admin Dashboard.', jp: 'バックエンドが処理結果をダッシュボードへ返却。' },
      { th: 'Admin Dashboard แสดงผลการจัดการข้อมูลให้ผู้ดูแลระบบทราบ และสิ้นสุดกระบวนการ', en: 'Admin Dashboard shows confirmation and ends workflow.', jp: 'ダッシュボードが完了結果を表示して終了。' },
    ],
  },
  {
    id: 'AD08',
    ucId: 'UC08',
    figureKey: 'fig-3-29',
    figureNo: { th: 'รูปที่ 3.29', en: 'Figure 3.29', jp: '図 3.29' },
    title: { th: 'Activity 08: กระบวนการดูรายงานและสถิติ', en: 'Activity 08: Reports & Export Workflow', jp: 'アクティビティ08：レポート閲覧・出力' },
    caption: { th: 'แผนภาพ Activity กระบวนการดูรายงานและสถิติ', en: 'Swimlane Activity Diagram for Analytics & PDF/CSV Export', jp: '統計閲覧・PDF/CSV出力のスイムレーン・アクティビティ図' },
    swimlanes: [
      { th: 'ผู้ดูแลระบบ', en: 'Admin', jp: '管理者' },
      { th: 'Admin Dashboard', en: 'Admin Dashboard', jp: '管理者ダッシュボード' },
      { th: 'ระบบรายงาน', en: 'Reporting Service', jp: 'レポート処理部' },
      { th: 'ฐานข้อมูล', en: 'Database', jp: 'データベース' },
    ],
    steps: [
      { th: 'ผู้ดูแลระบบเลือกเมนูรายงานและสถิติผ่าน Admin Dashboard', en: 'Admin opens Reports & Statistics on Admin Dashboard.', jp: '管理者がダッシュボードでレポート・統計を選択。' },
      { th: 'Admin Dashboard ส่งคำขอข้อมูลรายงานไปยังระบบรายงาน', en: 'Dashboard requests statistical dataset from Reporting Service.', jp: 'ダッシュボードがレポート処理部へ集計を要求。' },
      { th: 'ระบบรายงานขอข้อมูลผู้ใช้งาน ปริมาณขวด และข้อมูลคูปองจากฐานข้อมูล', en: 'Reporting Service queries users, bottle counts, and coupons from Database.', jp: 'レポート処理部がDBから利用者・ボトル数・クーポン情報を取得。' },
      { th: 'ฐานข้อมูลดึงข้อมูลและส่งกลับไปยังระบบรายงาน', en: 'Database returns queried records.', jp: 'DBが該当データを抽出して返却。' },
      { th: 'ระบบรายงานประมวลผลข้อมูล และ Admin Dashboard แสดงผลในรูปแบบตารางและกราฟ', en: 'Reporting Service aggregates metrics; Dashboard displays charts and tables.', jp: 'データを集計し、ダッシュボードに表とグラフを表示。' },
      { th: 'ผู้ดูแลระบบเลือกว่าจะส่งออกรายงานหรือไม่', en: 'Admin decides whether to export the report.', jp: '管理者がファイル出力の有無を選択。' },
      { th: 'หากไม่ส่งออก ระบบจะสิ้นสุดกระบวนการ', en: 'If no export is chosen, workflow ends.', jp: '出力しない場合、そのままプロセス終了。' },
      { th: 'หากเลือกส่งออก ระบบจะสร้างไฟล์รายงานในรูปแบบ PDF หรือ CSV', en: 'If export is selected, Reporting Service generates PDF or CSV file.', jp: '出力する場合、PDFまたはCSVファイルを生成。' },
      { th: 'ผู้ดูแลระบบดาวน์โหลดไฟล์รายงาน และสิ้นสุดกระบวนการ', en: 'Admin downloads the generated report file and workflow ends.', jp: '管理者がファイルをダウンロードしてプロセス終了。' },
    ],
  },
  {
    id: 'AD09',
    ucId: 'UC09',
    figureKey: 'fig-3-30',
    figureNo: { th: 'รูปที่ 3.30', en: 'Figure 3.30', jp: '図 3.30' },
    title: { th: 'Activity 09: กระบวนการส่งข้อความแจ้งเตือนผ่าน LINE', en: 'Activity 09: LINE Notification Workflow', jp: 'アクティビティ09：LINE通知送信' },
    caption: { th: 'แผนภาพ Activity กระบวนการส่งข้อความแจ้งเตือนผ่าน LINE', en: 'Swimlane Activity Diagram for LINE Messaging Delivery', jp: 'LINE通知配信のスイムレーン・アクティビティ図' },
    swimlanes: [
      { th: 'ระบบหลัก', en: 'Core System', jp: 'メインシステム' },
      { th: 'LINE Messaging API', en: 'LINE Messaging API', jp: 'LINE Messaging API' },
      { th: 'LINE OA', en: 'LINE OA', jp: 'LINE OA' },
      { th: 'ผู้ใช้งาน', en: 'User', jp: '利用者' },
    ],
    steps: [
      { th: 'เมื่อเกิดเหตุการณ์ที่ต้องแจ้งเตือน ระบบหลักจะสร้างข้อความแจ้งเตือน', en: 'When a trigger event occurs, Core System composes the alert payload.', jp: '通知対象イベントが発生すると、メインシステムが通知文を生成。' },
      { th: 'ระบบหลักส่งคำขอข้อความไปยัง LINE Messaging API', en: 'Core System dispatches push request to LINE Messaging API.', jp: 'メインシステムがLINE Messaging APIへ送信リクエストを実行。' },
      { th: 'LINE Messaging API ตรวจสอบผลการส่งข้อความ', en: 'LINE Messaging API validates delivery outcome.', jp: 'LINE Messaging APIが送信成否を判定。' },
      { th: 'หากส่งข้อความไม่สำเร็จ ระบบหลักจะบันทึกสถานะการส่งข้อความไม่สำเร็จ และสิ้นสุดกระบวนการ', en: 'If delivery fails, Core System logs failure status and ends.', jp: '送信失敗時、メインシステムが失敗ログを記録して終了。' },
      { th: 'หากส่งข้อความสำเร็จ LINE Messaging API จะส่งข้อความไปยัง LINE OA', en: 'If successful, LINE Messaging API delivers message to LINE OA.', jp: '送信成功時、LINE Messaging APIがLINE OAへ配信。' },
      { th: 'LINE OA แสดงข้อความแจ้งเตือนให้ผู้ใช้งาน', en: 'LINE OA displays the message to the recipient.', jp: 'LINE OAが利用者画面に通知を表示。' },
      { th: 'ผู้ใช้งานรับทราบข้อความแจ้งเตือน และสิ้นสุดกระบวนการ', en: 'User receives notification and workflow completes.', jp: '利用者が通知を確認してプロセス終了。' },
    ],
  },
];

export const stateDiagram: StateDiagramData = {
  sectionNo: '3.10',
  title: {
    th: 'State Diagram (แผนภาพสถานะการทำงานของตู้รับขวด)',
    en: 'State Diagram (Smart Bin Finite State Machine)',
    jp: '状態遷移図（スマート回収機ステートマシン）',
  },
  description: {
    th: 'แผนภาพแสดงวงจรการเปลี่ยนสถานะของตู้รับขวดรีไซเคิลอัจฉริยะ ตั้งแต่เปิดเครื่อง รอรับผู้ใช้ ตรวจสอบสิทธิ์ รับขวด ประมวลผล ไปจนถึงสถานะตู้เต็มและการรีเซ็ตโดยผู้ดูแลระบบ',
    en: 'Models the complete finite state lifecycle of the Smart Eco-Bottle Bin—from boot and standby through identity verification, bottle counting, cloud processing, full-bin lockout, and admin reset.',
    jp: 'スマート回収機の電源投入・待機から本人確認、ボトル受付、処理、満杯停止、管理者リセットまでの全状態遷移を定義します。',
  },
  narrative: {
    th: 'เริ่มต้นระบบจะเข้าสู่สถานะ "พร้อมใช้งาน" เมื่อผู้ใช้งานกรอกเบอร์โทรศัพท์ ระบบเปลี่ยนเป็น "กำลังตรวจสอบสิทธิ์" หากไม่ผ่านจะกลับสู่ "พร้อมใช้งาน" แต่หากผ่านจะสั่งเปิดฝาและเข้าสู่สถานะ "กำลังรับขวด" โดยเซนเซอร์จะนับขวดวนซ้ำจนกว่าผู้ใช้กดปุ่มเสร็จสิ้น (*) จากนั้นเข้าสู่ "กำลังประมวลผล" เพื่อบันทึกข้อมูลและตรวจความจุตู้ หากยังไม่เต็มจะกลับสู่ "พร้อมใช้งาน" แต่หากเต็มขีดจำกัด (150 ขวด) จะเปลี่ยนเป็น "ตู้เต็มงดให้บริการ" จนกว่าผู้ดูแลระบบจัดเก็บขวดและกดรีเซ็ต',
    en: 'At startup the bin enters "Ready". Entering a phone number transitions to "Verifying"; failed checks return to "Ready", while valid checks open the lid into "Receiving Bottles". Each IR trigger self-loops to count bottles until the user presses Finish (*), moving to "Processing" to save points and check capacity. If capacity < limit (150), the bin returns to "Ready"; if capacity = limit, it enters "Bin Full – Out of Service" until an Admin empties and resets the counter.',
    jp: '起動後、回収機は「待機中」に入ります。電話番号入力で「本人確認中」へ遷移し、不一致なら待機へ戻り、一致すると蓋を開けて「ボトル受付中」へ移行します。IR検知ごとにカウントを繰り返し、完了（*）押下で「処理中」へ遷移。収容量が上限（150本）未満なら待機へ復帰し、上限到達時は「満杯・一時停止」となり、管理者の回収・リセット後に待機へ戻ります。',
  },
  figureKey: 'fig-3-31',
  figureNo: { th: 'รูปที่ 3.31', en: 'Figure 3.31', jp: '図 3.31' },
  caption: {
    th: 'แผนภาพ State แสดงสถานะการทำงานของตู้รับขวดรีไซเคิลอัจฉริยะ',
    en: 'State Diagram of Smart Eco-Bottle Bin Operations',
    jp: 'スマート・エコボトル回収機の動作状態遷移図',
  },
  states: [
    {
      id: 'ready',
      label: { th: 'พร้อมใช้งาน (Ready)', en: 'Ready (Standby)', jp: '待機中（Ready）' },
      badgeColor: 'emerald',
      description: {
        th: 'สถานะเริ่มต้นหลังเปิดระบบ แสดงเป้าหมายชุมชนบนจอ LCD และรอรับการกดเบอร์โทรศัพท์ผ่านแป้นกด',
        en: 'Initial standby state after power-on; displays community goal on LCD and awaits phone input.',
        jp: '起動後の初期待機状態。LCDに地域目標を表示し、キーパッドからの電話番号入力を待ちます。',
      },
      transitions: [
        { event: { th: 'ผู้ใช้กรอกเบอร์โทรศัพท์', en: 'User enters phone number', jp: '利用者が電話番号を入力' }, target: 'verifying' },
        { event: { th: 'ปิดระบบ', en: 'Power off', jp: '電源オフ' }, target: 'off' },
      ],
    },
    {
      id: 'verifying',
      label: { th: 'กำลังตรวจสอบสิทธิ์ (Verifying)', en: 'Verifying Identity', jp: '本人確認中（Verifying）' },
      badgeColor: 'amber',
      description: {
        th: 'ส่งหมายเลขโทรศัพท์ผ่าน HTTPS ไปตรวจสอบกับฐานข้อมูลสมาชิก Google Sheets',
        en: 'Sends 10-digit phone number via HTTPS to verify membership in Google Sheets.',
        jp: '入力された10桁の電話番号をHTTPS経由でGoogle Sheets会員DBと照合します。',
      },
      transitions: [
        { event: { th: 'ผลการตรวจสอบ', en: 'Verification result', jp: '照合結果' }, guard: { th: '[ตรวจสอบผ่าน]', en: '[Valid member]', jp: '[照合成功]' }, target: 'receiving' },
        { event: { th: 'ผลการตรวจสอบ', en: 'Verification result', jp: '照合結果' }, guard: { th: '[ตรวจสอบไม่ผ่าน]', en: '[Not found / Invalid]', jp: '[照合失敗]' }, target: 'ready' },
      ],
    },
    {
      id: 'receiving',
      label: { th: 'กำลังรับขวด (Receiving Bottles)', en: 'Receiving Bottles', jp: 'ボトル投入受付中（Receiving）' },
      badgeColor: 'sky',
      description: {
        th: 'เซอร์โวมอเตอร์เปิดฝาช่องรับขวด เซนเซอร์ IR ตรวจจับและนับจำนวนขวดแต่ละใบแบบเรียลไทม์บนจอ LCD',
        en: 'Servo unlocks bottle chute; IR sensor counts each dropped bottle live on the LCD.',
        jp: 'サーボが投入口を開放し、IRセンサが投入ボトルをリアルタイムで加算・LCD表示します。',
      },
      transitions: [
        { event: { th: 'เซนเซอร์ตรวจพบการหยอด (+1 ขวด)', en: 'IR sensor detects bottle (+1)', jp: 'IRセンサ検知（+1本）' }, target: 'receiving' },
        { event: { th: 'ผู้ใช้กดปุ่มเสร็จสิ้น (*)', en: 'User presses Finish (*)', jp: '利用者が完了（*）を押下' }, target: 'processing' },
      ],
    },
    {
      id: 'processing',
      label: { th: 'กำลังประมวลผล (Processing)', en: 'Processing & Saving', jp: 'データ処理中（Processing）' },
      badgeColor: 'violet',
      description: {
        th: 'ปิดฝาตู้ คำนวณคะแนน (1 ขวด = 2 คะแนน) บันทึกข้อมูลลงคลาวด์ ส่ง LINE แจ้งเตือน และตรวจเช็คความจุตู้',
        en: 'Closes lid, computes points (2 pts/bottle), saves to cloud, sends LINE alert, and checks bin capacity.',
        jp: '蓋を閉じてポイント計算（1本=2pt）・クラウド保存・LINE通知を実行し、満杯度を判定します。',
      },
      transitions: [
        { event: { th: 'ตรวจสอบความจุ', en: 'Capacity check', jp: '収容量チェック' }, guard: { th: '[ความจุ < ขีดจำกัด (150)]', en: '[Capacity < Limit (150)]', jp: '[収容量 < 上限150本]' }, target: 'ready' },
        { event: { th: 'ตรวจสอบความจุ', en: 'Capacity check', jp: '収容量チェック' }, guard: { th: '[ความจุ = ขีดจำกัด (150)]', en: '[Capacity = Limit (150)]', jp: '[収容量 = 上限150本]' }, target: 'full' },
      ],
    },
    {
      id: 'full',
      label: { th: 'ตู้เต็มงดให้บริการ (Bin Full)', en: 'Bin Full — Out of Service', jp: '満杯・一時停止中（Bin Full）' },
      badgeColor: 'rose',
      description: {
        th: 'ล็อกฝาตู้ชั่วคราวและส่ง LINE Notify แจ้งผู้ดูแลระบบลงพื้นที่จัดเก็บขวดและกดรหัสผ่านรีเซ็ตค่าการนับ',
        en: 'Locks chute and dispatches LINE Notify alert until an Admin empties the bin and resets via keypad.',
        jp: '投入口をロックしてLINE Notifyで管理者へ通知。回収後のキーパッドリセットまで待機します。',
      },
      transitions: [
        { event: { th: 'ผู้ดูแลระบบเก็บขวดและรีเซ็ต', en: 'Admin empties bin & resets', jp: '管理者が回収・リセット実行' }, target: 'ready' },
        { event: { th: 'ปิดระบบ', en: 'Power off', jp: '電源オフ' }, target: 'off' },
      ],
    },
    {
      id: 'off',
      label: { th: 'ปิดระบบ (System Off)', en: 'System Powered Off', jp: 'システム終了（Off）' },
      badgeColor: 'slate',
      description: {
        th: 'สิ้นสุดการทำงานของระบบตู้รับขวดอัจฉริยะเพื่อการบำรุงรักษาหรือปิดเครื่อง',
        en: 'Final terminal state when the Smart Bin hardware is shut down for maintenance.',
        jp: 'メンテナンスや電源遮断によりシステム動作を終了した状態。',
      },
      transitions: [],
    },
  ],
};

export const databaseDesign: DatabaseDesignData = {
  sectionNo: '3.13',
  title: {
    th: 'การออกแบบฐานข้อมูล (Database Design)',
    en: 'Database Design (ER Diagram & 6 Data Tables)',
    jp: 'データベース設計（ER図および6データテーブル）',
  },
  erSectionNo: '3.13.1',
  erTitle: {
    th: 'แผนภาพความสัมพันธ์ของข้อมูล (ER Diagram)',
    en: 'Entity-Relationship Diagram (ER Diagram)',
    jp: '実体関連図（ER Diagram）',
  },
  erDescription: {
    th: 'แสดงโครงสร้างเอนทิตี้ (Entity) แอตทริบิวต์ (Attribute) คีย์หลัก/คีย์นอก (PK/FK) และความสัมพันธ์ระหว่างแฟ้มข้อมูลทั้ง 6 ตารางที่จัดเก็บผ่าน Google Sheets เพื่อให้การบันทึกประวัติการหยอดขวด การแลกคูปอง และการจัดการสิทธิ์ทีมงานมีความถูกต้องและเชื่อมโยงกันอย่างเป็นระบบ',
    en: 'Defines all 6 entities, attributes, primary/foreign keys, and cardinalities persisted in Google Sheets—ensuring referential integrity across deposits, QR coupon redemptions, partner shops, and staff invite keys.',
    jp: 'Google Sheets上に構築される全6テーブルのエンティティ、属性、主キー・外部キー（PK/FK）および多重度を定義し、ボトル投入・クーポン交換・権限管理のデータ整合性を保証します。',
  },
  erFigureKey: 'fig-3-47',
  erFigureNo: { th: 'รูปที่ 3.47', en: 'Figure 3.47', jp: '図 3.47' },
  erCaption: {
    th: 'แผนภาพความสัมพันธ์ของข้อมูล (ER Diagram) ระบบตู้รับขวดรีไซเคิลอัจฉริยะ',
    en: 'Entity-Relationship Diagram of the Smart Eco-Bottle Bin Database',
    jp: 'スマート・エコボトル回収機システム ER図',
  },
  erRelationships: [
    { from: 'USER', to: 'TRANSACTION', cardinality: '1 : N', label: { th: 'ทำรายการ (หยอดขวดสะสมคะแนน)', en: 'Performs bottle deposit transactions', jp: 'ボトル投入取引を実行' } },
    { from: 'USER', to: 'COUPON', cardinality: '1 : N', label: { th: 'แลกสิทธิ์ (สร้างคูปองส่วนลด)', en: 'Redeems discount coupons', jp: '割引クーポンを交換発行' } },
    { from: 'STORE', to: 'COUPON', cardinality: '1 : N', label: { th: 'สแกนใช้งาน (ตรวจสอบและตัดสิทธิ์คูปอง)', en: 'Scans & verifies redeemed coupons', jp: 'クーポンをスキャン・消込' } },
    { from: 'ADMIN', to: 'INVITE_KEY', cardinality: '1 : N', label: { th: 'สร้างรหัส (ออกรหัสเชิญทีมงานใหม่)', en: 'Generates staff invite keys', jp: 'スタッフ招待キーを発行' } },
  ],
  tablesSectionNo: '3.13.2',
  tablesTitle: {
    th: 'พจนานุกรมข้อมูลและตารางข้อมูลทั้ง 6 ตาราง (Data Tables)',
    en: 'Data Dictionary — All 6 Database Tables',
    jp: 'データディクショナリ（全6テーブル仕様）',
  },
  tables: [
    {
      id: 'user',
      sectionNo: '3.13.2.1',
      tableNo: { th: 'ตารางที่ 3.11', en: 'Table 3.11', jp: '表 3.11' },
      tableName: 'User',
      displayName: { th: 'ข้อมูลผู้ใช้งาน (User)', en: 'User Accounts Table (User)', jp: '利用者テーブル（User）' },
      description: {
        th: 'จัดเก็บข้อมูลของผู้ใช้งานระบบ ได้แก่ หมายเลขโทรศัพท์ รหัสไอดี LINE คะแนนสะสมรวม และวันที่ใช้งานล่าสุด เพื่อใช้ยืนยันตัวตน บันทึกคะแนน และเชื่อมโยงประวัติการทำรายการ',
        en: 'Stores registered community members including phone number, LINE ID, total accumulated points, and last active timestamp.',
        jp: '利用者の電話番号、LINE ID、累計ポイント、最終利用日時を格納し、本人確認と取引連携の基点となります。',
      },
      columns: [
        { field: 'phone_number', type: 'VARCHAR', size: '10', description: { th: 'หมายเลขโทรศัพท์ผู้ใช้งาน', en: 'User mobile phone number (10 digits)', jp: '利用者電話番号（10桁）' }, key: 'PK', linkedTable: '-' },
        { field: 'line_id', type: 'VARCHAR', size: '50', description: { th: 'รหัสไอดีไลน์', en: 'LINE User ID', jp: 'LINEユーザーID' }, key: '-', linkedTable: '-' },
        { field: 'total_points', type: 'INT', size: '11', description: { th: 'คะแนนสะสมรวม', en: 'Total accumulated points', jp: '累計ポイント残高' }, key: '-', linkedTable: '-' },
        { field: 'last_active', type: 'DATETIME', size: '-', description: { th: 'วันที่ใช้งานล่าสุด', en: 'Last active date and time', jp: '最終利用日時' }, key: '-', linkedTable: '-' },
      ],
    },
    {
      id: 'transaction',
      sectionNo: '3.13.2.2',
      tableNo: { th: 'ตารางที่ 3.12', en: 'Table 3.12', jp: '表 3.12' },
      tableName: 'Transaction',
      displayName: { th: 'ข้อมูลประวัติการหยอดขวด (Transaction)', en: 'Bottle Deposit History (Transaction)', jp: 'ボトル投入履歴テーブル（Transaction）' },
      description: {
        th: 'จัดเก็บข้อมูลการหยอดขวดของผู้ใช้งานในแต่ละครั้ง ได้แก่ รหัสการทำรายการ หมายเลขโทรศัพท์ จำนวนขวด คะแนนที่ได้รับ และวันเวลาที่ทำรายการสำเร็จ',
        en: 'Logs every bottle deposit session including transaction ID, depositor phone, bottle quantity, earned points, and completion timestamp.',
        jp: '各投入セッションの取引ID、利用者電話番号、投入本数、獲得ポイント、完了日時を記録します。',
      },
      columns: [
        { field: 'trans_id', type: 'INT', size: '11', description: { th: 'รหัสการทำรายการ', en: 'Transaction ID', jp: '取引ID' }, key: 'PK', linkedTable: '-' },
        { field: 'phone_number', type: 'VARCHAR', size: '10', description: { th: 'หมายเลขโทรศัพท์ผู้หยอด', en: 'Depositor phone number', jp: '投入者電話番号' }, key: 'FK', linkedTable: 'User' },
        { field: 'bottle_qty', type: 'INT', size: '5', description: { th: 'จำนวนขวดที่หยอด', en: 'Number of bottles deposited', jp: '投入ボトル本数' }, key: '-', linkedTable: '-' },
        { field: 'point_earned', type: 'INT', size: '5', description: { th: 'คะแนนที่ได้รับจากการหยอด', en: 'Points earned from deposit', jp: '獲得ポイント' }, key: '-', linkedTable: '-' },
        { field: 'timestamp', type: 'DATETIME', size: '-', description: { th: 'วันเวลาที่ทำรายการสำเร็จ', en: 'Transaction completion timestamp', jp: '取引完了日時' }, key: '-', linkedTable: '-' },
      ],
    },
    {
      id: 'coupon',
      sectionNo: '3.13.2.3',
      tableNo: { th: 'ตารางที่ 3.13', en: 'Table 3.13', jp: '表 3.13' },
      tableName: 'Coupon',
      displayName: { th: 'ข้อมูลการแลกคูปอง (Coupon)', en: 'Discount Coupon Redemptions (Coupon)', jp: 'クーポン交換テーブル（Coupon）' },
      description: {
        th: 'จัดเก็บข้อมูลคูปองส่วนลดที่ผู้ใช้งานแลกจากคะแนนสะสม ได้แก่ รหัสคูปอง QR Code หมายเลขโทรศัพท์ผู้แลก รหัสร้านค้าพันธมิตร คะแนนที่ใช้ สถานะ และเวลาสร้าง เพื่อป้องกันการใช้ซ้ำ',
        en: 'Tracks issued QR discount coupons, redeeming user, accepting store, points deducted, active/used status, and creation timestamp to prevent double redemption.',
        jp: '発行されたQRクーポンID、交換者番号、使用店舗ID、消費ポイント、利用状態、発行日時を管理し二重使用を防止します。',
      },
      columns: [
        { field: 'coupon_id', type: 'VARCHAR', size: '20', description: { th: 'รหัสคูปอง (QR Code)', en: 'Unique Coupon ID (QR Code)', jp: 'クーポンID（QRコード）' }, key: 'PK', linkedTable: '-' },
        { field: 'phone_number', type: 'VARCHAR', size: '10', description: { th: 'หมายเลขโทรศัพท์ผู้แลก', en: 'Redeeming user phone number', jp: '交換者電話番号' }, key: 'FK', linkedTable: 'User' },
        { field: 'store_id', type: 'VARCHAR', size: '10', description: { th: 'รหัสร้านค้าที่ใช้งาน', en: 'Redeeming partner store ID', jp: '使用提携店舗ID' }, key: 'FK', linkedTable: 'Store' },
        { field: 'points_used', type: 'INT', size: '5', description: { th: 'คะแนนที่ถูกหักเพื่อแลกสิทธิ์', en: 'Points deducted for coupon', jp: '交換消費ポイント' }, key: '-', linkedTable: '-' },
        { field: 'status', type: 'VARCHAR', size: '20', description: { th: 'สถานะการใช้งาน', en: 'Coupon status (Active / Used)', jp: '利用ステータス' }, key: '-', linkedTable: '-' },
        { field: 'created_at', type: 'DATETIME', size: '-', description: { th: 'วันเวลาที่ทำรายการแลกคูปอง', en: 'Coupon creation timestamp', jp: 'クーポン発行日時' }, key: '-', linkedTable: '-' },
      ],
    },
    {
      id: 'store',
      sectionNo: '3.13.2.4',
      tableNo: { th: 'ตารางที่ 3.14', en: 'Table 3.14', jp: '表 3.14' },
      tableName: 'Store',
      displayName: { th: 'ข้อมูลร้านค้าพันธมิตร (Store)', en: 'Partner Shops Table (Store)', jp: '提携店舗テーブル（Store）' },
      description: {
        th: 'จัดเก็บข้อมูลร้านค้าในชุมชนที่เข้าร่วมโครงการ ได้แก่ รหัสร้านค้า ชื่อร้านค้า ชื่อบัญชีผู้ใช้งาน และรหัสผ่าน เพื่อใช้เข้าสู่ระบบโหมดร้านค้าและตรวจสอบคูปอง',
        en: 'Stores participating community partner shops, including store ID, shop name, and authentication credentials for Shop Mode QR verification.',
        jp: 'プロジェクト参加提携店舗のID、店舗名、および店舗モード認証用のアカウント情報を格納します。',
      },
      columns: [
        { field: 'store_id', type: 'VARCHAR', size: '10', description: { th: 'รหัสร้านค้า', en: 'Partner Store ID', jp: '提携店舗ID' }, key: 'PK', linkedTable: '-' },
        { field: 'store_name', type: 'VARCHAR', size: '100', description: { th: 'ชื่อร้านค้าพันธมิตร', en: 'Partner shop display name', jp: '提携店舗名' }, key: '-', linkedTable: '-' },
        { field: 'username', type: 'VARCHAR', size: '50', description: { th: 'ชื่อบัญชีผู้ใช้งานเข้าระบบ', en: 'Shop login username', jp: '店舗ログインID' }, key: '-', linkedTable: '-' },
        { field: 'password', type: 'VARCHAR', size: '255', description: { th: 'รหัสผ่านเข้าระบบร้านค้า', en: 'Shop login password (hashed)', jp: '店舗ログインパスワード' }, key: '-', linkedTable: '-' },
      ],
    },
    {
      id: 'admin',
      sectionNo: '3.13.2.5',
      tableNo: { th: 'ตารางที่ 3.15', en: 'Table 3.15', jp: '表 3.15' },
      tableName: 'Admin',
      displayName: { th: 'ข้อมูลผู้ดูแลระบบ (Admin)', en: 'Administrators & Staff Table (Admin)', jp: '管理者テーブル（Admin）' },
      description: {
        th: 'จัดเก็บข้อมูลบัญชีผู้ดูแลระบบและทีมงาน ได้แก่ รหัสทีมงาน ชื่อบัญชี รหัสผ่าน และระดับสิทธิ์การใช้งาน (Admin / Moderator) เพื่อควบคุมการเข้าถึงข้อมูล',
        en: 'Manages staff accounts and Role-Based Access Control (Admin vs. Moderator) for the Eco-Hub Command Center.',
        jp: '管理者およびモデレーターのアカウント情報と権限レベル（Admin／Moderator）を管理します。',
      },
      columns: [
        { field: 'admin_id', type: 'VARCHAR', size: '10', description: { th: 'รหัสทีมงาน', en: 'Staff / Admin ID (e.g. STF-003)', jp: 'スタッフID（例：STF-003）' }, key: 'PK', linkedTable: '-' },
        { field: 'username', type: 'VARCHAR', size: '50', description: { th: 'ชื่อบัญชีผู้ใช้งานเข้าระบบ', en: 'Staff login username', jp: 'ログインユーザー名' }, key: '-', linkedTable: '-' },
        { field: 'password', type: 'VARCHAR', size: '255', description: { th: 'รหัสผ่านเข้าระบบหลังบ้าน', en: 'Backend password', jp: '管理画面パスワード' }, key: '-', linkedTable: '-' },
        { field: 'role', type: 'VARCHAR', size: '20', description: { th: 'ระดับสิทธิ์ (Admin/Moderator)', en: 'Access role (Admin / Moderator)', jp: '権限レベル（Admin／Moderator）' }, key: '-', linkedTable: '-' },
      ],
    },
    {
      id: 'invite-key',
      sectionNo: '3.13.2.6',
      tableNo: { th: 'ตารางที่ 3.16', en: 'Table 3.16', jp: '表 3.16' },
      tableName: 'Invite_Key',
      displayName: { th: 'ข้อมูลรหัสเชิญทีมงาน (Invite Key)', en: 'Staff Invite Keys Table (Invite_Key)', jp: 'スタッフ招待キーテーブル（Invite_Key）' },
      description: {
        th: 'จัดเก็บรหัสเชิญที่ผู้ดูแลระบบสร้างขึ้นสำหรับการสมัครบัญชีทีมงานใหม่ ได้แก่ รหัสเชิญ ระดับสิทธิ์ของรหัส สถานะการใช้งาน (True/False) และรหัสผู้ดูแลระบบที่สร้างคีย์',
        en: 'Stores admin-generated one-time registration keys (ECO-XXXXX), their assigned role level, usage status (True/False), and issuing Admin ID.',
        jp: '管理者が発行する新規スタッフ登録用ワンタイム招待キー、付与権限、使用済みフラグ（True/False）、発行者IDを管理します。',
      },
      columns: [
        { field: 'key_code', type: 'VARCHAR', size: '20', description: { th: 'รหัสเชิญสำหรับสมัครสมาชิก', en: 'Invite key code (e.g. ECO-XXXXX)', jp: '登録用招待キー（例：ECO-XXXXX）' }, key: 'PK', linkedTable: '-' },
        { field: 'role_type', type: 'VARCHAR', size: '20', description: { th: 'ระดับสิทธิ์ของรหัสที่สร้าง', en: 'Assigned role level for key', jp: '付与される権限種別' }, key: '-', linkedTable: '-' },
        { field: 'is_used', type: 'BOOLEAN', size: '1', description: { th: 'สถานะการถูกใช้งาน (True/False)', en: 'Usage flag (True / False)', jp: '使用済み状態（True／False）' }, key: '-', linkedTable: '-' },
        { field: 'admin_id', type: 'VARCHAR', size: '10', description: { th: 'รหัสผู้ดูแลระบบที่สร้างคีย์', en: 'Issuing Admin ID', jp: '発行した管理者ID' }, key: 'FK', linkedTable: 'Admin' },
      ],
    },
  ],
};
