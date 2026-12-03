import { LocalizedText } from '../../types/content';

export const SIM_TEXT = {
  header: {
    chapterLabel: {
      th: 'ระบบจำลองเชิงโต้ตอบแบบเรียลไทม์',
      en: 'Live End-to-End Interactive Lab',
      jp: 'リアルタイム連携シミュレーター',
    },
    title: {
      th: 'ระบบจำลองตู้รับขวดอัจฉริยะ 3 หน้าจอเชื่อมโยงเรียลไทม์',
      en: '3-Panel Synchronized Smart Eco-Bottle Bin Ecosystem Simulator',
      jp: '3画面リアルタイム同期 スマートエコボトル回収エコシステム体験',
    },
    subtitle: {
      th: 'ทดลองใช้งานครบทั้งระบบพร้อมกัน: ตู้รับขวดอัจฉริยะ (ESP32-S3 + เสียง MP3 ผ่าน ESP-NOW), แชต LINE OA โหมดชาวบ้าน/ร้านค้าพันธมิตรพร้อม QR Code จริง และศูนย์บัญชาการแอดมิน (RBAC + กราฟ + Export CSV/PDF)',
      en: 'Demonstrate the complete live workflow across all 3 synchronized systems: ESP32-S3 Smart Bin with real ESP-NOW MP3 audio, LINE OA Resident & Partner Shop QR redemption, and Role-Based Eco-Hub Command Center.',
      jp: 'ESP32-S3スマート回収機（実機MP3音声・ESP-NOW連携）、住民＆加盟店モード切替・実QR発行対応LINE OA、ロール権限管理付き管理ダッシュボードをすべてリアルタイム同期で体験できます。',
    },
  },
  ribbon: {
    title: {
      th: 'สคริปต์สาธิตทีละขั้น (คลิกเพื่อนำทาง)',
      en: 'Guided Live Demo Scenarios',
      jp: 'ライブ実演ガイド（ワンクリック案内）',
    },
    step1: {
      th: 'ขั้นที่ 1: ยืนยันเบอร์ & หยอดขวด',
      en: 'Step 1: Verify & Drop Bottles',
      jp: 'Step 1: 認証＆ボトル投入',
    },
    step1Hint: {
      th: 'กด "เติมเบอร์ 0844369102" หรือกดแป้น 10 หลักแล้วกด * → ฝา Servo จะเปิด → คลิก "หยอดขวด PET" แล้วกด * เสร็จสิ้นเพื่อซิงก์คะแนนไป LINE และแดชบอร์ด',
      en: 'Click "Quick-Fill 0844369102" (or dial 10 digits + *) → Servo lid opens → click "Drop PET Bottle" → press * Finish to sync points to LINE OA & Admin.',
      jp: '「0844369102を自動入力」（または10桁入力＋*）→ サーボ蓋が開く → 「PETボトルを投入」をクリック → * 終了でLINE OAと管理画面へ即時同期。',
    },
    step2: {
      th: 'ขั้นที่ 2: เช็คแต้ม & แลกคูปอง QR 100 pt',
      en: 'Step 2: Check & Redeem 100-pt QR Coupon',
      jp: 'Step 2: ポイント確認＆100pt QR交換',
    },
    step2Hint: {
      th: 'ในหน้าจอ LINE OA (โหมดชาวบ้าน) กด "เช็คคะแนน" จากนั้นกด "แลกคูปอง" เพื่อหัก 100 คะแนนและรับคูปองส่วนลด 5 บาทพร้อม QR Code สแกนได้จริง',
      en: 'In LINE OA (Resident Mode), tap "Check Points", then tap "Redeem Coupon" to deduct 100 pts and generate a live scannable 5 THB QR Code coupon.',
      jp: 'LINE OA（住民モード）で「ポイント確認」→「クーポン交換」をタップすると100pt消費して実スキャン可能な5バーツ割引QRクーポンを発行します。',
    },
    step3: {
      th: 'ขั้นที่ 3: ร้านค้าสแกน & รับสิทธิ์คูปอง',
      en: 'Step 3: Shop Scans & Redeems QR',
      jp: 'Step 3: 加盟店でQRスキャン＆利用確定',
    },
    step3Hint: {
      th: 'สลับไป "โหมดร้านค้า" → กด "สแกนคูปอง QR Code" → เลือกคูปองที่เพิ่งสร้างแล้วกด "ยืนยันรับสิทธิ์" จากนั้นลองสแกนซ้ำเพื่อทดสอบการป้องกันการใช้ซ้ำ',
      en: 'Switch to "Shop Mode" → tap "Scan Coupon QR Code" → select the coupon and confirm redemption. Try scanning again to see double-use protection!',
      jp: '「店舗モード」へ切替 → 「QRクーポンをスキャン」→ 発行済みクーポンを選んで利用確定。再スキャンすると二重利用防止ブロックも確認できます。',
    },
    step4: {
      th: 'ขั้นที่ 4: ทดสอบถังเต็ม 150 ขวด & รีเซ็ตแอดมิน',
      en: 'Step 4: Test 150-Bottle Full Alert & Admin Reset',
      jp: 'Step 4: 150本満杯アラート＆管理者リセット',
    },
    step4Hint: {
      th: 'ถังถูกตั้งไว้ที่ 148/150 แล้ว! ยืนยันเบอร์และหยอดอีก 2 ขวดเพื่อดูหน้าจอแดง BIN FULL + การแจ้งเตือน LINE Notify อัตโนมัติ จากนั้นกดรหัสรีเซ็ต #9999* หรือ 0000000000* หรือรีเซ็ตจากแผงแอดมิน',
      en: 'Bin jumped to 148/150! Verify a phone and drop 2 bottles to trigger the red BIN FULL lock + automatic LINE Notify alert, then reset via #9999* / 0000000000* or Admin Dashboard.',
      jp: '回収箱を148/150に設定しました！あと2本投入すると赤色BIN FULL画面＆LINE Notify自動通知が作動します。その後 #9999* / 0000000000* または管理画面からリセット可能です。',
    },
    resetDemo: {
      th: 'รีเซ็ตเดโมทั้งหมด',
      en: 'Reset Demo',
      jp: 'デモを初期化',
    },
    audioOn: {
      th: 'เปิดเสียง MP3 จริง',
      en: 'Audio On (Real MP3)',
      jp: '実機MP3音声 ON',
    },
    audioOff: {
      th: 'ปิดเสียง',
      en: 'Audio Muted',
      jp: 'ミュート中',
    },
    syncIdle: {
      th: 'ซิงก์เรียลไทม์พร้อมทำงาน',
      en: 'ESP-NOW & GAS Sync Ready',
      jp: 'ESP-NOW / GAS 同期待機中',
    },
    layoutStudio: {
      th: 'มุมมองสตูดิโอ 3 จอ',
      en: 'Synchronized Studio',
      jp: '3画面スタジオ表示',
    },
    layoutThreeCol: {
      th: 'เรียง 3 คอลัมน์',
      en: '3-Column View',
      jp: '3列並列表示',
    },
    layoutFocused: {
      th: 'โฟกัสทีละจอ',
      en: 'Focused Tabs',
      jp: '個別タブ表示',
    },
    tabHardware: {
      th: '1. ตู้รับขวด ESP32-S3',
      en: '1. Hardware Bin (ESP32-S3)',
      jp: '1. ハードウェア回収機',
    },
    tabLine: {
      th: '2. แชต LINE OA',
      en: '2. LINE OA Smartphone',
      jp: '2. LINE OA スマホ画面',
    },
    tabAdmin: {
      th: '3. แดชบอร์ดแอดมิน (RBAC)',
      en: '3. Admin Command Center',
      jp: '3. 管理者ダッシュボード',
    },
  },
  hardware: {
    panelTitle: {
      th: 'ตู้รับขวดอัจฉริยะ Eco-Bottle Bin',
      en: 'Smart Eco-Bottle Bin Hardware',
      jp: 'スマートエコボトル回収機（実機再現）',
    },
    panelSubtitle: {
      th: 'ESP32-S3 Main Board + ESP32 Audio Board (ESP-NOW) + จอ TFT ILI9341',
      en: 'ESP32-S3 Main Board + ESP32 Audio Board (ESP-NOW) + ILI9341 TFT',
      jp: 'ESP32-S3メイン基板＋ESP32音声基板（ESP-NOW）＋ILI9341液晶',
    },
    testWelcome: {
      th: 'ทดสอบเสียงต้อนรับ',
      en: 'Welcome Audio',
      jp: '案内音声テスト',
    },
    jumpNearFull: {
      th: 'ข้ามไป 148/150 (ทดสอบถังเต็ม)',
      en: 'Jump to 148/150 (Test Full)',
      jp: '148/150へ設定（満杯テスト）',
    },
    quickFillLabel: {
      th: 'ทางลัดผู้นำเสนอ (กรอกเบอร์อัตโนมัติ):',
      en: 'Presenter Quick-Fill:',
      jp: '実演用ショートカット:',
    },
    quickFillPrimary: {
      th: 'เติมเบอร์ 0844369102 (112 pt)',
      en: 'Quick-Fill 0844369102',
      jp: '0844369102を入力',
    },
    quickFillSecond: {
      th: '0922720633',
      en: '0922720633',
      jp: '0922720633',
    },
    quickAdminReset: {
      th: 'รหัสแอดมินรีเซ็ตถัง (#9999*)',
      en: 'Admin Reset PIN (#9999*)',
      jp: '管理者リセット (#9999*)',
    },
    dropBottleBtn: {
      th: 'หยอดขวด PET (+1 ขวด / +2 แต้ม)',
      en: 'Drop PET Bottle (+1 bottle / +2 pts)',
      jp: 'PETボトルを投入（+1本 / +2pt）',
    },
    finishSessionBtn: {
      th: 'กด [*] จบการหยอดและบันทึกคะแนน',
      en: 'Press [*] Finish & Sync Points',
      jp: '[*] 投入終了・クラウド保存',
    },
    cancelBtn: {
      th: 'ล้าง / ยกเลิก [#]',
      en: 'Clear / Cancel [#]',
      jp: 'クリア / 取消 [#]',
    },
    lidOpen: {
      th: 'ฝา Servo เปิดอยู่ (85°)',
      en: 'Servo Lid OPEN (85°)',
      jp: 'サーボ蓋 開放中 (85°)',
    },
    lidClosed: {
      th: 'ฝา Servo ปิดล็อก (15°)',
      en: 'Servo Lid LOCKED (15°)',
      jp: 'サーボ蓋 施錠中 (15°)',
    },
    antiCheatActive: {
      th: 'หน่วงเวลาป้องกันการโกง (PWM Lock)',
      en: 'Anti-Cheat Delay (PWM Lock)',
      jp: '不正防止ロック遅延中 (PWM)',
    },
    irBeamClear: {
      th: 'เซนเซอร์ IR (GPIO7): พร้อมตรวจจับ',
      en: 'IR Sensor (GPIO7): Beam Ready',
      jp: 'IRセンサー (GPIO7): 待機中',
    },
    irBeamTriggered: {
      th: 'เซนเซอร์ IR (GPIO7): ตรวจพบขวด! (LOW)',
      en: 'IR Sensor (GPIO7): BOTTLE DETECTED!',
      jp: 'IRセンサー (GPIO7): ボトル検知！(LOW)',
    },
    capacityLabel: {
      th: 'ความจุถังรับขวด (NVS Flash)',
      en: 'Bin Capacity (NVS Flash)',
      jp: '回収ボックス容量（NVS保存）',
    },
    bottlesUnit: {
      th: 'ขวด',
      en: 'bottles',
      jp: '本',
    },
    keypadTitle: {
      th: 'แป้นพิมพ์เมมเบรน 4×3',
      en: '4×3 Membrane Matrix Keypad',
      jp: '4×3 メンブレンキーパッド',
    },
    keypadHint: {
      th: '* ยืนยัน / เสร็จสิ้น  •  # ลบ / ยกเลิก  •  รหัสรีเซ็ต: #9999* หรือ 0000000000*',
      en: '* Confirm / Finish  •  # Clear / Cancel  •  Reset: #9999* or 0000000000*',
      jp: '* 確定/終了 ・ # クリア/取消 ・ リセット: #9999* または 0000000000*',
    },
    keyboardCaptureOn: {
      th: 'พิมพ์จากคีย์บอร์ดได้ (กำลังเปิด)',
      en: 'PC Keyboard Active',
      jp: 'PCキーボード入力 ON',
    },
    keyboardCaptureOff: {
      th: 'เปิดพิมพ์คีย์บอร์ด',
      en: 'Use PC Keyboard',
      jp: 'PCキーボード入力',
    },
    telemetryTitle: {
      th: 'สถานะฮาร์ดแวร์ ESP-NOW & GPIO แบบเรียลไทม์',
      en: 'Live ESP-NOW & GPIO Telemetry',
      jp: 'ESP-NOW＆GPIO リアルタイム状態',
    },
    audioSourceMp3: {
      th: 'เล่นไฟล์ MP3 จริง',
      en: 'Real MP3',
      jp: '実MP3再生',
    },
    audioSourceSynth: {
      th: 'เสียงสังเคราะห์สำรอง',
      en: 'WebAudio Synth',
      jp: '合成音フォールバック',
    },
    audioSourceMuted: {
      th: 'ปิดเสียงอยู่',
      en: 'Muted',
      jp: 'ミュート',
    },
    unregisteredHint: {
      th: 'ไม่พบเบอร์ในฐานข้อมูล! ลงทะเบียนเบอร์ใหม่ในหน้าจอ LINE OA แล้วลองอีกครั้ง',
      en: 'Phone not registered! Register this number in Panel 2 (LINE OA) first.',
      jp: '未登録の電話番号です。パネル2（LINE OA）で登録してからお試しください。',
    },
  },
  line: {
    panelTitle: {
      th: 'LINE Official Account (Eco_bottles)',
      en: 'LINE Official Account (Eco_bottles)',
      jp: 'LINE公式アカウント（Eco_bottles）',
    },
    panelSubtitle: {
      th: 'โหมดชาวบ้าน 5 ปุ่ม & โหมดร้านค้าพันธมิตร 3 ปุ่ม พร้อมคูปอง QR Code จริง',
      en: '5-Tile Resident Rich Menu & 3-Tile Partner Shop Mode with Live QR Coupons',
      jp: '住民5タイル＆加盟店3タイル リッチメニュー＋実QRクーポン発行・検証',
    },
    activeResidentLabel: {
      th: 'จำลองบัญชีผู้ใช้ LINE:',
      en: 'Active LINE User:',
      jp: '操作中のLINEアカウント:',
    },
    shopBadge: {
      th: 'โหมดร้านค้า (ซอยบางเคียน 9)',
      en: 'Partner Shop Mode (Bang Khian Soi 9)',
      jp: '加盟店モード（バンキエン・ソイ9）',
    },
    residentBadge: {
      th: 'โหมดชาวบ้าน',
      en: 'Resident Mode',
      jp: '住民モード',
    },
    menuCheckPoints: {
      th: 'เช็คคะแนน',
      en: 'Check Points',
      jp: 'ポイント確認',
    },
    menuRedeem: {
      th: 'แลกคูปอง',
      en: 'Redeem Coupon',
      jp: 'クーポン交換',
    },
    menuLeaderboard: {
      th: 'อันดับ',
      en: 'Leaderboard',
      jp: 'ランキング',
    },
    menuRegister: {
      th: 'วิธีลงทะเบียน',
      en: 'How to Register',
      jp: '登録方法',
    },
    menuRegisterSub: {
      th: '(สำหรับสมาชิกใหม่)',
      en: '(New Members)',
      jp: '(新規登録)',
    },
    menuShopMode: {
      th: 'โหมดร้านค้า',
      en: 'Shop Mode',
      jp: '店舗モード',
    },
    menuResidentBar: {
      th: 'เมนูชาวบ้าน ▾',
      en: 'Resident Menu ▾',
      jp: '住民メニュー ▾',
    },
    menuShopScan: {
      th: 'สแกนคูปอง QR Code',
      en: 'Scan Coupon QR Code',
      jp: 'QRクーポンをスキャン',
    },
    menuShopGuide: {
      th: 'วิธีรับคูปอง',
      en: 'How to Accept Coupon',
      jp: 'クーポン受付方法',
    },
    menuResidentMode: {
      th: 'โหมดชาวบ้าน',
      en: 'Resident Mode',
      jp: '住民モード',
    },
    menuShopBar: {
      th: 'เมนูร้านค้า ▾',
      en: 'Shop Menu ▾',
      jp: '加盟店メニュー ▾',
    },
    chatPlaceholder: {
      th: 'พิมพ์ เช่น ลงทะเบียน 0891234567 ...',
      en: 'Type e.g. register 0891234567 ...',
      jp: '例: 登録 0891234567 ...',
    },
    quickRegisterBtn: {
      th: 'ลงทะเบียนสมาชิกใหม่ทันที',
      en: 'Register New User',
      jp: '新規住民を即時登録',
    },
    couponActive: {
      th: 'ใช้งานได้ (ACTIVE)',
      en: 'ACTIVE',
      jp: '有効 (ACTIVE)',
    },
    couponUsed: {
      th: 'ใช้สิทธิ์แล้ว (USED)',
      en: 'USED',
      jp: '使用済 (USED)',
    },
    couponDiscount: {
      th: 'ส่วนลด 5 บาท (ใช้ได้ที่ร้านค้าพันธมิตร)',
      en: '5 THB Discount (Bang Khian Partner Shops)',
      jp: '5バーツ割引（地域加盟店にて利用可）',
    },
    scannerTitle: {
      th: 'LINE LIFF v2 — สแกนคูปองร้านค้า (eco-scanner)',
      en: 'LINE LIFF v2 — Partner Shop QR Scanner',
      jp: 'LINE LIFF v2 — 加盟店QRスキャナー',
    },
    scannerSubtitle: {
      th: 'เลือกคูปองที่สร้างไว้เพื่อจำลองกล้อง liff.scanCodeV2() หรือกรอกรหัสคูปองด้านล่าง',
      en: 'Tap any issued coupon to simulate liff.scanCodeV2() or enter a coupon code below',
      jp: '発行済みクーポンを選択して liff.scanCodeV2() を再現するか、コードを入力してください',
    },
    scannerSelectShop: {
      th: 'ร้านค้าที่รับสแกน:',
      en: 'Scanning Partner Shop:',
      jp: '受付加盟店:',
    },
    scannerInputPlaceholder: {
      th: 'รหัสคูปอง เช่น ECO-CPN-1001',
      en: 'Coupon code e.g. ECO-CPN-1001',
      jp: 'クーポンID 例: ECO-CPN-1001',
    },
    scannerVerifyBtn: {
      th: 'ตรวจสอบคูปอง',
      en: 'Verify Code',
      jp: 'コードを検証',
    },
    scannerConfirmBtn: {
      th: 'ยืนยันรับสิทธิ์ส่วนลด 5 บาท (รับสิทธิ์)',
      en: 'Confirm Redemption (5 THB Discount)',
      jp: '5バーツ割引の利用を確定する',
    },
    scannerNoCoupons: {
      th: 'ยังไม่มีคูปองในระบบ — สลับไปโหมดชาวบ้านแล้วกด "แลกคูปอง" (ต้องมี ≥ 100 คะแนน)',
      en: 'No coupons issued yet — switch to Resident Mode and tap "Redeem Coupon" (requires ≥ 100 pts).',
      jp: '発行済みクーポンがありません。住民モードで「クーポン交換」（100pt以上）を行ってください。',
    },
    scannerDoubleUseBlocked: {
      th: 'ป้องกันการใช้ซ้ำ! คูปองนี้ถูกใช้สิทธิ์ไปแล้ว ไม่สามารถรับส่วนลดซ้ำได้',
      en: 'Double-Use Blocked! This coupon has already been redeemed and cannot be reused.',
      jp: '二重利用をブロック！このクーポンはすでに使用済みのため再利用できません。',
    },
    scannerNotFound: {
      th: 'ไม่พบรหัสคูปองนี้ในฐานข้อมูล Google Sheets',
      en: 'Coupon code not found in Google Sheets database.',
      jp: '該当するクーポンIDがデータベースに見つかりません。',
    },
    scannerRedeemedSuccess: {
      th: 'รับสิทธิ์สำเร็จ! บันทึกสถานะ USED แล้ว (ส่งข้อความ "รับสิทธิ์" ไปยัง LINE OA)',
      en: 'Redeemed! Permanently marked USED & dispatched to LINE OA webhook.',
      jp: '利用確定！ステータスをUSEDへ更新し、LINE OAへ通知しました。',
    },
    closeScanner: {
      th: 'ปิดหน้าต่างสแกน',
      en: 'Close Scanner',
      jp: 'スキャナーを閉じる',
    },
  },
  admin: {
    panelTitle: {
      th: 'Eco-Hub Command Center',
      en: 'Eco-Hub Command Center',
      jp: 'Eco-Hub コマンドセンター',
    },
    panelSubtitle: {
      th: 'แดชบอร์ดบริหารจัดการแบบกำหนดสิทธิ์ตามบทบาท (RBAC: Admin / Moderator)',
      en: 'Role-Based Access Control (RBAC) Analytics, User Management & Invite Keys',
      jp: 'ロール権限管理（Admin / Moderator）対応 統計・ユーザー・招待キー管理',
    },
    roleSwitchLabel: {
      th: 'สลับบทบาท RBAC:',
      en: 'Switch RBAC Role:',
      jp: '権限ロール切替:',
    },
    greeting: {
      th: 'สวัสดี,',
      en: 'Hello,',
      jp: 'ログイン中:',
    },
    tabDashboard: {
      th: 'แดชบอร์ดสถิติ',
      en: 'Dashboard Analytics',
      jp: '統計ダッシュボード',
    },
    tabUsers: {
      th: 'จัดการผู้ใช้',
      en: 'User Management',
      jp: 'ユーザー管理',
    },
    tabAdminSystem: {
      th: 'ระบบแอดมิน & รหัสเชิญ',
      en: 'Admin & Invite Keys',
      jp: '管理者＆招待キー',
    },
    kpiCitizens: {
      th: 'ผู้ใช้งาน (ประชาชน)',
      en: 'Total Citizens',
      jp: '登録住民数',
    },
    kpiShops: {
      th: 'ร้านค้าพันธมิตร',
      en: 'Partner Shops',
      jp: '地域加盟店数',
    },
    kpiPoints: {
      th: 'คะแนนทั้งหมดในระบบ',
      en: 'Total System Points',
      jp: '累計付与ポイント',
    },
    kpiCapacity: {
      th: 'ความจุถังรับขวด',
      en: 'Bin Capacity',
      jp: '回収箱の充填率',
    },
    exportCsv: {
      th: 'โหลดไฟล์ CSV',
      en: 'Export CSV',
      jp: 'CSV出力',
    },
    printPdf: {
      th: 'พิมพ์รายงาน / บันทึก PDF',
      en: 'Print / Save PDF Report',
      jp: 'レポート印刷 / PDF保存',
    },
    chartRoleRatio: {
      th: 'สัดส่วนประเภทผู้ใช้งาน',
      en: 'Ecosystem User Ratio',
      jp: '利用者構成比',
    },
    chartTopRecyclers: {
      th: 'Top 5 นักรีไซเคิลชุมชน (คะแนน)',
      en: 'Top 5 Community Recyclers (Points)',
      jp: '地域リサイクラー上位5名（pt）',
    },
    citizenLegend: {
      th: 'ประชาชนทั่วไป',
      en: 'Citizens',
      jp: '一般住民',
    },
    shopLegend: {
      th: 'ร้านค้าพันธมิตร',
      en: 'Partner Shops',
      jp: '加盟店',
    },
    searchPlaceholder: {
      th: 'ค้นหาเบอร์โทรศัพท์ หรือ LINE ID...',
      en: 'Search phone number or LINE ID...',
      jp: '電話番号またはLINE IDで検索...',
    },
    colPhone: {
      th: 'เบอร์โทรศัพท์',
      en: 'Phone Number',
      jp: '電話番号',
    },
    colPoints: {
      th: 'คะแนน',
      en: 'Points',
      jp: 'ポイント',
    },
    colBottles: {
      th: 'ขวด',
      en: 'Bottles',
      jp: '本数',
    },
    colLastActive: {
      th: 'ใช้งานล่าสุด',
      en: 'Last Active',
      jp: '最終利用',
    },
    colLineId: {
      th: 'LINE ID',
      en: 'LINE ID',
      jp: 'LINE ID',
    },
    colAdjust: {
      th: 'ปรับคะแนน',
      en: 'Adjust Points',
      jp: 'ポイント調整',
    },
    colManage: {
      th: 'จัดการ',
      en: 'Action',
      jp: '操作',
    },
    deleteBtn: {
      th: 'ลบ',
      en: 'Delete',
      jp: '削除',
    },
    noPermission: {
      th: 'ไม่มีสิทธิ์',
      en: 'No Permission',
      jp: '権限なし',
    },
    modBanner: {
      th: 'โหมด Moderator (STF-002): สามารถดูสถิติและปรับคะแนนได้ แต่ปุ่ม "ลบผู้ใช้" และ "ระบบแอดมิน/รหัสเชิญ" ถูกล็อกตามนโยบาย RBAC (ภาพที่ 3.40)',
      en: 'Moderator Mode (STF-002): View analytics & adjust points allowed, while User Deletion & Invite Key management are locked by RBAC policy (Report Fig. 3.40).',
      jp: 'Moderator権限（STF-002）：統計閲覧・ポイント調整は可能ですが、ユーザー削除と招待キー管理はRBACポリシーにより制限されています（図3.40）。',
    },
    restrictedTitle: {
      th: 'จำกัดสิทธิ์เฉพาะผู้ดูแลระบบ (Admin Only)',
      en: 'Restricted to Administrator Role (STF-003)',
      jp: '管理者専用エリア（Admin権限が必要です）',
    },
    restrictedDesc: {
      th: 'บัญชี Moderator (STF-002) ไม่สามารถสร้างรหัสเชิญ ECO-XXXXX หรือรีเซ็ตสถานะถังระยะไกลได้ กรุณาสลับบทบาทเป็น Admin เพื่อทดสอบฟังก์ชันนี้',
      en: 'Moderator (STF-002) accounts cannot generate ECO-XXXXX invite keys or remotely reset bin capacity. Switch to Admin (STF-003) to test these controls.',
      jp: 'Moderator（STF-002）では招待キー発行や回収箱の遠隔リセットはできません。Admin（STF-003）へ切り替えてお試しください。',
    },
    switchToAdminBtn: {
      th: 'สลับเป็น Admin (STF-003)',
      en: 'Switch to Admin (STF-003)',
      jp: 'Admin (STF-003) へ切替',
    },
    inviteKeyTitle: {
      th: 'สร้างรหัสเชิญเจ้าหน้าที่ (Invite Key Generator)',
      en: 'Staff Invite Key Generator (ECO-XXXXX)',
      jp: 'スタッフ招待キー発行（ECO-XXXXX）',
    },
    generateKeyBtn: {
      th: 'สร้างรหัสเชิญใหม่',
      en: 'Generate Invite Key',
      jp: '招待キーを発行',
    },
    verifyKeyTitle: {
      th: 'ทดสอบยืนยันรหัสเชิญ (แบบภาพที่ 3.43)',
      en: 'Verify Invite Key Flow (Fig. 3.43)',
      jp: '招待キー認証テスト（図3.43再現）',
    },
    verifyKeyBtn: {
      th: 'ตรวจสอบรหัส',
      en: 'Verify Key',
      jp: 'キーを認証',
    },
    remoteBinTitle: {
      th: 'ควบคุมสถานะตู้ & แจ้งเตือน LINE Notify',
      en: 'Remote Bin Status & LINE Notify Control',
      jp: '回収機ステータス管理＆LINE Notify制御',
    },
    remoteResetBinBtn: {
      th: 'รีเซ็ตความจุถังเป็น 0 / 150',
      en: 'Reset Bin Capacity to 0 / 150',
      jp: '回収箱容量を 0 / 150 にリセット',
    },
    auditLogTitle: {
      th: 'ประวัติคูปองและการแจ้งเตือนเรียลไทม์',
      en: 'Live Coupon Audit & Notification Log',
      jp: 'リアルタイム クーポン＆通知監査ログ',
    },
    csvExportedToast: {
      th: 'ดาวน์โหลดไฟล์ eco-hub-users-report.csv เรียบร้อยแล้ว',
      en: 'Downloaded eco-hub-users-report.csv',
      jp: 'eco-hub-users-report.csv をダウンロードしました',
    },
  },
} as const satisfies Record<string, Record<string, LocalizedText>>;
