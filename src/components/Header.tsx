import React from 'react';
import { HeartHandshake, Moon, Sun } from 'lucide-react';
import { useDonationStore } from '@/hooks/useDonationStore';

export function Header() {
  const { isDarkMode, toggleDarkMode } = useDonationStore();

  React.useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border px-6 py-4 flex justify-between items-center transition-colors duration-300">
      <div className="flex items-center gap-4">
        <div className="bg-primary/10 p-2 rounded-xl text-primary">
          <HeartHandshake size={32} strokeWidth={2} />
        </div>
        <div>
          <h1 className="text-xl font-bold text-foreground">Yayasan Peduli Ogut (YPO)</h1>
          <p className="text-sm text-muted-foreground hidden sm:block">Sistem Internal Pendataan Donasi Mr. Ogut</p>
        </div>
      </div>
      <button
        onClick={toggleDarkMode}
        className="p-2 rounded-full hover:bg-muted text-foreground transition-colors"
        aria-label="Toggle Dark Mode"
      >
        {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
      </button>
    </header>
  );
}
