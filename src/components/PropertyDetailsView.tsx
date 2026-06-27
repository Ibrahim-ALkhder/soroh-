import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { properties } from '../data';

interface PropertyDetailsViewProps {
  propertyId: string;
  onSelectProperty: (propertyId: string) => void;
  onNavigate: (page: string) => void;
}

export default function PropertyDetailsView({ propertyId, onSelectProperty, onNavigate }: PropertyDetailsViewProps) {
  const property = properties.find((p) => p.id === propertyId) || properties[0];

  // Gallery state
  const [activeImgIndex, setActiveImgIndex] = useState<number>(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);

  // Description expand/collapse
  const [isDescExpanded, setIsDescExpanded] = useState<boolean>(false);

  // Booking a visit state
  const [bookingDate, setBookingDate] = useState<string>('');
  const [bookingTime, setBookingTime] = useState<string>('');
  const [bookingName, setBookingName] = useState<string>('');
  const [bookingPhone, setBookingPhone] = useState<string>('');
  const [isBookingSuccess, setIsBookingSuccess] = useState<boolean>(false);

  // Quick message to agent state
  const [agentMsg, setAgentMsg] = useState<string>('مرحباً، أنا مهتم بهذا العقار وأود معرفة المزيد من التفاصيل.');
  const [isMsgSuccess, setIsMsgSuccess] = useState<boolean>(false);

  // Reset states on property change
  useEffect(() => {
    setActiveImgIndex(0);
    setIsBookingSuccess(false);
    setIsMsgSuccess(false);
    setIsDescExpanded(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [propertyId]);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingDate || !bookingName || !bookingPhone) return;
    setIsBookingSuccess(true);
    setTimeout(() => {
      setBookingDate('');
      setBookingTime('');
      setBookingName('');
      setBookingPhone('');
    }, 4000);
  };

  const handleMsgSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agentMsg) return;
    setIsMsgSuccess(true);
    setTimeout(() => {
      setIsMsgSuccess(false);
    }, 4000);
  };

  const similarProperties = properties
    .filter((p) => p.type === property.type && p.id !== property.id)
    .slice(0, 3);

  return (
    <div id="property-details-container" className="pt-24 min-h-screen font-sans">
      
      {/* 1. TOP TITLE BANNER */}
      <section className="bg-white border-b border-gray-100 py-6 text-right">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-gray-400 text-xs font-semibold mb-3">
            <span onClick={() => onNavigate('home')} className="hover:text-accent cursor-pointer">الرئيسية</span>
            <span>/</span>
            <span onClick={() => onNavigate('properties')} className="hover:text-accent cursor-pointer">العقارات</span>
            <span>/</span>
            <span className="text-gray-900">{property.title}</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 bg-accent text-primary text-xs font-bold rounded">
                  {property.statusArabic}
                </span>
                <span className="px-2.5 py-0.5 bg-primary text-white text-xs font-bold rounded">
                  {property.typeArabic}
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl md:text-3xl font-black text-primary">{property.title}</h1>
              <div className="flex items-center gap-1.5 text-gray-500 text-xs sm:text-sm">
                <i className="fa-solid fa-location-dot text-accent ml-1.5 shrink-0"></i>
                <span>{property.location}</span>
              </div>
            </div>

            {/* Price section */}
            <div className="text-right md:text-left">
              <span className="text-gray-400 text-xs block font-semibold mb-1">السعر المطلوب</span>
              <span className="text-accent font-black text-2xl sm:text-3xl font-mono leading-none">
                {property.priceFormatted}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. IMAGE GALLERY & STICKY PANEL LAYOUT */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Details and Gallery (Col-span 2) */}
          <div className="lg:col-span-2 space-y-10 text-right">
            
            {/* Gallery */}
            <div className="space-y-4">
              {/* Active display image */}
              <div
                onClick={() => setIsLightboxOpen(true)}
                className="relative h-[300px] sm:h-[450px] bg-gray-100 rounded-2xl overflow-hidden shadow-md cursor-zoom-in group"
              >
                <img
                  src={property.images[activeImgIndex]}
                  alt={property.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.01]"
                />
                <div className="absolute inset-0 bg-black/10 hover:bg-black/5 transition-colors"></div>
                <div className="absolute bottom-4 right-4 bg-primary/90 text-white px-3 py-1 text-xs font-bold rounded-lg border border-white/10 shadow-md font-sans">
                  انقر لتكبير وتصفح الصور ({activeImgIndex + 1} / {property.images.length})
                </div>
              </div>

              {/* Thumbnails Row */}
              <div className="grid grid-cols-4 gap-3">
                {property.images.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImgIndex(idx)}
                    className={`h-16 sm:h-24 rounded-xl overflow-hidden border-2 transition-all ${
                      activeImgIndex === idx ? 'border-accent shadow-md scale-95' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={imgUrl} alt="Thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Specs Strip */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm grid grid-cols-2 sm:grid-cols-4 gap-6 text-center font-semibold">
              <div className="border-l border-gray-100 last:border-0 pb-4 sm:pb-0">
                <span className="text-gray-400 text-xs block mb-1">المساحة الإجمالية</span>
                <span className="text-primary font-black text-base">{property.area} م²</span>
              </div>
              <div className="border-l border-gray-100 last:border-0 pb-4 sm:pb-0">
                <span className="text-gray-400 text-xs block mb-1">الغرف السكنية</span>
                <span className="text-primary font-black text-base">
                  {property.bedrooms > 0 ? `${property.bedrooms} غرف نوم` : 'أرض فضاء'}
                </span>
              </div>
              <div className="border-l border-gray-100 last:border-0">
                <span className="text-gray-400 text-xs block mb-1">دورات المياه</span>
                <span className="text-primary font-black text-base">
                  {property.bathrooms > 0 ? `${property.bathrooms} حمامات` : 'بلا'}
                </span>
              </div>
              <div>
                <span className="text-gray-400 text-xs block mb-1">عمر البناء</span>
                <span className="text-primary font-black text-base">
                  {property.yearBuilt ? `بناء ${property.yearBuilt}` : 'جديد / فضاء'}
                </span>
              </div>
            </div>

            {/* Property Description */}
            <div className="space-y-4">
              <h3 className="text-primary font-extrabold text-xl pb-2 border-b border-gray-100">وصف العقار ومميزاته</h3>
              <p className={`text-gray-500 text-sm sm:text-base leading-relaxed ${!isDescExpanded && 'line-clamp-4'}`}>
                {property.description}
              </p>
              <button
                onClick={() => setIsDescExpanded(!isDescExpanded)}
                className="text-accent hover:text-primary font-bold text-xs sm:text-sm flex items-center gap-1.5 transition-colors"
              >
                <span>{isDescExpanded ? 'عرض تفاصيل أقل' : 'قراءة الوصف الكامل'}</span>
                <i className={`fa-solid fa-chevron-down text-xs transition-transform duration-300 ${isDescExpanded ? 'rotate-180' : ''}`}></i>
              </button>
            </div>

            {/* Features & Amenities */}
            <div className="space-y-4">
              <h3 className="text-primary font-extrabold text-xl pb-2 border-b border-gray-100">التجهيزات والمرافق المتاحة</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {property.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3 bg-gray-50 px-4 py-3.5 rounded-xl border border-gray-100">
                    <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center text-accent shrink-0">
                      <i className="fa-solid fa-check text-[10px] font-bold"></i>
                    </div>
                    <span className="text-gray-700 text-xs sm:text-sm font-semibold">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stylized Map Placeholder */}
            <div className="space-y-4">
              <h3 className="text-primary font-extrabold text-xl pb-2 border-b border-gray-100">موقع العقار التقريبي على الخريطة</h3>
              <div className="h-64 rounded-2xl bg-[#1e2a52] overflow-hidden relative border border-white/5 shadow-inner flex items-center justify-center">
                {/* Map style details */}
                <div className="absolute inset-0 bg-opacity-25 opacity-20 pointer-events-none">
                  {/* Grid background lines */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
                </div>
                
                {/* Simulated coordinate circle */}
                <div className="relative text-center z-10 space-y-3 p-4">
                  {/* Pulse Pin */}
                  <div className="relative flex justify-center">
                    <div className="absolute w-10 h-10 bg-accent/30 rounded-full animate-ping"></div>
                    <div className="relative w-8 h-8 bg-accent rounded-full flex items-center justify-center text-primary shadow-lg border border-white/10 text-xs">
                      <i className="fa-solid fa-location-crosshairs"></i>
                    </div>
                  </div>
                  <div className="text-white text-xs sm:text-sm font-bold">
                    تم التحقق من موقع الصك {property.city === 'الرياض' ? 'بحي الياسمين بالرياض' : `بمدينة ${property.city}`}
                  </div>
                  <span className="inline-block text-[11px] text-secondary font-semibold bg-white/5 px-3 py-1 rounded-full border border-white/10 font-mono">
                    Latitude: 24.8130 / Longitude: 46.6341
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* Sticky Side Panels Panel (Col-span 1) */}
          <div className="space-y-8 text-right lg:self-start lg:sticky lg:top-28">
            
            {/* Action Box: Visit Scheduler & Contact */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-md space-y-6">
              <h3 className="text-primary font-extrabold text-base border-b border-gray-100 pb-3">جدولة موعد معاينة العقار</h3>
              
              {isBookingSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-5 rounded-xl bg-green-50 text-center border border-green-200 text-green-800 space-y-2 text-xs sm:text-sm"
                >
                  <i className="fa-solid fa-circle-check text-green-600 text-3xl block"></i>
                  <h4 className="font-extrabold text-base">تم جدولة طلب الزيارة بنجاح</h4>
                  <p className="leading-relaxed text-xs">لقد استلمنا موعدك المفضل وسيتواصل معك المستشار لتأكيد الموعد ومرافقتك مجاناً.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="block text-gray-700 text-xs font-bold mr-1">الاسم الكامل</label>
                    <input
                      type="text"
                      required
                      placeholder="عبد الله محمد"
                      value={bookingName}
                      onChange={(e) => setBookingName(e.target.value)}
                      className="w-full px-3 py-2 bg-gray-50 text-sm rounded-xl border border-gray-100 focus:outline-none focus:border-accent"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-gray-700 text-xs font-bold mr-1">رقم الجوال</label>
                    <input
                      type="tel"
                      required
                      placeholder="0500000000"
                      value={bookingPhone}
                      onChange={(e) => setBookingPhone(e.target.value)}
                      className="w-full px-3 py-2 bg-gray-50 text-sm rounded-xl border border-gray-100 focus:outline-none focus:border-accent text-right"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="block text-gray-700 text-xs font-bold mr-1">تاريخ المعاينة</label>
                      <input
                        type="date"
                        required
                        value={bookingDate}
                        onChange={(e) => setBookingDate(e.target.value)}
                        className="w-full px-3 py-2 bg-gray-50 text-sm rounded-xl border border-gray-100 focus:outline-none focus:border-accent text-right cursor-pointer"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-gray-700 text-xs font-bold mr-1">الوقت المفضل</label>
                      <select
                        value={bookingTime}
                        onChange={(e) => setBookingTime(e.target.value)}
                        className="w-full px-3 py-2 bg-gray-50 text-sm rounded-xl border border-gray-100 focus:outline-none focus:border-accent cursor-pointer"
                      >
                        <option value="morning">صباحاً (9ص - 12م)</option>
                        <option value="afternoon">عصراً (4م - 6م)</option>
                        <option value="evening">مساءً (6م - 9م)</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-accent hover:bg-accent-hover text-primary font-black rounded-xl text-sm shadow-md transition-all hover:scale-[1.01]"
                  >
                    إرسال طلب جدولة الزيارة
                  </button>
                </form>
              )}

              {/* Instant WhatsApp link */}
              <div className="h-px bg-gray-100 w-full my-4"></div>
              <div className="space-y-2">
                <a
                  href={property.agent.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3.5 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl text-sm flex items-center justify-center gap-2 shadow-sm transition-colors text-center"
                >
                  <i className="fa-brands fa-whatsapp text-lg"></i>
                  <span>تواصل واتساب مباشر</span>
                </a>
                <a
                  href={`tel:${property.agent.phone}`}
                  className="w-full py-3 bg-primary hover:bg-primary/95 text-white font-bold rounded-xl text-sm flex items-center justify-center gap-2 shadow-sm transition-colors text-center"
                >
                  <i className="fa-solid fa-phone"></i>
                  <span>اتصل بالوكيل العقاري</span>
                </a>
              </div>
            </div>

            {/* Agent Profile Box */}
            <div className="bg-[#111c47] text-white p-6 rounded-2xl border border-white/10 shadow-lg space-y-4">
              <h3 className="text-accent font-extrabold text-base border-b border-white/5 pb-2">الوكيل العقاري المسؤول</h3>
              
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-accent">
                  <img src={property.agent.image} alt={property.agent.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-extrabold text-white text-base leading-snug">{property.agent.name}</h4>
                  <p className="text-secondary text-xs">{property.agent.role}</p>
                </div>
              </div>

              {/* Send message to agent */}
              {isMsgSuccess ? (
                <div className="p-3 rounded-lg bg-accent/20 border border-accent/40 text-accent text-center text-xs">
                  تم إرسال رسالتك، سيقوم الوكيل بالرد عليك فوراً.
                </div>
              ) : (
                <form onSubmit={handleMsgSubmit} className="space-y-2">
                  <textarea
                    rows={2}
                    value={agentMsg}
                    onChange={(e) => setAgentMsg(e.target.value)}
                    className="w-full p-2.5 bg-[#0b101d] text-white text-xs rounded-xl border border-white/10 focus:outline-none focus:border-accent leading-relaxed font-sans"
                  />
                  <button
                    type="submit"
                    className="w-full py-2 bg-white/10 hover:bg-white/15 text-white font-extrabold text-xs rounded-lg border border-white/20 transition-all"
                  >
                    أرسل رسالة سريعة
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>
      </section>

      {/* 3. SIMILAR PROPERTIES ROW */}
      {similarProperties.length > 0 && (
        <section className="bg-[#F8F9FB] border-t border-gray-100 py-16 text-right">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div>
              <h3 className="text-primary font-black text-xl sm:text-2xl">عقارات مشابهة قد تهمك</h3>
              <p className="text-secondary text-xs sm:text-sm mt-1">تصفح خيارات متميزة أخرى بنفس التصنيف أو المدينة والموقع.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {similarProperties.map((sim) => (
                <div
                  key={sim.id}
                  onClick={() => onSelectProperty(sim.id)}
                  className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg border border-gray-100 group transition-all duration-300 cursor-pointer flex flex-col"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img src={sim.images[0]} alt={sim.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                    <span className="absolute bottom-3 left-3 px-2.5 py-0.5 bg-primary text-white font-bold text-xs rounded shadow-md">
                      {sim.priceFormatted}
                    </span>
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <span className="text-secondary text-[10px] font-bold block mb-1">{sim.location}</span>
                    <h4 className="text-gray-900 font-extrabold text-sm sm:text-base group-hover:text-primary transition-colors leading-snug line-clamp-1">{sim.title}</h4>
                    <span className="text-accent text-[11px] font-bold block mt-2">عرض التفاصيل ←</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. LIGHTBOX EXPAND MODAL */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-4"
          >
            {/* Close button */}
            <button
              onClick={() => setIsLightboxOpen(false)}
              className="absolute top-6 right-6 p-3 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all text-xs"
              aria-label="Close Lightbox"
            >
              <i className="fa-solid fa-xmark text-lg"></i>
            </button>

            {/* Image Slider Wrapper */}
            <div className="relative max-w-5xl max-h-[70vh] w-full flex items-center justify-center select-none">
              <motion.img
                key={activeImgIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                src={property.images[activeImgIndex]}
                alt="Lightbox Full Size"
                className="max-w-full max-h-[70vh] object-contain rounded-xl shadow-2xl border border-white/5"
              />

              {/* Lightbox Next/Back Arrows */}
              <button
                onClick={() => setActiveImgIndex((prev) => (prev - 1 + property.images.length) % property.images.length)}
                className="absolute right-4 p-3.5 rounded-xl bg-white/10 hover:bg-accent text-white hover:text-primary transition-all text-xs"
                aria-label="Previous Image"
              >
                <i className="fa-solid fa-chevron-right text-base"></i>
              </button>
              <button
                onClick={() => setActiveImgIndex((prev) => (prev + 1) % property.images.length)}
                className="absolute left-4 p-3.5 rounded-xl bg-white/10 hover:bg-accent text-white hover:text-primary transition-all text-xs"
                aria-label="Next Image"
              >
                <i className="fa-solid fa-chevron-left text-base"></i>
              </button>
            </div>

            {/* Thumbnail Navigation Inside Lightbox */}
            <div className="flex gap-2.5 mt-8 overflow-x-auto max-w-md px-4 select-none">
              {property.images.map((imgUrl, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImgIndex(idx)}
                  className={`w-16 h-12 shrink-0 rounded-lg overflow-hidden border-2 transition-all ${
                    activeImgIndex === idx ? 'border-accent shadow-md scale-95' : 'border-transparent opacity-50'
                  }`}
                >
                  <img src={imgUrl} alt="Lightbox Thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
