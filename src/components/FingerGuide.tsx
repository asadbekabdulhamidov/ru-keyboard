import React from 'react';
import { Hand } from 'lucide-react';
import { FINGER_INFO } from '../data/keyboardLayout';
import type { FingerId, KeyInstruction } from '../types/typing';

interface FingerGuideProps {
  instruction: KeyInstruction | null;
}

const LEFT_FINGERS: { id: FingerId; x: number; y: number; h: number }[] = [
  { id: 'left-pinky', x: 8, y: 20, h: 24 },
  { id: 'left-ring', x: 20, y: 11, h: 33 },
  { id: 'left-middle', x: 32, y: 6, h: 38 },
  { id: 'left-index', x: 44, y: 12, h: 32 },
];

const RIGHT_FINGERS: { id: FingerId; x: number; y: number; h: number }[] = [
  { id: 'right-index', x: 10, y: 12, h: 32 },
  { id: 'right-middle', x: 22, y: 6, h: 38 },
  { id: 'right-ring', x: 34, y: 11, h: 33 },
  { id: 'right-pinky', x: 46, y: 20, h: 24 },
];

const FINGER_FILL_HEX: Record<FingerId, string> = {
  'left-pinky': '#fb7185',
  'left-ring': '#fbbf24',
  'left-middle': '#34d399',
  'left-index': '#38bdf8',
  thumb: '#818cf8',
  'right-index': '#a78bfa',
  'right-middle': '#2dd4bf',
  'right-ring': '#fb923c',
  'right-pinky': '#f472b6',
};

export const FingerGuide: React.FC<FingerGuideProps> = ({ instruction }) => {
  const activeFinger = instruction?.finger ?? null;
  const shiftFinger: FingerId | null =
    instruction?.shiftCode === 'ShiftLeft'
      ? 'left-pinky'
      : instruction?.shiftCode === 'ShiftRight'
        ? 'right-pinky'
        : null;

  const isFingerActive = (id: FingerId) =>
    activeFinger === id || shiftFinger === id;

  const fingerMeta = activeFinger ? FINGER_INFO[activeFinger] : null;

  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-3 rounded-2xl border border-slate-800/80 bg-slate-900/65 px-4 py-3 backdrop-blur-md">
      {/* Left: Visual Hands + Active Finger Prompt */}
      <div className="flex items-center gap-4">
        {/* Compact Dual-Hand SVG */}
        <div
          aria-hidden="true"
          className="hidden sm:flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-1.5"
        >
          {/* Left Hand */}
          <svg width="68" height="62" viewBox="0 0 68 62" className="overflow-visible">
            {/* Palm */}
            <rect
              x="10"
              y="40"
              width="42"
              height="19"
              rx="8"
              fill="#1e293b"
              stroke="#334155"
              strokeWidth="1.2"
            />
            {LEFT_FINGERS.map((f) => {
              const active = isFingerActive(f.id);
              return (
                <rect
                  key={f.id}
                  x={f.x}
                  y={f.y}
                  width="9"
                  height={f.h}
                  rx="4.5"
                  fill={active ? FINGER_FILL_HEX[f.id] : '#1e293b'}
                  stroke={active ? '#ffffff' : FINGER_FILL_HEX[f.id]}
                  strokeOpacity={active ? 0.95 : 0.45}
                  strokeWidth={active ? 1.5 : 1}
                  className="transition-all duration-150"
                />
              );
            })}
            {/* Left Thumb */}
            <rect
              x="53"
              y="39"
              width="12"
              height="9"
              rx="4.5"
              transform="rotate(-28 53 39)"
              fill={activeFinger === 'thumb' ? FINGER_FILL_HEX.thumb : '#1e293b'}
              stroke={activeFinger === 'thumb' ? '#ffffff' : FINGER_FILL_HEX.thumb}
              strokeOpacity={activeFinger === 'thumb' ? 0.95 : 0.45}
              strokeWidth={activeFinger === 'thumb' ? 1.5 : 1}
            />
          </svg>

          {/* Right Hand */}
          <svg width="68" height="62" viewBox="0 0 68 62" className="overflow-visible">
            {/* Palm */}
            <rect
              x="12"
              y="40"
              width="42"
              height="19"
              rx="8"
              fill="#1e293b"
              stroke="#334155"
              strokeWidth="1.2"
            />
            {RIGHT_FINGERS.map((f) => {
              const active = isFingerActive(f.id);
              return (
                <rect
                  key={f.id}
                  x={f.x}
                  y={f.y}
                  width="9"
                  height={f.h}
                  rx="4.5"
                  fill={active ? FINGER_FILL_HEX[f.id] : '#1e293b'}
                  stroke={active ? '#ffffff' : FINGER_FILL_HEX[f.id]}
                  strokeOpacity={active ? 0.95 : 0.45}
                  strokeWidth={active ? 1.5 : 1}
                  className="transition-all duration-150"
                />
              );
            })}
            {/* Right Thumb */}
            <rect
              x="0"
              y="34"
              width="12"
              height="9"
              rx="4.5"
              transform="rotate(28 6 39)"
              fill={activeFinger === 'thumb' ? FINGER_FILL_HEX.thumb : '#1e293b'}
              stroke={activeFinger === 'thumb' ? '#ffffff' : FINGER_FILL_HEX.thumb}
              strokeOpacity={activeFinger === 'thumb' ? 0.95 : 0.45}
              strokeWidth={activeFinger === 'thumb' ? 1.5 : 1}
            />
          </svg>
        </div>

        {/* Textual Finger Prompt */}
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-800/90 border border-slate-700/70 text-sky-300">
            <Hand className="h-4.5 w-4.5" />
          </div>
          {instruction && fingerMeta ? (
            <div>
              <div className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                Navbatdagi barmoq ko‘rsatmasi
              </div>
              <div className="mt-0.5 flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-0.5 text-sm font-semibold ${fingerMeta.badgeClass}`}
                >
                  <span className={`h-2 w-2 rounded-full ${fingerMeta.dotClass}`} />
                  {instruction.instructionText}
                </span>
              </div>
            </div>
          ) : (
            <div className="text-sm font-medium text-emerald-300">
              Dars yakunlandi!
            </div>
          )}
        </div>
      </div>

      {/* Right: Compact finger zone legend */}
      <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[11px] text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
          Jimjiloq
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          Nomsiz
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          O‘rta
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-sky-400" />
          Chap ko‘rsatkich
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-violet-400" />
          O‘ng ko‘rsatkich
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-indigo-400" />
          Bosh barmoq
        </span>
      </div>
    </div>
  );
};
