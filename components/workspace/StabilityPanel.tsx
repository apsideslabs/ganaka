'use client';

/**
 * Stability card.
 *
 * Shows which parts of the reading survive the birth-time band and which do
 * not. No other astrology software reports this, and it is the question that
 * decides whether a reading is usable: a verdict that flips at +5 minutes is
 * not a verdict at the precision of the record it came from.
 */
import React, { useMemo } from 'react';
import { assessStability, type StabilityReport } from '@/lib/jyotisha/stability';
import type { BirthTimeGrade } from '@/lib/jyotisha/birth-time-grade';

interface Props {
  birth: {
    year: number; month: number; day: number;
    hour: number; minute: number; second: number;
    latitude: number; longitude: number; timezoneOffsetHours: number;
    locationName?: string;
  };
  grade: BirthTimeGrade;
}

export const StabilityPanel: React.FC<Props> = ({ birth, grade }) => {
  const report: StabilityReport | null = useMemo(() => {
    try {
      return assessStability(birth, grade);
    } catch (e) {
      console.warn('stability failed', e);
      return null;
    }
  }, [birth, grade]);

  if (!report) {
    return (
      <div className="bg-white border border-slate-200/90 rounded-2xl p-6 text-sm text-slate-500">
        Stability could not be assessed for this chart.
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl p-5">
      <div className="flex items-baseline justify-between gap-3 mb-3">
        <h3 className="text-sm font-semibold text-slate-800">Birth-time stability</h3>
        <span className="text-[11px] font-mono text-slate-500">
          grade {report.grade} · {report.bandMinutes === 0 ? 'exact' : `±${report.bandMinutes} min`} · {report.samples.length} sample{report.samples.length === 1 ? '' : 's'}
        </span>
      </div>

      <p className={`text-xs leading-relaxed mb-4 ${report.allStable ? 'text-emerald-700' : 'text-amber-700'}`}>
        {report.verdict}
      </p>

      <div className="space-y-2">
        {report.items.map((i) => (
          <div key={i.label} className="flex items-center justify-between gap-3 text-xs">
            <span className="text-slate-600 w-32 shrink-0">{i.label}</span>
            <span className="font-mono text-slate-800 flex-1 truncate">{i.atRecordedTime}</span>
            <span className={`font-mono text-[11px] shrink-0 ${i.stable ? 'text-emerald-700' : 'text-amber-700'}`}>
              {i.stable
                ? 'holds'
                : `${i.agree}/${i.total} · flips ${i.changesAtMinutes! > 0 ? '+' : ''}${i.changesAtMinutes} min`}
            </span>
          </div>
        ))}
      </div>

      <p className="text-[11px] text-slate-500 mt-4 leading-relaxed">
        Values that hold across the whole band can be read normally. Values that flip are marked, so
        a reading resting on them is known to be unstable at the precision of your record rather
        than silently presented as certain.
      </p>
    </div>
  );
};
