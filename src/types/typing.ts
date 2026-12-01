export type FingerId =
  | 'left-pinky'
  | 'left-ring'
  | 'left-middle'
  | 'left-index'
  | 'thumb'
  | 'right-index'
  | 'right-middle'
  | 'right-ring'
  | 'right-pinky';

export interface FingerMeta {
  id: FingerId;
  nameUz: string;
  shortNameUz: string;
  hand: 'left' | 'right' | 'both';
  /** Base zone tint on the keycap */
  keyBgClass: string;
  keyBorderClass: string;
  /** Legend badge / indicator color */
  dotClass: string;
  badgeClass: string;
  textClass: string;
}

export interface KeyDef {
  /** Standard KeyboardEvent.code, e.g., 'KeyF', 'Space', 'ShiftLeft' */
  code: string;
  /** Unshifted Russian ЙЦУКЕН character */
  ru?: string;
  /** Shifted Russian ЙЦУКЕН character */
  ruShift?: string;
  /** Physical English QWERTY legend for reference */
  en?: string;
  /** Display label for modifier or special keys */
  label?: string;
  /** Finger responsible for pressing this key */
  finger: FingerId;
  /** Flex-grow weight relative to standard 1u key (1 = 1u) */
  width?: number;
  isModifier?: boolean;
  /** Home row tactile bump ('А' and 'О') */
  homeBump?: boolean;
}

export interface KeyInstruction {
  keyCode: string;
  needsShift: boolean;
  shiftCode: 'ShiftLeft' | 'ShiftRight' | null;
  finger: FingerId;
  fingerNameUz: string;
  displayChar: string;
  instructionText: string;
}

export interface Lesson {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  description: string;
  newKeys: string[];
  targetWpm: number;
  text: string;
}

export interface LessonProgress {
  completed: boolean;
  bestWpm: number;
  bestAccuracy: number;
  stars: 1 | 2 | 3;
  attempts: number;
}

export type ProgressMap = Record<string, LessonProgress>;

export type CharStatus = 'pending' | 'correct' | 'incorrect';

export interface KeyFlash {
  code: string;
  status: 'correct' | 'incorrect';
  id: number;
}

export interface SessionResult {
  lessonId: string;
  wpm: number;
  accuracy: number;
  errors: number;
  elapsedSeconds: number;
  stars: 1 | 2 | 3;
  isNewBestWpm: boolean;
}
