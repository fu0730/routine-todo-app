'use client';

import { useState } from 'react';
import { Category, DAY_LABELS, RoutineItem } from '@/types';
import { Modal } from '@/components/ui/Modal';
import { cn } from '@/lib/utils';

interface RoutineAddModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (routine: Omit<RoutineItem, 'id' | 'order'>) => void;
  categories: Category[];
}

const DURATION_PRESETS = [15, 30, 45, 60];

export function RoutineAddModal({
  isOpen,
  onClose,
  onAdd,
  categories,
}: RoutineAddModalProps) {
  const [title, setTitle] = useState('');
  const [categoryId, setCategoryId] = useState(categories[0]?.id ?? '');
  const [startTime, setStartTime] = useState('08:00');
  const [durationMinutes, setDurationMinutes] = useState(30);
  const [selectedDays, setSelectedDays] = useState<number[]>([]);

  const toggleDay = (day: number) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const handleSubmit = () => {
    if (!title.trim() || selectedDays.length === 0) return;
    onAdd({
      title: title.trim(),
      categoryId,
      startTime,
      durationMinutes,
      days: selectedDays,
      reminderEnabled: false,
    });
    setTitle('');
    setCategoryId(categories[0]?.id ?? '');
    setStartTime('08:00');
    setDurationMinutes(30);
    setSelectedDays([]);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="ルーティン追加">
      <div className="flex flex-col gap-4">
        {/* Title */}
        <div>
          <label className="mb-1 block text-xs font-semibold text-gray-600">
            タイトル
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="例: 朝のストレッチ"
            className="w-full rounded-xl border border-white/30 bg-white/40 px-4 py-2.5 text-sm text-gray-800 placeholder-gray-400 outline-none backdrop-blur-sm focus:border-purple-300 focus:ring-2 focus:ring-purple-200"
          />
        </div>

        {/* Category */}
        <div>
          <label className="mb-1 block text-xs font-semibold text-gray-600">
            カテゴリ
          </label>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCategoryId(cat.id)}
                className={cn(
                  'flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium transition-all',
                  categoryId === cat.id
                    ? 'shadow-sm'
                    : 'bg-white/30 text-gray-600'
                )}
                style={
                  categoryId === cat.id
                    ? { backgroundColor: cat.color + '60', color: '#374151' }
                    : undefined
                }
              >
                <span>{cat.icon}</span>
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Start Time */}
        <div>
          <label className="mb-1 block text-xs font-semibold text-gray-600">
            開始時刻
          </label>
          <input
            type="time"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            className="w-full rounded-xl border border-white/30 bg-white/40 px-4 py-2.5 text-sm text-gray-800 outline-none backdrop-blur-sm focus:border-purple-300 focus:ring-2 focus:ring-purple-200"
          />
        </div>

        {/* Duration */}
        <div>
          <label className="mb-1 block text-xs font-semibold text-gray-600">
            所要時間（分）
          </label>
          <div className="flex items-center gap-2">
            {DURATION_PRESETS.map((preset) => (
              <button
                key={preset}
                onClick={() => setDurationMinutes(preset)}
                className={cn(
                  'rounded-full px-3 py-1.5 text-xs font-medium transition-all',
                  durationMinutes === preset
                    ? 'bg-gradient-to-br from-pink-400 to-purple-500 text-white shadow-sm'
                    : 'bg-white/30 text-gray-600'
                )}
              >
                {preset}分
              </button>
            ))}
          </div>
          <input
            type="number"
            min={5}
            max={480}
            value={durationMinutes}
            onChange={(e) => setDurationMinutes(Number(e.target.value))}
            className="mt-2 w-full rounded-xl border border-white/30 bg-white/40 px-4 py-2.5 text-sm text-gray-800 outline-none backdrop-blur-sm focus:border-purple-300 focus:ring-2 focus:ring-purple-200"
          />
        </div>

        {/* Day Selector (multi-select) */}
        <div>
          <label className="mb-1 block text-xs font-semibold text-gray-600">
            曜日
          </label>
          <div className="flex justify-between gap-2">
            {[0, 1, 2, 3, 4, 5, 6].map((day) => (
              <button
                key={day}
                onClick={() => toggleDay(day)}
                className={cn(
                  'flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold transition-all',
                  selectedDays.includes(day)
                    ? 'bg-gradient-to-br from-pink-400 to-purple-500 text-white shadow-sm'
                    : 'border border-white/30 bg-white/30 text-gray-600'
                )}
              >
                {DAY_LABELS[day]}
              </button>
            ))}
          </div>
        </div>

        {/* Submit */}
        <button
          onClick={handleSubmit}
          disabled={!title.trim() || selectedDays.length === 0}
          className={cn(
            'mt-2 w-full rounded-xl py-3 text-sm font-bold text-white shadow-md transition-all',
            title.trim() && selectedDays.length > 0
              ? 'bg-gradient-to-r from-pink-400 to-purple-500 active:scale-[0.98]'
              : 'bg-gray-300 text-gray-500'
          )}
        >
          追加する
        </button>
      </div>
    </Modal>
  );
}
