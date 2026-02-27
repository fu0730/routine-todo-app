'use client';

import { useState } from 'react';
import { Todo, Category } from '@/types';
import { cn } from '@/lib/utils';

interface TodoItemProps {
  todo: Todo;
  category: Category | undefined;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function TodoItem({ todo, category, onToggle, onDelete }: TodoItemProps) {
  const [showDelete, setShowDelete] = useState(false);
  const categoryColor = category?.color ?? '#C4B5FD';

  const formatDueInfo = () => {
    if (!todo.dueDate) return null;
    const parts: string[] = [];
    const [y, m, d] = todo.dueDate.split('-');
    parts.push(`${Number(m)}/${Number(d)}`);
    if (todo.dueTime) {
      parts.push(todo.dueTime);
    }
    return parts.join(' ');
  };

  const dueInfo = formatDueInfo();

  return (
    <div
      className="group flex items-center gap-3 rounded-xl bg-white/20 px-3 py-3 backdrop-blur-sm transition-all"
      onClick={() => setShowDelete((prev) => !prev)}
    >
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggle(todo.id);
        }}
        className={cn(
          'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors',
          todo.completed
            ? 'border-transparent text-white'
            : 'border-gray-300 bg-white/50'
        )}
        style={
          todo.completed
            ? { backgroundColor: categoryColor }
            : undefined
        }
      >
        {todo.completed && (
          <svg
            className="h-3.5 w-3.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={3}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        )}
      </button>

      <div className="min-w-0 flex-1">
        <p
          className={cn(
            'text-sm font-medium leading-tight',
            todo.completed
              ? 'text-gray-400 line-through'
              : 'text-gray-700'
          )}
        >
          {todo.title}
        </p>
        {dueInfo && (
          <p className="mt-0.5 text-xs text-gray-400">{dueInfo}</p>
        )}
      </div>

      <div
        className="h-3 w-3 shrink-0 rounded-full"
        style={{ backgroundColor: categoryColor }}
      />

      {showDelete && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(todo.id);
          }}
          className="shrink-0 rounded-lg bg-red-400/80 px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-red-500"
        >
          削除
        </button>
      )}
    </div>
  );
}
