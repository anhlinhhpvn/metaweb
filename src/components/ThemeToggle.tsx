import { Sun, Moon, Monitor } from 'lucide-react';
import { useTheme } from '../lib/ThemeContext';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const options = [
    { value: 'light', icon: <Sun className="w-4 h-4" />, label: 'Light' },
    { value: 'dark', icon: <Moon className="w-4 h-4" />, label: 'Dark' },
    { value: 'system', icon: <Monitor className="w-4 h-4" />, label: 'System' },
  ] as const;

  const currentOption = options.find(opt => opt.value === theme) || options[2];

  return (
    <div className="relative">
      <button
        className="flex items-center gap-3 text-gray-400 hover:text-foreground transition-all px-3 py-1.5 rounded-full hover:bg-foreground/5 border border-transparent hover:border-foreground/10"
        onClick={() => setIsOpen(!isOpen)}
      >
        {currentOption.icon}
        <span className="text-[10px] font-black uppercase tracking-widest hidden lg:inline">{theme}</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute right-0 mt-4 w-40 glass rounded-2xl shadow-xl overflow-hidden border-border-subtle z-20"
            >
              {options.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => {
                    setTheme(opt.value);
                    setIsOpen(false);
                  }}
                  className={cn(
                    "w-full text-left px-4 py-3 text-[10px] tracking-widest uppercase font-bold flex items-center gap-3 hover:bg-foreground/10 transition-colors",
                    theme === opt.value ? "text-brand-blue bg-brand-blue/5" : "text-gray-400"
                  )}
                >
                  {opt.icon}
                  {opt.label}
                </button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
