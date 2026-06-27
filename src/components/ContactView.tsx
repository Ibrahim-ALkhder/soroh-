import React, { useState } from 'react';
import { motion } from 'motion/react';

export default function ContactView() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitSuccess, setIsSubmitSuccess] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !email || !message) return;
    setIsSubmitSuccess(true);
    setTimeout(() => {
      setName('');
      setPhone('');
      setEmail('');
      setSubject('');
      setMessage('');
    }, 4000);
  };

  return (
    <div id="contact-view" className="pt-24 min-h-screen font-sans bg-gray-50">
      
      {/* 1. HEADER HERO BANNER */}
      <section className="bg-primary text-white py-16 text-right relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute bottom-10 right-20 w-80 h-80 bg-accent rounded-full blur-3xl"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-right space-y-3">
          <div className="inline-flex items-center gap-1.5 bg-accent/25 px-3 py-1 rounded text-accent text-xs font-bold">
            <i className="fa-solid fa-circle-info text-accent text-xs"></i>
            <span>مستعدون لخدمتك دائماً</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black">تواصل معنا</h1>
          <p className="text-secondary text-xs sm:text-sm max-w-xl">
            يسعدنا تلقي استفساراتك واقتراحاتك حول عروض الشراء، أو طلبات البيع والتقييم، أو إدارة الأملاك. فريقنا بالخدمة دائماً.
          </p>
        </div>
      </section>

      {/* 2. CONTACT TWO COLUMN WRAPPER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT: FORM (Col-span 7) */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-2xl border border-gray-100 shadow-sm text-right space-y-6">
            <div className="border-r-4 border-accent pr-3 mb-6">
              <h3 className="text-primary font-extrabold text-lg">أرسل لنا رسالة مباشرة</h3>
              <p className="text-gray-400 text-xs mt-0.5">سيتولى القسم المسؤول تدقيق الرسالة والرد عليك خلال ساعات عمل رسمية.</p>
            </div>

            {isSubmitSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-8 rounded-2xl bg-green-50 text-center border border-green-200 text-green-800 space-y-3"
              >
                <i className="fa-solid fa-circle-check text-green-600 text-4xl block"></i>
                <h4 className="font-extrabold text-lg">تم إرسال رسالتك بنجاح!</h4>
                <p className="text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
                  شكراً لتواصلك مع صروح الضاحية. تم استلام رسالتك وتوجيهها للمستشار العقاري المختص، وسيتواصل معك قريباً.
                </p>
                <button
                  onClick={() => setIsSubmitSuccess(false)}
                  className="px-6 py-2 bg-primary text-white font-bold text-xs rounded-lg mt-2"
                >
                  أرسل رسالة أخرى
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-gray-700 text-xs font-bold mr-1">الاسم الكامل</label>
                    <input
                      type="text"
                      required
                      placeholder="عبد الله محمد الراجحي"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3 py-2.5 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:border-accent text-sm"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-gray-700 text-xs font-bold mr-1">رقم الجوال</label>
                    <input
                      type="tel"
                      required
                      placeholder="05xxxxxxxx"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3 py-2.5 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:border-accent text-sm text-right"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-gray-700 text-xs font-bold mr-1">البريد الإلكتروني</label>
                  <input
                    type="email"
                    required
                    placeholder="example@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2.5 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:border-accent text-sm text-right"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-gray-700 text-xs font-bold mr-1">موضوع الرسالة</label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3 py-2.5 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:border-accent text-sm cursor-pointer font-semibold"
                  >
                    <option value="استفسار عام">استفسار عام حول عقار معروض</option>
                    <option value="طلب بيع">رغبة في عرض عقار للبيع / للإيجار</option>
                    <option value="تقييم عقاري">طلب تقييم وتثمين عقار معتمد</option>
                    <option value="إدارة أملاك">إدارة وتشغيل أملاك ومرافق</option>
                    <option value="شكوى أو اقتراح">شكوى أو اقتراح فني</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-gray-700 text-xs font-bold mr-1">مضمون الرسالة</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="اكتب رسالتك أو استفسارك هنا بكل وضوح..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:border-accent text-sm leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-accent hover:bg-accent-hover text-primary font-black rounded-xl text-sm shadow-md transition-all hover:scale-[1.01] flex items-center justify-center gap-2"
                >
                  <i className="fa-solid fa-paper-plane text-xs"></i>
                  <span>إرسال الرسالة الآن</span>
                </button>
              </form>
            )}

          </div>

          {/* RIGHT: CONTACT INFO (Col-span 5) */}
          <div className="lg:col-span-5 space-y-8 text-right">
            
            {/* Information Cards Container */}
            <div className="bg-[#111c47] text-white p-8 rounded-2xl border border-white/10 shadow-lg space-y-6">
              <h3 className="text-accent font-extrabold text-lg pb-3 border-b border-white/5">المكتب الرئيسي بالرياض</h3>
              
              <ul className="space-y-5 text-secondary text-xs sm:text-sm">
                <li className="flex gap-3 items-start justify-start">
                  <i className="fa-solid fa-location-dot text-accent shrink-0 mt-0.5 ml-2.5 text-base"></i>
                  <span>المملكة العربية السعودية، الرياض، حي الياسمين، طريق الملك عبد العزيز، برج صروح العقاري</span>
                </li>
                <li className="flex gap-3 items-center justify-start">
                  <i className="fa-solid fa-phone text-accent shrink-0 ml-2.5 text-base"></i>
                  <span className="font-mono font-bold" dir="ltr">+966 50 000 1111</span>
                </li>
                <li className="flex gap-3 items-center justify-start">
                  <i className="fa-solid fa-envelope text-accent shrink-0 ml-2.5 text-base"></i>
                  <span className="font-mono font-bold">info@sorooh.sa</span>
                </li>
                <li className="flex gap-3 items-start justify-start">
                  <i className="fa-solid fa-clock text-accent shrink-0 mt-0.5 ml-2.5 text-base"></i>
                  <div>
                    <strong className="text-white block text-xs">ساعات العمل الرسمية:</strong>
                    <span>الأحد - الخميس (من 9:00 صباحاً حتى 6:00 مساءً)</span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Simulated Live Location Map */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
              <h4 className="text-primary font-extrabold text-sm flex items-center gap-2">
                <i className="fa-solid fa-circle-info text-accent"></i>
                <span>فرع المنطقة الشرقية (الخبر)</span>
              </h4>
              <p className="text-gray-400 text-xs leading-relaxed">
                الخبر، حي الحزام الذهبي، طريق الملك فيصل، المجمع التجاري الطابق الأول. هاتف: <span className="font-mono">0138002011</span>
              </p>
              
              <a
                href="https://wa.me/966500001111?text=مرحباً%20صروح%20الضاحية،%20أريد%20التواصل%20معكم"
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition-colors text-center"
              >
                <i className="fa-brands fa-whatsapp text-lg"></i>
                <span>محادثة واتساب سريعة</span>
              </a>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
}
