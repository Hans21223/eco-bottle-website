export const PDF_FIGURE_PATHS: Record<string, string> = {
  'fig-3-1': 'assets/pdf/fig-3-1-interview-flow.png',
  'fig-3-2': 'assets/pdf/fig-3-2-walking-map.png',
  'fig-3-3': 'assets/pdf/fig-3-3-community-history.png',
  'fig-3-4': 'assets/pdf/fig-3-4-org-chart.png',
  'fig-3-5': 'assets/pdf/fig-3-5-health-system.png',
  'fig-3-6': 'assets/pdf/fig-3-6-calendar.png',
  'fig-3-7': 'assets/pdf/fig-3-7-fishbone.png',
  'fig-3-8': 'assets/pdf/fig-3-8-block-diagram.png',
  'fig-3-9': 'assets/pdf/fig-3-9-main-schematic.png',
  'fig-3-10': 'assets/pdf/fig-3-10-audio-schematic.png',
  'fig-3-11': 'assets/pdf/fig-3-11-use-case.png',
  'fig-3-12': 'assets/pdf/fig-3-12-class-diagram.png',
  'fig-3-13': 'assets/pdf/fig-3-13-seq-register.png',
  'fig-3-14': 'assets/pdf/fig-3-14-seq-login.png',
  'fig-3-15': 'assets/pdf/fig-3-15-seq-deposit.png',
  'fig-3-16': 'assets/pdf/fig-3-16-seq-points.png',
  'fig-3-17': 'assets/pdf/fig-3-17-seq-redeem.png',
  'fig-3-18': 'assets/pdf/fig-3-18-seq-verify-coupon.png',
  'fig-3-19': 'assets/pdf/fig-3-19-seq-admin-manage.png',
  'fig-3-20': 'assets/pdf/fig-3-20-seq-reports.png',
  'fig-3-21': 'assets/pdf/fig-3-21-seq-notify.png',
  'fig-3-22': 'assets/pdf/fig-3-22-act-register.png',
  'fig-3-23': 'assets/pdf/fig-3-23-act-login.png',
  'fig-3-24': 'assets/pdf/fig-3-24-act-deposit.png',
  'fig-3-25': 'assets/pdf/fig-3-25-act-points.png',
  'fig-3-26': 'assets/pdf/fig-3-26-act-redeem.png',
  'fig-3-27': 'assets/pdf/fig-3-27-act-verify-coupon.png',
  'fig-3-28': 'assets/pdf/fig-3-28-act-admin-manage.png',
  'fig-3-29': 'assets/pdf/fig-3-29-act-reports.png',
  'fig-3-30': 'assets/pdf/fig-3-30-act-notify.png',
  'fig-3-31': 'assets/pdf/fig-3-31-state-diagram.png',
  'fig-3-32': 'assets/pdf/fig-3-32-admin-pdf.png',
  'fig-3-33': 'assets/pdf/fig-3-33-lcd-standby.png',
  'fig-3-34': 'assets/pdf/fig-3-34-lcd-active.png',
  'fig-3-35': 'assets/pdf/fig-3-35-hardware-top.png',
  'fig-3-36': 'assets/pdf/fig-3-36-lcd-saving.png',
  'fig-3-37': 'assets/pdf/fig-3-37-line-output.png',
  'fig-3-38': 'assets/pdf/fig-3-38-admin-popup.png',
  'fig-3-39': 'assets/pdf/fig-3-39-admin-view.png',
  'fig-3-40': 'assets/pdf/fig-3-40-mod-view.png',
  'fig-3-41': 'assets/pdf/fig-3-41-hardware-keypad.png',
  'fig-3-42': 'assets/pdf/fig-3-42-login-ui.png',
  'fig-3-43': 'assets/pdf/fig-3-43-invite-key.png',
  'fig-3-44': 'assets/pdf/fig-3-44-admin-points.png',
  'fig-3-45': 'assets/pdf/fig-3-45-richmenu-user.png',
  'fig-3-46': 'assets/pdf/fig-3-46-richmenu-shop.png',
  'fig-3-47': 'assets/pdf/fig-3-47-er-diagram.png',
};

export const AUDIO_PATHS: Record<string, string> = {
  'verify.mp3': 'assets/audio/verify.mp3',
  'success.mp3': 'assets/audio/success.mp3',
  'drop.mp3': 'assets/audio/drop.mp3',
  'finish.mp3': 'assets/audio/finish.mp3',
  'error.mp3': 'assets/audio/error.mp3',
  'welcome.mp3': 'assets/audio/welcome.mp3',
};

export function getFigurePath(figureKey: string): string {
  return PDF_FIGURE_PATHS[figureKey] ?? `assets/pdf/${figureKey}.png`;
}

export function getAudioPath(filename: string): string {
  return AUDIO_PATHS[filename] ?? `assets/audio/${filename}`;
}
