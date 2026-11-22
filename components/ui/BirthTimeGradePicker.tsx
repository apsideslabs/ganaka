'use client';

/**
 * Birth-time grade selector.
 *
 * Every platform takes a birth time and computes as though it were exact. This
 * asks the reader how reliable the record actually is, and the engine then
 * searches the band that grade implies instead of pretending to certainty.
 *
 * The grades follow the Rodden convention astrologers already use, so the
 * labels need no explaining to a practitioner — but the popover explains them
 * anyway, because the person entering the time is often not the practitioner.
 */
import React, { useState } from 'react';
import { BIRTH_TIME_GRADES, type BirthTimeGrade } from '@/lib/jyotisha/birth-time-grade';

interface Props {
  value: BirthTimeGrade;
  onChange: (g: BirthTimeGrade) => void;
}

const ORDER: BirthTimeGrade[] = ['AA', 'A', 'B', 'C'];

export const BirthTimeGradePicker: React.FC<Props> = ({ value, onChange }) => {
  const [open, setOpen] = useState(false);
  const current = BIRTH_TIME_GRADES[value];

  return (
    <div className="w-full">
      <div className="flex items-center gap-2 mb-1.5">
        <label className="text-xs font-semibold text-slate-700">Birth time accuracy</label>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label="What do these grades mean?"
          className="w-4 h-4 rounded-full border border-slate-300 text-[10px] leading-none text-slate-500 hover:bg-stone-100"
        >
          ?
        </button>
      </div>

      <div className="inline-flex rounded-lg border border-slate-200/90 overflow-hidden">
        {ORDER.map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => onChange(g)}
            aria-pressed={value === g}
            className={`px-2.5 py-1 text-[11px] font-semibold transition-colors ${
              value === g ? 'bg-[#8C2D19] text-white' : 'bg-white text-slate-600 hover:bg-stone-50'
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      <p className="text-[11px] text-slate-500 mt-1.5 leading-relaxed">{current.effect}</p>

      {open && (
        <div className="mt-2 rounded-lg border border-slate-200/90 bg-stone-50/70 p-3 space-y-2">
          {ORDER.map((g) => {
            const d = BIRTH_TIME_GRADES[g];
            return (
              <div key={g} className={g === value ? '' : 'opacity-70'}>
                <p className="text-[11px] font-semibold text-slate-800">
                  {d.label}
                  <span className="font-normal text-slate-500"> · {d.bandMinutes === 0 ? 'exact' : `±${d.bandMinutes} min`}</span>
                </p>
                <p className="text-[11px] text-slate-600 leading-relaxed">{d.description}</p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
