import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { 
  Utensils, 
  Scissors, 
  Code2, 
  Calendar, 
  QrCode, 
  LayoutDashboard, 
  Key, 
  ShieldCheck, 
  Cpu, 
  Zap, 
  Database, 
  TrendingUp, 
  Bot, 
  MonitorDot,
  X,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { cn } from '../lib/utils';
import { RestaurantDemo } from './demo/RestaurantDemo';
import { SalonDemo } from './demo/SalonDemo';
import { EnterpriseDemo } from './demo/EnterpriseDemo';
import { BarbershopDemo } from './demo/BarbershopDemo';

export function Solutions() {
  const { t } = useTranslation();
  const [activeDemo, setActiveDemo] = useState<string | null>(null);

  const targetAudiences = [
    {
      id: 'gastro',
      icon: <Utensils className="w-6 h-6 text-orange-400" />,
      title: t('who_it_is_for.gastro.title'),
      desc: t('who_it_is_for.gastro.desc'),
      image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=1200",
      demo: <RestaurantDemo />
    },
    {
      id: 'beauty',
      icon: <Scissors className="w-6 h-6 text-pink-400" />,
      title: t('who_it_is_for.beauty.title'),
      desc: t('who_it_is_for.beauty.desc'),
      image: "https://images.unsplash.com/photo-1522337360788-8b13df772650?auto=format&fit=crop&q=80&w=1200",
      demo: <SalonDemo />
    },
    {
      id: 'barber',
      icon: <Scissors className="w-6 h-6 text-orange-600" />,
      title: t('who_it_is_for.barber.title'),
      desc: t('who_it_is_for.barber.desc'),
      image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=1200",
      demo: <BarbershopDemo />
    },
    {
      id: 'custom',
      icon: <Code2 className="w-6 h-6 text-blue-400" />,
      title: t('who_it_is_for.custom.title'),
      desc: t('who_it_is_for.custom.desc'),
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200",
      demo: <EnterpriseDemo />
    }
  ];

  const features = [
    {
      id: 'reservation',
      icon: <Calendar className="w-8 h-8" />,
      title: t('features.items.reservation.title'),
      desc: t('features.items.reservation.desc'),
      className: "md:col-span-1 md:row-span-1",
      bg: "bg-blue-500/5"
    },
    {
      id: 'qr_ordering',
      icon: <QrCode className="w-8 h-8" />,
      title: t('features.items.qr_ordering.title'),
      desc: t('features.items.qr_ordering.desc'),
      className: "md:col-span-1 md:row-span-1",
      bg: "bg-purple-500/5"
    },
    {
      id: 'automation',
      icon: <Bot className="w-8 h-8" />,
      title: t('features.items.automation.title'),
      desc: t('features.items.automation.desc'),
      className: "md:col-span-1 md:row-span-1",
      bg: "bg-emerald-500/5"
    },
    {
      id: 'management',
      icon: <MonitorDot className="w-8 h-8" />,
      title: t('features.items.management.title'),
      desc: t('features.items.management.desc'),
      className: "md:col-span-2 md:row-span-1",
      bg: "bg-orange-500/5"
    },
    {
      id: 'scalable',
      icon: <Key className="w-8 h-8" />,
      title: t('features.items.scalable.title'),
      desc: t('features.items.scalable.desc'),
      className: "md:col-span-1 md:row-span-1",
      bg: "bg-green-500/5"
    }
  ];

  const highlights = [
    { icon: <ShieldCheck className="w-5 h-5" />, text: "Bảo mật đa lớp" },
    { icon: <Cpu className="w-5 h-5" />, text: "Xử lý thời gian thực" },
    { icon: <Zap className="w-5 h-5" />, text: "Hiệu năng tối ưu" },
    { icon: <TrendingUp className="w-5 h-5" />, text: "Tăng trưởng thương hiệu" },
  ];

  return (
    <section id="solutions" className="py-32 bg-background relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-20">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-black text-foreground mb-6 uppercase tracking-tight">
              {t('who_it_is_for.title')}
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-lg font-light">{t('who_it_is_for.subtitle')}</p>
          </div>
          <div className="flex gap-4 mb-4 hidden md:flex">
            {highlights.map((h, i) => (
              <div key={i} className="flex items-center gap-2 px-3 py-1 glass border border-border-subtle rounded-full text-[10px] font-mono font-bold text-gray-500 uppercase tracking-widest">
                {h.icon}
                {h.text}
              </div>
            ))}
          </div>
        </div>
        
        {/* Audience Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
          {targetAudiences.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative h-[550px] rounded-[2.5rem] overflow-hidden border border-border-subtle shadow-2xl bg-[#050505]"
            >
              {/* Live Preview Container */}
              <div className="absolute inset-0 opacity-40 group-hover:opacity-100 transition-all duration-700 overflow-hidden pointer-events-none group-hover:pointer-events-auto">
                 <div className="absolute inset-0 scale-[0.5] origin-top-left w-[200%] h-[200%] transform transition-transform duration-700 group-hover:scale-[0.52]">
                    {item.demo}
                 </div>
              </div>

              {/* Interaction Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none" />
              
              <div className="absolute inset-0 p-10 flex flex-col justify-end text-white pointer-events-none group-hover:pointer-events-auto">
                <div className="mb-6 w-14 h-14 glass rounded-2xl flex items-center justify-center shadow-lg border-white/10 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-3xl font-black mb-3 italic tracking-tight uppercase leading-none">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed font-light text-sm max-w-xs">{item.desc}</p>
                
                <button 
                  onClick={() => setActiveDemo(item.id)}
                  className="mt-8 px-8 py-4 glass rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-3 hover:bg-white/20 transition-all w-fit group/btn shadow-[0_10px_30px_rgba(0,0,0,0.5)] border-white/10 pointer-events-auto"
                >
                  {t('hero.cta_secondary')}
                  <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform text-blue-500" />
                </button>

                <div className="mt-8 h-1 w-0 bg-blue-600 transition-all duration-700 group-hover:w-full rounded-full" />
              </div>

              {/* "Live" Badge */}
              <div className="absolute top-6 left-6 glass px-3 py-1.5 rounded-full flex items-center gap-2 border-white/5 shadow-xl">
                 <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(59,130,246,1)]" />
                 <span className="text-[8px] font-mono font-black text-white/60 tracking-widest uppercase">Live_Instance</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Live Demo Modal Overlay */}
        <AnimatePresence>
          {activeDemo && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-10 pointer-events-auto"
            >
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="absolute inset-0 bg-black/80 backdrop-blur-xl"
                onClick={() => setActiveDemo(null)}
              />
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative w-full max-w-6xl h-full max-h-[90vh] glass-dark rounded-[2.5rem] overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.8)] flex flex-col border border-white/10"
              >
                {/* Modal Header */}
                <div className="px-8 py-4 border-b border-white/5 flex items-center justify-between bg-black/40">
                   <div className="flex items-center gap-4">
                      {targetAudiences.find(a => a.id === activeDemo)?.icon}
                      <div>
                        <h4 className="text-sm font-black uppercase text-white tracking-widest italic leading-none">
                          {targetAudiences.find(a => a.id === activeDemo)?.title}
                        </h4>
                        <p className="text-[9px] font-mono text-blue-500 uppercase mt-1 tracking-tighter">Live Business Instance / v2.0-stable</p>
                      </div>
                   </div>
                   <button 
                    onClick={() => setActiveDemo(null)}
                    className="p-3 hover:bg-white/10 rounded-full transition-colors group"
                   >
                     <X className="w-5 h-5 text-gray-500 group-hover:text-white transition-colors" />
                   </button>
                </div>

                {/* Demo Content Container */}
                <div className="flex-1 overflow-hidden relative bg-[#050505]">
                   {targetAudiences.find(a => a.id === activeDemo)?.demo}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bento Grid Features */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 uppercase tracking-tighter">{t('features.title')}</h2>
          <div className="h-px w-24 bg-blue-600 mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
          {features.map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={cn(
                "group relative border border-border-subtle rounded-[2.5rem] p-10 overflow-hidden flex flex-col justify-between transition-all hover:border-foreground/20",
                feature.bg,
                feature.className
              )}
            >
              <div className="absolute -right-10 -top-10 opacity-5 group-hover:opacity-10 transition-opacity rotate-12 text-foreground">
                {feature.icon}
              </div>
              
              <div className="w-16 h-16 glass rounded-2xl flex items-center justify-center text-foreground group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 font-light max-w-sm">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

