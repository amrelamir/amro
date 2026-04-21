import React from 'react';
import { motion } from 'motion/react';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { Send, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function ContactForm() {
  const { t, lang, isRtl } = useLanguage();
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    whatsapp: '',
    service: 'AI Websites',
    message: ''
  });
  const [status, setStatus] = React.useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      await addDoc(collection(db, 'leads'), {
        ...formData,
        status: 'New',
        created_at: serverTimestamp(),
        updated_at: serverTimestamp(),
      });
      setStatus('success');
      setFormData({ name: '', email: '', whatsapp: '', service: 'AI Websites', message: '' });
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-white/[0.01] border-y border-white/5">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto card-bg p-8 md:p-16 relative z-10 rounded-sm">
          <div className="grid md:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: isRtl ? 30 : -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl mb-8 italic serif">
                {t('contact.title1')} <br />
                <span className="gold-text not-italic font-bold">{t('contact.title2')}</span>
              </h2>
              <p className="text-gray-500 text-sm font-medium mb-10 leading-relaxed max-w-sm">
                {t('contact.subtitle')}
              </p>
              
              <div className="space-y-6">
                <div className="stat-box">
                  <p className="text-[10px] uppercase tracking-widest font-bold text-primary mb-1">{t('contact.assurance')}</p>
                  <p className="text-sm font-bold text-white">{t('contact.support')}</p>
                  <p className="text-[10px] text-gray-500 uppercase font-bold tracking-tighter">{t('contact.supportDesc')}</p>
                </div>
                <div className="stat-box">
                  <p className="text-[10px] uppercase tracking-widest font-bold text-primary mb-1">{t('contact.performance')}</p>
                  <p className="text-sm font-bold text-white">{t('contact.delivery')}</p>
                  <p className="text-[10px] text-gray-500 uppercase font-bold tracking-tighter">{t('contact.deliveryDesc')}</p>
                </div>
              </div>
            </motion.div>

            <motion.div 
               initial={{ opacity: 0, x: isRtl ? -30 : 30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="bg-white/5 p-8 border border-white/10 rounded-sm"
            >
              {status === 'success' ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10"
                >
                  <CheckCircle2 className="w-16 h-16 text-primary mx-auto mb-6" />
                  <h3 className="text-xl mb-4 italic serif">{t('contact.form.success')}</h3>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mb-8">{t('contact.form.successDesc')}</p>
                  <button 
                    onClick={() => setStatus('idle')}
                    className="text-primary text-[10px] uppercase font-bold tracking-widest hover:underline"
                  >
                    {lang === 'en' ? 'Send another message' : 'إرسال رسالة أخرى'}
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6 text-left" style={{ direction: isRtl ? 'rtl' : 'ltr' }}>
                  <div className="grid gap-6">
                    <div>
                      <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-500 mb-2 block">{t('contact.form.identity')}</label>
                      <input 
                        required
                        type="text"
                        value={formData.name}
                        onChange={e => setFormData({...formData, name: e.target.value})}
                        className="w-full bg-black border border-white/10 rounded-sm px-4 py-3 focus:border-primary outline-none transition-all text-sm font-medium"
                        placeholder={lang === 'en' ? 'Your Name' : 'اسمك'}
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-500 mb-2 block">{t('contact.form.whatsapp')}</label>
                      <input 
                        required
                        type="tel"
                        value={formData.whatsapp}
                        onChange={e => setFormData({...formData, whatsapp: e.target.value})}
                        className="w-full bg-black border border-white/10 rounded-sm px-4 py-3 focus:border-primary outline-none transition-all text-sm font-medium"
                        placeholder="+20 ..."
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-500 mb-2 block">{t('contact.form.focus')}</label>
                    <select 
                      value={formData.service}
                      onChange={e => setFormData({...formData, service: e.target.value})}
                      className="w-full bg-black border border-white/10 rounded-sm px-4 py-3 focus:border-primary outline-none transition-all text-sm font-medium text-gray-400"
                    >
                      <option>{lang === 'en' ? 'AI Websites' : 'مواقع بالذكاء الاصطناعي'}</option>
                      <option>{lang === 'en' ? 'Brand & Amazon' : 'العلامة وأمازون'}</option>
                      <option>{lang === 'en' ? 'AI Agency Package' : 'باقة وكالة الذكاء الاصطناعي'}</option>
                      <option>{lang === 'en' ? 'Other' : 'أخرى'}</option>
                    </select>
                  </div>
                  
                  <button 
                    disabled={status === 'submitting'}
                    className="glow-btn w-full py-4 rounded-sm flex items-center justify-center gap-3 disabled:opacity-50"
                  >
                    {status === 'submitting' ? (lang === 'en' ? 'Processing...' : 'جاري الإرسال...') : t('contact.form.cta')}
                    <Send className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
