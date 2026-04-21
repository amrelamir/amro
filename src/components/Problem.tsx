import React from 'react';
import { motion } from 'motion/react';
import { AlertCircle, TrendingDown, EyeOff } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Problem() {
  const { t } = useLanguage();

  const problems = [
    {
      icon: EyeOff,
      text: t('problem.item1')
    },
    {
      icon: TrendingDown,
      text: t('problem.item2')
    },
    {
      icon: AlertCircle,
      text: t('problem.item3')
    }
  ];

  return (
    <section className="py-24 bg-white/5 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="mb-16 text-center md:text-left rtl:md:text-right"
          >
            <h2 className="text-4xl md:text-6xl mb-6 italic serif">
              {t('problem.title')} <br />
              <span className="text-primary/70 not-italic font-bold tracking-tight">{t('problem.subtitle')}</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {problems.map((prob, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="card-bg p-8 interactive-card group border-white/5"
              >
                <prob.icon className="w-12 h-12 text-primary mb-6 group-hover:scale-110 transition-transform" />
                <p className="text-lg leading-relaxed text-accent/80 font-medium">
                  {prob.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
