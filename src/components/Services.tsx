import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { CheckCircle2, ChevronRight } from 'lucide-react';

export function Services() {
  const { t } = useTranslation();

  const services = [
    {
      id: 'gastro',
      title: t('who_it_is_for.gastro.title'),
      desc: t('who_it_is_for.gastro.desc'),
      features: [
        t('features.items.reservation.title'),
        t('features.items.qr_ordering.title'),
        "POS Integration System",
        "Digital Menu Management"
      ],
      color: "from-blue-600/20 to-transparent",
      borderColor: "border-blue-500/20"
    },
    {
      id: 'beauty',
      title: t('who_it_is_for.beauty.title'),
      desc: t('who_it_is_for.beauty.desc'),
      features: [
        "AI-Powered Booking",
        "Staff Smart Scheduling",
        "Advanced Customer CRM",
        "Dynamic Service Packages"
      ],
      color: "from-purple-600/20 to-transparent",
      borderColor: "border-purple-500/20"
    },
    {
      id: 'custom',
      title: t('who_it_is_for.custom.title'),
      desc: t('who_it_is_for.custom.desc'),
      features: [
        "Scalable API Gateway",
        "Microservices Architecture",
        "Dedicated Data Support",
        "Cloud-Native Infrastructure"
      ],
      color: "from-orange-600/20 to-transparent",
      borderColor: "border-orange-500/20"
    }
  ];

  return (
    <section id="services" className="py-32 bg-background relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.03)_0%,transparent_70%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-24">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-blue-500 font-mono text-[10px] font-bold tracking-[0.4em] uppercase mb-4"
          >
            Capabilities
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-6 uppercase tracking-tighter">
            Hệ sinh thái dịch vụ
          </h2>
          <div className="h-1 w-20 bg-blue-600 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative bg-gradient-to-b ${service.color} border-t ${service.borderColor} p-10 rounded-[2.5rem] group hover:bg-foreground/[0.02] transition-all overflow-hidden`}
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <div className="text-8xl font-black font-mono tracking-tighter text-foreground/5">{service.id[0].toUpperCase()}</div>
              </div>
              
              <div className="relative z-10">
                <h3 className="text-3xl font-black text-foreground mb-6 uppercase tracking-tighter group-hover:text-blue-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-500 dark:text-gray-400 mb-10 text-sm font-light leading-relaxed h-12">
                  {service.desc}
                </p>
                
                <ul className="space-y-5 mb-12">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-4 text-gray-600 dark:text-gray-300 group/item">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full group-hover/item:scale-150 transition-transform" />
                      <span className="text-xs font-bold uppercase tracking-widest">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className="group/btn flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-foreground/50 hover:text-foreground transition-colors">
                  Chi tiết giải pháp
                  <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

