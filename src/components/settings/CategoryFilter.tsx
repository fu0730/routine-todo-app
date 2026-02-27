'use client';

import { Category } from '@/types';
import { cn } from '@/lib/utils';

interface CategoryFilterProps {
  categories: Category[];
  selectedCategoryId: string | null;
  onSelect: (categoryId: string | null) => void;
}

export function CategoryFilter({
  categories,
  selectedCategoryId,
  onSelect,
}: CategoryFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
      <button
        onClick={() => onSelect(null)}
        className={cn(
          'shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors',
          selectedCategoryId === null
            ? 'bg-gradient-to-r from-pink-400 to-purple-500 text-white shadow-md'
            : 'border border-white/40 bg-white/20 text-gray-600 backdrop-blur-sm'
        )}
      >
        すべて
      </button>
      {categories.map((category) => {
        const isActive = selectedCategoryId === category.id;
        return (
          <button
            key={category.id}
            onClick={() => onSelect(category.id)}
            className={cn(
              'flex shrink-0 items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition-colors',
              isActive
                ? 'text-white shadow-md'
                : 'border border-white/40 bg-white/20 text-gray-600 backdrop-blur-sm'
            )}
            style={
              isActive
                ? { backgroundColor: category.color }
                : undefined
            }
          >
            <span>{category.icon}</span>
            <span>{category.name}</span>
          </button>
        );
      })}
    </div>
  );
}
