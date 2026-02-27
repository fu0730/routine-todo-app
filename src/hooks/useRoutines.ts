'use client';

import { useCallback } from 'react';
import { RoutineItem } from '@/types';
import { useLocalStorage } from './useLocalStorage';
import { STORAGE_KEYS } from '@/lib/storage';
import { generateId } from '@/lib/utils';

export function useRoutines() {
  const [routines, setRoutines, isLoaded] = useLocalStorage<RoutineItem[]>(
    STORAGE_KEYS.ROUTINES,
    []
  );

  const addRoutine = useCallback(
    (routine: Omit<RoutineItem, 'id' | 'order'>) => {
      setRoutines((prev) => [
        ...prev,
        { ...routine, id: generateId(), order: prev.length },
      ]);
    },
    [setRoutines]
  );

  const updateRoutine = useCallback(
    (id: string, updates: Partial<Omit<RoutineItem, 'id'>>) => {
      setRoutines((prev) =>
        prev.map((r) => (r.id === id ? { ...r, ...updates } : r))
      );
    },
    [setRoutines]
  );

  const deleteRoutine = useCallback(
    (id: string) => {
      setRoutines((prev) => prev.filter((r) => r.id !== id));
    },
    [setRoutines]
  );

  const getRoutinesByDay = useCallback(
    (day: number) => {
      return routines
        .filter((r) => r.days.includes(day))
        .sort((a, b) => {
          if (a.startTime < b.startTime) return -1;
          if (a.startTime > b.startTime) return 1;
          return a.order - b.order;
        });
    },
    [routines]
  );

  return {
    routines,
    isLoaded,
    addRoutine,
    updateRoutine,
    deleteRoutine,
    getRoutinesByDay,
  };
}
