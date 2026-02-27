'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const tabs = [
  { href: '/', label: 'ToDo', icon: '✅' },
  { href: '/routine', label: 'ルーティン', icon: '🔄' },
  { href: '/settings', label: '設定', icon: '⚙️' },
];

export function TabNavigation() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/20 bg-white/60 backdrop-blur-xl">
      <div className="mx-auto flex max-w-md">
        {tabs.map((tab) => {
          const isActive = pathname === tab.href;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                'flex flex-1 flex-col items-center gap-0.5 py-2 text-xs transition-colors',
                isActive
                  ? 'text-purple-600'
                  : 'text-gray-400 hover:text-gray-600'
              )}
            >
              <span className="text-xl">{tab.icon}</span>
              <span className={cn('font-medium', isActive && 'font-bold')}>
                {tab.label}
              </span>
              {isActive && (
                <div className="absolute bottom-0 h-0.5 w-12 rounded-full bg-gradient-to-r from-pink-400 to-purple-500" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
