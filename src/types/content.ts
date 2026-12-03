export type Lang = 'th' | 'en' | 'jp';

export interface LocalizedText {
  th: string;
  en: string;
  jp: string;
}

export interface LightboxImage {
  src: string;
  figureNo?: string;
  caption: LocalizedText;
}

export interface SearchItem {
  id: string;
  sectionId: string;
  category: LocalizedText;
  title: LocalizedText;
  snippet: LocalizedText;
  keywords?: string[];
}

export interface PresentationSlide {
  id: string;
  sectionId: string;
  title: LocalizedText;
  talkingPoints: LocalizedText[];
}

export interface NavItem {
  id: string;
  sectionId: string;
  label: LocalizedText;
  shortLabel?: LocalizedText;
}

export interface TeamMember {
  studentId: string;
  name: LocalizedText;
  role: LocalizedText;
}
