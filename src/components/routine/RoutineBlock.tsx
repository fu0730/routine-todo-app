'use client';

import { RoutineItem, Category } from '@/types';
import { cn } from '@/lib/utils';

interface RoutineBlockProps {
  routine: RoutineItem;
  category: Category | undefined;
  onDelete: (id: string) => void;
}

export function RoutineBlock({ routine, category, onDelete }: RoutineBlockProps) {
  const minHeight = Math.max(routine.durationMinutes * 1.2, 60);
  const color = category?.color ?? '#C4B5FD';

  return (
    <div className="flex gap-3" style={{ minHeight: `${minHeight}px` }}>
      <div className="flex w-16 shrink-0 flex-col items-end pt-1">
        <span className="text-sm font-bold text-gray-700">{routine.startTime}</span>
        <span className="mt-1 rounded-full bg-purple-100/60 px-2 py-0.5 text-[10px] text-purple-600">
          {routine.durationMinutes}分
        </span>
      </div>

      <div
        className={cn(
          'relative flex-1 rounded-2xl border border-white/20 bg-white/30 p-3 shadow-sm backdrop-blur-md'
        )}
        style={{ borderLeftWidth: '4px', borderLeftColor: color }}
      >
        <button
          onClick={() => onDelete(routine.id)}
          className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-gray-200/50 text-xs text-gray-400 transition-colors hover:bg-gray-300/60 hover:text-gray-600"
        >
          &times;
        </button>
        <div className="flex items-center gap-2">
          {category && <span className="text-base">{category.icon}</span>}
          <span className="font-bold text-gray-800">{routine.title}</span>
        </div>
        {category && (
          <span className="mt-1 inline-block text-xs text-gray-500">
            {category.name}
          </span>
        )}
      </div>
    </div>
  );
}
