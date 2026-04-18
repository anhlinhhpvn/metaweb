import { useTranslation } from 'react-i18next';
import { Mail, Phone, MapPin, ArrowRight, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export function Contact() {
  const { t } = useTranslation();

  return (
    <section id="contact" className="py-32 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{t('contact.title')}</h2>
            <p className="text-gray-500 dark:text-gray-400 mb-12 text-lg">{t('contact.subtitle')}</p>

            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-foreground/5 rounded-2xl flex items-center justify-center text-blue-500">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Email</p>
                  <a href={`mailto:${t('contact.info.email')}`} className="text-xl text-foreground hover:text-blue-500 transition-colors">
                    {t('contact.info.email')}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-foreground/5 rounded-2xl flex items-center justify-center text-purple-500 shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Phone & Chat</p>
                  <a href={`tel:${t('contact.info.phone').replace(/\s/g, '')}`} className="text-xl text-foreground hover:text-purple-500 transition-colors block mb-3 font-bold">
                    {t('contact.info.phone')}
                  </a>
                  
                  <div className="flex flex-wrap gap-2">
                    <a 
                      href={`https://wa.me/${t('contact.info.phone').replace(/[+\s]/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-3 py-1.5 bg-[#25D366]/10 text-[#25D366] border border-[#25D366]/20 rounded-lg text-xs font-bold hover:bg-[#25D366]/20 transition-all"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      WhatsApp
                    </a>
                    <a 
                      href={`viber://chat?number=%2B${t('contact.info.phone').replace(/[+\s]/g, '')}`}
                      className="flex items-center gap-2 px-3 py-1.5 bg-[#7360f2]/10 text-[#7360f2] border border-[#7360f2]/20 rounded-lg text-xs font-bold hover:bg-[#7360f2]/20 transition-all"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      Viber
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-foreground/5 border border-border-subtle rounded-3xl p-8"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-2">{t('contact.form.name')}</label>
                  <input 
                    type="text" 
                    className="w-full bg-background border border-border-subtle rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all shadow-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-2">{t('contact.form.phone')}</label>
                  <input 
                    type="tel" 
                    className="w-full bg-background border border-border-subtle rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all shadow-sm"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-2">{t('contact.form.email')}</label>
                <input 
                  type="email" 
                  className="w-full bg-background border border-border-subtle rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all shadow-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-500 mb-2">{t('contact.form.message')}</label>
                <textarea 
                  rows={4}
                  className="w-full bg-background border border-border-subtle rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all resize-none shadow-sm"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-foreground text-background font-bold rounded-xl px-4 py-4 flex items-center justify-center gap-2 hover:opacity-90 transition-all active:scale-[0.98]"
              >
                {t('contact.form.submit')}
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const { t } = useTranslation();
  
  return (
    <footer className="bg-background border-t border-border-subtle py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white text-lg font-black">M</span>
          </div>
          <span className="text-xl font-bold text-foreground tracking-tighter">METAWEB</span>
        </div>
        
        <p className="text-gray-500 text-sm text-center md:text-left">
          {t('footer.brand_statement')}
        </p>

        <p className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} METAWEB. {t('footer.rights')}
        </p>
      </div>
    </footer>
  );
}
