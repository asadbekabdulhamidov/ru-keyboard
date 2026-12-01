import React, { useEffect, useMemo, useRef } from 'react';
import { RotateCcw, AlertTriangle, Sparkles } from 'lucide-react';
import type { CharStatus, Lesson } from '../types/typing';

interface TypingAreaProps {
  lesson: Lesson;
  charStatuses: CharStatus[];
  cursor: number;
  capsLockOn: boolean;
  onRestart: () => void;
}

interface CharToken {
  char: string;
  index: number;
}

export const TypingArea: React.FC<TypingAreaProps> = ({
  lesson,
  charStatuses,
  cursor,
  capsLockOn,
  onRestart,
}) => {
  const activeCharRef = useRef<HTMLSpanElement | null>(null);

  // Split text into word+trailing-space chunks so lines wrap cleanly between words
  const wordChunks = useMemo(() => {
    const chunks: CharToken[][] = [];
    let current: CharToken[] = [];

    for (let i = 0; i < lesson.text.length; i++) {
      const char = lesson.text[i];
      current.push({ char, index: i });
      if (char === ' ') {
        chunks.push(current);
        current = [];
      }
    }
    if (current.length > 0) {
      chunks.push(current);
    }
    return chunks;
  }, [lesson.text]);

  useEffect(() => {
    if (activeCharRef.current) {
      activeCharRef.current.scrollIntoView({
        block: 'nearest',
        behavior: 'smooth',
      });
    }
  }, [cursor, lesson.id]);

  return (
    <section
      aria-label="Yozish maydoni"
      className="relative rounded-2xl border border-slate-800/90 bg-slate-900/75 p-5 sm:p-6 shadow-xl shadow-black/30 backdrop-blur-md"
    >
      {/* Lesson header bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-3.5">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500/15 px-2.5 py-1 text-xs font-semibold text-sky-300 border border-sky-500/30">
            {lesson.number}-dars
          </span>
          <h2 className="text-base sm:text-lg font-semibold text-slate-100">
            {lesson.title}
          </h2>
          <div className="hidden sm:flex items-center gap-1.5 ml-1">
            <span className="text-xs text-slate-400">Yangi tugmalar:</span>
            {lesson.newKeys.map((k) => (
              <span
                key={k}
                className="inline-flex h-6 min-w-6 items-center justify-center rounded-md bg-slate-800 px-1.5 font-mono-typing text-xs font-bold uppercase text-amber-300 border border-slate-700"
              >
                {k}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {capsLockOn && (
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500/15 px-2.5 py-1 text-xs font-medium text-amber-300 border border-amber-500/30">
              <AlertTriangle className="h-3.5 w-3.5" />
              Caps Lock yoqilgan
            </span>
          )}
          <button
            type="button"
            onClick={onRestart}
            title="Darsni qayta boshlash"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-slate-600 hover:bg-slate-700/80 hover:text-white active:scale-95 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Qayta</span>
          </button>
        </div>
      </div>

      {/* Lesson short description */}
      <p className="mb-4 flex items-center gap-2 text-xs sm:text-sm text-slate-400">
        <Sparkles className="h-3.5 w-3.5 shrink-0 text-sky-400" />
        <span>{lesson.description}</span>
      </p>

      {/* Main Russian text display */}
      <div className="max-h-48 overflow-y-auto rounded-xl border border-slate-800/80 bg-slate-950/75 px-4 py-4 sm:px-6 sm:py-5">
        <div className="font-mono-typing flex flex-wrap items-baseline text-2xl sm:text-[1.75rem] leading-[1.85] tracking-wide select-none">
          {wordChunks.map((chunk, chunkIdx) => (
            <span key={chunkIdx} className="inline-flex items-baseline whitespace-nowrap">
              {chunk.map(({ char, index }) => {
                const status = charStatuses[index] ?? 'pending';
                const isCurrent = index === cursor;
                const isSpace = char === ' ';

                let colorClass = 'text-slate-400/85';
                if (status === 'correct') {
                  colorClass = isSpace
                    ? 'text-emerald-400/75'
                    : 'text-emerald-300';
                } else if (status === 'incorrect') {
                  colorClass = 'bg-rose-500/30 text-rose-200 rounded-md ring-1 ring-rose-500/40';
                } else if (isCurrent) {
                  colorClass = 'bg-sky-500/20 text-white rounded-md';
                } else if (isSpace) {
                  colorClass = 'text-slate-600/85';
                }

                return (
                  <span
                    key={index}
                    ref={isCurrent ? activeCharRef : undefined}
                    className={`relative inline-flex items-center justify-center px-[2px] mx-[0.5px] transition-colors duration-75 ${colorClass}`}
                  >
                    {isSpace ? (
                      <span className="text-[0.82em] leading-none px-[1px]">␣</span>
                    ) : (
                      char
                    )}
                    {isCurrent && (
                      <span
                        aria-hidden="true"
                        className="animate-cursor-blink absolute -bottom-0.5 left-0.5 right-0.5 h-[3px] rounded-full bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.85)]"
                      />
                    )}
                  </span>
                );
              })}
            </span>
          ))}
        </div>
      </div>

      {/* Subtle footer tip */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <span>
          Klaviaturada istalgan til (EN / UZ / RU) yoqilgan bo‘lsa ham avtomatik kirillcha yoziladi.
        </span>
        <span className="text-slate-400 font-medium">
          {cursor} / {lesson.text.length} belgi
        </span>
      </div>
    </section>
  );
};
