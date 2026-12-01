import React, { useEffect } from 'react';
import {
  ArrowRight,
  RotateCcw,
  Star,
  Gauge,
  Target,
  AlertCircle,
  Clock,
  Sparkles,
} from 'lucide-react';
import type { Lesson, SessionResult } from '../types/typing';

interface ResultModalProps {
  result: SessionResult | null;
  lesson: Lesson;
  hasNextLesson: boolean;
  onRetry: () => void;
  onNextLesson: () => void;
}

export const ResultModal: React.FC<ResultModalProps> = ({
  result,
  lesson,
  hasNextLesson,
  onRetry,
  onNextLesson,
}) => {
  useEffect(() => {
    if (!result) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && hasNextLesson) {
        e.preventDefault();
        onNextLesson();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onRetry();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [result, hasNextLesson, onNextLesson, onRetry]);

  if (!result) return null;

  const headline =
    result.stars === 3
      ? 'Ajoyib natija!'
      : result.stars === 2
        ? 'Yaxshi harakat!'
        : 'Dars yakunlandi!';

  const subMessage =
    result.stars === 3
      ? 'Tezlik va aniqlik mukammal darajada. Keyingi bosqichga tayyorsiz!'
      : result.stars === 2
        ? 'Barakalla! Yana bir oz mashq qilsangiz 3 yulduzga erishasiz.'
        : 'Yaxshi boshlanish! Xatolarni kamaytirish uchun qayta urinib ko‘ring.';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="result-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      {/* Backdrop */}
      <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md" />

      {/* Card */}
      <div className="relative z-10 w-full max-w-md rounded-3xl border border-slate-700/80 bg-slate-900 p-6 sm:p-7 shadow-2xl shadow-black/60">
        {/* Lesson badge */}
        <div className="flex justify-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/30 bg-sky-500/15 px-3 py-1 text-xs font-semibold text-sky-300">
            {lesson.number}-dars • {lesson.title}
          </span>
        </div>

        {/* 1-3 Stars */}
        <div className="mt-5 flex items-center justify-center gap-3">
          {[1, 2, 3].map((starIndex) => {
            const earned = starIndex <= result.stars;
            return (
              <div
                key={starIndex}
                className={`transition-transform duration-300 ${
                  starIndex === 2 ? '-translate-y-2 scale-115' : ''
                }`}
              >
                <Star
                  className={`h-11 w-11 ${
                    earned
                      ? 'fill-amber-400 text-amber-400 drop-shadow-[0_0_16px_rgba(251,191,36,0.55)]'
                      : 'fill-slate-800 text-slate-700'
                  }`}
                />
              </div>
            );
          })}
        </div>

        {/* Title */}
        <div className="mt-4 text-center">
          <h2 id="result-modal-title" className="text-2xl font-bold text-white">
            {headline}
          </h2>
          <p className="mt-1.5 text-sm text-slate-400">{subMessage}</p>
        </div>

        {/* Metrics Grid */}
        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-950/75 p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-400">Tezlik</span>
              <Gauge className="h-4 w-4 text-sky-400" />
            </div>
            <div className="mt-1.5 flex items-baseline gap-1.5">
              <span className="font-mono-typing text-2xl font-bold text-white">
                {result.wpm}
              </span>
              <span className="text-xs text-slate-400">WPM</span>
            </div>
            {result.isNewBestWpm && (
              <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-amber-300">
                <Sparkles className="h-3 w-3" /> Yangi rekord!
              </span>
            )}
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950/75 p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-400">Aniqlik</span>
              <Target className="h-4 w-4 text-emerald-400" />
            </div>
            <div className="mt-1.5 flex items-baseline gap-1.5">
              <span className="font-mono-typing text-2xl font-bold text-emerald-300">
                {result.accuracy}%
              </span>
            </div>
            <span className="mt-1 block text-[11px] text-slate-500">
              Maqsad: {lesson.targetWpm}+ WPM
            </span>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950/75 p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-400">Xatolar</span>
              <AlertCircle className="h-4 w-4 text-rose-400" />
            </div>
            <div className="mt-1.5 flex items-baseline gap-1.5">
              <span
                className={`font-mono-typing text-2xl font-bold ${
                  result.errors === 0 ? 'text-emerald-300' : 'text-rose-300'
                }`}
              >
                {result.errors}
              </span>
              <span className="text-xs text-slate-400">ta</span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950/75 p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-400">Vaqt</span>
              <Clock className="h-4 w-4 text-violet-400" />
            </div>
            <div className="mt-1.5 flex items-baseline gap-1.5">
              <span className="font-mono-typing text-2xl font-bold text-slate-100">
                {result.elapsedSeconds}
              </span>
              <span className="text-xs text-slate-400">soniya</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-col-reverse sm:flex-row gap-3">
          <button
            type="button"
            onClick={onRetry}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800/90 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:bg-slate-700 hover:text-white active:scale-[0.98] cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Qayta urinish</span>
          </button>

          {hasNextLesson && (
            <button
              type="button"
              onClick={onNextLesson}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-500 px-4 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/25 transition hover:from-sky-400 hover:to-cyan-400 active:scale-[0.98] cursor-pointer"
            >
              <span>Keyingi dars</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>

        {hasNextLesson && (
          <p className="mt-3 text-center text-[11px] text-slate-500">
            Keyingi darsga o‘tish uchun <kbd className="rounded bg-slate-800 px-1.5 py-0.5 text-slate-300">Enter</kbd>, qayta urinish uchun <kbd className="rounded bg-slate-800 px-1.5 py-0.5 text-slate-300">Esc</kbd> bosing
          </p>
        )}
      </div>
    </div>
  );
};
