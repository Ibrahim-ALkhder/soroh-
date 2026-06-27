import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { faqs } from '../data';

interface FAQViewProps {
  onNavigate: (page: string) => void;
}

export default function FAQView({ onNavigate }: FAQViewProps) {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const categories = ['all', ...Array.from(new Set(faqs.map((f) => f.category)))];

  const handleToggle = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const filteredFaqs = faqs.filter((faq) => {
    const matchesSearch =
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div id="faq-view-container" className="pt-24 min-h-screen font-sans bg-gray-50">
      
      {/* 1. HERO HEADER */}
      <section className="bg-primary text-white py-16 text-right relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute bottom-10 right-20 w-80 h-80 bg-accent rounded-full blur-3xl"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-accent/25 rounded text-accent text-xs font-bold">
            <i className="fa-solid fa-circle-question text-accent text-xs"></i>
            <span>نجيب على كافة تساؤلاتك</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black">الأسئلة الشائعة والإجابات</h1>
          <p className="text-secondary text-xs sm:text-sm max-w-xl">
            جمعنا لك هنا أهم الأسئلة التي يطرحها المشترون والمالكون حول الضمانات والتمويل وضريبة التصرفات العقارية وعمولات الوساطة للتوضيح الكامل.
          </p>
        </div>
      </section>

      {/* 2. SEARCH & FILTER TABS BAR */}
      <div className="max-w-4xl mx-auto px-4 py-12 space-y-8 text-right">
        
        {/* Search Bar */}
        <div className="relative">
          <input
            type="text"
            placeholder="ابحث عن سؤالك هنا (مثال: ضمانات، ضريبة، عمولة)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full h-14 pr-12 pl-4 bg-white border border-gray-100 rounded-2xl shadow-sm text-sm focus:outline-none focus:border-accent"
          />
          <i className="fa-solid fa-magnifying-glass absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
        </div>

        {/* Category Tags */}
        <div className="flex flex-wrap gap-2 justify-start">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setExpandedId(null);
              }}
              className={`px-4 py-2 rounded-full text-xs font-bold border transition-all ${
                selectedCategory === cat
                  ? 'bg-accent border-accent text-primary shadow-sm'
                  : 'bg-white border-gray-100 text-gray-500 hover:bg-gray-50'
              }`}
            >
              {cat === 'all' ? 'جميع الأسئلة' : cat}
            </button>
          ))}
        </div>

        {/* 3. ACCORDION ROWS */}
        <div className="space-y-4">
          {filteredFaqs.length === 0 ? (
            <div className="bg-white p-12 text-center rounded-2xl border border-gray-100 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent mx-auto text-lg">
                <i className="fa-solid fa-magnifying-glass"></i>
              </div>
              <h3 className="text-gray-900 font-extrabold text-lg">لم نجد أي إجابة تطابق بحثك!</h3>
              <p className="text-gray-400 text-xs max-w-xs mx-auto">جرب كتابة كلمات مختلفة أو تصفح الأقسام لتصفية الأسئلة.</p>
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = expandedId === faq.id;
              return (
                <motion.div
                  key={faq.id}
                  layout
                  className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
                >
                  {/* Header Question Clickable */}
                  <button
                    onClick={() => handleToggle(faq.id)}
                    className="w-full p-6 text-right font-extrabold text-sm sm:text-base text-primary flex items-center justify-between gap-4 hover:bg-gray-50 transition-colors"
                  >
                    <span>{faq.question}</span>
                    <i className={`fa-solid fa-chevron-down text-accent shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}></i>
                  </button>

                  {/* Answer Panel Expandable */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-6 pb-6 pt-1 text-gray-500 text-xs sm:text-sm leading-relaxed border-t border-gray-50 bg-gray-50/30">
                          {faq.answer}
                          <div className="mt-4 flex items-center gap-1">
                            <span className="text-[10px] font-bold text-accent bg-accent/15 px-2 py-0.5 rounded font-sans">
                              قسم: {faq.category}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })
          )}
        </div>

        {/* Instant WhatsApp Support Widget */}
        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm text-center space-y-4 max-w-lg mx-auto">
          <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent mx-auto text-xl">
            <i className="fa-solid fa-lightbulb"></i>
          </div>
          <h3 className="text-primary font-extrabold text-base">هل لديك سؤال آخر لم تجد إجابته هنا؟</h3>
          <p className="text-gray-400 text-xs leading-relaxed">
            فريق الدعم الفني وخدمة العملاء متواجد لمساعدتك والإجابة الفورية وتزويدك بكافة اللوائح والضمانات التي تحتاجها في دقيقة واحدة.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row gap-3 items-center justify-center">
            <a
              href="https://wa.me/966500001111?text=مرحباً%20صروح%20الضاحية،%20لدي%20استفسار%20عقاري"
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-6 py-2.5 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-sm transition-colors text-center"
            >
              <i className="fa-brands fa-whatsapp text-base"></i>
              <span>محادثة واتساب مباشرة</span>
            </a>
            <button
              onClick={() => onNavigate('contact')}
              className="w-full sm:w-auto px-6 py-2.5 bg-primary hover:bg-primary/95 text-white font-bold rounded-xl text-xs transition-colors"
            >
              تواصل معنا بالبريد
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
