import React from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export default function Hero() {
  const { t, isRtl } = useLanguage();

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden">
      {/* Particle Background Effect - Extra Density */}
      <div className="absolute inset-0 z-0">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 6 + 2}px`,
              height: `${Math.random() * 6 + 2}px`,
              '--duration': `${Math.random() * 5 + 5}s`,
              '--delay': `${Math.random() * 5}s`,
            } as any}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-8 h-[1px] bg-primary"></div>
            <span className="text-primary uppercase tracking-[0.3em] text-[10px] font-semibold block">
              {t('hero.tagline')}
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl mb-8 leading-[1.1] font-light serif italic">
            {t('hero.title1')}<br />
            <span className="not-italic font-bold text-white">{t('hero.title2')}</span> {isRtl ? '' : 'That'}<br />
            <span className="gold-text not-italic font-bold">{t('hero.title3')}</span>
          </h1>
          <p className="text-accent/70 text-base md:text-lg max-w-lg mx-auto mb-10 font-light leading-relaxed">
            {t('hero.subtitle')}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mb-16">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="glow-btn px-10 py-5 rounded-sm"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              {t('hero.cta')}
            </motion.button>
            <a 
              href="https://wa.me/yournumber" 
              className="text-white/60 hover:text-primary flex items-center gap-3 text-sm font-medium transition-colors"
            >
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              {t('hero.whatsapp')}
            </a>
          </div>
        </motion.div>

        {/* Social Proof Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-12 pt-12 border-t border-white/5 grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12"
        >
          <div className="stat-box text-left">
            <span className="text-2xl font-bold block">20+</span>
            <span className="text-[10px] text-gray-500 uppercase tracking-widest">{t('stats.listings')}</span>
          </div>
          <div className="stat-box text-left">
            <span className="text-2xl font-bold block">5+ Yrs</span>
            <span className="text-[10px] text-gray-500 uppercase tracking-widest">{t('stats.experience')}</span>
          </div>
          <div className="stat-box text-left">
            <span className="text-2xl font-bold block">3+</span>
            <span className="text-[10px] text-gray-500 uppercase tracking-widest">{t('stats.industries')}</span>
          </div>
          <div className="stat-box text-left">
            <span className="text-2xl font-bold block font-serif italic">YT</span>
            <span className="text-[10px] text-gray-500 uppercase tracking-widest">{t('stats.latest')}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
