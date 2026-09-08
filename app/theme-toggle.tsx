'use client';
import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
const key = 'notebook-lab-theme';
export default function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const sync = () => {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem(key);
      } catch {}
      const next = saved === 'dark' || (saved !== 'light' && media.matches);
      document.documentElement.dataset.theme = next ? 'dark' : 'light';
      setDark(next);
    };
    sync();
    media.addEventListener('change', sync);
    window.addEventListener('storage', sync);
    return () => {
      media.removeEventListener('change', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);
  function change(next: boolean) {
    setDark(next);
    const theme = next ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(key, theme);
    } catch {}
  }
  return (
    <div className="theme-control">
      <Sun size={16} aria-hidden="true" />
      <Switch
        checked={dark}
        onCheckedChange={change}
        aria-label="Dark theme"
        className="theme-switch"
      />
      <Moon size={16} aria-hidden="true" />
      <span>{dark ? 'Dark' : 'Light'}</span>
    </div>
  );
}
