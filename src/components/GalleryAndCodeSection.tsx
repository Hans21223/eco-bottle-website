import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  Camera,
  Check,
  Code2,
  Copy,
  Cpu,
  ExternalLink,
  FileCode2,
  FolderGit2,
  GitBranch,
  ImageOff,
  MapPin,
  Maximize2,
  Music,
  Play,
  QrCode,
  Radio,
  ShieldCheck,
  Sparkles,
  Square,
  Terminal,
  Trophy,
  Tv,
  Volume2,
  VolumeX,
  Wrench,
} from 'lucide-react';
import type { LightboxImage } from '../types/content';
import { useLanguage } from '../i18n/LanguageContext';
import { useSettings } from '../context/SettingsContext';
import { SectionHeader } from './SectionHeader';
import {
  ACHIEVEMENT_HIGHLIGHTS,
  AUDIO_PACK_FILES,
  CODE_SNIPPETS,
  GALLERY_CODE_STRINGS,
  GALLERY_PHOTOS,
  GITHUB_PROFILE_URL,
  GITHUB_REPOS,
  PORTFOLIO_URL,
  type AchievementHighlight,
  type AudioPromptItem,
  type GalleryPhotoItem,
  type PhotoCategory,
} from '../data/galleryAndCode';

export interface GalleryAndCodeSectionProps {
  onOpenLightbox: (img: LightboxImage) => void;
}

/** Crisp inline GitHub Mark SVG (lucide-react v1 removed brand icons) */
const GitHubMark: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

const CATEGORY_ORDER: PhotoCategory[] = ['all', 'exhibition', 'award', 'media', 'hardware'];

const CATEGORY_META: Record<
  Exclude<PhotoCategory, 'all'>,
  { pill: string; dot: string; icon: React.ComponentType<{ className?: string }> }
> = {
  exhibition: {
    pill: 'bg-[#EBF6F1]/95 text-[#0B4F3A] border-[#C2D9CE] dark:bg-[#0E1C18]/90 dark:text-[#6EE7B7] dark:border-[#2E5649]',
    dot: 'bg-[#10B981] dark:bg-[#34D399]',
    icon: Camera,
  },
  award: {
    pill: 'bg-[#FEF9C3]/95 text-[#854D0E] border-[#FDE047] dark:bg-[#1F1A0B]/90 dark:text-[#FDE68A] dark:border-[#FBBF24]/45',
    dot: 'bg-[#EAB308] dark:bg-[#FBBF24]',
    icon: Trophy,
  },
  media: {
    pill: 'bg-rose-50/95 text-rose-700 border-rose-200 dark:bg-rose-950/90 dark:text-rose-200 dark:border-rose-500/40',
    dot: 'bg-rose-500 dark:bg-rose-400',
    icon: Tv,
  },
  hardware: {
    pill: 'bg-sky-50/95 text-sky-800 border-sky-200 dark:bg-sky-950/90 dark:text-sky-200 dark:border-sky-500/40',
    dot: 'bg-sky-500 dark:bg-sky-400',
    icon: Wrench,
  },
};

const ACHIEVEMENT_STYLES: Record<
  AchievementHighlight['accent'],
  { icon: React.ComponentType<{ className?: string }>; badge: string; metric: string }
> = {
  amber: {
    icon: Trophy,
    badge: 'bg-amber-400/20 text-amber-300 border-amber-300/30',
    metric: 'text-amber-300',
  },
  emerald: {
    icon: Award,
    badge: 'bg-emerald-400/20 text-emerald-200 border-emerald-300/30',
    metric: 'text-emerald-200',
  },
  rose: {
    icon: Tv,
    badge: 'bg-rose-400/20 text-rose-200 border-rose-300/30',
    metric: 'text-rose-200',
  },
  sky: {
    icon: Sparkles,
    badge: 'bg-sky-400/20 text-sky-200 border-sky-300/30',
    metric: 'text-sky-200',
  },
  line: {
    icon: MapPin,
    badge: 'bg-[#06C755]/25 text-[#86EFAC] border-[#06C755]/40',
    metric: 'text-[#86EFAC]',
  },
};

const AUDIO_ACCENTS: Record<
  AudioPromptItem['accent'],
  { cmdBadge: string; activeRing: string; bar: string }
> = {
  emerald: {
    cmdBadge:
      'bg-[#EBF6F1] text-[#0B4F3A] border-[#C2D9CE] dark:bg-[#142721] dark:text-[#6EE7B7] dark:border-[#2E5649]',
    activeRing:
      'border-[#10B981] bg-[#EBF6F1]/70 ring-2 ring-[#10B981]/30 dark:border-[#34D399] dark:bg-[#142721] dark:ring-[#34D399]/30',
    bar: 'bg-[#10B981] dark:bg-[#34D399]',
  },
  sky: {
    cmdBadge:
      'bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-950/70 dark:text-sky-200 dark:border-sky-500/35',
    activeRing:
      'border-sky-400 bg-sky-50/70 ring-2 ring-sky-400/30 dark:border-sky-400 dark:bg-sky-950/45 dark:ring-sky-400/30',
    bar: 'bg-sky-500 dark:bg-sky-400',
  },
  line: {
    cmdBadge:
      'bg-[#E8FAEE] text-[#057A34] border-[#9AE6B4] dark:bg-[#06C755]/15 dark:text-[#4ADE80] dark:border-[#06C755]/40',
    activeRing:
      'border-[#06C755] bg-[#E8FAEE]/80 ring-2 ring-[#06C755]/30 dark:border-[#06C755] dark:bg-[#06C755]/15 dark:ring-[#06C755]/35',
    bar: 'bg-[#06C755]',
  },
  amber: {
    cmdBadge:
      'bg-[#FEF9C3] text-[#854D0E] border-[#FDE047] dark:bg-[#FBBF24]/15 dark:text-[#FDE68A] dark:border-[#FBBF24]/35',
    activeRing:
      'border-[#EAB308] bg-[#FEF9C3]/60 ring-2 ring-[#EAB308]/30 dark:border-[#FBBF24] dark:bg-[#FBBF24]/15 dark:ring-[#FBBF24]/30',
    bar: 'bg-[#EAB308] dark:bg-[#FBBF24]',
  },
  violet: {
    cmdBadge:
      'bg-violet-50 text-violet-800 border-violet-200 dark:bg-violet-950/70 dark:text-violet-200 dark:border-violet-500/35',
    activeRing:
      'border-violet-400 bg-violet-50/70 ring-2 ring-violet-400/30 dark:border-violet-400 dark:bg-violet-950/45 dark:ring-violet-400/30',
    bar: 'bg-violet-500 dark:bg-violet-400',
  },
  rose: {
    cmdBadge:
      'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/70 dark:text-rose-200 dark:border-rose-500/35',
    activeRing:
      'border-rose-400 bg-rose-50/70 ring-2 ring-rose-400/30 dark:border-rose-400 dark:bg-rose-950/45 dark:ring-rose-400/30',
    bar: 'bg-rose-500 dark:bg-rose-400',
  },
};

// ============================================================================
// Safe Lightweight React Syntax Tokenizer (Pure React Nodes, XSS-Safe)
// ============================================================================

const CPP_KEYWORDS = new Set([
  'void',
  'enum',
  'case',
  'if',
  'else',
  'for',
  'while',
  'const',
  'return',
  'typedef',
  'struct',
  'volatile',
  'switch',
  'break',
  'default',
  'new',
  'delete',
  'true',
  'false',
  'NULL',
  'LOW',
  'HIGH',
  'sizeof',
]);

const CPP_TYPES = new Set([
  'int',
  'byte',
  'char',
  'bool',
  'String',
  'uint8_t',
  'esp_now_recv_info_t',
  'struct_message',
  'SystemState',
  'WiFiClientSecure',
  'HTTPClient',
  'AudioGeneratorMP3',
  'AudioFileSourceSPIFFS',
  'AudioOutputI2S',
]);

const JS_KEYWORDS = new Set([
  'async',
  'await',
  'function',
  'const',
  'let',
  'var',
  'if',
  'else',
  'try',
  'catch',
  'return',
  'true',
  'false',
  'null',
]);

function renderStringWithRedactions(str: string, keyPrefix: string): React.ReactNode {
  const redactionRegex = /(<REDACTED_[A-Z0-9_]+>)/g;
  const parts = str.split(redactionRegex);
  if (parts.length === 1) {
    return (
      <span key={keyPrefix} className="text-emerald-300">
        {str}
      </span>
    );
  }
  return (
    <span key={keyPrefix} className="text-emerald-300">
      {parts.map((part, idx) =>
        part.startsWith('<REDACTED_') && part.endsWith('>') ? (
          <span
            key={`${keyPrefix}-r-${idx}`}
            className="mx-0.5 inline-block rounded border border-amber-400/40 bg-amber-400/15 px-1 font-semibold text-amber-200"
          >
            {part}
          </span>
        ) : (
          <React.Fragment key={`${keyPrefix}-s-${idx}`}>{part}</React.Fragment>
        )
      )}
    </span>
  );
}

function tokenizeCodeLine(
  line: string,
  language: 'cpp' | 'html',
  lineIndex: number
): React.ReactNode[] {
  const trimmed = line.trimStart();

  // Full-line HTML comment
  if (language === 'html' && trimmed.startsWith('<!--')) {
    return [
      <span key={`l-${lineIndex}-hc`} className="italic text-slate-400">
        {line}
      </span>,
    ];
  }

  // C++ preprocessor directive (#include / #define)
  if (language === 'cpp' && trimmed.startsWith('#')) {
    const match = /^(\s*)(#[a-zA-Z]+)(.*)$/.exec(line);
    if (match) {
      const [, indent, directive, rest] = match;
      return [
        <React.Fragment key={`l-${lineIndex}-in`}>{indent}</React.Fragment>,
        <span key={`l-${lineIndex}-dir`} className="font-semibold text-fuchsia-300">
          {directive}
        </span>,
        <span key={`l-${lineIndex}-rest`} className="text-amber-200">
          {rest}
        </span>,
      ];
    }
  }

  const nodes: React.ReactNode[] = [];
  const tokenRegex =
    language === 'cpp'
      ? /(\/\/.*$|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b0x[0-9a-fA-F]+\b|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g
      : /(\/\/.*$|<!--.*?-->|<\/?[A-Za-z][A-Za-z0-9-]*|\/?>|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;

  let lastIdx = 0;
  let match: RegExpExecArray | null;
  let tokenIdx = 0;

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIdx) {
      nodes.push(
        <React.Fragment key={`l-${lineIndex}-p-${tokenIdx++}`}>
          {line.slice(lastIdx, match.index)}
        </React.Fragment>
      );
    }

    const token = match[0];
    const key = `l-${lineIndex}-t-${tokenIdx++}`;

    if (token.startsWith('//') || token.startsWith('<!--')) {
      nodes.push(
        <span key={key} className="italic text-slate-400">
          {token}
        </span>
      );
    } else if (token.startsWith('"') || token.startsWith("'")) {
      nodes.push(renderStringWithRedactions(token, key));
    } else if (language === 'html' && (token.startsWith('<') || token === '>' || token === '/>')) {
      nodes.push(
        <span key={key} className="text-rose-300">
          {token}
        </span>
      );
    } else if (/^(0x[0-9a-fA-F]+|\d+(?:\.\d+)?)$/.test(token)) {
      nodes.push(
        <span key={key} className="text-amber-300">
          {token}
        </span>
      );
    } else if (language === 'cpp' && CPP_KEYWORDS.has(token)) {
      nodes.push(
        <span key={key} className="font-medium text-sky-300">
          {token}
        </span>
      );
    } else if (language === 'cpp' && CPP_TYPES.has(token)) {
      nodes.push(
        <span key={key} className="text-teal-300">
          {token}
        </span>
      );
    } else if (language === 'html' && JS_KEYWORDS.has(token)) {
      nodes.push(
        <span key={key} className="font-medium text-sky-300">
          {token}
        </span>
      );
    } else if (/^[A-Z][A-Z0-9_]{2,}$/.test(token)) {
      nodes.push(
        <span key={key} className="text-indigo-200">
          {token}
        </span>
      );
    } else {
      // Check if followed by '(' to style function calls cleanly
      const nextChar = line[match.index + token.length];
      if (nextChar === '(') {
        nodes.push(
          <span key={key} className="text-cyan-200">
            {token}
          </span>
        );
      } else {
        nodes.push(
          <span key={key} className="text-slate-100">
            {token}
          </span>
        );
      }
    }

    lastIdx = match.index + token.length;
  }

  if (lastIdx < line.length) {
    nodes.push(
      <React.Fragment key={`l-${lineIndex}-tail`}>{line.slice(lastIdx)}</React.Fragment>
    );
  }

  return nodes.length > 0 ? nodes : [<React.Fragment key={`l-${lineIndex}-empty`}> </React.Fragment>];
}

// ============================================================================
// Main Component
// ============================================================================

export const GalleryAndCodeSection: React.FC<GalleryAndCodeSectionProps> = ({
  onOpenLightbox,
}) => {
  const { t } = useLanguage();
  const { settings, setSoundEnabled } = useSettings();

  // Part A: Gallery state
  const [activeCategory, setActiveCategory] = useState<PhotoCategory>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Part B: Code Viewer state
  const [activeSnippetId, setActiveSnippetId] = useState<string>(CODE_SNIPPETS[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toastVisible, setToastVisible] = useState(false);

  // Bonus: Audio Pack previewer state
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);
  const [audioProgress, setAudioProgress] = useState<number>(0);
  const [audioError, setAudioError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const ideRef = useRef<HTMLDivElement | null>(null);
  const audioPackRef = useRef<HTMLDivElement | null>(null);

  // Stop playback immediately if global sound is muted via Settings Drawer
  useEffect(() => {
    if (!settings.soundEnabled && audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setPlayingAudioId(null);
      setAudioProgress(0);
    }
  }, [settings.soundEnabled]);

  // Cleanup audio & timers on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
        audioRef.current = null;
      }
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<PhotoCategory, number> = {
      all: GALLERY_PHOTOS.length,
      exhibition: 0,
      award: 0,
      media: 0,
      hardware: 0,
    };
    for (const photo of GALLERY_PHOTOS) {
      counts[photo.category] += 1;
    }
    return counts;
  }, []);

  const filteredPhotos = useMemo(() => {
    if (activeCategory === 'all') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const activeSnippet = useMemo(
    () => CODE_SNIPPETS.find((s) => s.id === activeSnippetId) ?? CODE_SNIPPETS[0],
    [activeSnippetId]
  );

  const codeLines = useMemo(() => activeSnippet.code.split('\n'), [activeSnippet.code]);

  const handleOpenPhoto = useCallback(
    (photo: GalleryPhotoItem) => {
      onOpenLightbox({
        src: photo.path,
        figureNo: photo.figureNo,
        caption: {
          th: `${photo.title.th} — ${photo.caption.th}`,
          en: `${photo.title.en} — ${photo.caption.en}`,
          jp: `${photo.title.jp} — ${photo.caption.jp}`,
        },
      });
    },
    [onOpenLightbox]
  );

  const handleSelectRepoAction = useCallback((snippetId?: string, isAudioPack?: boolean) => {
    if (snippetId) {
      setActiveSnippetId(snippetId);
      ideRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else if (isAudioPack) {
      audioPackRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, []);

  const handleCopyCode = useCallback(async () => {
    const text = activeSnippet.code;
    let copied = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (copied) {
      setCopiedId(activeSnippet.id);
      setToastVisible(true);
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      toastTimerRef.current = window.setTimeout(() => {
        setCopiedId(null);
        setToastVisible(false);
      }, 2200);
    }
  }, [activeSnippet]);

  const handleToggleAudio = useCallback(
    (item: AudioPromptItem) => {
      setAudioError(null);

      // Respect global sound mute setting (user can unmute via chip/banner)
      if (!settings.soundEnabled) {
        return;
      }

      // Stop if clicking the currently playing prompt
      if (playingAudioId === item.id) {
        if (audioRef.current) {
          audioRef.current.pause();
          audioRef.current.currentTime = 0;
        }
        setPlayingAudioId(null);
        setAudioProgress(0);
        return;
      }

      // Stop any previously active audio
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }

      const audio = new Audio(item.path);
      audioRef.current = audio;
      setPlayingAudioId(item.id);
      setAudioProgress(0);

      audio.ontimeupdate = () => {
        if (audio.duration && Number.isFinite(audio.duration)) {
          setAudioProgress(Math.min(100, (audio.currentTime / audio.duration) * 100));
        }
      };

      audio.onended = () => {
        setPlayingAudioId(null);
        setAudioProgress(0);
      };

      audio.onerror = () => {
        setPlayingAudioId(null);
        setAudioProgress(0);
        setAudioError(item.filename);
      };

      audio.play().catch(() => {
        setPlayingAudioId(null);
        setAudioProgress(0);
        setAudioError(item.filename);
      });
    },
    [playingAudioId, settings.soundEnabled]
  );

  const getRepoIcon = (repoId: string) => {
    switch (repoId) {
      case 'repo-ecobottle':
        return Cpu;
      case 'repo-ecosound':
        return Radio;
      case 'repo-eco-scanner':
        return QrCode;
      default:
        return Music;
    }
  };

  return (
    <section id="gallery-code" data-section-anchor className="scroll-mt-24">
      <SectionHeader
        id="gallery-code"
        numberBadge="CODE"
        chapterLabel={GALLERY_CODE_STRINGS.sectionHeader.chapterLabel}
        title={GALLERY_CODE_STRINGS.sectionHeader.title}
        subtitle={GALLERY_CODE_STRINGS.sectionHeader.subtitle}
        accent="amber"
      />

      {/* =====================================================================
          PART A — REAL-WORLD IMPACT & AUTHENTIC PHOTO GALLERY
         ===================================================================== */}
      <div className="space-y-8">
        {/* Achievements Celebration Banner */}
        <div className="relative overflow-hidden rounded-2xl border border-[#10B981]/25 bg-gradient-to-br from-[#0B4F3A] via-[#0D5B43] to-[#073326] p-6 text-white shadow-lg dark:border-[#2E5649] dark:from-[#0A251D] dark:via-[#0E2E24] dark:to-[#071813] sm:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#10B981]/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 left-1/4 h-56 w-56 rounded-full bg-[#EAB308]/15 blur-3xl"
          />

          <div className="relative">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/35 bg-amber-400/15 px-3 py-1 text-xs font-bold tracking-wide text-amber-200">
                  <Trophy className="h-3.5 w-3.5" />
                  <span>{t(GALLERY_CODE_STRINGS.impactBanner.eyebrow)}</span>
                </div>

                <h3 className="mt-3 text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                  {t(GALLERY_CODE_STRINGS.impactBanner.headline)}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-emerald-100/90">
                  {t(GALLERY_CODE_STRINGS.impactBanner.description)}
                </p>
              </div>

              <a
                href={PORTFOLIO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="no-print inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-bold text-white backdrop-blur-xs transition-all hover:border-amber-300/60 hover:bg-white/20"
              >
                <span>{t(GALLERY_CODE_STRINGS.impactBanner.portfolioCta)}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* 5 Real-World Achievement Cards */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {ACHIEVEMENT_HIGHLIGHTS.map((item) => {
                const style = ACHIEVEMENT_STYLES[item.accent];
                const Icon = style.icon;
                return (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between rounded-xl border border-white/15 bg-white/[0.07] p-3.5 backdrop-blur-xs transition-colors hover:bg-white/[0.12] dark:border-white/10 dark:bg-white/[0.05] dark:hover:bg-white/[0.1]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`font-mono text-lg font-extrabold tracking-tight ${style.metric}`}>
                        {t(item.metric)}
                      </span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${style.badge}`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                    </div>
                    <div className="mt-2.5">
                      <div className="text-xs font-bold text-white">{t(item.title)}</div>
                      <p className="mt-0.5 text-[11px] leading-snug text-emerald-100/80">
                        {t(item.detail)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Photo Gallery Header + Category Filter Pills */}
        <div className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="flex items-center gap-2 text-lg font-extrabold text-[#0F172A] dark:text-[#ECFDF5] sm:text-xl">
                <Camera className="h-5 w-5 text-[#0B4F3A] dark:text-[#34D399]" />
                <span>{t(GALLERY_CODE_STRINGS.gallery.heading)}</span>
              </h3>
              <p className="mt-1 text-xs text-[#475569] dark:text-[#CBD5E1] sm:text-sm">
                {t(GALLERY_CODE_STRINGS.gallery.subheading)}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
              <span>{t(GALLERY_CODE_STRINGS.gallery.attributionPrefix)}</span>
              <a
                href={PORTFOLIO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-[#DDE9E3] bg-white px-3 py-1 font-semibold text-[#0B4F3A] transition-colors hover:border-[#10B981] hover:bg-[#EBF6F1] dark:border-[#1F3B32] dark:bg-[#142721] dark:text-[#34D399] dark:hover:border-[#34D399] dark:hover:bg-[#1B3B31]"
              >
                <span>{t(GALLERY_CODE_STRINGS.gallery.attributionSource)}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Filter Pills Bar */}
          <div className="no-print flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label={t(GALLERY_CODE_STRINGS.gallery.heading)}
              className="flex flex-wrap items-center gap-2"
            >
              {CATEGORY_ORDER.map((category) => {
                const isActive = activeCategory === category;
                const Icon =
                  category === 'all' ? Sparkles : CATEGORY_META[category].icon;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all ${
                      isActive
                        ? 'eco-accent-btn border-transparent shadow-xs'
                        : 'border-[#DDE9E3] bg-white text-[#475569] hover:border-[#10B981] hover:bg-[#EBF6F1] hover:text-[#0B4F3A] dark:border-[#1F3B32] dark:bg-[#0E1C18] dark:text-[#CBD5E1] dark:hover:border-[#34D399] dark:hover:bg-[#142721] dark:hover:text-[#ECFDF5]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{t(GALLERY_CODE_STRINGS.gallery.categories[category])}</span>
                    <span
                      className={`ml-0.5 rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                        isActive
                          ? 'bg-black/15 text-current'
                          : 'bg-[#F1F5F9] text-[#475569] dark:bg-[#142721] dark:text-[#94A3B8]'
                      }`}
                    >
                      {categoryCounts[category]}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
              {t(GALLERY_CODE_STRINGS.gallery.showingCount)}{' '}
              <span className="font-mono font-bold text-[#0B4F3A] dark:text-[#34D399]">
                {filteredPhotos.length}
              </span>{' '}
              {t(GALLERY_CODE_STRINGS.gallery.photosUnit)}
            </div>
          </div>

          {/* Responsive Editorial Bento Grid */}
          <div
            className={
              activeCategory === 'all'
                ? 'grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12'
                : filteredPhotos.length === 1
                  ? 'mx-auto grid max-w-2xl grid-cols-1 gap-5'
                  : filteredPhotos.length === 2
                    ? 'grid grid-cols-1 gap-5 sm:grid-cols-2'
                    : 'grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'
            }
          >
            {filteredPhotos.map((photo) => {
              const catStyle = CATEGORY_META[photo.category];
              const isFailed = Boolean(failedImages[photo.id]);
              const spanClass = activeCategory === 'all' ? photo.bentoSpan : '';
              const aspectClass =
                activeCategory === 'all'
                  ? photo.aspectClass
                  : photo.height > photo.width && photo.category !== 'media'
                    ? 'aspect-[4/5]'
                    : 'aspect-[16/10]';

              return (
                <article
                  key={photo.id}
                  className={`eco-card eco-card-interactive group flex flex-col overflow-hidden ${spanClass}`}
                >
                  {/* Clickable Photo + Details Trigger for Lightbox */}
                  <button
                    type="button"
                    onClick={() => handleOpenPhoto(photo)}
                    className="flex flex-1 flex-col text-left focus-visible:outline-none"
                    aria-label={`${t(photo.title)} — ${t(GALLERY_CODE_STRINGS.gallery.zoomHint)}`}
                  >
                    <div
                      className={`relative w-full overflow-hidden bg-[#EBF6F1] dark:bg-[#0A1612] ${aspectClass}`}
                    >
                      {!isFailed ? (
                        <img
                          src={photo.path}
                          alt={t(photo.title)}
                          loading="lazy"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [photo.id]: true }))
                          }
                          className={`h-full w-full object-cover ${photo.objectPosition} transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-slate-100 p-6 text-center text-slate-500 dark:bg-[#142721] dark:text-[#94A3B8]">
                          <ImageOff className="mb-2 h-8 w-8 text-slate-400 dark:text-[#64748B]" />
                          <span className="font-mono text-xs">{photo.path}</span>
                        </div>
                      )}

                      {/* Subtle Gradient Scrim */}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071A14]/75 via-transparent to-black/25 opacity-85 transition-opacity duration-300 group-hover:opacity-95" />

                      {/* Top Badges */}
                      <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-bold shadow-xs backdrop-blur-xs ${catStyle.pill}`}
                        >
                          <span className={`h-1.5 w-1.5 rounded-full ${catStyle.dot}`} />
                          <span>{t(photo.badgeText)}</span>
                        </span>

                        <span className="rounded-md bg-[#0F172A]/80 px-2 py-0.5 font-mono text-[10px] font-bold tracking-wide text-white backdrop-blur-xs">
                          {photo.figureNo}
                        </span>
                      </div>

                      {/* Bottom Hover Zoom Cue */}
                      <div className="no-print absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A]/80 px-2.5 py-1.5 text-[11px] font-semibold text-white backdrop-blur-xs transition-all group-hover:bg-[#0B4F3A] dark:bg-[#07120F]/85 dark:group-hover:bg-[#10B981] dark:group-hover:text-[#052219]">
                        <Maximize2 className="h-3.5 w-3.5" />
                        <span>{t(GALLERY_CODE_STRINGS.gallery.zoomHint)}</span>
                      </div>
                    </div>

                    {/* Text Body */}
                    <div className="flex flex-1 flex-col p-4">
                      <h4 className="text-sm font-extrabold leading-snug text-[#0F172A] transition-colors group-hover:text-[#0B4F3A] dark:text-[#ECFDF5] dark:group-hover:text-[#34D399] sm:text-[0.95rem]">
                        {t(photo.title)}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                        {t(photo.caption)}
                      </p>
                    </div>
                  </button>

                  {/* Footer Source Attribution Bar */}
                  <div className="flex items-center justify-between border-t border-[#DDE9E3]/80 bg-[#F7FAF8]/70 px-4 py-2 text-[11px] text-[#64748B] dark:border-[#1F3B32] dark:bg-[#0A1612]/80 dark:text-[#94A3B8]">
                    <span className="font-mono">
                      {photo.width}×{photo.height}px
                    </span>
                    <a
                      href={photo.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#0B4F3A] hover:underline dark:text-[#34D399]"
                    >
                      <span>{t(photo.sourceLabel)}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* =====================================================================
          PART B — REAL OPEN-SOURCE CODE EXPLORER (github.com/Hans21223)
         ===================================================================== */}
      <div className="mt-14 space-y-8 border-t border-[#DDE9E3] pt-12 dark:border-[#1F3B32]">
        {/* Code Showcase Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="eco-accent-pill inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-bold">
              <GitBranch className="h-3.5 w-3.5" />
              <span>{t(GALLERY_CODE_STRINGS.codeShowcase.eyebrow)}</span>
            </div>

            <h3 className="mt-3 flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#ECFDF5] sm:text-2xl">
              <Code2 className="h-6 w-6 text-[#0B4F3A] dark:text-[#34D399]" />
              <span>{t(GALLERY_CODE_STRINGS.codeShowcase.heading)}</span>
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
              {t(GALLERY_CODE_STRINGS.codeShowcase.subheading)}
            </p>
          </div>

          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="no-print inline-flex shrink-0 items-center gap-2 self-start rounded-xl bg-[#0F172A] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-all hover:bg-[#0B4F3A] hover:shadow-md dark:border dark:border-[#2E5649] dark:bg-[#142721] dark:text-[#ECFDF5] dark:hover:border-[#34D399] dark:hover:bg-[#1B3B31]"
          >
            <GitHubMark className="h-4 w-4" />
            <span>{t(GALLERY_CODE_STRINGS.codeShowcase.visitGithubProfile)}</span>
            <ExternalLink className="h-3.5 w-3.5 opacity-80" />
          </a>
        </div>

        {/* 4 Interactive Repository Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {GITHUB_REPOS.map((repo) => {
            const RepoIcon = getRepoIcon(repo.id);
            const isSelectedRepo = activeSnippet.repoId === repo.id;

            return (
              <div
                key={repo.id}
                className={`eco-card eco-card-interactive flex flex-col justify-between p-5 ${
                  isSelectedRepo
                    ? 'border-[#10B981] ring-2 ring-[#10B981]/25 dark:border-[#34D399] dark:ring-[#34D399]/25'
                    : ''
                }`}
              >
                <div>
                  {/* Repo Header */}
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C2D9CE] bg-[#EBF6F1] text-[#0B4F3A] dark:border-[#2E5649] dark:bg-[#142721] dark:text-[#34D399]">
                        <RepoIcon className="h-5 w-5" />
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="font-mono text-base font-extrabold text-[#0F172A] dark:text-[#ECFDF5]">
                            {repo.name}
                          </h4>
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DDE9E3] bg-[#F7FAF8] px-2.5 py-0.5 text-[11px] font-bold text-[#334155] dark:border-[#1F3B32] dark:bg-[#142721] dark:text-[#CBD5E1]">
                            <span
                              className="h-2 w-2 rounded-full"
                              style={{ backgroundColor: repo.languageColor }}
                            />
                            {repo.language}
                          </span>
                        </div>
                        <div className="mt-0.5 font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                          {repo.fullName}
                        </div>
                      </div>
                    </div>

                    <span className="rounded-lg border border-[#C2D9CE] bg-[#EBF6F1]/80 px-2.5 py-1 text-[11px] font-bold text-[#0B4F3A] dark:border-[#2E5649] dark:bg-[#142721] dark:text-[#6EE7B7]">
                      {t(repo.architectureBadge)}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="mt-3 text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1] sm:text-[0.84rem]">
                    {t(repo.description)}
                  </p>

                  {/* Architecture Highlights */}
                  <ul className="mt-3.5 space-y-1.5">
                    {repo.highlights.map((hl, idx) => (
                      <li
                        key={`${repo.id}-hl-${idx}`}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#334155] dark:text-[#CBD5E1]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#10B981] dark:bg-[#34D399]" />
                        <span>{t(hl)}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Key Files Chips */}
                  <div className="mt-4 flex flex-wrap items-center gap-1.5">
                    <span className="mr-1 inline-flex items-center gap-1 text-[11px] font-bold text-[#64748B] dark:text-[#94A3B8]">
                      <FolderGit2 className="h-3.5 w-3.5" />
                      {t(GALLERY_CODE_STRINGS.codeShowcase.filesLabel)}:
                    </span>
                    {repo.files.map((file) => (
                      <span
                        key={`${repo.id}-${file}`}
                        className="rounded-md border border-[#DDE9E3] bg-[#F7FAF8] px-2 py-0.5 font-mono text-[11px] text-[#0F172A] dark:border-[#1F3B32] dark:bg-[#0A1612] dark:text-[#ECFDF5]"
                      >
                        {file}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Footer */}
                <div className="no-print mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#DDE9E3]/80 pt-3.5 dark:border-[#1F3B32]">
                  <button
                    type="button"
                    onClick={() =>
                      handleSelectRepoAction(repo.primarySnippetId, repo.isAudioPack)
                    }
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                      repo.isAudioPack
                        ? 'border border-[#10B981] bg-[#EBF6F1] text-[#0B4F3A] hover:bg-[#10B981] hover:text-white dark:border-[#34D399]/50 dark:bg-[#142721] dark:text-[#34D399] dark:hover:bg-[#34D399] dark:hover:text-[#052219]'
                        : isSelectedRepo
                          ? 'eco-accent-btn'
                          : 'border border-[#C2D9CE] bg-white text-[#0B4F3A] hover:bg-[#0B4F3A] hover:text-white dark:border-[#2E5649] dark:bg-[#142721] dark:text-[#ECFDF5] dark:hover:border-[#34D399] dark:hover:bg-[#10B981] dark:hover:text-[#052219]'
                    }`}
                  >
                    {repo.isAudioPack ? (
                      <>
                        <Volume2 className="h-3.5 w-3.5" />
                        <span>{t(GALLERY_CODE_STRINGS.codeShowcase.previewAudioBtn)}</span>
                      </>
                    ) : (
                      <>
                        <Terminal className="h-3.5 w-3.5" />
                        <span>{t(GALLERY_CODE_STRINGS.codeShowcase.inspectCodeBtn)}</span>
                      </>
                    )}
                  </button>

                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#DDE9E3] bg-[#F7FAF8] px-3 py-1.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#0F172A] hover:bg-[#0F172A] hover:text-white dark:border-[#1F3B32] dark:bg-[#0A1612] dark:text-[#CBD5E1] dark:hover:border-[#34D399] dark:hover:bg-[#142721] dark:hover:text-[#ECFDF5]"
                  >
                    <GitHubMark className="h-3.5 w-3.5" />
                    <span>{t(GALLERY_CODE_STRINGS.codeShowcase.openRepoBtn)}</span>
                    <ExternalLink className="h-3 w-3 opacity-80" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Dark-Slate IDE Code Viewer */}
        <div
          ref={ideRef}
          className="relative overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1220] text-slate-100 shadow-xl dark:border-[#1F3B32] dark:shadow-2xl"
        >
          {/* Copy Confirmation Floating Toast */}
          {toastVisible && (
            <div
              role="status"
              aria-live="polite"
              className="no-print pointer-events-none absolute right-4 top-14 z-20 inline-flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-[#0B4F3A] px-3.5 py-2 text-xs font-bold text-white shadow-lg"
            >
              <Check className="h-4 w-4 text-emerald-300" />
              <span>{t(GALLERY_CODE_STRINGS.codeShowcase.copiedToast)}</span>
            </div>
          )}

          {/* Top IDE Window Chrome */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#0F172A] px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-200">
                <FileCode2 className="h-4 w-4 text-emerald-400" />
                <span>{t(GALLERY_CODE_STRINGS.codeShowcase.ideHeading)}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400">
              <span className="rounded-md border border-slate-700 bg-slate-800/80 px-2 py-0.5 text-emerald-300">
                {activeSnippet.languageLabel}
              </span>
              <span>
                {codeLines.length} {t(GALLERY_CODE_STRINGS.codeShowcase.linesUnit)}
              </span>
            </div>
          </div>

          {/* Scrollable 5-Snippet File Tab Bar */}
          <div
            role="tablist"
            aria-label={t(GALLERY_CODE_STRINGS.codeShowcase.ideHeading)}
            className="flex items-center gap-1 overflow-x-auto border-b border-slate-800 bg-[#0D1526] px-2 pt-2"
          >
            {CODE_SNIPPETS.map((snippet) => {
              const isActive = snippet.id === activeSnippet.id;
              return (
                <button
                  key={snippet.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveSnippetId(snippet.id)}
                  className={`group flex shrink-0 items-center gap-2 rounded-t-lg border-x border-t px-3.5 py-2 font-mono text-xs transition-all ${
                    isActive
                      ? 'border-slate-700 bg-[#0B1220] font-bold text-emerald-300'
                      : 'border-transparent bg-transparent text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      snippet.language === 'cpp' ? 'bg-pink-400' : 'bg-orange-400'
                    }`}
                  />
                  <span>{t(snippet.tabLabel)}</span>
                </button>
              );
            })}
          </div>

          {/* Active Snippet Architectural Info + Actions */}
          <div className="flex flex-col gap-3 border-b border-slate-800/90 bg-[#0F172A]/60 px-4 py-3.5 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-bold text-emerald-300">
                  {activeSnippet.repoName}/{activeSnippet.filename}
                </span>
                {activeSnippet.hasRedactedSecrets && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/35 bg-amber-400/15 px-2.5 py-0.5 text-[11px] font-semibold text-amber-200">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>{t(GALLERY_CODE_STRINGS.codeShowcase.redactedBadge)}</span>
                  </span>
                )}
              </div>
              <h4 className="mt-1 text-sm font-bold text-white">
                {t(activeSnippet.title)}
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                {t(activeSnippet.summary)}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {activeSnippet.tags.map((tag) => (
                  <span
                    key={`${activeSnippet.id}-${tag}`}
                    className="rounded border border-slate-700 bg-slate-800/70 px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Copy & GitHub Buttons */}
            <div className="no-print flex shrink-0 flex-wrap items-center gap-2 self-start lg:self-center">
              <button
                type="button"
                onClick={handleCopyCode}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-bold transition-all ${
                  copiedId === activeSnippet.id
                    ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                    : 'border-slate-700 bg-slate-800 text-slate-100 hover:border-emerald-400/60 hover:bg-slate-700'
                }`}
              >
                {copiedId === activeSnippet.id ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-300" />
                    <span>{t(GALLERY_CODE_STRINGS.codeShowcase.copiedCode)}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{t(GALLERY_CODE_STRINGS.codeShowcase.copyCode)}</span>
                  </>
                )}
              </button>

              <a
                href={activeSnippet.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-[#0B4F3A] px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-[#10B981]"
              >
                <GitHubMark className="h-3.5 w-3.5" />
                <span>{t(GALLERY_CODE_STRINGS.codeShowcase.viewOnGithub)}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Code Viewport with Line Numbers & Safe Token Highlighting */}
          <div className="max-h-[480px] overflow-auto bg-[#0B1220] py-3 font-mono text-[12.5px] leading-6">
            <pre className="m-0 min-w-max">
              <code>
                {codeLines.map((line, idx) => (
                  <div
                    key={`${activeSnippet.id}-line-${idx}`}
                    className="flex px-4 transition-colors hover:bg-white/[0.035]"
                  >
                    <span
                      aria-hidden="true"
                      className="w-9 shrink-0 select-none pr-4 text-right text-[11px] text-slate-600"
                    >
                      {idx + 1}
                    </span>
                    <span className="whitespace-pre">
                      {tokenizeCodeLine(line, activeSnippet.language, idx)}
                    </span>
                  </div>
                ))}
              </code>
            </pre>
          </div>
        </div>

        {/* ===================================================================
            BONUS AUDIO PACK PREVIEWER (Ecobottlesound.mp3 — 6 Real MP3 Prompts)
           =================================================================== */}
        <div
          ref={audioPackRef}
          className="eco-card border-[#C2D9CE] bg-gradient-to-br from-white via-[#F7FAF8] to-[#EBF6F1]/70 p-5 dark:border-[#1F3B32] dark:from-[#0E1C18] dark:via-[#0B1714] dark:to-[#122922]/85 sm:p-6"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C2D9CE] bg-white px-3 py-1 text-[11px] font-bold text-[#0B4F3A] dark:border-[#2E5649] dark:bg-[#142721] dark:text-[#34D399]">
                <Volume2 className="h-3.5 w-3.5 text-[#10B981] dark:text-[#34D399]" />
                <span>{t(GALLERY_CODE_STRINGS.audioPack.badge)}</span>
              </div>

              <h4 className="mt-2.5 text-base font-extrabold text-[#0F172A] dark:text-[#ECFDF5] sm:text-lg">
                {t(GALLERY_CODE_STRINGS.audioPack.title)}
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                {t(GALLERY_CODE_STRINGS.audioPack.subtitle)}
              </p>
            </div>

            <div className="no-print flex shrink-0 flex-wrap items-center gap-2 self-start">
              {/* Global Settings Sound Sync Toggle */}
              <button
                type="button"
                onClick={() => setSoundEnabled(!settings.soundEnabled)}
                aria-pressed={!settings.soundEnabled}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-colors ${
                  settings.soundEnabled
                    ? 'border-[#C2D9CE] bg-[#EBF6F1] text-[#0B4F3A] hover:border-[#10B981] dark:border-[#2E5649] dark:bg-[#142721] dark:text-[#34D399] dark:hover:border-[#34D399]'
                    : 'border-amber-300 bg-[#FEF9C3] text-[#854D0E] hover:bg-amber-200/80 dark:border-[#FBBF24]/45 dark:bg-[#FBBF24]/15 dark:text-[#FDE68A] dark:hover:bg-[#FBBF24]/25'
                }`}
              >
                {settings.soundEnabled ? (
                  <>
                    <Volume2 className="h-3.5 w-3.5" />
                    <span>{t(GALLERY_CODE_STRINGS.audioPack.soundOnChip)}</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="h-3.5 w-3.5" />
                    <span>{t(GALLERY_CODE_STRINGS.audioPack.soundOffChip)}</span>
                  </>
                )}
              </button>

              <a
                href="https://github.com/Hans21223/Ecobottlesound.mp3"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#C2D9CE] bg-white px-3.5 py-2 text-xs font-bold text-[#0B4F3A] transition-colors hover:border-[#0B4F3A] hover:bg-[#0B4F3A] hover:text-white dark:border-[#2E5649] dark:bg-[#142721] dark:text-[#34D399] dark:hover:border-[#34D399] dark:hover:bg-[#10B981] dark:hover:text-[#052219]"
              >
                <GitHubMark className="h-3.5 w-3.5" />
                <span>Ecobottlesound.mp3</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Global Sound Muted Banner */}
          {!settings.soundEnabled && (
            <div
              role="status"
              className="no-print mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-300 bg-[#FEF9C3]/80 px-4 py-2.5 text-xs font-medium text-[#854D0E] dark:border-[#FBBF24]/35 dark:bg-[#FBBF24]/12 dark:text-[#FDE68A]"
            >
              <span className="inline-flex items-center gap-2">
                <VolumeX className="h-4 w-4 shrink-0" />
                <span>{t(GALLERY_CODE_STRINGS.audioPack.soundMutedNotice)}</span>
              </span>
              <button
                type="button"
                onClick={() => setSoundEnabled(true)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#854D0E] px-3 py-1 text-xs font-bold text-white transition-colors hover:bg-[#713F12] dark:bg-[#FBBF24] dark:text-[#1C1003] dark:hover:bg-[#FDE047]"
              >
                <Volume2 className="h-3.5 w-3.5" />
                <span>{t(GALLERY_CODE_STRINGS.audioPack.unmuteBtn)}</span>
              </button>
            </div>
          )}

          {audioError && (
            <div
              role="alert"
              className="mt-3 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-medium text-rose-700 dark:border-rose-500/35 dark:bg-rose-950/60 dark:text-rose-200"
            >
              {t(GALLERY_CODE_STRINGS.audioPack.errorStatus)} ({audioError})
            </div>
          )}

          {/* 6 Real MP3 Prompt Cards */}
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {AUDIO_PACK_FILES.map((item) => {
              const isPlaying = playingAudioId === item.id;
              const accent = AUDIO_ACCENTS[item.accent];
              const isMuted = !settings.soundEnabled;

              return (
                <div
                  key={item.id}
                  className={`flex flex-col justify-between rounded-xl border p-3.5 transition-all ${
                    isPlaying
                      ? accent.activeRing
                      : 'border-[#DDE9E3] bg-white hover:border-[#10B981]/60 hover:shadow-xs dark:border-[#1F3B32] dark:bg-[#0A1612]/90 dark:hover:border-[#34D399]/60'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <button
                      type="button"
                      onClick={() => handleToggleAudio(item)}
                      disabled={isMuted}
                      aria-label={
                        isPlaying
                          ? `${t(GALLERY_CODE_STRINGS.audioPack.stopLabel)} ${item.filename}`
                          : `${t(GALLERY_CODE_STRINGS.audioPack.playLabel)} ${item.filename}`
                      }
                      className={`no-print flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all ${
                        isMuted
                          ? 'cursor-not-allowed border border-[#DDE9E3] bg-[#F1F5F9] text-[#94A3B8] dark:border-[#1F3B32] dark:bg-[#142721]/60 dark:text-[#64748B]'
                          : isPlaying
                            ? 'eco-accent-btn shadow-sm active:scale-95'
                            : 'border border-[#C2D9CE] bg-[#EBF6F1] text-[#0B4F3A] hover:bg-[#0B4F3A] hover:text-white active:scale-95 dark:border-[#2E5649] dark:bg-[#142721] dark:text-[#34D399] dark:hover:bg-[#34D399] dark:hover:text-[#052219]'
                      }`}
                    >
                      {isMuted ? (
                        <VolumeX className="h-4 w-4" />
                      ) : isPlaying ? (
                        <Square className="h-4 w-4 fill-current" />
                      ) : (
                        <Play className="ml-0.5 h-4 w-4 fill-current" />
                      )}
                    </button>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <span className="font-mono text-xs font-extrabold text-[#0F172A] dark:text-[#ECFDF5]">
                          {item.filename}
                        </span>
                        <span
                          className={`rounded-md border px-1.5 py-0.5 font-mono text-[10px] font-bold ${accent.cmdBadge}`}
                        >
                          CMD {item.commandId}
                        </span>
                      </div>

                      <div className="mt-1 text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
                        {t(item.label)}
                      </div>
                      <p className="mt-0.5 text-[11px] leading-snug text-[#475569] dark:text-[#CBD5E1]">
                        {t(item.trigger)}
                      </p>
                    </div>
                  </div>

                  {/* Playback Progress / File Meta */}
                  <div className="mt-3 border-t border-[#DDE9E3]/70 pt-2 dark:border-[#1F3B32]">
                    {isPlaying ? (
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-[10px] font-bold text-[#0B4F3A] dark:text-[#34D399]">
                          <span className="inline-flex items-center gap-1.5">
                            <span className="inline-flex h-3 items-end gap-0.5" aria-hidden="true">
                              <span className="h-2 w-0.5 animate-pulse rounded-full bg-[#10B981] dark:bg-[#34D399]" />
                              <span className="h-3 w-0.5 animate-pulse rounded-full bg-[#0B4F3A] dark:bg-[#6EE7B7]" />
                              <span className="h-1.5 w-0.5 animate-pulse rounded-full bg-[#10B981] dark:bg-[#34D399]" />
                            </span>
                            {t(GALLERY_CODE_STRINGS.audioPack.playingStatus)}
                          </span>
                          <span className="font-mono">{Math.round(audioProgress)}%</span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#DDE9E3] dark:bg-[#1F3B32]">
                          <div
                            className={`h-full rounded-full transition-all duration-150 ${accent.bar}`}
                            style={{ width: `${Math.max(4, audioProgress)}%` }}
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between font-mono text-[10px] text-[#64748B] dark:text-[#94A3B8]">
                        <span>SPIFFS: {item.spiffsPath}</span>
                        <span>{item.sizeLabel}</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#DDE9E3] bg-white/80 px-3.5 py-2 font-mono text-[11px] text-[#475569] dark:border-[#1F3B32] dark:bg-[#0A1612]/80 dark:text-[#CBD5E1]">
            <span>{t(GALLERY_CODE_STRINGS.audioPack.pinoutNote)}</span>
            <span className="font-bold text-[#0B4F3A] dark:text-[#34D399]">
              6 MP3 • 718 KB SPIFFS
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GalleryAndCodeSection;
