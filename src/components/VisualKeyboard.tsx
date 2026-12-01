import React from 'react';
import { FINGER_INFO, KEYBOARD_ROWS } from '../data/keyboardLayout';
import type { KeyFlash, KeyInstruction } from '../types/typing';

interface VisualKeyboardProps {
  instruction: KeyInstruction | null;
  flash: KeyFlash | null;
  pressedCodes: Set<string>;
  showEnHints: boolean;
  shiftActive: boolean;
}

export const VisualKeyboard: React.FC<VisualKeyboardProps> = ({
  instruction,
  flash,
  pressedCodes,
  showEnHints,
  shiftActive,
}) => {
  const showShiftedLabels = shiftActive || Boolean(instruction?.needsShift);

  return (
    <section
      aria-label="Interaktiv ruscha klaviatura"
      className="rounded-2xl border border-slate-800/90 bg-slate-900/75 p-3 sm:p-4 md:p-5 shadow-2xl shadow-black/40 backdrop-blur-md select-none"
    >
      <div className="mx-auto flex w-full max-w-[920px] flex-col gap-1.5 sm:gap-2">
        {KEYBOARD_ROWS.map((row, rowIdx) => (
          <div key={rowIdx} className="flex w-full gap-1 sm:gap-1.5">
            {row.map((key) => {
              const fingerMeta = FINGER_INFO[key.finger];
              const isTargetMain = instruction?.keyCode === key.code;
              const isTargetShift = instruction?.shiftCode === key.code;
              const isTarget = isTargetMain || isTargetShift;

              const isFlashing = flash?.code === key.code;
              const flashStatus = isFlashing ? flash.status : null;
              const isPhysicallyDown = pressedCodes.has(key.code);

              // Determine visual state classes
              let stateClasses = `${fingerMeta.keyBgClass} ${fingerMeta.keyBorderClass} text-slate-200`;

              if (key.isModifier) {
                stateClasses =
                  'bg-slate-800/70 border-slate-700/70 text-slate-400';
              }

              if (isTarget) {
                stateClasses =
                  'animate-key-target bg-sky-500/30 border-sky-300 text-white ring-2 ring-sky-400/70 z-10';
              }

              if (flashStatus === 'correct') {
                stateClasses =
                  'bg-emerald-500/40 border-emerald-300 text-emerald-50 ring-2 ring-emerald-400/80 shadow-[0_0_20px_rgba(16,185,129,0.5)] z-20';
              } else if (flashStatus === 'incorrect') {
                stateClasses =
                  'bg-rose-500/45 border-rose-300 text-rose-50 ring-2 ring-rose-400/85 shadow-[0_0_20px_rgba(244,63,94,0.55)] z-20';
              }

              const pressTransform =
                isPhysicallyDown || isFlashing
                  ? 'translate-y-[2px] scale-[0.97]'
                  : 'translate-y-0 scale-100';

              // Primary character display
              const isSpace = key.code === 'Space';
              const hasSeparateShift =
                key.ru && key.ruShift && key.ru.toLowerCase() !== key.ruShift.toLowerCase();

              const primaryChar = key.isModifier
                ? key.label
                : isSpace
                  ? key.label
                  : showShiftedLabels && key.ruShift
                    ? key.ruShift
                    : key.ru?.toUpperCase() ?? key.label;

              return (
                <div
                  key={key.code}
                  style={{ flex: key.width ?? 1 }}
                  className={`relative flex h-11 sm:h-12 md:h-13.5 min-w-0 flex-col items-center justify-center rounded-lg sm:rounded-xl border transition-all duration-100 ${stateClasses} ${pressTransform}`}
                >
                  {/* Secondary shifted symbol on digit/punctuation keys (top-left) */}
                  {hasSeparateShift && (
                    <span className="absolute top-1 left-1.5 text-[10px] leading-none font-medium text-slate-400/85">
                      {key.ruShift}
                    </span>
                  )}

                  {/* Primary Russian letter / label */}
                  <span
                    className={`font-mono-typing leading-none ${
                      key.isModifier || isSpace
                        ? 'text-[10px] sm:text-xs font-semibold tracking-tight'
                        : 'text-sm sm:text-base md:text-lg font-bold'
                    }`}
                  >
                    {hasSeparateShift ? key.ru : primaryChar}
                  </span>

                  {/* Optional English QWERTY reference in bottom-right */}
                  {showEnHints && key.en && (
                    <span className="hidden sm:block absolute bottom-1 right-1.5 text-[9px] leading-none font-medium text-slate-400/65">
                      {key.en}
                    </span>
                  )}

                  {/* Tactile home-row bump on А (KeyF) and О (KeyJ) */}
                  {key.homeBump && (
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-1.5 h-[2px] w-3.5 rounded-full ${
                        isTarget ? 'bg-white' : 'bg-slate-400/70'
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
};
