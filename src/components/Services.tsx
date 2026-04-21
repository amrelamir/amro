import React from 'react';
import { motion } from 'motion/react';
import { Globe, Package, Zap } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Services() {
  const { t, lang } = useLanguage();

  const services = [
    {
      title: lang === 'en' ? "AI-Powered Websites" : "مواقع بالذكاء الاصطناعي",
      subtitle: lang === 'en' ? "Websites That Work While You Sleep" : "مواقع تعمل بينما أنت نائم",
      icon: Globe,
      features: lang === 'en' 
        ? ["WordPress/Elementor", "AI Generated Content", "Full SEO Setup", "WhatsApp Integration"]
        : ["ووردبريس/إليمنتور", "محتوى بالذكاء الاصطناعي", "إعداد سيو كامل", "دمج واتساب"],
      target: lang === 'en' ? "Tourism companies, local businesses, brokers" : "شركات السياحة، الأعمال المحلية، الوسطاء",
      price: lang === 'en' ? "Starting from $300" : "تبدأ من 300$",
      cta: lang === 'en' ? "See Examples" : "مشاهدة الأمثلة"
    },
    {
      title: lang === 'en' ? "Brand & Amazon" : "العلامة وأمازون",
      subtitle: lang === 'en' ? "From Idea to Amazon Shelf" : "من الفكرة إلى رفوف أمازون",
      icon: Package,
      features: lang === 'en'
        ? ["Logo & Packaging", "Product Photography", "Listing Optimization", "Brand Name Strategy"]
        : ["شعار وتغليف", "تصوير منتجات", "تحسين القوائم", "استراتيجية تسمية"],
      target: lang === 'en' ? "Product owners, manufacturers, importers" : "أصحاب المنتجات، المصنعين، المستوردين",
      price: lang === 'en' ? "Custom Quote" : "تسعير مخصص",
      cta: lang === 'en' ? "Tell Me About Your Product" : "أخبرني عن منتجك"
    },
    {
      title: lang === 'en' ? "AI Agency Package" : "باقة وكالة الذكاء الاصطناعي",
      subtitle: lang === 'en' ? "The Full Digital Empire" : "الإمبراطورية الرقمية الكاملة",
      icon: Zap,
      features: lang === 'en'
        ? ["Website + Content", "Social Media Automation", "AI Chatbot Integration", "Full Management"]
        : ["موقع + محتوى", "أتمتة وسائل التواصل", "دمج شات بوت", "إدارة كاملة"],
      target: lang === 'en' ? "Growing businesses that want everything done" : "الشركات المتنامية التي تريد كل شيء جاهزاً",
      price: lang === 'en' ? "Starting from $800" : "تبدأ من 800$",
      cta: lang === 'en' ? "Book Strategy Call" : "احجز مكالمة استراتيجية"
    }
  ];

  return (
    <section id="services" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl mb-6 italic serif">{t('services.title')}</h2>
          <p className="text-accent/60 max-w-xl mx-auto">
            {t('services.subtitle')}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-10">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card-bg p-10 rounded-lg flex flex-col interactive-card border-white/5"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="text-primary text-xs font-bold uppercase tracking-widest">
                  0{i + 1}. {service.title.split(' ')[0]}
                </div>
                <div className="text-[10px] text-gray-500 uppercase tracking-widest">
                  {service.price}
                </div>
              </div>
              
              <h3 className="text-2xl mb-2 font-display">{service.title}</h3>
              <p className="text-sm text-gray-400 mb-8 leading-relaxed">
                {service.subtitle}. {service.features[0]} {lang === 'en' ? 'included' : 'متضمنة'}.
              </p>
              
              <div className="flex flex-wrap gap-2 mb-8">
                {service.features.map((feat, j) => (
                  <span key={j} className="bg-white/5 text-[10px] px-2 py-1 rounded uppercase tracking-tighter text-gray-300">
                    {feat}
                  </span>
                ))}
              </div>

              <div className="pt-6 border-t border-white/5 mt-auto">
                <p className="text-[10px] uppercase text-gray-500 tracking-widest mb-4">{lang === 'en' ? 'Target:' : 'الفئة:'} {service.target}</p>
                <button className="w-full py-3 border border-primary/30 rounded-sm text-[10px] uppercase tracking-[0.2em] font-bold text-primary hover:bg-primary hover:text-black transition-all">
                  {service.cta}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
