import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { FingerGuide } from './components/FingerGuide';
import { HeaderStats } from './components/HeaderStats';
import { LessonSidebar } from './components/LessonSidebar';
import { ResultModal } from './components/ResultModal';
import { TypingArea } from './components/TypingArea';
import { VisualKeyboard } from './components/VisualKeyboard';
import { getKeyInstruction, mapKeyEventToRuChar } from './data/keyboardLayout';
import { LESSONS } from './data/lessons';
import type { CharStatus, KeyFlash, ProgressMap, SessionResult } from './types/typing';
import { playCompletionChime, playErrorSound, playKeyClick } from './utils/sound';

const STORAGE_KEYS = {
  PROGRESS: 'ru_keyboard_progress_v1',
  SOUND: 'ru_keyboard_sound_v1',
  EN_HINTS: 'ru_keyboard_en_hints_v1',
  CURRENT_LESSON: 'ru_keyboard_current_lesson_v1',
};

function readStoredProgress(): ProgressMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PROGRESS);
    return raw ? (JSON.parse(raw) as ProgressMap) : {};
  } catch {
    return {};
  }
}

function readStoredBool(key: string, fallback: boolean): boolean {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : raw === 'true';
  } catch {
    return fallback;
  }
}

function readStoredLessonId(): string {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CURRENT_LESSON);
    if (raw && LESSONS.some((l) => l.id === raw)) {
      return raw;
    }
  } catch {
    // ignore storage errors
  }
  return LESSONS[0].id;
}

export function App() {
  const [currentLessonId, setCurrentLessonId] = useState<string>(readStoredLessonId);
  const [progress, setProgress] = useState<ProgressMap>(readStoredProgress);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() =>
    readStoredBool(STORAGE_KEYS.SOUND, true),
  );
  const [showEnHints, setShowEnHints] = useState<boolean>(() =>
    readStoredBool(STORAGE_KEYS.EN_HINTS, true),
  );
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const currentLessonIndex = useMemo(
    () => Math.max(0, LESSONS.findIndex((l) => l.id === currentLessonId)),
    [currentLessonId],
  );
  const lesson = LESSONS[currentLessonIndex];

  // Typing session state
  const [cursor, setCursor] = useState(0);
  const [charStatuses, setCharStatuses] = useState<CharStatus[]>(() =>
    Array.from({ length: lesson.text.length }, () => 'pending'),
  );
  const [totalKeystrokes, setTotalKeystrokes] = useState(0);
  const [correctKeystrokes, setCorrectKeystrokes] = useState(0);
  const [errors, setErrors] = useState(0);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [now, setNow] = useState<number>(() => Date.now());
  const [sessionResult, setSessionResult] = useState<SessionResult | null>(null);

  // Visual keyboard feedback state
  const [pressedCodes, setPressedCodes] = useState<Set<string>>(() => new Set());
  const [flash, setFlash] = useState<KeyFlash | null>(null);
  const [capsLockOn, setCapsLockOn] = useState(false);
  const flashTimerRef = useRef<number | null>(null);

  // Persist settings & progress
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(progress));
    } catch {
      // ignore
    }
  }, [progress]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SOUND, String(soundEnabled));
    } catch {
      // ignore
    }
  }, [soundEnabled]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.EN_HINTS, String(showEnHints));
    } catch {
      // ignore
    }
  }, [showEnHints]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CURRENT_LESSON, currentLessonId);
    } catch {
      // ignore
    }
  }, [currentLessonId]);

  const resetSession = useCallback((targetText: string) => {
    setCursor(0);
    setCharStatuses(Array.from({ length: targetText.length }, () => 'pending'));
    setTotalKeystrokes(0);
    setCorrectKeystrokes(0);
    setErrors(0);
    setStartTime(null);
    setNow(Date.now());
    setSessionResult(null);
    setFlash(null);
  }, []);

  const handleSelectLesson = useCallback(
    (lessonId: string) => {
      const target = LESSONS.find((l) => l.id === lessonId);
      if (!target) return;
      setCurrentLessonId(lessonId);
      resetSession(target.text);
    },
    [resetSession],
  );

  const handleRestart = useCallback(() => {
    resetSession(lesson.text);
  }, [lesson.text, resetSession]);

  const handleNextLesson = useCallback(() => {
    if (currentLessonIndex < LESSONS.length - 1) {
      const next = LESSONS[currentLessonIndex + 1];
      setCurrentLessonId(next.id);
      resetSession(next.text);
    }
  }, [currentLessonIndex, resetSession]);

  // Live WPM ticker while typing is active
  useEffect(() => {
    if (startTime === null || sessionResult !== null) return;
    const interval = window.setInterval(() => {
      setNow(Date.now());
    }, 350);
    return () => window.clearInterval(interval);
  }, [startTime, sessionResult]);

  // Compute live stats
  const correctCharsInText = useMemo(
    () => charStatuses.filter((s) => s === 'correct').length,
    [charStatuses],
  );

  const liveWpm = useMemo(() => {
    if (startTime === null || correctCharsInText === 0) return 0;
    const elapsedMs = Math.max(now - startTime, 1500);
    const minutes = elapsedMs / 60000;
    return Math.round(correctCharsInText / 5 / minutes);
  }, [startTime, now, correctCharsInText]);

  const liveAccuracy = useMemo(() => {
    if (totalKeystrokes === 0) return 100;
    return Math.max(0, Math.round((correctKeystrokes / totalKeystrokes) * 100));
  }, [correctKeystrokes, totalKeystrokes]);

  const progressPercent = useMemo(() => {
    if (lesson.text.length === 0) return 0;
    return (cursor / lesson.text.length) * 100;
  }, [cursor, lesson.text.length]);

  const triggerFlash = useCallback((code: string, status: 'correct' | 'incorrect') => {
    if (flashTimerRef.current !== null) {
      window.clearTimeout(flashTimerRef.current);
    }
    setFlash({ code, status, id: Date.now() });
    flashTimerRef.current = window.setTimeout(() => {
      setFlash(null);
    }, 200);
  }, []);

  const completeLesson = useCallback(
    (
      finalStatuses: CharStatus[],
      finalTotalKeystrokes: number,
      finalCorrectKeystrokes: number,
      finalErrors: number,
      sessionStart: number,
    ) => {
      const endTime = Date.now();
      const elapsedMs = Math.max(endTime - sessionStart, 1000);
      const elapsedSeconds = Math.max(1, Math.round(elapsedMs / 1000));
      const finalCorrectChars = finalStatuses.filter((s) => s === 'correct').length;
      const finalWpm = Math.round(finalCorrectChars / 5 / (elapsedMs / 60000));
      const finalAccuracy =
        finalTotalKeystrokes > 0
          ? Math.max(0, Math.round((finalCorrectKeystrokes / finalTotalKeystrokes) * 100))
          : 100;

      let stars: 1 | 2 | 3 = 1;
      if (finalAccuracy >= 94 && finalWpm >= Math.round(lesson.targetWpm * 0.8)) {
        stars = 3;
      } else if (finalAccuracy >= 82) {
        stars = 2;
      }

      const prev = progress[lesson.id];
      const isNewBestWpm = !prev || finalWpm > prev.bestWpm;

      setProgress((old) => {
        const existing = old[lesson.id];
        return {
          ...old,
          [lesson.id]: {
            completed: true,
            bestWpm: Math.max(existing?.bestWpm ?? 0, finalWpm),
            bestAccuracy: Math.max(existing?.bestAccuracy ?? 0, finalAccuracy),
            stars: Math.max(existing?.stars ?? 1, stars) as 1 | 2 | 3,
            attempts: (existing?.attempts ?? 0) + 1,
          },
        };
      });

      setSessionResult({
        lessonId: lesson.id,
        wpm: finalWpm,
        accuracy: finalAccuracy,
        errors: finalErrors,
        elapsedSeconds,
        stars,
        isNewBestWpm,
      });

      if (soundEnabled) {
        playCompletionChime();
      }
    },
    [lesson.id, lesson.targetWpm, progress, soundEnabled],
  );

  // Global keyboard listeners for seamless typing
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      setCapsLockOn(e.getModifierState('CapsLock'));

      setPressedCodes((prev) => {
        if (prev.has(e.code)) return prev;
        const next = new Set(prev);
        next.add(e.code);
        return next;
      });

      // Do not intercept typing while modal or mobile drawer is open
      if (sessionResult !== null || mobileDrawerOpen) return;

      // Ignore system shortcuts
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      // Prevent focused toolbar buttons from triggering on Space/Enter
      if (
        (e.code === 'Space' || e.code === 'Enter') &&
        document.activeElement instanceof HTMLButtonElement
      ) {
        document.activeElement.blur();
      }

      if (e.code === 'Space' || e.code === 'Slash' || e.code === 'Quote') {
        e.preventDefault();
      }

      if (e.code === 'Backspace') {
        e.preventDefault();
        if (cursor > 0) {
          const prevIdx = cursor - 1;
          setCursor(prevIdx);
          setCharStatuses((prev) => {
            const copy = [...prev];
            copy[prevIdx] = 'pending';
            return copy;
          });
          if (soundEnabled) {
            playKeyClick(false);
          }
        }
        return;
      }

      // Avoid key-repeat spamming mistakes
      if (e.repeat) return;

      const mappedChar = mapKeyEventToRuChar(e);
      if (mappedChar === null) return;

      // Prevent browser default action for printable keys while typing
      e.preventDefault();

      if (cursor >= lesson.text.length) return;

      const expectedChar = lesson.text[cursor];
      const isCorrect = mappedChar === expectedChar;
      const nowTime = Date.now();
      const effectiveStart = startTime ?? nowTime;

      if (startTime === null) {
        setStartTime(nowTime);
        setNow(nowTime);
      }

      const nextTotal = totalKeystrokes + 1;
      const nextCorrect = correctKeystrokes + (isCorrect ? 1 : 0);
      const nextErrors = errors + (isCorrect ? 0 : 1);

      const nextStatuses = [...charStatuses];
      nextStatuses[cursor] = isCorrect ? 'correct' : 'incorrect';
      const nextCursor = cursor + 1;

      setTotalKeystrokes(nextTotal);
      setCorrectKeystrokes(nextCorrect);
      setErrors(nextErrors);
      setCharStatuses(nextStatuses);
      setCursor(nextCursor);

      triggerFlash(e.code, isCorrect ? 'correct' : 'incorrect');

      if (soundEnabled) {
        if (isCorrect) {
          playKeyClick(mappedChar === ' ');
        } else {
          playErrorSound();
        }
      }

      if (nextCursor >= lesson.text.length) {
        completeLesson(nextStatuses, nextTotal, nextCorrect, nextErrors, effectiveStart);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      setCapsLockOn(e.getModifierState('CapsLock'));
      setPressedCodes((prev) => {
        if (!prev.has(e.code)) return prev;
        const next = new Set(prev);
        next.delete(e.code);
        return next;
      });
    };

    const handleWindowBlur = () => {
      setPressedCodes(new Set());
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleWindowBlur);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleWindowBlur);
    };
  }, [
    charStatuses,
    completeLesson,
    correctKeystrokes,
    cursor,
    errors,
    lesson.text,
    mobileDrawerOpen,
    sessionResult,
    soundEnabled,
    startTime,
    totalKeystrokes,
    triggerFlash,
  ]);

  const targetChar = lesson.text[cursor] ?? '';
  const instruction = useMemo(() => getKeyInstruction(targetChar), [targetChar]);
  const shiftActive = pressedCodes.has('ShiftLeft') || pressedCodes.has('ShiftRight');
  const completedCount = useMemo(
    () => LESSONS.filter((l) => progress[l.id]?.completed).length,
    [progress],
  );

  const handleResetProgress = useCallback(() => {
    setProgress({});
    handleSelectLesson(LESSONS[0].id);
  }, [handleSelectLesson]);

  return (
    <div className="min-h-screen flex flex-col text-slate-100">
      <HeaderStats
        wpm={liveWpm}
        accuracy={liveAccuracy}
        errors={errors}
        progressPercent={progressPercent}
        soundEnabled={soundEnabled}
        showEnHints={showEnHints}
        completedCount={completedCount}
        totalLessons={LESSONS.length}
        onToggleSound={() => setSoundEnabled((v) => !v)}
        onToggleEnHints={() => setShowEnHints((v) => !v)}
        onOpenLessonsDrawer={() => setMobileDrawerOpen(true)}
      />

      <main className="mx-auto flex w-full max-w-7xl flex-1 gap-6 px-4 sm:px-6 py-5 sm:py-6">
        <LessonSidebar
          lessons={LESSONS}
          currentLessonId={lesson.id}
          progress={progress}
          isOpenMobile={mobileDrawerOpen}
          onCloseMobile={() => setMobileDrawerOpen(false)}
          onSelectLesson={handleSelectLesson}
          onResetProgress={handleResetProgress}
        />

        <div className="flex min-w-0 flex-1 flex-col gap-4">
          {/* Quick Prev/Next Lesson Bar */}
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              disabled={currentLessonIndex === 0}
              onClick={(e) => {
                e.currentTarget.blur();
                if (currentLessonIndex > 0) {
                  handleSelectLesson(LESSONS[currentLessonIndex - 1].id);
                }
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-slate-700 hover:bg-slate-800 hover:text-white disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span>Oldingi dars</span>
            </button>

            <span className="text-xs text-slate-400">
              {currentLessonIndex + 1} / {LESSONS.length}-dars
            </span>

            <button
              type="button"
              disabled={currentLessonIndex === LESSONS.length - 1}
              onClick={(e) => {
                e.currentTarget.blur();
                if (currentLessonIndex < LESSONS.length - 1) {
                  handleSelectLesson(LESSONS[currentLessonIndex + 1].id);
                }
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-slate-700 hover:bg-slate-800 hover:text-white disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
            >
              <span>Keyingi dars</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <TypingArea
            lesson={lesson}
            charStatuses={charStatuses}
            cursor={cursor}
            capsLockOn={capsLockOn}
            onRestart={handleRestart}
          />

          <FingerGuide instruction={instruction} />

          <VisualKeyboard
            instruction={instruction}
            flash={flash}
            pressedCodes={pressedCodes}
            showEnHints={showEnHints}
            shiftActive={shiftActive}
          />
        </div>
      </main>

      <ResultModal
        result={sessionResult}
        lesson={lesson}
        hasNextLesson={currentLessonIndex < LESSONS.length - 1}
        onRetry={handleRestart}
        onNextLesson={handleNextLesson}
      />
    </div>
  );
}

export default App;
