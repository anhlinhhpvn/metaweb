import { useTranslation } from 'react-i18next';
import { Globe, Menu, X, Terminal } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeToggle } from './ThemeToggle';

export function Navbar() {
  const { t, i18n } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const languages = [
    { code: 'vi', label: 'Tiếng Việt' },
    { code: 'cs', label: 'Čeština' },
    { code: 'en', label: 'English' }
  ];

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    setIsLangOpen(false);
  };

  const navLinks = [
    { href: '#services', label: t('nav.services') },
    { href: '#solutions', label: t('nav.solutions') },
    { href: '#platform', label: t('nav.platform') },
    { href: '#contact', label: t('nav.contact') },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b",
      scrolled ? "bg-background/80 backdrop-blur-2xl py-4 border-border-subtle" : "bg-transparent py-6 border-transparent"
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-10">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#" className="group flex items-center gap-3">
              <div className="relative">
                <div className="absolute inset-0 bg-blue-600 rounded-lg blur-md group-hover:blur-lg transition-all" />
                <div className="relative w-10 h-10 bg-black border border-white/20 rounded-lg flex items-center justify-center overflow-hidden">
                  <Terminal className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-transparent" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black tracking-tighter text-foreground leading-none">METAWEB</span>
                <span className="text-[8px] font-mono font-bold tracking-[0.3em] text-blue-500 mt-1 uppercase">Digital_systems</span>
              </div>
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-gray-400 hover:text-foreground transition-all text-xs font-bold uppercase tracking-widest relative group"
              >
                {link.label}
                <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-blue-500 transition-all group-hover:w-full" />
              </a>
            ))}
            
            <div className="h-4 w-px bg-foreground/10" />

            <ThemeToggle />

            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center gap-3 text-gray-400 hover:text-foreground transition-all px-3 py-1.5 rounded-full hover:bg-foreground/5 border border-transparent hover:border-foreground/10"
              >
                <Globe className="w-4 h-4" />
                <span className="text-[10px] font-black uppercase tracking-widest">{i18n.language}</span>
              </button>
              
              <AnimatePresence>
                {isLangOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-4 w-48 glass rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden border-border-subtle"
                  >
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => changeLanguage(lang.code)}
                        className={cn(
                          "w-full text-left px-6 py-4 text-xs tracking-widest uppercase font-bold hover:bg-white/10 transition-colors",
                          i18n.language === lang.code ? "text-blue-500 bg-blue-500/5" : "text-gray-400"
                        )}
                      >
                        {lang.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <a
              href="#contact"
              className="relative px-6 py-3 bg-white text-black text-[10px] font-black uppercase tracking-[0.2em] rounded-full hover:bg-blue-500 hover:text-white transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.1)]"
            >
              {t('hero.cta_primary')}
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-400 hover:text-white p-2 glass rounded-lg"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black/95 backdrop-blur-3xl border-b border-white/10 overflow-hidden"
          >
            <div className="px-6 py-10 space-y-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-2xl font-black text-foreground uppercase tracking-tighter"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-6 flex gap-4 border-t border-border-subtle">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      changeLanguage(lang.code);
                      setIsMenuOpen(false);
                    }}
                    className={cn(
                      "px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all",
                      i18n.language === lang.code ? "bg-blue-500/20 text-blue-500 border-blue-500/30" : "text-gray-500 border-white/5"
                    )}
                  >
                    {lang.code}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

