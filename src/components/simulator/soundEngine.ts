export type EspNowAudioKey = 'welcome' | 'verify' | 'success' | 'drop' | 'finish' | 'error';

export interface EspNowAudioSpec {
  key: EspNowAudioKey;
  commandId: number;
  filename: string;
  path: string;
}

export const ESP_NOW_AUDIO_MAP: Record<EspNowAudioKey, EspNowAudioSpec> = {
  welcome: {
    key: 'welcome',
    commandId: 10,
    filename: 'welcome.mp3',
    path: 'assets/audio/welcome.mp3',
  },
  verify: {
    key: 'verify',
    commandId: 1,
    filename: 'verify.mp3',
    path: 'assets/audio/verify.mp3',
  },
  success: {
    key: 'success',
    commandId: 2,
    filename: 'success.mp3',
    path: 'assets/audio/success.mp3',
  },
  drop: {
    key: 'drop',
    commandId: 3,
    filename: 'drop.mp3',
    path: 'assets/audio/drop.mp3',
  },
  finish: {
    key: 'finish',
    commandId: 4,
    filename: 'finish.mp3',
    path: 'assets/audio/finish.mp3',
  },
  error: {
    key: 'error',
    commandId: 5,
    filename: 'error.mp3',
    path: 'assets/audio/error.mp3',
  },
};

export type PlaybackResultSource = 'mp3' | 'synth' | 'muted';

export interface AudioPlayResult {
  spec: EspNowAudioSpec;
  source: PlaybackResultSource;
  timestamp: number;
}

class EcoBinSoundEngine {
  private currentAudio: HTMLAudioElement | null = null;
  private audioCtx: AudioContext | null = null;

  private getAudioContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    try {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return null;
      if (!this.audioCtx) {
        this.audioCtx = new Ctx();
      }
      if (this.audioCtx.state === 'suspended') {
        void this.audioCtx.resume();
      }
      return this.audioCtx;
    } catch {
      return null;
    }
  }

  public stop(): void {
    if (this.currentAudio) {
      try {
        this.currentAudio.pause();
        this.currentAudio.currentTime = 0;
      } catch {
        // Ignore media reset errors
      }
      this.currentAudio = null;
    }
  }

  /**
   * Subtle tactile keypad beep via Web Audio API (no MP3 needed).
   */
  public playKeyBeep(key: string, muted: boolean): void {
    if (muted) return;
    const ctx = this.getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    const baseFreq =
      key === '*' ? 980 : key === '#' ? 620 : 720 + ((parseInt(key, 10) || 0) % 10) * 32;

    osc.type = 'sine';
    osc.frequency.setValueAtTime(baseFreq, now);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.07);
  }

  /**
   * Automatic Web Audio API synthesized fallback matching each ESP-NOW prompt mood.
   */
  private playSynthesizedFallback(key: EspNowAudioKey): void {
    const ctx = this.getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const playTone = (
      freq: number,
      startOffset: number,
      duration: number,
      type: OscillatorType = 'triangle',
      volume = 0.12
    ) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + startOffset);
      gain.gain.setValueAtTime(0.001, now + startOffset);
      gain.gain.linearRampToValueAtTime(volume, now + startOffset + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + duration + 0.02);
    };

    switch (key) {
      case 'welcome':
        playTone(523.25, 0, 0.14, 'sine', 0.11);
        playTone(659.25, 0.12, 0.14, 'sine', 0.11);
        playTone(783.99, 0.24, 0.24, 'sine', 0.12);
        break;
      case 'verify':
        playTone(620, 0, 0.09, 'triangle', 0.09);
        playTone(780, 0.11, 0.11, 'triangle', 0.09);
        break;
      case 'success':
        playTone(587.33, 0, 0.12, 'triangle', 0.12);
        playTone(880, 0.11, 0.24, 'triangle', 0.13);
        break;
      case 'drop':
        playTone(660, 0, 0.07, 'sine', 0.12);
        playTone(1046.5, 0.06, 0.16, 'sine', 0.13);
        break;
      case 'finish':
        playTone(523.25, 0, 0.1, 'triangle', 0.12);
        playTone(659.25, 0.09, 0.1, 'triangle', 0.12);
        playTone(783.99, 0.18, 0.12, 'triangle', 0.12);
        playTone(1046.5, 0.28, 0.28, 'triangle', 0.14);
        break;
      case 'error':
        playTone(260, 0, 0.14, 'sawtooth', 0.09);
        playTone(200, 0.15, 0.22, 'sawtooth', 0.09);
        break;
    }
  }

  /**
   * Plays the real ESP32 SPIFFS MP3 file from public/assets/audio/*.mp3,
   * automatically falling back to Web Audio synthesis if missing or blocked.
   */
  public async play(key: EspNowAudioKey, muted: boolean): Promise<AudioPlayResult> {
    const spec = ESP_NOW_AUDIO_MAP[key];
    const timestamp = Date.now();

    if (muted) {
      this.stop();
      return { spec, source: 'muted', timestamp };
    }

    // Mirror soundN.ino: stop any currently running clip before dispatching next command
    this.stop();

    if (typeof window === 'undefined' || typeof Audio === 'undefined') {
      return { spec, source: 'muted', timestamp };
    }

    try {
      const audio = new Audio(spec.path);
      audio.preload = 'auto';
      audio.volume = 0.85;
      this.currentAudio = audio;

      await new Promise<void>((resolve, reject) => {
        const handleError = () => {
          cleanup();
          reject(new Error(`Failed to load ${spec.path}`));
        };
        const handlePlaying = () => {
          cleanup();
          resolve();
        };
        const cleanup = () => {
          audio.removeEventListener('error', handleError);
          audio.removeEventListener('playing', handlePlaying);
        };

        audio.addEventListener('error', handleError, { once: true });
        audio.addEventListener('playing', handlePlaying, { once: true });

        const playPromise = audio.play();
        if (playPromise && typeof playPromise.then === 'function') {
          playPromise.then(() => {
            cleanup();
            resolve();
          }).catch((err) => {
            cleanup();
            reject(err);
          });
        }
      });

      return { spec, source: 'mp3', timestamp };
    } catch {
      // Seamless automatic fallback to Web Audio API synthesized feedback
      this.playSynthesizedFallback(key);
      return { spec, source: 'synth', timestamp };
    }
  }
}

export const soundEngine = new EcoBinSoundEngine();
