'use client';

import { cn } from '@/lib/utils';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export function GlassCard({ children, className, onClick }: GlassCardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'rounded-2xl border border-white/20 bg-white/30 p-4 shadow-lg backdrop-blur-md',
        onClick && 'cursor-pointer transition-transform active:scale-[0.98]',
        className
      )}
    >
      {children}
    </div>
  );
}
