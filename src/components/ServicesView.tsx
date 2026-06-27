import React from 'react';
import { motion } from 'motion/react';
import { services } from '../data';
import SectionHeader from './SectionHeader';

interface ServicesViewProps {
  onNavigate: (page: string) => void;
}

export default function ServicesView({ onNavigate }: ServicesViewProps) {
  
  const steps = [
    {
      num: '٠١',
      title: 'الاستشارة والتحليل',
      desc: 'نجلس معك لنفهم تطلعاتك السكنية أو ميزانيتك الاستثمارية ونقدم تحليلاً دقيقاً للفرص.'
    },
    {
      num: '٠٢',
      title: 'تحديد واختيار الصروح',
      desc: 'نعرض لك باقة من العقارات الحصرية والفلل المعاينة مسبقاً والمطابقة التامة لاحتياجاتك.'
    },
    {
      num: '٠٣',
      title: 'التفاوض والتدقيق الفني',
      desc: 'نتولى مراجعة الصكوك والضمانات والتفاوض مع المطورين للحصول على السعر الأفضل لك.'
    },
    {
      num: '٠٤',
      title: 'الإفراغ والتسليم المبارك',
      desc: 'ننهي كافة الإجراءات القانونية ونفراغ الصك عبر منصة وزارة العدل ونسلمك المفتاح بابتسامة.'
    }
  ];

  return (
    <div id="services-view-container" className="pt-24 font-sans">
      
      {/* 1. HERO HEADER */}
      <section className="relative bg-primary text-white py-16 text-right overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-20 w-72 h-72 bg-accent rounded-full blur-3xl"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <div className="inline-flex items-center gap-1.5 bg-accent/25 px-3 py-1 rounded text-accent text-xs font-bold">
              <i className="fa-solid fa-medal"></i>
              <span>تغطية عقارية متكاملة</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black">خدماتنا العقارية المتكاملة</h1>
            <p className="text-secondary text-sm sm:text-base max-w-2xl leading-relaxed">
              نوفر لك حزمة خدمات احترافية معتمدة تغطي كافة مسارات المعاملات العقارية لضمان تجربة آمنة وناجحة بكل المقاييس.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. SERVICES LIST ALTERNATING */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {services.map((srv, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.div
                key={srv.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.7 }}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-right ${
                  isEven ? '' : 'lg:flex-row-reverse'
                }`}
              >
                
                {/* Text Block (Col-span 7) */}
                <div className={`lg:col-span-7 space-y-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="w-14 h-14 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center text-2xl">
                    <i className={`${srv.icon} text-accent`}></i>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-primary">{srv.title}</h3>
                  <p className="text-gray-500 text-sm sm:text-base leading-relaxed">
                    {srv.description}
                  </p>

                  {/* Bullets grid with gold checks */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                    {srv.bullets.map((bullet, bIdx) => (
                      <div key={bIdx} className="flex gap-2.5 items-start justify-start">
                        <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center text-accent shrink-0 mt-0.5">
                          <i className="fa-solid fa-check text-[10px] font-bold"></i>
                        </div>
                        <span className="text-gray-700 text-xs sm:text-sm font-semibold leading-snug">{bullet}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4">
                    <button
                      onClick={() => onNavigate('contact')}
                      className="inline-flex items-center gap-1.5 px-6 py-3 border-2 border-primary hover:bg-primary hover:text-white text-primary font-bold text-xs sm:text-sm rounded-xl transition-all"
                    >
                      <span>استفسر عن هذه الخدمة</span>
                      <i className="fa-solid fa-arrow-left text-sm rtl-flip"></i>
                    </button>
                  </div>
                </div>

                {/* Decorative Visual Block (Col-span 5) */}
                <div className={`lg:col-span-5 ${isEven ? 'lg:order-2' : 'lg:order-1'} relative`}>
                  <div className="h-80 sm:h-96 rounded-2xl overflow-hidden shadow-xl border border-gray-100 bg-[#1e2a52] flex items-center justify-center p-8 text-center text-white relative">
                    <div className="absolute inset-0 opacity-10 pointer-events-none">
                      <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent rounded-full blur-3xl"></div>
                    </div>
                    <div className="space-y-4 relative z-10 max-w-sm">
                      <i className={`${srv.icon} text-5xl sm:text-6xl text-accent block mb-4`}></i>
                      <h4 className="font-serif text-lg sm:text-xl font-bold text-accent">{srv.title}</h4>
                      <p className="text-secondary text-xs sm:text-sm leading-relaxed">بأعلى درجات الكفاءة الفنية والالتزام بمعايير الهيئة العامة للعقار بالمملكة.</p>
                    </div>
                    {/* Golden design accent */}
                    <div className="absolute top-0 right-0 w-3 h-full bg-accent"></div>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 3. PROCESS STEPS TIMELINE */}
      <section className="py-24 bg-[#F8F9FB] border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <SectionHeader
            title="رحلتك العقارية معنا في ٤ خطوات"
            subtitle="نعتمد آلية عمل واضحة وخطوات مدروسة تسير معك خطوة بخطوة من الفكرة الأولى والبحث حتى نقل الملكية وامتلاك الصرح."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative mt-16 text-right">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm relative group hover:shadow-xl transition-all"
              >
                {/* Step number block */}
                <div className="text-accent font-serif font-black text-4xl mb-6 block border-b border-gray-100 pb-3">
                  {step.num}
                </div>
                <h4 className="text-gray-900 font-extrabold text-base mb-2 group-hover:text-primary transition-colors">
                  {step.title}
                </h4>
                <p className="text-gray-400 text-xs leading-relaxed">
                  {step.desc}
                </p>
                
                {/* Connecting arrow indicator on desktop */}
                {idx < 3 && (
                  <div className="hidden lg:block absolute left-[-20px] top-1/2 -translate-y-1/2 text-accent/30 z-10 pointer-events-none">
                    <i className="fa-solid fa-arrow-left"></i>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. INSTANT HELP CTA */}
      <section className="py-16 bg-primary text-white text-center font-sans">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-xl sm:text-3xl font-extrabold">هل تحتاج إلى استشارة عقارية خاصة فورية؟</h2>
          <p className="text-secondary text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            مستشارونا العقاريون متواجدون لمساعدتك والإجابة على استفساراتك حول الفلل والضمانات ونظام الدفعات والقروض التمويلية.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/966500001111"
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-8 py-3.5 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl text-sm flex items-center justify-center gap-2 shadow-lg transition-colors"
            >
              <i className="fa-brands fa-whatsapp text-lg"></i>
              <span>تحدث مع مستشار عبر واتساب</span>
            </a>
            <button
              onClick={() => onNavigate('contact')}
              className="w-full sm:w-auto px-8 py-3.5 bg-accent hover:bg-accent-hover text-primary font-bold rounded-xl text-sm shadow-md transition-colors"
            >
              تواصل معنا نموذجياً
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
