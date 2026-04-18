import { useTranslation } from 'react-i18next';
import { ArrowRight, ChevronRight, Binary, Maximize2, Minimize2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { RestaurantDemo } from './demo/RestaurantDemo';

export function Hero() {
  const { t } = useTranslation();
  const [isDemoExpanded, setIsDemoExpanded] = useState(false);

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-12 overflow-hidden bg-background">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-grid opacity-20 dark:opacity-20 opacity-10" />
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[160px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600/10 rounded-full blur-[160px]" />
        
        {/* Animated Particles/Stars style */}
        <div className="absolute inset-0 opacity-30">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-foreground rounded-full"
              initial={{ 
                x: Math.random() * 100 + "%", 
                y: Math.random() * 100 + "%", 
                opacity: Math.random() 
              }}
              animate={{ 
                y: [null, "-100%"],
                opacity: [0, 1, 0]
              }}
              transition={{ 
                duration: 5 + Math.random() * 10, 
                repeat: Infinity, 
                ease: "linear",
                delay: Math.random() * 5
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="text-left">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-mono font-bold text-blue-500 mb-8 uppercase tracking-widest"
            >
              <Binary className="w-4 h-4" />
              {t('hero.badge')}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-7xl font-black tracking-tight text-foreground mb-6 leading-[1.05] selection:bg-blue-600"
            >
              {t('hero.title')}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-gray-500 dark:text-gray-400 mb-10 max-w-xl leading-relaxed font-light"
            >
              Hệ thống quản trị và tự động hóa toàn diện. Giảm thiểu nhân sự, tối ưu vận hành và kiểm soát mọi hoạt động từ xa - Giải pháp 5 sao cho nhà hàng và salon.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-4"
            >
              <a
                href="#contact"
                className="w-full sm:w-auto px-8 py-4 bg-foreground text-background rounded-lg font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-all hover:scale-105 active:scale-95 group shadow-xl"
              >
                {t('hero.cta_primary')}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#solutions"
                className="w-full sm:w-auto px-8 py-4 glass text-foreground rounded-lg font-bold flex items-center justify-center gap-2 transition-all hover:scale-105 active:scale-95"
              >
                {t('hero.cta_secondary')}
                <ChevronRight className="w-4 h-4" />
              </a>
            </motion.div>
            
            {/* Trust Badges */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-12 flex items-center gap-8 grayscale opacity-50"
            >
              <div className="font-mono text-[10px] uppercase tracking-tighter text-gray-500 font-bold">Tech Partners</div>
              <div className="flex gap-6">
                <div className="w-8 h-8 bg-current rounded-sm opacity-20" />
                <div className="w-8 h-8 bg-current rounded-sm opacity-20" />
                <div className="w-8 h-8 bg-current rounded-sm opacity-20" />
              </div>
            </motion.div>
          </div>

          {/* Visual Representation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className={`relative hidden lg:block transition-all duration-500 ${isDemoExpanded ? 'fixed inset-4 z-[100] !m-0' : 'relative z-20'}`}
          >
            {/* Geometric Decor - Only show when not expanded */}
            {!isDemoExpanded && (
              <>
                <div className="absolute -top-10 -right-10 w-32 h-32 border-t-2 border-r-2 border-blue-500/20 rounded-tr-3xl" />
                <div className="absolute -bottom-10 -left-10 w-32 h-32 border-b-2 border-l-2 border-purple-500/20 rounded-bl-3xl" />
              </>
            )}
            
            <div className={`relative glass-dark rounded-3xl p-4 shadow-2xl border-white/10 h-full flex flex-col transition-all duration-500 ${isDemoExpanded ? 'bg-black' : ''}`}>
              <div className={`rounded-2xl overflow-hidden relative flex-1 ${isDemoExpanded ? '' : 'aspect-[4/5] sm:aspect-[4/3]'}`}>
                {/* Live Demo Website */}
                <RestaurantDemo />
                
                {/* Demo Control UI Overlay */}
                <div className="absolute top-4 right-4 z-[60]">
                  <button 
                    onClick={() => setIsDemoExpanded(!isDemoExpanded)}
                    className="p-3 glass rounded-xl text-white hover:bg-white/20 transition-all shadow-xl border border-white/10 group active:scale-95"
                    title={isDemoExpanded ? "Minimize" : "Maximize Demo"}
                  >
                    {isDemoExpanded ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5 group-hover:scale-110 transition-transform" />}
                  </button>
                </div>

                {!isDemoExpanded && (
                  <div className="absolute bottom-4 left-4 right-4 p-4 glass rounded-xl border border-white/10 pointer-events-none z-40">
                    <div className="flex items-center justify-between">
                       <span className="text-[10px] font-black tracking-widest text-orange-500 uppercase">Live Preview</span>
                       <div className="flex gap-1">
                          <div className="w-1.5 h-1.5 bg-white/40 rounded-full" />
                          <div className="w-1.5 h-1.5 bg-white/40 rounded-full" />
                          <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse" />
                       </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            {/* Status Pill - Only show when not expanded */}
            {!isDemoExpanded && (
              <>
                <div className="absolute top-1/2 -left-8 glass px-4 py-2 rounded-xl flex items-center gap-3 animate-bounce shadow-2xl z-30">
                  <div className="w-2 h-2 bg-green-500 rounded-full shadow-[0_0_10px_rgba(34,197,94,1)]" />
                  <span className="text-[10px] font-mono font-bold tracking-widest text-white uppercase">Demo_Active</span>
                </div>

                {/* Brand Value Pill */}
                <div className="absolute bottom-10 -right-4 glass px-6 py-4 rounded-2xl border-blue-500/30 flex flex-col gap-1 shadow-[0_20px_40px_rgba(0,0,0,0.5)] z-30">
                  <span className="text-blue-400 font-black text-xl leading-none italic">VIP PLATFORM</span>
                  <span className="text-[9px] font-mono font-bold tracking-widest text-gray-400 uppercase">5-Star_Reputation</span>
                </div>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

