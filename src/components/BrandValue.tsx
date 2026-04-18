import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Award, Zap, BarChart3, TrendingUp, Smartphone, Users } from 'lucide-react';

export function BrandValue() {
  const { t } = useTranslation();

  const cards = [
    {
      icon: <Award className="w-8 h-8" />,
      title: t('brand_value.items.reputation.title'),
      desc: t('brand_value.items.reputation.desc'),
      gradient: "from-blue-500/20 to-transparent",
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: t('brand_value.items.remote_control.title'),
      desc: t('brand_value.items.remote_control.desc'),
      gradient: "from-purple-500/20 to-transparent",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: t('brand_value.items.labor_saving.title'),
      desc: t('brand_value.items.labor_saving.desc'),
      gradient: "from-emerald-500/20 to-transparent",
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: t('brand_value.items.advertising.title'),
      desc: t('brand_value.items.advertising.desc'),
      gradient: "from-orange-500/20 to-transparent",
    }
  ];

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="sticky top-32"
            >
              <div className="text-blue-500 font-mono text-[10px] font-black uppercase tracking-[0.4em] mb-4">Value Proposition</div>
              <h2 className="text-4xl font-black text-foreground uppercase tracking-tighter leading-none mb-6">
                {t('brand_value.title')}
              </h2>
              <p className="text-gray-500 dark:text-gray-400 text-lg font-light leading-relaxed">
                {t('brand_value.subtitle')}
              </p>
            </motion.div>
          </div>

          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            {cards.map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`bg-gradient-to-br ${card.gradient} border border-border-subtle p-8 rounded-[2rem] hover:border-foreground/20 transition-all group`}
              >
                <div className="text-blue-500 mb-6 group-hover:scale-110 transition-transform origin-left">
                  {card.icon}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-4 uppercase tracking-tight">
                  {card.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm font-light leading-relaxed">
                  {card.desc}
                </p>
              </motion.div>
            ))}
            
            {/* Special Callout for All-in-one */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="md:col-span-2 bg-emerald-600/10 border border-emerald-500/20 p-8 rounded-[2rem] flex flex-col md:flex-row items-center gap-8"
            >
              <div className="w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center shrink-0">
                <BarChart3 className="w-8 h-8 text-white" />
              </div>
              <div>
                <h4 className="text-foreground font-bold text-lg mb-2">Tối ưu hóa vận hành & Giảm chi phí nhân sự</h4>
                <p className="text-emerald-600 dark:text-emerald-300/80 text-sm leading-relaxed">
                  Hệ thống tự động hóa hoàn toàn từ khâu gọi món đến thanh toán, giúp bạn giảm tới 40% chi phí nhân viên phục vụ. Quản lý, phân quyền và kiểm soát mọi thông số kinh doanh từ xa, dù bạn đang ở bất cứ đâu trên thế giới.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
