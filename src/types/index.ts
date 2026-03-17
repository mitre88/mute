export type SignLanguage = 'ASL' | 'LSM' | 'LSF';
export type AppLocale = 'en' | 'es' | 'fr';
export type AvatarGender = 'male' | 'female';
export type TranscriptionProvider = 'openai' | 'anthropic' | 'demo';

export interface TranscriptionSegment {
  text: string;
  start: number;
  end: number;
  words?: { word: string; start: number; end: number }[];
}

export interface TranscriptionResult {
  text: string;
  segments: TranscriptionSegment[];
  language: string;
}

export interface SignSequence {
  gloss: string;
  duration: number;
  handShape: HandShape;
  movement: Movement;
  location: SignLocation;
  isFingerspell?: boolean;
  letter?: string;
}

export interface HandShape {
  left: HandPose;
  right: HandPose;
}

export interface HandPose {
  fingers: [number, number, number, number, number]; // thumb, index, middle, ring, pinky (0=closed, 1=open)
  rotation: [number, number, number]; // x, y, z euler angles
  position: [number, number, number]; // x, y, z offset
  spread?: number;
}

export interface Movement {
  type: 'static' | 'linear' | 'circular' | 'arc' | 'wave' | 'shake';
  amplitude: number;
  speed: number;
  direction?: [number, number, number];
  repeat?: number;
}

export type SignLocation = 'neutral' | 'forehead' | 'chin' | 'chest' | 'shoulder' | 'ear' | 'nose' | 'mouth';

export interface AppSettings {
  openaiKey: string;
  anthropicKey: string;
  language: AppLocale;
  signLanguage: SignLanguage;
  avatarGender: AvatarGender;
  provider: TranscriptionProvider;
}

export const DEFAULT_SETTINGS: AppSettings = {
  openaiKey: '',
  anthropicKey: '',
  language: 'en',
  signLanguage: 'ASL',
  avatarGender: 'female',
  provider: 'demo',
};

export const LANGUAGE_MAP: Record<AppLocale, { name: string; signLanguage: SignLanguage; flag: string }> = {
  en: { name: 'English', signLanguage: 'ASL', flag: '🇺🇸' },
  es: { name: 'Español', signLanguage: 'LSM', flag: '🇲🇽' },
  fr: { name: 'Français', signLanguage: 'LSF', flag: '🇫🇷' },
};
