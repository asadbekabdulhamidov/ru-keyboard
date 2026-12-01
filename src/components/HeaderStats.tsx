import React from 'react';
import {
  Keyboard,
  Volume2,
  VolumeX,
  Gauge,
  Target,
  AlertCircle,
  BookOpen,
  Eye,
  EyeOff,
} from 'lucide-react';

interface HeaderStatsProps {
  wpm: number;
  accuracy: number;
  errors: number;
  progressPercent: number;
  soundEnabled: boolean;
  showEnHints: boolean;
  completedCount: number;
  totalLessons: number;
  onToggleSound: () => void;
  onToggleEnHints: () => void;
  onOpenLessonsDrawer: () => void;
}

export const HeaderStats: React.FC<HeaderStatsProps> = ({
  wpm,
  accuracy,
  errors,
  progressPercent,
  soundEnabled,
  showEnHints,
  completedCount,
  totalLessons,
  onToggleSound,
  onToggleEnHints,
  onOpenLessonsDrawer,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Brand + Mobile Lessons button */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenLessonsDrawer}
              className="inline-flex lg:hidden items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-slate-600 hover:bg-slate-800 cursor-pointer"
            >
              <BookOpen className="h-4 w-4 text-sky-400" />
              <span>Darslar ({completedCount}/{totalLessons})</span>
            </button>

            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500/25 to-violet-500/25 border border-sky-500/30 shadow-inner">
                <Keyboard className="h-5 w-5 text-sky-300" />
              </div>
              <div>
                <h1 className="text-base sm:text-lg font-bold tracking-tight text-white leading-tight">
                  Kirill Ustasi
                </h1>
                <p className="text-[11px] sm:text-xs text-slate-400">
                  Ruscha ko‘r-ko‘rona yozish treneri
                </p>
              </div>
            </div>
          </div>

          {/* Live Metrics */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/90 px-3 py-1.5">
              <Gauge className="h-4 w-4 text-sky-400" />
              <div className="flex items-baseline gap-1.5">
                <span className="font-mono-typing text-base sm:text-lg font-bold text-white">
                  {wpm}
                </span>
                <span className="text-[11px] font-medium text-slate-400">WPM</span>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/90 px-3 py-1.5">
              <Target className="h-4 w-4 text-emerald-400" />
              <div className="flex items-baseline gap-1.5">
                <span className="font-mono-typing text-base sm:text-lg font-bold text-emerald-300">
                  {accuracy}%
                </span>
                <span className="hidden sm:inline text-[11px] font-medium text-slate-400">
                  Aniqlik
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/90 px-3 py-1.5">
              <AlertCircle
                className={`h-4 w-4 ${errors > 0 ? 'text-rose-400' : 'text-slate-500'}`}
              />
              <div className="flex items-baseline gap-1.5">
                <span
                  className={`font-mono-typing text-base sm:text-lg font-bold ${
                    errors > 0 ? 'text-rose-300' : 'text-slate-300'
                  }`}
                >
                  {errors}
                </span>
                <span className="hidden sm:inline text-[11px] font-medium text-slate-400">
                  Xato
                </span>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleEnHints}
              title={
                showEnHints
                  ? 'Lotin (EN) harf eslatmalarini yashirish'
                  : 'Lotin (EN) harf eslatmalarini ko‘rsatish'
              }
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition cursor-pointer ${
                showEnHints
                  ? 'border-sky-500/35 bg-sky-500/12 text-sky-300 hover:bg-sky-500/20'
                  : 'border-slate-800 bg-slate-900 text-slate-400 hover:border-slate-700 hover:text-slate-200'
              }`}
            >
              {showEnHints ? (
                <Eye className="h-3.5 w-3.5" />
              ) : (
                <EyeOff className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">EN belgi</span>
            </button>

            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'Ovozni o‘chirish' : 'Ovozni yoqish'}
              title={soundEnabled ? 'Ovozni o‘chirish' : 'Ovozni yoqish'}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition cursor-pointer ${
                soundEnabled
                  ? 'border-emerald-500/35 bg-emerald-500/12 text-emerald-300 hover:bg-emerald-500/20'
                  : 'border-slate-800 bg-slate-900 text-slate-400 hover:border-slate-700 hover:text-slate-200'
              }`}
            >
              {soundEnabled ? (
                <Volume2 className="h-4 w-4" />
              ) : (
                <VolumeX className="h-4 w-4" />
              )}
              <span className="hidden sm:inline">
                {soundEnabled ? 'Ovoz yoqilgan' : 'Ovoz o‘chiq'}
              </span>
            </button>
          </div>
        </div>

        {/* Live Lesson Progress Bar */}
        <div className="mt-3 flex items-center gap-3">
          <span className="text-[11px] font-medium text-slate-400 shrink-0">
            Dars jarayoni
          </span>
          <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-slate-800/90">
            <div
              className="h-full rounded-full bg-gradient-to-r from-sky-500 via-cyan-400 to-emerald-400 transition-all duration-200 ease-out shadow-[0_0_12px_rgba(56,189,248,0.5)]"
              style={{ width: `${Math.min(100, Math.max(0, progressPercent))}%` }}
            />
          </div>
          <span className="font-mono-typing text-xs font-semibold text-sky-300 w-10 text-right">
            {Math.round(progressPercent)}%
          </span>
        </div>
      </div>
    </header>
  );
};
