'use client';

import { DAY_LABELS } from '@/types';
import { cn, getTodayDayOfWeek } from '@/lib/utils';

interface DaySelectorProps {
  selectedDay: number;
  onSelect: (day: number) => void;
}

export function DaySelector({ selectedDay, onSelect }: DaySelectorProps) {
  const today = getTodayDayOfWeek();

  return (
    <div className="flex justify-between gap-2 px-2">
      {[0, 1, 2, 3, 4, 5, 6].map((day) => (
        <button
          key={day}
          onClick={() => onSelect(day)}
          className="flex flex-col items-center gap-1"
        >
          <div
            className={cn(
              'flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold transition-all',
              selectedDay === day
                ? 'bg-gradient-to-br from-pink-400 to-purple-500 text-white shadow-md'
                : 'border border-white/30 bg-white/30 text-gray-600 backdrop-blur-sm'
            )}
          >
            {DAY_LABELS[day]}
          </div>
          {today === day && (
            <div className="h-1.5 w-1.5 rounded-full bg-purple-400" />
          )}
        </button>
      ))}
    </div>
  );
}
