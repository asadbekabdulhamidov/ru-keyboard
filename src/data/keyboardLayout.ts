import type { FingerId, FingerMeta, KeyDef, KeyInstruction } from '../types/typing';

export const FINGER_INFO: Record<FingerId, FingerMeta> = {
  'left-pinky': {
    id: 'left-pinky',
    nameUz: 'Chap jimjiloq barmoq',
    shortNameUz: 'Chap jimjiloq',
    hand: 'left',
    keyBgClass: 'bg-rose-500/12',
    keyBorderClass: 'border-rose-400/25',
    dotClass: 'bg-rose-400',
    badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
    textClass: 'text-rose-300',
  },
  'left-ring': {
    id: 'left-ring',
    nameUz: 'Chap nomsiz barmoq',
    shortNameUz: 'Chap nomsiz',
    hand: 'left',
    keyBgClass: 'bg-amber-500/12',
    keyBorderClass: 'border-amber-400/25',
    dotClass: 'bg-amber-400',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    textClass: 'text-amber-300',
  },
  'left-middle': {
    id: 'left-middle',
    nameUz: 'Chap o‘rta barmoq',
    shortNameUz: 'Chap o‘rta',
    hand: 'left',
    keyBgClass: 'bg-emerald-500/12',
    keyBorderClass: 'border-emerald-400/25',
    dotClass: 'bg-emerald-400',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    textClass: 'text-emerald-300',
  },
  'left-index': {
    id: 'left-index',
    nameUz: 'Chap ko‘rsatkich barmoq',
    shortNameUz: 'Chap ko‘rsatkich',
    hand: 'left',
    keyBgClass: 'bg-sky-500/14',
    keyBorderClass: 'border-sky-400/30',
    dotClass: 'bg-sky-400',
    badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
    textClass: 'text-sky-300',
  },
  thumb: {
    id: 'thumb',
    nameUz: 'Bosh barmoq',
    shortNameUz: 'Bosh barmoq',
    hand: 'both',
    keyBgClass: 'bg-indigo-500/12',
    keyBorderClass: 'border-indigo-400/25',
    dotClass: 'bg-indigo-400',
    badgeClass: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
    textClass: 'text-indigo-300',
  },
  'right-index': {
    id: 'right-index',
    nameUz: 'O‘ng ko‘rsatkich barmoq',
    shortNameUz: 'O‘ng ko‘rsatkich',
    hand: 'right',
    keyBgClass: 'bg-violet-500/14',
    keyBorderClass: 'border-violet-400/30',
    dotClass: 'bg-violet-400',
    badgeClass: 'bg-violet-500/15 text-violet-300 border-violet-500/30',
    textClass: 'text-violet-300',
  },
  'right-middle': {
    id: 'right-middle',
    nameUz: 'O‘ng o‘rta barmoq',
    shortNameUz: 'O‘ng o‘rta',
    hand: 'right',
    keyBgClass: 'bg-teal-500/12',
    keyBorderClass: 'border-teal-400/25',
    dotClass: 'bg-teal-400',
    badgeClass: 'bg-teal-500/15 text-teal-300 border-teal-500/30',
    textClass: 'text-teal-300',
  },
  'right-ring': {
    id: 'right-ring',
    nameUz: 'O‘ng nomsiz barmoq',
    shortNameUz: 'O‘ng nomsiz',
    hand: 'right',
    keyBgClass: 'bg-orange-500/12',
    keyBorderClass: 'border-orange-400/25',
    dotClass: 'bg-orange-400',
    badgeClass: 'bg-orange-500/15 text-orange-300 border-orange-500/30',
    textClass: 'text-orange-300',
  },
  'right-pinky': {
    id: 'right-pinky',
    nameUz: 'O‘ng jimjiloq barmoq',
    shortNameUz: 'O‘ng jimjiloq',
    hand: 'right',
    keyBgClass: 'bg-pink-500/12',
    keyBorderClass: 'border-pink-400/25',
    dotClass: 'bg-pink-400',
    badgeClass: 'bg-pink-500/15 text-pink-300 border-pink-500/30',
    textClass: 'text-pink-300',
  },
};

export const KEYBOARD_ROWS: KeyDef[][] = [
  // Row 1: Number row (sum = 15)
  [
    { code: 'Backquote', ru: 'ё', ruShift: 'Ё', en: '`', finger: 'left-pinky', width: 1 },
    { code: 'Digit1', ru: '1', ruShift: '!', en: '1', finger: 'left-pinky', width: 1 },
    { code: 'Digit2', ru: '2', ruShift: '"', en: '2', finger: 'left-ring', width: 1 },
    { code: 'Digit3', ru: '3', ruShift: '№', en: '3', finger: 'left-middle', width: 1 },
    { code: 'Digit4', ru: '4', ruShift: ';', en: '4', finger: 'left-index', width: 1 },
    { code: 'Digit5', ru: '5', ruShift: '%', en: '5', finger: 'left-index', width: 1 },
    { code: 'Digit6', ru: '6', ruShift: ':', en: '6', finger: 'right-index', width: 1 },
    { code: 'Digit7', ru: '7', ruShift: '?', en: '7', finger: 'right-index', width: 1 },
    { code: 'Digit8', ru: '8', ruShift: '*', en: '8', finger: 'right-middle', width: 1 },
    { code: 'Digit9', ru: '9', ruShift: '(', en: '9', finger: 'right-ring', width: 1 },
    { code: 'Digit0', ru: '0', ruShift: ')', en: '0', finger: 'right-pinky', width: 1 },
    { code: 'Minus', ru: '-', ruShift: '_', en: '-', finger: 'right-pinky', width: 1 },
    { code: 'Equal', ru: '=', ruShift: '+', en: '=', finger: 'right-pinky', width: 1 },
    { code: 'Backspace', label: '⌫', finger: 'right-pinky', width: 2, isModifier: true },
  ],
  // Row 2: Top letter row (sum = 15)
  [
    { code: 'Tab', label: 'Tab', finger: 'left-pinky', width: 1.5, isModifier: true },
    { code: 'KeyQ', ru: 'й', ruShift: 'Й', en: 'Q', finger: 'left-pinky', width: 1 },
    { code: 'KeyW', ru: 'ц', ruShift: 'Ц', en: 'W', finger: 'left-ring', width: 1 },
    { code: 'KeyE', ru: 'у', ruShift: 'У', en: 'E', finger: 'left-middle', width: 1 },
    { code: 'KeyR', ru: 'к', ruShift: 'К', en: 'R', finger: 'left-index', width: 1 },
    { code: 'KeyT', ru: 'е', ruShift: 'Е', en: 'T', finger: 'left-index', width: 1 },
    { code: 'KeyY', ru: 'н', ruShift: 'Н', en: 'Y', finger: 'right-index', width: 1 },
    { code: 'KeyU', ru: 'г', ruShift: 'Г', en: 'U', finger: 'right-index', width: 1 },
    { code: 'KeyI', ru: 'ш', ruShift: 'Ш', en: 'I', finger: 'right-middle', width: 1 },
    { code: 'KeyO', ru: 'щ', ruShift: 'Щ', en: 'O', finger: 'right-ring', width: 1 },
    { code: 'KeyP', ru: 'з', ruShift: 'З', en: 'P', finger: 'right-pinky', width: 1 },
    { code: 'BracketLeft', ru: 'х', ruShift: 'Х', en: '[', finger: 'right-pinky', width: 1 },
    { code: 'BracketRight', ru: 'ъ', ruShift: 'Ъ', en: ']', finger: 'right-pinky', width: 1 },
    { code: 'Backslash', ru: '\\', ruShift: '/', en: '\\', finger: 'right-pinky', width: 1.5 },
  ],
  // Row 3: Home row (sum = 15)
  [
    { code: 'CapsLock', label: 'Caps', finger: 'left-pinky', width: 1.75, isModifier: true },
    { code: 'KeyA', ru: 'ф', ruShift: 'Ф', en: 'A', finger: 'left-pinky', width: 1 },
    { code: 'KeyS', ru: 'ы', ruShift: 'Ы', en: 'S', finger: 'left-ring', width: 1 },
    { code: 'KeyD', ru: 'в', ruShift: 'В', en: 'D', finger: 'left-middle', width: 1 },
    { code: 'KeyF', ru: 'а', ruShift: 'А', en: 'F', finger: 'left-index', width: 1, homeBump: true },
    { code: 'KeyG', ru: 'п', ruShift: 'П', en: 'G', finger: 'left-index', width: 1 },
    { code: 'KeyH', ru: 'р', ruShift: 'Р', en: 'H', finger: 'right-index', width: 1 },
    { code: 'KeyJ', ru: 'о', ruShift: 'О', en: 'J', finger: 'right-index', width: 1, homeBump: true },
    { code: 'KeyK', ru: 'л', ruShift: 'Л', en: 'K', finger: 'right-middle', width: 1 },
    { code: 'KeyL', ru: 'д', ruShift: 'Д', en: 'L', finger: 'right-ring', width: 1 },
    { code: 'Semicolon', ru: 'ж', ruShift: 'Ж', en: ';', finger: 'right-pinky', width: 1 },
    { code: 'Quote', ru: 'э', ruShift: 'Э', en: "'", finger: 'right-pinky', width: 1 },
    { code: 'Enter', label: 'Enter', finger: 'right-pinky', width: 2.25, isModifier: true },
  ],
  // Row 4: Bottom row (sum = 15)
  [
    { code: 'ShiftLeft', label: 'Shift', finger: 'left-pinky', width: 2.25, isModifier: true },
    { code: 'KeyZ', ru: 'я', ruShift: 'Я', en: 'Z', finger: 'left-pinky', width: 1 },
    { code: 'KeyX', ru: 'ч', ruShift: 'Ч', en: 'X', finger: 'left-ring', width: 1 },
    { code: 'KeyC', ru: 'с', ruShift: 'С', en: 'C', finger: 'left-middle', width: 1 },
    { code: 'KeyV', ru: 'м', ruShift: 'М', en: 'V', finger: 'left-index', width: 1 },
    { code: 'KeyB', ru: 'и', ruShift: 'И', en: 'B', finger: 'left-index', width: 1 },
    { code: 'KeyN', ru: 'т', ruShift: 'Т', en: 'N', finger: 'right-index', width: 1 },
    { code: 'KeyM', ru: 'ь', ruShift: 'Ь', en: 'M', finger: 'right-index', width: 1 },
    { code: 'Comma', ru: 'б', ruShift: 'Б', en: ',', finger: 'right-middle', width: 1 },
    { code: 'Period', ru: 'ю', ruShift: 'Ю', en: '.', finger: 'right-ring', width: 1 },
    { code: 'Slash', ru: '.', ruShift: ',', en: '/', finger: 'right-pinky', width: 1 },
    { code: 'ShiftRight', label: 'Shift', finger: 'right-pinky', width: 2.75, isModifier: true },
  ],
  // Row 5: Space row (sum = 15)
  [
    { code: 'ControlLeft', label: 'Ctrl', finger: 'left-pinky', width: 1.5, isModifier: true },
    { code: 'MetaLeft', label: 'Win', finger: 'left-pinky', width: 1.25, isModifier: true },
    { code: 'AltLeft', label: 'Alt', finger: 'thumb', width: 1.25, isModifier: true },
    { code: 'Space', ru: ' ', ruShift: ' ', label: 'Probel', finger: 'thumb', width: 7 },
    { code: 'AltRight', label: 'Alt', finger: 'thumb', width: 1.25, isModifier: true },
    { code: 'MetaRight', label: 'Fn', finger: 'right-pinky', width: 1.25, isModifier: true },
    { code: 'ControlRight', label: 'Ctrl', finger: 'right-pinky', width: 1.5, isModifier: true },
  ],
];

const CODE_TO_KEY = new Map<string, KeyDef>();
const CHAR_TO_KEY = new Map<string, { key: KeyDef; needsShift: boolean }>();

for (const row of KEYBOARD_ROWS) {
  for (const key of row) {
    CODE_TO_KEY.set(key.code, key);
    if (key.ru !== undefined) {
      if (!CHAR_TO_KEY.has(key.ru)) {
        CHAR_TO_KEY.set(key.ru, { key, needsShift: false });
      }
      if (key.ruShift !== undefined && key.ruShift !== key.ru && !CHAR_TO_KEY.has(key.ruShift)) {
        CHAR_TO_KEY.set(key.ruShift, { key, needsShift: true });
      }
    }
  }
}

const CYRILLIC_CHAR_REGEX = /^[а-яА-ЯёЁ]$/;

/**
 * Smart keyboard mapper:
 * Converts physical keystrokes (event.code) to Russian ЙЦУКЕН characters
 * regardless of whether the user's OS input language is English, Uzbek, or Russian.
 */
export function mapKeyEventToRuChar(e: KeyboardEvent): string | null {
  if (e.ctrlKey || e.metaKey || e.altKey) {
    return null;
  }

  // If the OS already produced a Cyrillic letter (e.g., macOS Phonetic or native Russian layout),
  // accept it unless it conflicts with standard physical ЙЦУКЕН mapping when both are Cyrillic.
  const keyDef = CODE_TO_KEY.get(e.code);

  if (keyDef && keyDef.ru !== undefined && !keyDef.isModifier) {
    if (keyDef.code === 'Space') {
      return ' ';
    }

    const isLetter = CYRILLIC_CHAR_REGEX.test(keyDef.ru);
    const capsLock = e.getModifierState('CapsLock');

    if (isLetter) {
      const upper = Boolean(e.shiftKey) !== Boolean(capsLock);
      return upper ? (keyDef.ruShift ?? keyDef.ru.toUpperCase()) : keyDef.ru;
    }

    // For digits and punctuation (.,?!№-%: etc.), only Shift applies (not CapsLock)
    return e.shiftKey ? (keyDef.ruShift ?? keyDef.ru) : keyDef.ru;
  }

  // Fallback for virtual keyboards / mobile IME where event.code may be empty
  if ((!e.code || e.code === 'Unidentified') && e.key.length === 1) {
    return e.key;
  }

  return null;
}

/**
 * Returns full finger & key guidance for the next character to type.
 */
export function getKeyInstruction(targetChar: string): KeyInstruction | null {
  if (!targetChar) return null;

  const entry = CHAR_TO_KEY.get(targetChar);
  if (!entry) return null;

  const { key, needsShift } = entry;
  const fingerMeta = FINGER_INFO[key.finger];
  const displayChar = targetChar === ' ' ? 'Probel (␣)' : targetChar.toUpperCase();

  let shiftCode: 'ShiftLeft' | 'ShiftRight' | null = null;
  if (needsShift) {
    // Opposite hand presses Shift in proper touch typing
    shiftCode = fingerMeta.hand === 'left' ? 'ShiftRight' : 'ShiftLeft';
  }

  const shiftText =
    shiftCode === 'ShiftLeft'
      ? 'Chap Shift + '
      : shiftCode === 'ShiftRight'
        ? 'O‘ng Shift + '
        : '';

  const instructionText =
    targetChar === ' '
      ? 'Bosh barmoq: Probel (␣)'
      : `${shiftText}${fingerMeta.nameUz}: ${targetChar === targetChar.toUpperCase() && targetChar !== targetChar.toLowerCase() ? targetChar : displayChar}`;

  return {
    keyCode: key.code,
    needsShift,
    shiftCode,
    finger: key.finger,
    fingerNameUz: fingerMeta.nameUz,
    displayChar,
    instructionText,
  };
}

export function getKeyDefByCode(code: string): KeyDef | undefined {
  return CODE_TO_KEY.get(code);
}
