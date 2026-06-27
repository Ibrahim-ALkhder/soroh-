import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function SellPropertyView() {
  const [step, setStep] = useState<number>(1);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  // Form fields state
  const [ownerName, setOwnerName] = useState('');
  const [ownerPhone, setOwnerPhone] = useState('');
  const [ownerEmail, setOwnerEmail] = useState('');
  const [ownerCity, setOwnerCity] = useState('الرياض');

  const [propType, setPropType] = useState('villa');
  const [propLocation, setPropLocation] = useState('');
  const [propArea, setPropArea] = useState('');
  const [propBeds, setPropBeds] = useState('3');
  const [propBaths, setPropBaths] = useState('2');
  const [propPrice, setPropPrice] = useState('');
  const [propDesc, setPropDesc] = useState('');

  // Photos simulator state
  const [attachedFiles, setAttachedFiles] = useState<string[]>([]);
  const [isUploading, setIsUploading] = useState<boolean>(false);

  const simulatePhotoAttach = () => {
    setIsUploading(true);
    setTimeout(() => {
      const samplePhotos = [
        'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=150&q=80',
        'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=150&q=80',
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=150&q=80'
      ];
      setAttachedFiles((prev) => [...prev, samplePhotos[prev.length % samplePhotos.length]]);
      setIsUploading(false);
    }, 800);
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
  };

  const resetForm = () => {
    setOwnerName('');
    setOwnerPhone('');
    setOwnerEmail('');
    setOwnerCity('الرياض');
    setPropType('villa');
    setPropLocation('');
    setPropArea('');
    setPropBeds('3');
    setPropBaths('2');
    setPropPrice('');
    setPropDesc('');
    setAttachedFiles([]);
    setStep(1);
    setIsSuccess(false);
  };

  return (
    <div id="sell-property-view" className="pt-24 min-h-screen font-sans bg-gray-50 flex flex-col">
      
      {/* 1. TOP HEADER SPLIT */}
      <section className="bg-primary text-white py-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
            alt="اعرض عقارك"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/85"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-right space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-accent/20 border border-accent/40 rounded-full text-accent text-xs font-bold">
            <i className="fa-solid fa-wand-magic-sparkles text-xs"></i>
            <span>تسويق حصري بضوابط الهيئة العامة للعقار</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black">اعرض وصرح بعقارك للبيع معنا</h1>
          <p className="text-secondary text-xs sm:text-sm max-w-xl">
            نوظف طواقمنا الهندسية والتسويقية لنعرض عقارك على نخبة من المشترين والصناديق الاستثمارية لضمان سرعة نقل الملكية وبأفضل العوائد.
          </p>
        </div>
      </section>

      {/* 2. FORM AND PROGRESS LAYOUT */}
      <div className="max-w-4xl mx-auto w-full px-4 py-12 flex-1">
        
        {isSuccess ? (
          /* Animated Success State */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-12 rounded-2xl shadow-xl text-center border border-gray-100 max-w-xl mx-auto space-y-6"
          >
            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto border-2 border-green-200">
              <i className="fa-solid fa-circle-check text-green-600 text-5xl"></i>
            </div>
            <h2 className="text-2xl font-black text-primary">تم استلام طلب بيع عقارك بنجاح!</h2>
            <div className="space-y-3 text-gray-500 text-sm leading-relaxed max-w-md mx-auto">
              <p>شكراً لثقتك في صروح الضاحية للخدمات العقارية.</p>
              <p>لقد قمنا بتسجيل طلبك وحفظه بالرقم المرجعي الموحد <strong className="text-accent font-mono">#SR-2026-9051</strong>.</p>
              <p>سيقوم مستشارنا القانوني والهندسي بالتواصل معك خلال ٢٤ ساعة القادمة لترتيب موعد معاينة العقار والتحقق من صك الملكية وبدء حملة التسويق الفوري.</p>
            </div>
            
            <div className="pt-4 space-y-2">
              <button
                onClick={resetForm}
                className="w-full py-3.5 bg-accent hover:bg-accent-hover text-primary font-bold rounded-xl text-sm transition-colors"
              >
                تقديم طلب عقاري جديد
              </button>
              <a
                href="https://wa.me/966500001111?text=مرحباً،%20لقد%20قدمت%20طلب%20بيع%20عقار%20رقم%20#SR-2026-9051"
                target="_blank"
                rel="noreferrer"
                className="block text-center py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl text-sm shadow-sm transition-all text-center"
              >
                <i className="fa-brands fa-whatsapp ml-1.5 text-base"></i>
                <span>متابعة الطلب عبر واتساب</span>
              </a>
            </div>
          </motion.div>
        ) : (
          /* Multi-Step Form Layout */
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden text-right">
            
            {/* Progress indicator */}
            <div className="bg-primary/5 border-b border-gray-100 py-6 px-4 sm:px-8">
              <div className="flex items-center justify-between max-w-md mx-auto relative">
                {/* Connector line background */}
                <div className="absolute top-1/2 left-4 right-4 h-0.5 bg-gray-200 -translate-y-1/2 z-0"></div>
                <div 
                  className="absolute top-1/2 right-4 h-0.5 bg-accent -translate-y-1/2 z-0 transition-all duration-300"
                  style={{ width: `${((step - 1) / 2) * 90}%` }}
                ></div>

                {/* Step 1 badge */}
                <div className="relative z-10 flex flex-col items-center gap-1">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                    step >= 1 ? 'bg-accent text-primary shadow-md' : 'bg-gray-200 text-gray-400'
                  }`}>
                    {step > 1 ? <i className="fa-solid fa-check text-xs"></i> : <i className="fa-solid fa-user text-xs"></i>}
                  </div>
                  <span className={`text-[11px] font-bold ${step >= 1 ? 'text-primary' : 'text-gray-400'}`}>معلومات المالك</span>
                </div>

                {/* Step 2 badge */}
                <div className="relative z-10 flex flex-col items-center gap-1">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                    step >= 2 ? 'bg-accent text-primary shadow-md' : 'bg-gray-200 text-gray-400'
                  }`}>
                    {step > 2 ? <i className="fa-solid fa-check text-xs"></i> : <i className="fa-solid fa-building text-xs"></i>}
                  </div>
                  <span className={`text-[11px] font-bold ${step >= 2 ? 'text-primary' : 'text-gray-400'}`}>تفاصيل العقار</span>
                </div>

                {/* Step 3 badge */}
                <div className="relative z-10 flex flex-col items-center gap-1">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                    step >= 3 ? 'bg-accent text-primary shadow-md' : 'bg-gray-200 text-gray-400'
                  }`}>
                    <i className="fa-solid fa-image text-xs"></i>
                  </div>
                  <span className={`text-[11px] font-bold ${step >= 3 ? 'text-primary' : 'text-gray-400'}`}>صور العقار</span>
                </div>

              </div>
            </div>

            {/* Form body container */}
            <form onSubmit={handleSubmit} className="p-6 sm:p-10 space-y-8">
              
              <AnimatePresence mode="wait">
                
                {/* STEP 1: Owner Information */}
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="border-r-4 border-accent pr-3 mb-6">
                      <h3 className="text-primary font-extrabold text-lg">الخطوة الأولى: معلومات المالك ومقدم الطلب</h3>
                      <p className="text-gray-400 text-xs mt-0.5">الرجاء إدخال تفاصيل التواصل الصحيحة ليتسنى لنا التحقق والتواصل معك.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-1.5">
                        <label className="block text-gray-700 text-xs font-bold mr-1">الاسم الكامل (ثنائي أو ثلاثي)</label>
                        <input
                          type="text"
                          required
                          placeholder="م. أحمد بن محمد الراجحي"
                          value={ownerName}
                          onChange={(e) => setOwnerName(e.target.value)}
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:border-accent text-sm"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-gray-700 text-xs font-bold mr-1">رقم الجوال (النشط على واتساب)</label>
                        <input
                          type="tel"
                          required
                          placeholder="05xxxxxxxx"
                          value={ownerPhone}
                          onChange={(e) => setOwnerPhone(e.target.value)}
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:border-accent text-sm text-right"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-gray-700 text-xs font-bold mr-1">البريد الإلكتروني</label>
                        <input
                          type="email"
                          required
                          placeholder="example@domain.com"
                          value={ownerEmail}
                          onChange={(e) => setOwnerEmail(e.target.value)}
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:border-accent text-sm text-right"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-gray-700 text-xs font-bold mr-1">المدينة الحالية</label>
                        <select
                          value={ownerCity}
                          onChange={(e) => setOwnerCity(e.target.value)}
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:border-accent text-sm cursor-pointer font-semibold"
                        >
                          <option value="الرياض">الرياض</option>
                          <option value="جدة">جدة</option>
                          <option value="الخبر">الخبر</option>
                          <option value="الدمام">الدمام</option>
                          <option value="أخرى">أخرى</option>
                        </select>
                      </div>
                    </div>

                    {/* Guidelines notice */}
                    <div className="p-4 rounded-xl bg-blue-50 border border-blue-100 text-blue-800 text-xs leading-relaxed flex gap-2.5">
                      <i className="fa-solid fa-shield-halved text-blue-700 text-lg shrink-0 mt-0.5"></i>
                      <div>
                        <strong>تعهد وموثوقية المعطيات:</strong> بمتابعتك تعبئة هذا الطلب، تتعهد بصفتك مالكاً أو وكيلاً شرعياً مفوضاً بملكية الصك وأن كافة معلومات الاتصال والهوية صحيحة وخاضعة للائحة الوساطة العقارية بالمملكة.
                      </div>
                    </div>

                  </motion.div>
                )}

                {/* STEP 2: Property Details */}
                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="border-r-4 border-accent pr-3 mb-6">
                      <h3 className="text-primary font-extrabold text-lg">الخطوة الثانية: تفاصيل وتجهيزات العقار</h3>
                      <p className="text-gray-400 text-xs mt-0.5">يرجى توفير معلومات دقيقة حول المساحة والغرف والسعر لتسريع تصنيفه وعرضه للمشترين.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-1.5">
                        <label className="block text-gray-700 text-xs font-bold mr-1">نوع العقار</label>
                        <select
                          value={propType}
                          onChange={(e) => setPropType(e.target.value)}
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:border-accent text-sm cursor-pointer font-semibold"
                        >
                          <option value="villa">فيلا / قصر سكني</option>
                          <option value="apartment">شقة سكنية / بنتهاوس</option>
                          <option value="commercial">مكتب / معرض / مجمع تجاري</option>
                          <option value="land">أرض فضاء / مخطط استثماري</option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-gray-700 text-xs font-bold mr-1">موقع العقار بالتفصيل (الحي والشارع)</label>
                        <input
                          type="text"
                          required
                          placeholder="الرياض، حي الياسمين، شارع العليا"
                          value={propLocation}
                          onChange={(e) => setPropLocation(e.target.value)}
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:border-accent text-sm"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-gray-700 text-xs font-bold mr-1">المساحة الإجمالية (بالمتر المربع)</label>
                        <input
                          type="number"
                          required
                          placeholder="450"
                          value={propArea}
                          onChange={(e) => setPropArea(e.target.value)}
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:border-accent text-sm text-right"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-gray-700 text-xs font-bold mr-1">السعر المطلوب المتوقع (ر.س)</label>
                        <input
                          type="number"
                          required
                          placeholder="4500000"
                          value={propPrice}
                          onChange={(e) => setPropPrice(e.target.value)}
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:border-accent text-sm text-right"
                        />
                      </div>

                      {propType !== 'land' && propType !== 'commercial' && (
                        <>
                          <div className="space-y-1.5">
                            <label className="block text-gray-700 text-xs font-bold mr-1">عدد غرف النوم</label>
                            <select
                              value={propBeds}
                              onChange={(e) => setPropBeds(e.target.value)}
                              className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:border-accent text-sm cursor-pointer font-semibold"
                            >
                              <option value="1">غرفة نوم واحدة</option>
                              <option value="2">غرفتان</option>
                              <option value="3">٣ غرف نوم</option>
                              <option value="4">٤ غرف نوم</option>
                              <option value="5+">٥ غرف نوم أو أكثر</option>
                            </select>
                          </div>

                          <div className="space-y-1.5">
                            <label className="block text-gray-700 text-xs font-bold mr-1">عدد دورات المياه</label>
                            <select
                              value={propBaths}
                              onChange={(e) => setPropBaths(e.target.value)}
                              className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:border-accent text-sm cursor-pointer font-semibold"
                            >
                              <option value="1">دورة مياه واحدة</option>
                              <option value="2">دورتان</option>
                              <option value="3">٣ دورات مياه</option>
                              <option value="4">٤ دورات مياه</option>
                              <option value="5+">٥ دورات مياه أو أكثر</option>
                            </select>
                          </div>
                        </>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-gray-700 text-xs font-bold mr-1">وصف موجز ومميزات العقار الإضافية</label>
                      <textarea
                        rows={3}
                        placeholder="فيلا جديدة شارع ٢٠ شرقي، تحتوي على مجلس خارجي، ملحق خادمة، مصعد مؤسس، وضمانات الهيكل وعوازل السباكة والكهرباء..."
                        value={propDesc}
                        onChange={(e) => setPropDesc(e.target.value)}
                        className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:border-accent text-sm leading-relaxed"
                      />
                    </div>

                  </motion.div>
                )}

                {/* STEP 3: Property Images & Attachments */}
                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="border-r-4 border-accent pr-3 mb-6">
                      <h3 className="text-primary font-extrabold text-lg">الخطوة الثالثة: إرفاق صور ومخططات العقار</h3>
                      <p className="text-gray-400 text-xs mt-0.5">الصورة الفاخرة تعزز سرعة بيع العقار. يمكنك إرفاق صور حقيقية أو مخططات هندسية أولية.</p>
                    </div>

                    {/* Drag and Drop Simulator Area */}
                    <div
                      onClick={simulatePhotoAttach}
                      className="border-2 border-dashed border-gray-300 hover:border-accent hover:bg-accent/5 p-10 rounded-2xl text-center cursor-pointer transition-all duration-300 group space-y-4"
                    >
                      <div className="w-16 h-16 rounded-full bg-accent/10 text-accent flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                        <i className="fa-solid fa-cloud-arrow-up text-3xl"></i>
                      </div>
                      <div className="space-y-1">
                        <p className="text-gray-700 font-extrabold text-sm sm:text-base">قم بسحب الصور وإفلاتها هنا</p>
                        <p className="text-gray-400 text-xs font-medium">أو انقر هنا لتجربة اختيار صور ومخططات تجريبية فوراً</p>
                      </div>
                      <span className="inline-block px-4 py-1.5 bg-primary text-white text-xs font-bold rounded-lg shadow-sm">
                        اختيار الصور
                      </span>
                    </div>

                    {/* Upload spinner */}
                    {isUploading && (
                      <div className="text-center text-accent text-xs font-semibold animate-pulse">
                        الرجاء الانتظار، جاري معالجة وتحسين جودة الصورة...
                      </div>
                    )}

                    {/* Preview attached thumbnails */}
                    {attachedFiles.length > 0 && (
                      <div className="space-y-2">
                        <h4 className="text-gray-900 font-extrabold text-xs">الصور المرفقة الحالية ({attachedFiles.length})</h4>
                        <div className="flex flex-wrap gap-3">
                          {attachedFiles.map((fileUrl, index) => (
                            <div key={index} className="relative w-20 h-20 rounded-xl overflow-hidden border-2 border-accent/20 shadow-sm">
                              <img src={fileUrl} alt="Attached property" className="w-full h-full object-cover" />
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setAttachedFiles((prev) => prev.filter((_, i) => i !== index));
                                }}
                                className="absolute top-1 right-1 w-5 h-5 bg-red-600 text-white font-bold text-xs rounded-full flex items-center justify-center hover:bg-red-700 shadow-md"
                              >
                                <i className="fa-solid fa-xmark text-[10px]"></i>
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Final submit notice */}
                    <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs leading-relaxed flex items-start gap-2">
                      <i className="fa-solid fa-lightbulb text-amber-500 mt-0.5"></i>
                      <div>
                        <strong>ملاحظة تسويقية متميزة:</strong> بمجرد إرسال طلبك، ستقوم شركة صروح الضاحية العقارية بإرسال طاقم تصوير احترافي بطائرة درون (Drone) لالتقاط جولات ٣٦٠ درجة لعقارك مجاناً لتسريع عملية العرض والتسويق.
                      </div>
                    </div>

                  </motion.div>
                )}

              </AnimatePresence>

              {/* Navigation Button Controls */}
              <div className="pt-6 border-t border-gray-100 flex items-center justify-between gap-4">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="px-6 py-3 border border-gray-200 text-gray-500 font-bold rounded-xl text-xs sm:text-sm hover:bg-gray-50 transition-colors flex items-center gap-1.5"
                  >
                    <i className="fa-solid fa-chevron-right text-xs"></i>
                    <span>السابق</span>
                  </button>
                ) : (
                  <div />
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    disabled={step === 1 && (!ownerName || !ownerPhone || !ownerEmail)}
                    className="px-6 py-3 bg-primary hover:bg-primary/95 text-white font-bold rounded-xl text-xs sm:text-sm shadow-md transition-colors flex items-center gap-1.5 disabled:opacity-40"
                  >
                    <span>التالي</span>
                    <i className="fa-solid fa-chevron-left text-xs"></i>
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="px-8 py-3.5 bg-accent hover:bg-accent-hover text-primary font-black rounded-xl text-xs sm:text-sm shadow-lg transition-all hover:scale-[1.01]"
                  >
                    إرسال طلبك الآن للتدقيق والتسويق
                  </button>
                )}
              </div>

            </form>

          </div>
        )}

      </div>

    </div>
  );
}
