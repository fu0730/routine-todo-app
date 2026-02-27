'use client';

import { RoutineItem, Category } from '@/types';
import { RoutineBlock } from './RoutineBlock';

interface TimelineViewProps {
  routines: RoutineItem[];
  categories: Category[];
  onDelete: (id: string) => void;
}

export function TimelineView({ routines, categories, onDelete }: TimelineViewProps) {
  if (routines.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <span className="text-5xl">📋</span>
        <p className="mt-4 text-sm text-gray-500">
          この日のルーティンはありません
        </p>
        <p className="mt-1 text-xs text-gray-400">
          ＋ボタンから追加しましょう
        </p>
      </div>
    );
  }

  return (
    <div className="relative pl-4">
      <div className="absolute bottom-0 left-7 top-0 w-0.5 bg-gradient-to-b from-pink-300 via-purple-300 to-purple-200" />
      <div className="flex flex-col gap-4">
        {routines.map((routine) => {
          const category = categories.find((c) => c.id === routine.categoryId);
          return (
            <div key={routine.id} className="relative">
              <div className="absolute left-3 top-3 z-10 h-2.5 w-2.5 -translate-x-1/2 rounded-full border-2 border-white bg-purple-400 shadow-sm" />
              <div className="ml-6">
                <RoutineBlock
                  routine={routine}
                  category={category}
                  onDelete={onDelete}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
