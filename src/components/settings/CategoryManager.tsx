'use client';

import { useState } from 'react';
import { Category } from '@/types';
import { cn } from '@/lib/utils';
import { Modal } from '@/components/ui/Modal';

const PASTEL_COLORS = [
  '#F9A8D4',
  '#C4B5FD',
  '#86EFAC',
  '#93C5FD',
  '#FDBA74',
  '#FCA5A5',
  '#FDE68A',
  '#A5F3FC',
];

interface CategoryManagerProps {
  categories: Category[];
  onAdd: (category: Omit<Category, 'id' | 'order'>) => void;
  onUpdate: (id: string, updates: Partial<Omit<Category, 'id'>>) => void;
  onDelete: (id: string) => void;
}

interface EditState {
  id: string | null; // null means adding new
  name: string;
  color: string;
  icon: string;
}

export function CategoryManager({
  categories,
  onAdd,
  onUpdate,
  onDelete,
}: CategoryManagerProps) {
  const [editState, setEditState] = useState<EditState | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Category | null>(null);

  const handleStartAdd = () => {
    setEditState({
      id: null,
      name: '',
      color: PASTEL_COLORS[0],
      icon: '',
    });
  };

  const handleStartEdit = (category: Category) => {
    setEditState({
      id: category.id,
      name: category.name,
      color: category.color,
      icon: category.icon,
    });
  };

  const handleSave = () => {
    if (!editState || !editState.name.trim()) return;

    if (editState.id === null) {
      onAdd({
        name: editState.name.trim(),
        color: editState.color,
        icon: editState.icon || '📌',
      });
    } else {
      onUpdate(editState.id, {
        name: editState.name.trim(),
        color: editState.color,
        icon: editState.icon || '📌',
      });
    }
    setEditState(null);
  };

  const handleConfirmDelete = () => {
    if (deleteTarget) {
      onDelete(deleteTarget.id);
      setDeleteTarget(null);
    }
  };

  return (
    <div className="space-y-2">
      {categories.map((category) => (
        <div
          key={category.id}
          className="flex items-center gap-3 rounded-xl bg-white/20 px-3 py-2.5"
        >
          <div
            className="h-4 w-4 shrink-0 rounded-full"
            style={{ backgroundColor: category.color }}
          />
          <span className="text-lg">{category.icon}</span>
          <span className="flex-1 text-sm font-medium text-gray-700">
            {category.name}
          </span>
          <button
            onClick={() => handleStartEdit(category)}
            className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-white/30 hover:text-gray-600"
            aria-label="編集"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
          </button>
          <button
            onClick={() => setDeleteTarget(category)}
            className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-red-100/40 hover:text-red-500"
            aria-label="削除"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      ))}

      <button
        onClick={handleStartAdd}
        className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-white/40 py-2.5 text-sm font-medium text-gray-500 transition-colors hover:border-purple-300 hover:text-purple-600"
      >
        <span className="text-lg">+</span>
        カテゴリーを追加
      </button>

      {/* Edit / Add Modal */}
      <Modal
        isOpen={editState !== null}
        onClose={() => setEditState(null)}
        title={editState?.id ? 'カテゴリーを編集' : 'カテゴリーを追加'}
      >
        {editState && (
          <div className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-600">
                アイコン
              </label>
              <input
                type="text"
                value={editState.icon}
                onChange={(e) =>
                  setEditState({ ...editState, icon: e.target.value })
                }
                placeholder="絵文字を入力"
                className="w-full rounded-xl border border-white/40 bg-white/30 px-3 py-2 text-center text-2xl backdrop-blur-sm focus:border-purple-300 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-600">
                名前
              </label>
              <input
                type="text"
                value={editState.name}
                onChange={(e) =>
                  setEditState({ ...editState, name: e.target.value })
                }
                placeholder="カテゴリー名"
                className="w-full rounded-xl border border-white/40 bg-white/30 px-3 py-2 text-sm backdrop-blur-sm focus:border-purple-300 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-600">
                カラー
              </label>
              <div className="flex flex-wrap gap-2">
                {PASTEL_COLORS.map((color) => (
                  <button
                    key={color}
                    onClick={() => setEditState({ ...editState, color })}
                    className={cn(
                      'h-8 w-8 rounded-full border-2 transition-transform hover:scale-110',
                      editState.color === color
                        ? 'border-gray-600 scale-110'
                        : 'border-transparent'
                    )}
                    style={{ backgroundColor: color }}
                    aria-label={color}
                  />
                ))}
              </div>
            </div>
            <div className="flex gap-2 pt-2">
              <button
                onClick={() => setEditState(null)}
                className="flex-1 rounded-xl border border-white/40 bg-white/20 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:bg-white/40"
              >
                キャンセル
              </button>
              <button
                onClick={handleSave}
                disabled={!editState.name.trim()}
                className="flex-1 rounded-xl bg-gradient-to-r from-pink-400 to-purple-500 py-2.5 text-sm font-bold text-white shadow-md transition-opacity disabled:opacity-40"
              >
                保存
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        title="カテゴリーを削除"
      >
        {deleteTarget && (
          <div className="space-y-4">
            <p className="text-sm text-gray-600">
              「{deleteTarget.icon} {deleteTarget.name}」を削除しますか？
              <br />
              このカテゴリーに属するタスクは影響を受ける可能性があります。
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setDeleteTarget(null)}
                className="flex-1 rounded-xl border border-white/40 bg-white/20 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:bg-white/40"
              >
                キャンセル
              </button>
              <button
                onClick={handleConfirmDelete}
                className="flex-1 rounded-xl bg-red-400 py-2.5 text-sm font-bold text-white shadow-md transition-opacity hover:bg-red-500"
              >
                削除
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
