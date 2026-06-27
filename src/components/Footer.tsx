import React from 'react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const handleLinkClick = (pageId: string) => {
    onNavigate(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer-section" className="bg-[#0b101d] text-white/90 border-t border-accent/10 pt-16 pb-8 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-white/5 text-right">
          
          {/* Column 1: Brand & About */}
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center shadow-lg border border-white/10">
                <span className="text-white font-serif text-xl font-bold">ص</span>
              </div>
              <span className="text-white font-extrabold text-lg font-sans">
                صروح <span className="text-accent">الضاحية</span>
              </span>
            </div>
            <p className="text-secondary text-[14px] leading-relaxed">
              شركة عقارية وطنية رائدة متخصصة في تقديم أرقى الخدمات والحلول العقارية المبتكرة في المملكة العربية السعودية. نبني علاقات من الثقة والمصداقية لنوفر لك صروحاً عقارية تفوق تطلعاتك.
            </p>
            
            {/* Social Media */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 hover:border-accent hover:bg-accent hover:text-primary flex items-center justify-center text-white transition-all duration-300"
                aria-label="Instagram"
              >
                <i className="fa-brands fa-instagram text-base"></i>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 hover:border-accent hover:bg-accent hover:text-primary flex items-center justify-center text-white transition-all duration-300"
                aria-label="Twitter X"
              >
                <i className="fa-brands fa-x-twitter text-base"></i>
              </a>
              <a
                href="https://wa.me/966500001111"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 hover:border-accent hover:bg-accent hover:text-primary flex items-center justify-center text-white transition-all duration-300"
                aria-label="WhatsApp"
              >
                <i className="fa-brands fa-whatsapp text-base"></i>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 hover:border-accent hover:bg-accent hover:text-primary flex items-center justify-center text-white transition-all duration-300"
                aria-label="LinkedIn"
              >
                <i className="fa-brands fa-linkedin-in text-base"></i>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-5">
            <h3 className="text-white font-bold text-lg relative pb-3 border-b border-accent/30 inline-block font-sans">
              روابط سريعة
            </h3>
            <ul className="space-y-3">
              {[
                { id: 'home', label: 'الرئيسية' },
                { id: 'about', label: 'من نحن وقصتنا' },
                { id: 'properties', label: 'العقارات المتاحة' },
                { id: 'services', label: 'خدماتنا العقارية' },
                { id: 'sell', label: 'اعرض عقارك للبيع' },
                { id: 'faq', label: 'الأسئلة الشائعة' },
                { id: 'contact', label: 'اتصل بنا' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleLinkClick(link.id)}
                    className="flex items-center gap-2 text-secondary hover:text-accent text-[14px] font-medium transition-colors duration-300 group"
                  >
                    <i className="fa-solid fa-chevron-left text-[10px] opacity-0 group-hover:opacity-100 transition-all duration-300 text-accent group-hover:translate-x-[-4px]"></i>
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div className="space-y-5">
            <h3 className="text-white font-bold text-lg relative pb-3 border-b border-accent/30 inline-block font-sans">
              خدماتنا
            </h3>
            <ul className="space-y-3 text-secondary text-[14px]">
              <li>
                <button onClick={() => handleLinkClick('services')} className="hover:text-accent transition-colors text-right">
                  • بيع العقارات السكنية والتجارية
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('services')} className="hover:text-accent transition-colors text-right">
                  • تأجير وإدارة الوحدات السكنية
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('services')} className="hover:text-accent transition-colors text-right">
                  • التقييم والتثمين المعتمد (تقييم)
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('services')} className="hover:text-accent transition-colors text-right">
                  • إدارة الأملاك وتشغيل المرافق
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('services')} className="hover:text-accent transition-colors text-right">
                  • الاستشارات الدراسات العقارية الاقتصادية
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('services')} className="hover:text-accent transition-colors text-right">
                  • التسويق العقاري الرقمي والترويج الحصري
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className="space-y-5">
            <h3 className="text-white font-bold text-lg relative pb-3 border-b border-accent/30 inline-block font-sans">
              معلومات الاتصال
            </h3>
            <ul className="space-y-4 text-secondary text-[14px]">
              <li className="flex gap-3 items-start justify-start">
                <i className="fa-solid fa-location-dot text-accent shrink-0 mt-0.5 ml-2 text-base"></i>
                <span>المملكة العربية السعودية، الرياض، حي الياسمين، طريق الملك عبد العزيز، برج صروح العقاري</span>
              </li>
              <li className="flex gap-3 items-center justify-start">
                <i className="fa-solid fa-phone text-accent shrink-0 ml-2 text-base"></i>
                <span className="font-mono font-bold" dir="ltr">+966 50 000 1111</span>
              </li>
              <li className="flex gap-3 items-center justify-start">
                <i className="fa-solid fa-envelope text-accent shrink-0 ml-2 text-base"></i>
                <span className="font-mono font-bold">info@sorooh.sa</span>
              </li>
              <li className="flex gap-3 items-start justify-start">
                <i className="fa-solid fa-clock text-accent shrink-0 mt-0.5 ml-2 text-base"></i>
                <div>
                  <p className="font-semibold text-white/90">ساعات العمل الرسمية:</p>
                  <p className="text-xs">الأحد - الخميس (من 9:00 صباحاً حتى 6:00 مساءً)</p>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 text-center sm:text-right text-secondary text-xs gap-4">
          <p>© {new Date().getFullYear()} شركة صروح الضاحية للخدمات العقارية. جميع الحقوق محفوظة. ترخيص الهيئة العامة للعقار رقم (١٢٠٠٠٢١١٨).</p>
          <div className="flex gap-6">
            <a href="#privacy" className="hover:text-accent transition-colors font-semibold">سياسة الخصوصية</a>
            <a href="#terms" className="hover:text-accent transition-colors font-semibold">الشروط والأحكام</a>
            <a href="#sitemap" className="hover:text-accent transition-colors font-semibold">خريطة الموقع</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
