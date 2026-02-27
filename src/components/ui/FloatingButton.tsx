'use client';

import { cn } from '@/lib/utils';

interface FloatingButtonProps {
  onClick: () => void;
  className?: string;
  label?: string;
}

export function FloatingButton({
  onClick,
  className,
  label = '追加',
}: FloatingButtonProps) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className={cn(
        'fixed bottom-24 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-pink-400 to-purple-500 text-2xl text-white shadow-lg transition-transform hover:scale-105 active:scale-95',
        className
      )}
    >
      ＋
    </button>
  );
}
