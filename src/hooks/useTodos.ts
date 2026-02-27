'use client';

import { useCallback } from 'react';
import { Todo } from '@/types';
import { useLocalStorage } from './useLocalStorage';
import { STORAGE_KEYS } from '@/lib/storage';
import { generateId } from '@/lib/utils';

export function useTodos() {
  const [todos, setTodos, isLoaded] = useLocalStorage<Todo[]>(
    STORAGE_KEYS.TODOS,
    []
  );

  const addTodo = useCallback(
    (todo: Omit<Todo, 'id' | 'order' | 'completed' | 'createdAt'>) => {
      setTodos((prev) => [
        ...prev,
        {
          ...todo,
          id: generateId(),
          completed: false,
          order: prev.length,
          createdAt: new Date().toISOString(),
        },
      ]);
    },
    [setTodos]
  );

  const toggleTodo = useCallback(
    (id: string) => {
      setTodos((prev) =>
        prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
      );
    },
    [setTodos]
  );

  const updateTodo = useCallback(
    (id: string, updates: Partial<Omit<Todo, 'id'>>) => {
      setTodos((prev) =>
        prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
      );
    },
    [setTodos]
  );

  const deleteTodo = useCallback(
    (id: string) => {
      setTodos((prev) => prev.filter((t) => t.id !== id));
    },
    [setTodos]
  );

  return { todos, isLoaded, addTodo, toggleTodo, updateTodo, deleteTodo };
}
