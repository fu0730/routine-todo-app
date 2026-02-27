'use client';

import { useState } from 'react';
import { useTodos } from '@/hooks/useTodos';
import { useCategories } from '@/hooks/useCategories';
import { CategoryFilter } from '@/components/settings/CategoryFilter';
import { TodoItem } from '@/components/todo/TodoItem';
import { TodoAddModal } from '@/components/todo/TodoAddModal';
import { GlassCard } from '@/components/ui/GlassCard';
import { FloatingButton } from '@/components/ui/FloatingButton';

export default function TodoPage() {
  const { todos, addTodo, toggleTodo, deleteTodo } = useTodos();
  const { categories, getCategoryById } = useCategories();
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredTodos = selectedCategoryId
    ? todos.filter((t) => t.categoryId === selectedCategoryId)
    : todos;

  const incompleteTodos = filteredTodos.filter((t) => !t.completed);
  const completedTodos = filteredTodos.filter((t) => t.completed);

  const today = new Date();
  const dateStr = `${today.getFullYear()}/${today.getMonth() + 1}/${today.getDate()}`;

  return (
    <div className="pb-20">
      <div className="mb-4">
        <h1 className="text-2xl font-bold text-gray-800">ToDo</h1>
        <p className="text-sm text-gray-500">{dateStr}</p>
      </div>

      <div className="mb-4">
        <CategoryFilter
          categories={categories}
          selectedCategoryId={selectedCategoryId}
          onSelect={setSelectedCategoryId}
        />
      </div>

      {filteredTodos.length === 0 ? (
        <GlassCard className="py-12 text-center">
          <p className="text-3xl">📝</p>
          <p className="mt-2 text-sm text-gray-500">
            まだ ToDo がありません
          </p>
          <p className="text-xs text-gray-400">
            ＋ボタンから追加しましょう
          </p>
        </GlassCard>
      ) : (
        <div className="flex flex-col gap-3">
          {incompleteTodos.length > 0 && (
            <GlassCard className="flex flex-col gap-2 p-3">
              {incompleteTodos.map((todo) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  category={getCategoryById(todo.categoryId)}
                  onToggle={toggleTodo}
                  onDelete={deleteTodo}
                />
              ))}
            </GlassCard>
          )}

          {completedTodos.length > 0 && (
            <div>
              <p className="mb-2 text-xs font-medium text-gray-400">
                完了済み ({completedTodos.length})
              </p>
              <GlassCard className="flex flex-col gap-2 p-3 opacity-70">
                {completedTodos.map((todo) => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    category={getCategoryById(todo.categoryId)}
                    onToggle={toggleTodo}
                    onDelete={deleteTodo}
                  />
                ))}
              </GlassCard>
            </div>
          )}
        </div>
      )}

      <FloatingButton onClick={() => setIsModalOpen(true)} />

      <TodoAddModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={addTodo}
        categories={categories}
      />
    </div>
  );
}
