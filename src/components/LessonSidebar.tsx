import React from 'react';
import { CheckCircle2, Star, Trophy, X, RotateCcw } from 'lucide-react';
import type { Lesson, ProgressMap } from '../types/typing';

interface LessonSidebarProps {
  lessons: Lesson[];
  currentLessonId: string;
  progress: ProgressMap;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
  onSelectLesson: (lessonId: string) => void;
  onResetProgress: () => void;
}

export const LessonSidebar: React.FC<LessonSidebarProps> = ({
  lessons,
  currentLessonId,
  progress,
  isOpenMobile,
  onCloseMobile,
  onSelectLesson,
  onResetProgress,
}) => {
  const completedCount = lessons.filter((l) => progress[l.id]?.completed).length;
  const totalStars = lessons.reduce((acc, l) => acc + (progress[l.id]?.stars ?? 0), 0);
  const maxStars = lessons.length * 3;

  const content = (
    <div className="flex h-full min-h-0 flex-col">
      {/* Sidebar Header */}
      <div className="shrink-0 border-b border-slate-800/80 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Trophy className="h-4 w-4 text-amber-400" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-200">
              O‘quv Dasturi
            </h2>
          </div>
          <button
            type="button"
            onClick={onCloseMobile}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden cursor-pointer"
            aria-label="Yopish"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Course summary */}
        <div className="mt-3 rounded-xl border border-slate-800 bg-slate-950/70 p-3">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400">Tugallangan darslar</span>
            <span className="font-mono-typing font-semibold text-sky-300">
              {completedCount} / {lessons.length}
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-sky-500 to-emerald-400 transition-all duration-300"
              style={{ width: `${(completedCount / lessons.length) * 100}%` }}
            />
          </div>
          <div className="mt-2.5 flex items-center justify-between text-xs">
            <span className="text-slate-400">Yulduzchalar</span>
            <span className="inline-flex items-center gap-1 font-mono-typing font-semibold text-amber-300">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              {totalStars} / {maxStars}
            </span>
          </div>
        </div>
      </div>

      {/* Lessons List */}
      <div className="min-h-0 flex-1 overflow-y-auto p-3 space-y-1.5">
        {lessons.map((lesson) => {
          const lp = progress[lesson.id];
          const isCurrent = lesson.id === currentLessonId;
          const isCompleted = Boolean(lp?.completed);

          return (
            <button
              key={lesson.id}
              type="button"
              onClick={(e) => {
                e.currentTarget.blur();
                onSelectLesson(lesson.id);
                onCloseMobile();
              }}
              className={`w-full rounded-xl border p-3 text-left transition-all duration-150 cursor-pointer ${
                isCurrent
                  ? 'border-sky-500/50 bg-sky-500/12 shadow-md shadow-sky-950/30'
                  : isCompleted
                    ? 'border-slate-800/80 bg-slate-900/50 hover:border-slate-700 hover:bg-slate-800/60'
                    : 'border-slate-800/50 bg-slate-900/30 hover:border-slate-700/80 hover:bg-slate-800/45'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`text-[11px] font-bold uppercase tracking-wider ${
                        isCurrent ? 'text-sky-300' : 'text-slate-400'
                      }`}
                    >
                      {lesson.number}-dars
                    </span>
                    {isCompleted && (
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                    )}
                  </div>
                  <div
                    className={`mt-0.5 truncate text-sm font-semibold ${
                      isCurrent ? 'text-white' : 'text-slate-200'
                    }`}
                  >
                    {lesson.title}
                  </div>
                  <div className="mt-0.5 truncate text-xs text-slate-400">
                    {lesson.subtitle}
                  </div>
                </div>

                {/* Stars or WPM */}
                {lp ? (
                  <div className="flex flex-col items-end shrink-0">
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3].map((s) => (
                        <Star
                          key={s}
                          className={`h-3 w-3 ${
                            s <= lp.stars
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-slate-700'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="mt-1 font-mono-typing text-[10px] font-medium text-emerald-300">
                      {lp.bestWpm} WPM
                    </span>
                  </div>
                ) : (
                  <div className="flex flex-wrap justify-end gap-1 max-w-[82px] shrink-0">
                    {lesson.newKeys.slice(0, 3).map((k) => (
                      <span
                        key={k}
                        className="inline-flex h-5 min-w-5 items-center justify-center whitespace-nowrap rounded bg-slate-800/90 px-1.5 font-mono-typing text-[10px] font-semibold text-slate-300 border border-slate-700/70"
                      >
                        {k}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Reset Progress Footer */}
      {completedCount > 0 && (
        <div className="border-t border-slate-800/80 p-3">
          <button
            type="button"
            onClick={onResetProgress}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/60 px-3 py-2 text-xs font-medium text-slate-400 transition hover:border-rose-500/30 hover:bg-rose-500/10 hover:text-rose-300 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Natijalarni tozalash</span>
          </button>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside className="hidden lg:flex lg:flex-col w-76 xl:w-80 shrink-0 rounded-2xl border border-slate-800/90 bg-slate-900/65 backdrop-blur-md overflow-hidden self-start sticky top-24 h-[calc(100vh-7.5rem)]">
        {content}
      </aside>

      {/* Mobile/Tablet slide-over drawer */}
      {isOpenMobile && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onCloseMobile}
          />
          <aside className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col border-r border-slate-800 bg-slate-950 shadow-2xl">
            {content}
          </aside>
        </div>
      )}
    </>
  );
};
