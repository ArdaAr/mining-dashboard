import { Sun, Moon } from 'lucide-react';
import { useDashboardStore } from '../store/useDashboardStore';
import { useEffect } from 'react';

export default function ThemeToggle() {
  const { theme, toggleTheme, initTheme } = useDashboardStore();

  // Apply theme to HTML tag on mount
  useEffect(() => {
    initTheme();
  }, []);

  return (
    <button 
      onClick={toggleTheme} 
      className="btn btn-ghost btn-circle"
      aria-label="Toggle Theme"
    >
      {theme === 'dim' ? (
        <Sun className="text-yellow-400" size={20} />
      ) : (
        <Moon className="text-slate-700" size={20} />
      )}
    </button>
  );
}