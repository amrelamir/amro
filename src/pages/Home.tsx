import React from 'react';
import Hero from '../components/Hero';
import Problem from '../components/Problem';
import Services from '../components/Services';
import Portfolio from '../components/Portfolio';
import ContactForm from '../components/ContactForm';
import BackgroundEffects from '../components/BackgroundEffects';
import { useLanguage } from '../context/LanguageContext';
import { motion, useScroll, useSpring } from 'motion/react';
import { Globe, MessageCircle } from 'lucide-react';

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const { lang, setLang, t, isRtl } = useLanguage();

  return (
    <div className={`min-h-screen bg-bg-dark text-white selection:bg-primary/30 relative overflow-hidden ${isRtl ? 'font-arabic' : 'font-sans'}`}>
      <BackgroundEffects />
      
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-primary z-50 origin-left" style={{ scaleX }} />
      
      {/* Dynamic Nav */}
      <nav className="fixed top-0 w-full z-40 bg-bg-dark/80 backdrop-blur-md border-b border-white/5 py-6">
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          <div className="text-2xl font-bold tracking-tighter">
            AMRO<span className="gold-text">.</span>
          </div>
          <div className="hidden md:flex items-center gap-10 text-[10px] uppercase tracking-widest font-semibold text-gray-400">
            <a href="#services" className="hover:text-primary transition-colors">{t('nav.services')}</a>
            <a href="#portfolio" className="hover:text-primary transition-colors">{t('nav.portfolio')}</a>
            <a href="#how" className="hover:text-primary transition-colors">{t('nav.howItWorks')}</a>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-primary border border-primary/20 px-3 py-1.5 rounded-sm hover:bg-primary/10 transition-colors"
            >
              <Globe className="w-3 h-3" />
              {lang === 'en' ? 'العربية' : 'English'}
            </button>
            <div className="hidden lg:block">
              <span className="pill text-primary border-primary/30">{t('nav.available')}</span>
            </div>
          </div>
        </div>
      </nav>

      <main className="relative z-10">
        <Hero />
        
        <motion.div
           initial={{ opacity: 0, y: 50 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.8 }}
        >
          <Problem />
        </motion.div>
        
        {/* Solution Section */}
        <section className="py-24 border-y border-white/5 relative overflow-hidden">
          <div className="container mx-auto px-6 text-center max-w-4xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center justify-center gap-3 mb-8">
                 <div className="w-12 h-[1px] bg-primary/30"></div>
                 <span className="text-[10px] text-primary uppercase tracking-[0.3em] font-bold">{lang === 'en' ? 'Biography' : 'من أنا'}</span>
                 <div className="w-12 h-[1px] bg-primary/30"></div>
              </div>
              <h2 className="text-3xl md:text-5xl lg:text-6xl mb-10 leading-tight">
                {lang === 'en' ? (
                  <>
                    I integrate <span className="serif italic">real-world experience</span> with <br />
                    <span className="font-bold underline decoration-primary/30 underline-offset-8 transition-all hover:decoration-primary">cutting-edge AI</span> to deliver sales.
                  </>
                ) : (
                  <>
                    أقوم بدمج <span className="serif italic">خبرات العمل الواقعية</span> مع <br />
                    <span className="font-bold underline decoration-primary/30 underline-offset-8 transition-all hover:decoration-primary">الذكاء الاصطناعي المتطور</span> لتحقيق المبيعات.
                  </>
                )}
              </h2>
            </motion.div>
          </div>
        </section>

        <Services />
        <Portfolio />

        {/* How It Works */}
        <section id="how" className="py-24 border-b border-white/5 bg-white/[0.02]">
          <div className="container mx-auto px-6 text-center md:text-left">
            <h2 className="text-4xl text-center mb-20 italic serif">{t('process.title')}</h2>
            <div className="grid md:grid-cols-4 gap-12 relative max-w-5xl mx-auto">
              {[1, 2, 3, 4].map((num) => (
                <motion.div 
                  key={num} 
                  initial={{ opacity: 0, x: isRtl ? 20 : -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: num * 0.1 }}
                  className="stat-box"
                >
                  <span className="text-[10px] text-primary font-bold block mb-4 uppercase tracking-[0.2em]">{t('process.phase')} 0{num}</span>
                  <h3 className="text-lg font-bold mb-3">{t(`process.step${num}.title`)}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed font-medium">{t(`process.step${num}.desc`)}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ/Logistics */}
        <section className="py-24">
          <div className="container mx-auto px-6 max-w-3xl">
            <h2 className="text-4xl text-center mb-16 italic serif">{t('logistics.title')}</h2>
            <div className="space-y-4 text-left md:text-right" style={{ direction: isRtl ? 'rtl' : 'ltr' }}>
              {[
                { q: lang === 'en' ? "Execution Timeline?" : "الجدول الزمني للتمفيذ؟", a: lang === 'en' ? "5-7 business days for standard projects." : "5-7 أيام عمل للمشاريع القياسية." },
                { q: lang === 'en' ? "Technical Prerequisites?" : "المتطلبات التقنية؟", a: lang === 'en' ? "None. I deliver turn-key sales assets." : "لا يوجد. أقوم بتسليم أصول مبيعات جاهزة." },
                { q: lang === 'en' ? "Ongoing Maintenance?" : "الصيانة المستمرة؟", a: lang === 'en' ? "30-day priority support included." : "يتضمن دعم فني ذو أولوية لمدة 30 يوماً." }
              ].map((item, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="card-bg p-6 rounded-sm border-white/5"
                >
                  <h4 className="text-xs uppercase tracking-widest font-bold mb-2 flex items-center gap-3">
                    <div className="w-1 h-1 bg-primary rounded-full"></div>
                    {item.q}
                  </h4>
                  <p className="text-xs text-gray-400 font-medium pl-4 pr-4">{item.a}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <ContactForm />
      </main>

      <footer className="py-10 border-t border-white/5 relative z-10 bg-bg-dark">
        <div className="container mx-auto px-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-[10px] text-gray-500 tracking-[0.2em] uppercase font-bold text-center md:text-left">
            {t('footer.copy')}
          </div>
          <div className="flex flex-wrap justify-center gap-8 text-[10px] text-gray-500 uppercase tracking-widest font-bold">
            <span className="flex items-center gap-2">
              <span className="w-1 h-1 bg-primary rounded-full"></span> {t('footer.wp')}
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1 h-1 bg-primary rounded-full"></span> {t('footer.amazon')}
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1 h-1 bg-primary rounded-full"></span> {t('footer.ai')}
            </span>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <motion.a 
        href="https://wa.me/yournumber"
        initial={{ scale: 0, rotate: -45 }}
        animate={{ scale: 1, rotate: 0 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 w-16 h-16 bg-primary text-black rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.4)] hover:shadow-[0_0_25px_rgba(212,175,55,0.6)] transition-all z-50 group"
      >
        <MessageCircle className="w-8 h-8 group-hover:scale-110 transition-transform" />
      </motion.a>
    </div>
  );
}
