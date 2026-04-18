import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Server, Shield, Zap, Blocks, Globe, Code, Lock, Smartphone, Database } from 'lucide-react';

export function Platform() {
  const { t } = useTranslation();

  const points = t('vision.points', { returnObjects: true }) as string[];
  const icons = [<Blocks />, <Server />, <Shield />, <Zap />];

  const stats = [
    { label: "Uptime", value: "99.9%" },
    { label: "Vận hành", value: "-40% Staff" },
    { label: "Bảo mật", value: "RBAC" },
    { label: "Scale", value: "Auto" },
  ];

  return (
    <section id="platform" className="py-32 bg-background relative overflow-hidden border-y border-border-subtle">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-30" />
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-30" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 text-blue-500 mb-6 uppercase tracking-[0.3em] font-mono text-xs font-bold">
              <Code className="w-4 h-4" />
              Technology Stack
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-foreground mb-6 uppercase tracking-tight leading-none">
              {t('vision.title')}
            </h2>
            <p className="text-blue-500 font-mono text-sm mb-8 tracking-tighter uppercase">{t('vision.subtitle')}</p>
            <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-10 text-lg font-light">
              {t('vision.desc')}
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {points.map((point, index) => (
                <div key={index} className="flex items-center gap-4 bg-foreground/5 border border-border-subtle p-5 rounded-2xl hover:bg-foreground/10 transition-all group">
                  <div className="text-blue-500 w-10 h-10 flex-shrink-0 flex items-center justify-center bg-blue-500/10 rounded-xl group-hover:scale-110 transition-transform">
                    {icons[index]}
                  </div>
                  <span className="text-gray-600 dark:text-gray-300 font-medium text-sm">{point}</span>
                </div>
              ))}
            </div>

            <div className="mt-12 flex gap-12 border-t border-border-subtle pt-12">
              {stats.map((s, i) => (
                <div key={i}>
                  <div className="text-2xl font-black text-foreground mb-1 font-mono tracking-tighter">{s.value}</div>
                  <div className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Futuristic Visual Map */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-blue-600/10 blur-[120px] rounded-full" />
            
            <div className="relative glass-dark rounded-[3rem] p-12 border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
              {/* Central Core */}
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl flex items-center justify-center shadow-[0_0_40px_rgba(59,130,246,0.5)] mb-12 animate-pulse">
                  <Globe className="w-12 h-12 text-white" />
                </div>
                
                {/* Orbital System */}
                <div className="grid grid-cols-2 gap-8 w-full">
                  <div className="glass p-6 rounded-2xl flex flex-col items-center gap-3 hover:translate-y-[-5px] transition-transform">
                    <Lock className="w-6 h-6 text-purple-400" />
                    <span className="text-[10px] font-mono font-bold tracking-widest text-gray-400 uppercase">Security</span>
                  </div>
                  <div className="glass p-6 rounded-2xl flex flex-col items-center gap-3 hover:translate-y-[-5px] transition-transform">
                    <Smartphone className="w-6 h-6 text-orange-400" />
                    <span className="text-[10px] font-mono font-bold tracking-widest text-gray-400 uppercase">Mobile</span>
                  </div>
                  <div className="glass p-6 rounded-2xl flex flex-col items-center gap-3 hover:translate-y-[-5px] transition-transform">
                    <Database className="w-6 h-6 text-green-400" />
                    <span className="text-[10px] font-mono font-bold tracking-widest text-gray-400 uppercase">Database</span>
                  </div>
                  <div className="glass p-6 rounded-2xl flex flex-col items-center gap-3 hover:translate-y-[-5px] transition-transform">
                    <Zap className="w-6 h-6 text-yellow-400" />
                    <span className="text-[10px] font-mono font-bold tracking-widest text-gray-400 uppercase">Realtime</span>
                  </div>
                </div>
                
                {/* Connecting Lines (Decorative) */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-white/5 rounded-full animate-spin-slow pointer-events-none" />
              </div>
            </div>
            
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 glass px-6 py-3 rounded-full flex items-center gap-3 border-blue-500/20">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-ping" />
              <span className="text-xs font-mono font-bold tracking-tighter text-blue-500 dark:text-blue-400">CONNECTIVITY_OPTIMIZED</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

