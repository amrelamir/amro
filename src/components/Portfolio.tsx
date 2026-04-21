import React from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Globe, ShoppingBag, Ship } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Portfolio() {
  const { t, lang } = useLanguage();

  const projects = [
    {
      title: "YallaTrip",
      tag: lang === 'en' ? "Tourism Broker" : "وسيط سياحي",
      desc: lang === 'en' ? "Luxury booking platform targeting European tourists." : "منصة حجز فاخرة تستهدف السياح الأوروبيين.",
      result: lang === 'en' ? "Professional presence with AI content + SEO." : "حضور احترافي مع محتوى ذكاء اصطناعي وسيو.",
      icon: Globe,
      link: "https://yallatrip.net"
    },
    {
      title: lang === 'en' ? "Bird Food Brand" : "براند طعام طيور",
      tag: lang === 'en' ? "Amazon Brand" : "براند أمازون",
      desc: lang === 'en' ? "Packaging and 20+ optimized listings." : "تغليف وأكثر من 20 قائمة منتجات محسنة.",
      result: lang === 'en' ? "Dominating Amazon listings with real reviews." : "تصدر قوائم أمازون بتقييمات حقيقية.",
      icon: ShoppingBag,
      link: "#"
    },
    {
      title: lang === 'en' ? "Tourism Platform" : "منصة سياحية",
      tag: lang === 'en' ? "Tourism Tech" : "تقنية سياحية",
      desc: lang === 'en' ? "Custom booking engine for niche tourism sectors." : "محرك حجز مخصص لقطاعات سياحية محددة.",
      result: lang === 'en' ? "Solved visibility issues for hidden gems." : "حل مشاكل الظهور للمعالم المخفية.",
      icon: Ship,
      link: "#"
    }
  ];

  return (
    <section id="portfolio" className="py-24 bg-white/5 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 text-left rtl:text-right">
          <div>
            <h2 className="text-5xl mb-4 italic serif">{t('portfolio.title')}</h2>
            <p className="text-gray-500 max-w-lg text-sm font-medium">
              {t('portfolio.subtitle')}
            </p>
          </div>
          <button className="gold-text font-bold uppercase tracking-[0.2em] text-[10px] flex items-center gap-2">
            {t('portfolio.viewAll')} <ExternalLink className="w-4 h-4 text-primary" />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((proj, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="card-bg overflow-hidden group interactive-card rounded-sm border-white/5"
            >
              <div className="h-48 bg-primary/5 flex items-center justify-center relative overflow-hidden border-b border-white/5">
                <proj.icon className="w-20 h-20 text-primary/10 absolute -right-4 -bottom-4 group-hover:scale-110 transition-transform duration-500" />
                <proj.icon className="w-16 h-16 text-primary" />
              </div>
              <div className="p-8">
                <span className="text-[10px] uppercase tracking-[0.2em] text-primary font-bold mb-2 block">
                  {proj.tag}
                </span>
                <h3 className="text-xl mb-4 font-bold">{proj.title}</h3>
                <div className="space-y-4 mb-6">
                  <div>
                    <p className="text-[9px] text-gray-500 uppercase tracking-widest font-black mb-1">{lang === 'en' ? 'Challenge' : 'التحدي'}</p>
                    <p className="text-sm text-gray-400 font-medium">{proj.desc}</p>
                  </div>
                  <div>
                    <p className="text-[9px] text-gray-500 uppercase tracking-widest font-black mb-1">{lang === 'en' ? 'Impact' : 'الأثر'}</p>
                    <p className="text-sm text-primary font-bold">{proj.result}</p>
                  </div>
                </div>
                <a 
                  href={proj.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold hover:text-primary transition-colors"
                >
                  {t('portfolio.visit')} <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </motion.div>
          ))}
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="card-bg border-dashed border-white/20 p-8 flex flex-col items-center justify-center text-center group interactive-card rounded-sm"
          >
            <div className="w-16 h-16 rounded-full border border-dashed border-white/30 flex items-center justify-center mb-6 text-gray-500 group-hover:text-primary group-hover:border-primary transition-colors">
              <span className="text-3xl font-light">+</span>
            </div>
            <h3 className="text-xl mb-2 italic serif">{t('portfolio.next')}</h3>
            <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">
              {t('portfolio.nextDesc')}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
