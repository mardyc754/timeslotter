'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useEffect, useMemo, useState } from 'react';

import { Button } from '@/components/shadcn/ui/button';

export function ThemeToggleButton() {
  const { setTheme } = useTheme();

  const themes = useMemo(
    () => [
      // 'system',
      'light',
      'dark'
    ],
    []
  );

  const [currentThemeIndex, setCurrentThemeIndex] = useState(0);

  useEffect(() => {
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme) {
      const index = themes.indexOf(storedTheme);
      if (index !== -1) {
        setCurrentThemeIndex(index);
      }
    }
  }, [themes]);

  const toggleTheme = () => {
    const nextThemeIndex = (currentThemeIndex + 1) % themes.length;
    setCurrentThemeIndex(nextThemeIndex);
    const newTheme = themes[nextThemeIndex] as 'light' | 'dark' | 'system';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
  };

  return (
    <Button variant="outline" size="icon" onClick={toggleTheme}>
      <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
    </Button>
  );
}
