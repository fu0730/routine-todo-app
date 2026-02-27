'use client';

import { useState } from 'react';
import { Category, Todo } from '@/types';
import { Modal } from '@/components/ui/Modal';
import { cn } from '@/lib/utils';

interface TodoAddModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (todo: Omit<Todo, 'id' | 'order' | 'completed' | 'createdAt'>) => void;
  categories: Category[];
}

export function TodoAddModal({
  isOpen,
  onClose,
  onAdd,
  categories,
}: TodoAddModalProps) {
  const [title, setTitle] = useState('');
  const [categoryId, setCategoryId] = useState(categories[0]?.id ?? '');
  const [dueDate, setDueDate] = useState('');
  const [dueTime, setDueTime] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAdd({
      title: title.trim(),
      categoryId,
      dueDate: dueDate || null,
      dueTime: dueTime || null,
      reminderEnabled: false,
    });

    setTitle('');
    setDueDate('');
    setDueTime('');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="ToDo を追加">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-600">
            タイトル
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="やることを入力..."
            autoFocus
            className="w-full rounded-xl border border-white/40 bg-white/40 px-4 py-2.5 text-sm text-gray-700 placeholder-gray-400 outline-none backdrop-blur-sm transition-colors focus:border-purple-300 focus:ring-2 focus:ring-purple-200"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-600">
            カテゴリ
          </label>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategoryId(cat.id)}
                className={cn(
                  'flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-colors',
                  categoryId === cat.id
                    ? 'text-white shadow-md'
                    : 'border border-white/40 bg-white/20 text-gray-600'
                )}
                style={
                  categoryId === cat.id
                    ? { backgroundColor: cat.color }
                    : undefined
                }
              >
                <span>{cat.icon}</span>
                <span>{cat.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-3">
          <div className="flex-1">
            <label className="mb-1 block text-sm font-medium text-gray-600">
              期日（任意）
            </label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full rounded-xl border border-white/40 bg-white/40 px-4 py-2.5 text-sm text-gray-700 outline-none backdrop-blur-sm transition-colors focus:border-purple-300 focus:ring-2 focus:ring-purple-200"
            />
          </div>
          <div className="flex-1">
            <label className="mb-1 block text-sm font-medium text-gray-600">
              時間（任意）
            </label>
            <input
              type="time"
              value={dueTime}
              onChange={(e) => setDueTime(e.target.value)}
              className="w-full rounded-xl border border-white/40 bg-white/40 px-4 py-2.5 text-sm text-gray-700 outline-none backdrop-blur-sm transition-colors focus:border-purple-300 focus:ring-2 focus:ring-purple-200"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={!title.trim()}
          className="mt-2 w-full rounded-xl bg-gradient-to-r from-pink-400 to-purple-500 py-3 text-sm font-bold text-white shadow-lg transition-all hover:shadow-xl disabled:opacity-50"
        >
          追加する
        </button>
      </form>
    </Modal>
  );
}
