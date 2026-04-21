import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'ar';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
  isRtl: boolean;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    'nav.services': 'Services',
    'nav.portfolio': 'Portfolio',
    'nav.howItWorks': 'Process',
    'nav.available': 'Available for projects',
    'hero.tagline': 'Digital Empire Builder',
    'hero.title1': 'Your Business Deserves a',
    'hero.title2': 'Digital Presence',
    'hero.title3': 'That Actually Sells.',
    'hero.subtitle': 'I build high-converting, AI-powered websites and Amazon brands that work 24/7. From tourism platforms to global product launches.',
    'hero.cta': 'Get Your Free Strategy Call',
    'hero.whatsapp': 'WhatsApp Me Now',
    'stats.listings': 'Amazon Listings',
    'stats.experience': 'Tech Experience',
    'stats.industries': 'Industries Served',
    'stats.latest': 'Latest: YallaTrip',
    'problem.title': 'Most Businesses Are Invisible Online.',
    'problem.subtitle': 'Yours Doesn’t Have To Be.',
    'problem.item1': 'Your website looks outdated and loses customers before they even read your pitch.',
    'problem.item2': 'Your competitors rank on Google — and your business is nowhere to be found.',
    'problem.item3': "You're spending hard-earned money on ads with zero conversion and no ROI.",
    'services.title': 'Expert Solutions',
    'services.subtitle': 'I combine real-world business experience with cutting-edge AI to deliver empires, not just websites.',
    'portfolio.title': 'Case Studies',
    'portfolio.subtitle': 'Results-driven digital assets that solved real business problems and generated actual revenue.',
    'portfolio.viewAll': 'View All Work',
    'portfolio.visit': 'Visit Project',
    'portfolio.next': 'Your Project Next?',
    'portfolio.nextDesc': "Let's build your digital empire together.",
    'process.title': 'The Process',
    'process.phase': 'Phase',
    'process.step1.title': 'Free Call',
    'process.step1.desc': 'No-obligation 30 min strategy discussion.',
    'process.step2.title': 'Custom Plan',
    'process.step2.desc': 'Blueprint for your business goals.',
    'process.step3.title': 'Sleek Build',
    'process.step3.desc': 'Fast execution with AI precision.',
    'process.step4.title': 'Launch',
    'process.step4.desc': 'Direct growth and 30-day support.',
    'logistics.title': 'Logistics',
    'contact.title1': 'Ready to Build Something',
    'contact.title2': 'That Lasts?',
    'contact.subtitle': 'I take on a limited number of projects each month to ensure quality. Let’s see if your vision fits the Digital Sales Machine.',
    'contact.assurance': 'Assurance',
    'contact.support': '30-day Free Support',
    'contact.supportDesc': 'Priority Technical Assistance',
    'contact.performance': 'Performance',
    'contact.delivery': 'Fast Delivery',
    'contact.deliveryDesc': '5-7 Business Days Average',
    'contact.form.identity': 'Identity',
    'contact.form.whatsapp': 'WhatsApp',
    'contact.form.focus': 'Project Focus',
    'contact.form.cta': 'Secure Free Call',
    'contact.form.success': 'Message Received.',
    'contact.form.successDesc': 'Response within 24 hours.',
    'footer.copy': '© 2025 AMR | I Build Digital Empires with AI',
    'footer.wp': 'WordPress Certified',
    'footer.amazon': 'Amazon Seller',
    'footer.ai': 'AI Specialist'
  },
  ar: {
    'nav.services': 'الخدمات',
    'nav.portfolio': 'الأعمال',
    'nav.howItWorks': 'آلية العمل',
    'nav.available': 'متاح للمشاريع الجديدة',
    'hero.tagline': 'باني الإمبراطوريات الرقمية',
    'hero.title1': 'عملك يستحق',
    'hero.title2': 'حضوراً رقمياً',
    'hero.title3': 'يبيع فعلياً.',
    'hero.subtitle': 'أقوم ببناء مواقع إلكترونية وعلامات تجارية على أمازون مدعومة بالذكاء الاصطناعي تعمل على مدار الساعة. من منصات السياحة إلى إطلاق المنتجات العالمية.',
    'hero.cta': 'احصل على مكالمة استشارية مجانية',
    'hero.whatsapp': 'تواصل معي عبر واتساب',
    'stats.listings': 'قائمة منتجات أمازون',
    'stats.experience': 'سنوات من الخبرة التقنية',
    'stats.industries': 'صناعات قدمنا لها الخدمة',
    'stats.latest': 'أحدث عمل: YallaTrip',
    'problem.title': 'معظم الشركات غير مرئية على الإنترنت.',
    'problem.subtitle': 'عملك لا يجب أن يكون كذلك.',
    'problem.item1': 'موقعك يبدو قديماً وتفقد العملاء قبل حتى أن يقرأوا عرضك.',
    'problem.item2': 'منافسوك يتصدرون نتائج جوجل — وعملك لا يظهر في أي مكان.',
    'problem.item3': 'تنفق أموالك التي تعبت في جنيها على الإعلانات دون أي تحويل أو عائد على الاستثمار.',
    'services.title': 'حلول الخبراء',
    'services.subtitle': 'أجمع بين خبرة العمل الواقعية والذكاء الاصطناعي المتطور لبناء إمبراطوريات، وليس مجرد مواقع.',
    'portfolio.title': 'دراسات الحالة',
    'portfolio.subtitle': 'أصول رقمية مدفوعة بالنتائج حلت مشاكل حقيقية ودرت أرباحاً فعلية.',
    'portfolio.viewAll': 'عرض جميع الأعمال',
    'portfolio.visit': 'زيارة المشروع',
    'portfolio.next': 'مشروعك القادم هنا؟',
    'portfolio.nextDesc': 'لنقم ببناء إمبراطوريتك الرقمية معاً.',
    'process.title': 'العملية',
    'process.phase': 'المرحلة',
    'process.step1.title': 'مكالمة مجانية',
    'process.step1.desc': 'مناقشة استراتيجية لمدة 30 دقيقة بدون التزام.',
    'process.step2.title': 'خطة مخصصة',
    'process.step2.desc': 'مخطط لأهداف عملك.',
    'process.step3.title': 'بناء متطور',
    'process.step3.desc': 'تنفيذ سريع بدقة الذكاء الاصطناعي.',
    'process.step4.title': 'الإطلاق',
    'process.step4.desc': 'نمو مباشر ودعم لمدة 30 يوماً.',
    'logistics.title': 'اللوجستيات',
    'contact.title1': 'جاهز لبناء شيء',
    'contact.title2': 'يدوم طويلاً؟',
    'contact.subtitle': 'أقبل عدداً محدوداً من المشاريع كل شهر لضمان الجودة. دعنا نرى ما إذا كانت رؤيتك تناسب ما نقدمه.',
    'contact.assurance': 'الضمان',
    'contact.support': 'دعم مجاني لمدة 30 يوماً',
    'contact.supportDesc': 'مساعدة تقنية ذات أولوية',
    'contact.performance': 'الأداء',
    'contact.delivery': 'تسليم سريع',
    'contact.deliveryDesc': 'متوسط 5-7 أيام عمل',
    'contact.form.identity': 'الهوية',
    'contact.form.whatsapp': 'واتساب',
    'contact.form.focus': 'تركيز المشروع',
    'contact.form.cta': 'احجز مكالمة مجانية',
    'contact.form.success': 'تم استلام رسالتك.',
    'contact.form.successDesc': 'الرد خلال 24 ساعة.',
    'footer.copy': '© 2025 عمرو | أبني إمبراطوريات رقمية بالذكاء الاصطناعي',
    'footer.wp': 'معتمد من ووردبريس',
    'footer.amazon': 'بائع على أمازون',
    'footer.ai': 'أخصائي ذكاء اصطناعي'
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLangState] = useState<Language>('en');

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = newLang;
  };

  const t = (key: string) => {
    return translations[lang][key] || key;
  };

  const isRtl = lang === 'ar';

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, isRtl }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};
