'use client';

import { useState } from 'react';
import { getTodayDayOfWeek } from '@/lib/utils';
import { useRoutines } from '@/hooks/useRoutines';
import { useCategories } from '@/hooks/useCategories';
import { DaySelector } from '@/components/routine/DaySelector';
import { TimelineView } from '@/components/routine/TimelineView';
import { RoutineAddModal } from '@/components/routine/RoutineAddModal';
import { FloatingButton } from '@/components/ui/FloatingButton';

export default function RoutinePage() {
  const [selectedDay, setSelectedDay] = useState(getTodayDayOfWeek);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { addRoutine, deleteRoutine, getRoutinesByDay, isLoaded } = useRoutines();
  const { categories } = useCategories();

  const routinesForDay = getRoutinesByDay(selectedDay);

  if (!isLoaded) {
    return (
      <div className="mx-auto max-w-md px-4 pb-20 pt-6">
        <div className="flex items-center justify-center py-20">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-purple-200 border-t-purple-500" />
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md px-4 pb-20 pt-6">
      <h1 className="mb-6 text-xl font-bold text-gray-800">ルーティン</h1>

      <div className="mb-6">
        <DaySelector selectedDay={selectedDay} onSelect={setSelectedDay} />
      </div>

      <TimelineView
        routines={routinesForDay}
        categories={categories}
        onDelete={deleteRoutine}
      />

      <FloatingButton onClick={() => setIsModalOpen(true)} />

      <RoutineAddModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={addRoutine}
        categories={categories}
      />
    </div>
  );
}
