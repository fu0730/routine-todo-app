'use client';

import { useCallback } from 'react';
import { Category, DEFAULT_CATEGORIES } from '@/types';
import { useLocalStorage } from './useLocalStorage';
import { STORAGE_KEYS } from '@/lib/storage';
import { generateId } from '@/lib/utils';

export function useCategories() {
  const [categories, setCategories, isLoaded] = useLocalStorage<Category[]>(
    STORAGE_KEYS.CATEGORIES,
    DEFAULT_CATEGORIES
  );

  const addCategory = useCallback(
    (category: Omit<Category, 'id' | 'order'>) => {
      setCategories((prev) => [
        ...prev,
        { ...category, id: generateId(), order: prev.length },
      ]);
    },
    [setCategories]
  );

  const updateCategory = useCallback(
    (id: string, updates: Partial<Omit<Category, 'id'>>) => {
      setCategories((prev) =>
        prev.map((c) => (c.id === id ? { ...c, ...updates } : c))
      );
    },
    [setCategories]
  );

  const deleteCategory = useCallback(
    (id: string) => {
      setCategories((prev) => prev.filter((c) => c.id !== id));
    },
    [setCategories]
  );

  const getCategoryById = useCallback(
    (id: string) => categories.find((c) => c.id === id),
    [categories]
  );

  return {
    categories,
    isLoaded,
    addCategory,
    updateCategory,
    deleteCategory,
    getCategoryById,
  };
}
