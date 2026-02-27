'use client';

import { useState, useEffect, useCallback } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { Modal } from '@/components/ui/Modal';
import { CategoryManager } from '@/components/settings/CategoryManager';
import { useCategories } from '@/hooks/useCategories';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { STORAGE_KEYS } from '@/lib/storage';

export default function SettingsPage() {
  const {
    categories,
    isLoaded,
    addCategory,
    updateCategory,
    deleteCategory,
  } = useCategories();

  const [notificationEnabled, setNotificationEnabled] = useLocalStorage<boolean>(
    STORAGE_KEYS.NOTIFICATION_ENABLED,
    false
  );

  const [permissionStatus, setPermissionStatus] = useState<string>('default');
  const [showResetModal, setShowResetModal] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      setPermissionStatus(Notification.permission);
    }
  }, []);

  const handleToggleNotification = useCallback(async () => {
    if (notificationEnabled) {
      setNotificationEnabled(false);
      return;
    }

    if (!('Notification' in window)) {
      alert('このブラウザは通知をサポートしていません。');
      return;
    }

    const permission = await Notification.requestPermission();
    setPermissionStatus(permission);

    if (permission === 'granted') {
      setNotificationEnabled(true);
    } else {
      setNotificationEnabled(false);
    }
  }, [notificationEnabled, setNotificationEnabled]);

  const handleResetData = useCallback(() => {
    localStorage.clear();
    setShowResetModal(false);
    window.location.reload();
  }, []);

  const permissionLabel = () => {
    switch (permissionStatus) {
      case 'granted':
        return '許可済み';
      case 'denied':
        return 'ブロック済み';
      default:
        return '未設定';
    }
  };

  if (!isLoaded) return null;

  return (
    <div className="mx-auto max-w-md px-4 pb-20 pt-6">
      <h1 className="mb-6 text-2xl font-bold text-gray-800">設定</h1>

      <div className="space-y-4">
        {/* Category Management */}
        <GlassCard>
          <h2 className="mb-3 text-base font-bold text-gray-700">
            カテゴリー管理
          </h2>
          <CategoryManager
            categories={categories}
            onAdd={addCategory}
            onUpdate={updateCategory}
            onDelete={deleteCategory}
          />
        </GlassCard>

        {/* Notification Settings */}
        <GlassCard>
          <h2 className="mb-3 text-base font-bold text-gray-700">通知設定</h2>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-700">
                Web通知を有効にする
              </p>
              <p className="text-xs text-gray-500">
                権限ステータス: {permissionLabel()}
              </p>
            </div>
            <button
              onClick={handleToggleNotification}
              className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
                notificationEnabled
                  ? 'bg-gradient-to-r from-pink-400 to-purple-500'
                  : 'bg-gray-300'
              }`}
              role="switch"
              aria-checked={notificationEnabled}
            >
              <span
                className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow-md transition-transform ${
                  notificationEnabled ? 'translate-x-5' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>
          {permissionStatus === 'denied' && (
            <p className="mt-2 text-xs text-red-500">
              通知がブラウザでブロックされています。ブラウザの設定から通知を許可してください。
            </p>
          )}
        </GlassCard>

        {/* Data Management */}
        <GlassCard>
          <h2 className="mb-3 text-base font-bold text-gray-700">
            データ管理
          </h2>
          <button
            onClick={() => setShowResetModal(true)}
            className="w-full rounded-xl border border-red-200 bg-red-50/50 py-2.5 text-sm font-medium text-red-500 transition-colors hover:bg-red-100/50"
          >
            すべてのデータをリセット
          </button>
        </GlassCard>

        {/* App Info */}
        <GlassCard>
          <h2 className="mb-3 text-base font-bold text-gray-700">
            アプリ情報
          </h2>
          <div className="space-y-1.5 text-sm text-gray-600">
            <p>
              <span className="font-medium">バージョン:</span> 1.0.0
            </p>
            <p>
              毎日のルーティンとToDoを管理するアプリです。カテゴリーで整理し、通知で忘れずにタスクをこなしましょう。
            </p>
          </div>
        </GlassCard>
      </div>

      {/* Reset Confirmation Modal */}
      <Modal
        isOpen={showResetModal}
        onClose={() => setShowResetModal(false)}
        title="データをリセット"
      >
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            すべてのデータ（ToDo、ルーティン、カテゴリー、設定）が削除されます。この操作は元に戻せません。
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => setShowResetModal(false)}
              className="flex-1 rounded-xl border border-white/40 bg-white/20 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:bg-white/40"
            >
              キャンセル
            </button>
            <button
              onClick={handleResetData}
              className="flex-1 rounded-xl bg-red-400 py-2.5 text-sm font-bold text-white shadow-md transition-opacity hover:bg-red-500"
            >
              リセット
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
