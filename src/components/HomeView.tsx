import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { properties, services, testimonials } from '../data';
import SectionHeader from './SectionHeader';

interface HomeViewProps {
  onNavigate: (page: string) => void;
  onSelectProperty: (propertyId: string) => void;
  onSearch: (filters: { type: string; location: string; maxPrice: number }) => void;
}

export default function HomeView({ onNavigate, onSelectProperty, onSearch }: HomeViewProps) {
  // Search state
  const [searchType, setSearchType] = useState('all');
  const [searchLocation, setSearchLocation] = useState('all');
  const [searchPrice, setSearchPrice] = useState(25000000); // 25M max

  // Favorites state
  const [favorites, setFavorites] = useState<string[]>([]);

  // Testimonials Carousel state
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Auto-play Testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]
    );
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({
      type: searchType,
      location: searchLocation,
      maxPrice: searchPrice,
    });
  };

  const featuredList = properties.filter((p) => p.status === 'featured').slice(0, 6);

  return (
    <div id="home-view-container" className="relative">
      
      {/* 1. HERO SECTION */}
      <section 
        id="hero" 
        className="relative min-h-screen flex items-center justify-center bg-[#0d1533] overflow-x-hidden"
      >
        {/* Background Parallax Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80"
            alt="صروح الضاحية العقارية"
            className="w-full h-full object-cover opacity-35 scale-105"
          />
          {/* Gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-dark-surface via-primary/70 to-primary/45"></div>
          <div className="absolute inset-0 bg-gradient-to-l from-primary/10 via-transparent to-accent/5"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 sm:pt-28">
          
          {/* Eyebrow tag */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent/20 border border-accent/45 rounded-full text-accent text-xs sm:text-sm font-semibold mb-3 sm:mb-6 shadow-sm select-none"
          >
            <i className="fa-solid fa-wand-magic-sparkles text-accent animate-pulse text-xs sm:text-sm"></i>
            <span>شركة عقارية رائدة في المملكة العربية السعودية</span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight sm:leading-tight lg:leading-none mb-3 sm:mb-6 font-sans"
          >
            نحول أحلامك العقارية إلى <span className="text-accent underline decoration-accent/30 decoration-wavy">واقع ملموس</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-sm sm:text-lg lg:text-xl text-secondary max-w-3xl mx-auto leading-relaxed mb-6 sm:mb-10"
          >
            خبرة تمتد لأكثر من ١٥ عاماً في بيع وشراء وتأجير وإدارة العقارات السكنية والتجارية والاستثمارية وفق أعلى معايير الاحترافية والموثوقية.
          </motion.p>

          {/* Hero CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8 sm:mb-16"
          >
            <button
              onClick={() => onNavigate('properties')}
              className="w-full sm:w-auto px-8 py-4 bg-accent hover:bg-accent-hover text-primary font-bold text-base rounded-xl shadow-[0_4px_20px_rgba(245,166,35,0.3)] transition-all duration-300 hover:-translate-y-1"
            >
              استكشف العقارات
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/15 text-white font-bold text-base rounded-xl border border-white/20 transition-all duration-300 hover:-translate-y-1"
            >
              تواصل معنا الآن
            </button>
          </motion.div>

          {/* Property Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6 }}
            className="max-w-4xl mx-auto p-3 sm:p-5 glass-panel rounded-2xl shadow-[0_15px_35px_rgba(11,16,29,0.5)] border border-white/10"
          >
            <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end text-right">
              {/* Dropdown Type */}
              <div className="space-y-2">
                <label className="block text-white/95 text-xs font-bold mr-1">نوع العقار</label>
                <select
                  value={searchType}
                  onChange={(e) => setSearchType(e.target.value)}
                  className="w-full h-12 px-3 bg-[#111c47] text-white text-sm rounded-xl border border-white/10 focus:border-accent focus:outline-none transition-colors font-medium cursor-pointer"
                >
                  <option value="all">كل الأنواع العقارية</option>
                  <option value="villa">فلل وقصور</option>
                  <option value="apartment">شقق سكنية</option>
                  <option value="commercial">مجمعات تجارية / مكاتب</option>
                  <option value="land">أراضي تجارية وسكنية</option>
                </select>
              </div>

              {/* Dropdown City */}
              <div className="space-y-2">
                <label className="block text-white/95 text-xs font-bold mr-1">الموقع / المدينة</label>
                <select
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                  className="w-full h-12 px-3 bg-[#111c47] text-white text-sm rounded-xl border border-white/10 focus:border-accent focus:outline-none transition-colors font-medium cursor-pointer"
                >
                  <option value="all">المملكة كاملة</option>
                  <option value="الرياض">الرياض (المنطقة الوسطى)</option>
                  <option value="جدة">جدة (المنطقة الغربية)</option>
                  <option value="الخبر">الخبر (المنطقة الشرقية)</option>
                  <option value="الدمام">الدمام (المنطقة الشرقية)</option>
                </select>
              </div>

              {/* Price Range Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center px-1">
                  <label className="text-white/95 text-xs font-bold">الحد الأقصى للسعر</label>
                  <span className="text-accent text-xs font-bold font-mono">
                    {searchPrice === 25000000 ? 'مفتوح' : `${(searchPrice / 1000000).toFixed(1)} مليون ر.س`}
                  </span>
                </div>
                <div className="relative flex items-center h-12 px-3 bg-[#111c47] rounded-xl border border-white/10">
                  <input
                    type="range"
                    min="1000000"
                    max="25000000"
                    step="500000"
                    value={searchPrice}
                    onChange={(e) => setSearchPrice(Number(e.target.value))}
                    className="w-full accent-accent cursor-pointer bg-white/20 h-1.5 rounded-lg"
                  />
                </div>
              </div>

              {/* Search Button */}
              <div>
                <button
                  type="submit"
                  className="w-full h-12 bg-accent hover:bg-accent-hover text-primary font-extrabold rounded-xl shadow-lg transition-all duration-300 flex items-center justify-center gap-2 text-base hover:scale-[1.02]"
                >
                  <i className="fa-solid fa-magnifying-glass"></i>
                  <span>ابحث عن عقار</span>
                </button>
              </div>
            </form>
          </motion.div>

        </div>
      </section>

      {/* 2. STATS BAR */}
      <section id="stats-bar" className="relative z-20 -mt-1 bg-[#111827] border-y border-white/5 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { number: '+٥٠٠', label: 'عقار متاح للبيع والإيجار' },
              { number: '+٢٠٠', label: 'عميل راضٍ ومستثمر شريك' },
              { number: '+١٥', label: 'سنة خبرة عقارية موثوقة' },
              { number: '+٥٠', label: 'مشروع وصرح عقاري منجز' },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="space-y-2"
              >
                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-accent tracking-tight">
                  {stat.number}
                </h3>
                <p className="text-secondary text-xs sm:text-sm font-semibold tracking-wide">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED PROPERTIES SECTION */}
      <section id="featured-properties" className="py-24 bg-[#F8F9FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <SectionHeader
            title="عقارات وصروح مميزة"
            subtitle="نخبة من أفخم الفلل والمكاتب والأراضي التجارية المتاحة حالياً حصرياً لعملائنا في أهم المدن الاستثمارية بالمملكة."
          />

          {/* Properties Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredList.map((property, idx) => {
              const isFav = favorites.includes(property.id);
              return (
                <motion.div
                  id={`featured-prop-card-${property.id}`}
                  key={property.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  onClick={() => onSelectProperty(property.id)}
                  className="bg-white rounded-2xl shadow-md hover:shadow-2xl overflow-hidden border border-gray-100 group transition-all duration-300 cursor-pointer flex flex-col hover:-translate-y-2"
                >
                  {/* Image & Badges */}
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={property.images[0]}
                      alt={property.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60"></div>
                    
                    {/* Top row elements */}
                    <div className="absolute top-4 right-4 left-4 flex justify-between items-center">
                      <span className="px-3 py-1 bg-accent/95 backdrop-blur-sm text-primary font-bold text-xs rounded-md shadow-sm">
                        {property.statusArabic}
                      </span>
                      <button
                        onClick={(e) => toggleFavorite(property.id, e)}
                        className={`w-9 h-9 rounded-lg bg-white/95 backdrop-blur-sm hover:bg-white flex items-center justify-center shadow-md transition-all duration-300 ${
                          isFav ? 'text-red-500 scale-110' : 'text-gray-400 hover:text-red-500'
                        }`}
                        aria-label="Add to Favorites"
                      >
                        <i className={`fa-${isFav ? 'solid' : 'regular'} fa-heart text-base`}></i>
                      </button>
                    </div>

                    {/* Price Tag Bottom Left */}
                    <div className="absolute bottom-4 left-4">
                      <span className="px-4 py-1.5 bg-primary/95 text-white font-black text-sm rounded-lg shadow-md font-sans">
                        {property.priceFormatted}
                      </span>
                    </div>

                    {/* Property type badge */}
                    <div className="absolute bottom-4 right-4">
                      <span className="px-3 py-1 bg-white/20 backdrop-blur-md text-white border border-white/20 text-xs font-bold rounded-md">
                        {property.typeArabic}
                      </span>
                    </div>
                  </div>

                  {/* Property Info */}
                  <div className="p-6 flex-1 flex flex-col text-right">
                    
                    {/* Location Pin */}
                    <div className="flex items-center gap-1.5 text-secondary text-xs font-bold mb-2">
                      <i className="fa-solid fa-location-dot text-accent shrink-0 ml-1.5 text-xs"></i>
                      <span>{property.location}</span>
                    </div>

                    {/* Title */}
                    <h3 className="text-gray-900 font-extrabold text-lg leading-snug mb-3 group-hover:text-primary transition-colors">
                      {property.title}
                    </h3>

                    {/* Key Specs Row */}
                    {property.area > 0 && (
                      <div className="grid grid-cols-3 gap-2 py-3 border-y border-gray-100 text-gray-500 text-xs font-semibold mb-4 text-center">
                        <div className="flex flex-col items-center gap-1 border-l border-gray-100 last:border-0">
                          <i className="fa-solid fa-ruler-combined text-secondary text-sm mb-0.5"></i>
                          <span>{property.area} م²</span>
                        </div>
                        <div className="flex flex-col items-center gap-1 border-l border-gray-100 last:border-0">
                          <i className="fa-solid fa-bed text-secondary text-sm mb-0.5"></i>
                          <span>{property.bedrooms > 0 ? `${property.bedrooms} غرف` : 'أرض فضاء'}</span>
                        </div>
                        <div className="flex flex-col items-center gap-1">
                          <i className="fa-solid fa-bath text-secondary text-sm mb-0.5"></i>
                          <span>{property.bathrooms > 0 ? `${property.bathrooms} حمامات` : 'بلا منافق'}</span>
                        </div>
                      </div>
                    )}

                    {/* Rating & Action Button */}
                    <div className="mt-auto pt-2 flex items-center justify-between">
                      <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded-md text-amber-600 text-xs font-extrabold">
                        <i className="fa-solid fa-star text-amber-500 text-xs"></i>
                        <span>{property.rating}</span>
                        <span className="text-gray-400 font-normal">({property.reviewsCount})</span>
                      </div>
                      
                      <button className="text-primary hover:text-accent font-extrabold text-sm transition-colors flex items-center gap-1.5 group/btn">
                        <span>تفاصيل العقار</span>
                        <i className="fa-solid fa-chevron-left text-xs group-hover/btn:-translate-x-1 transition-transform"></i>
                      </button>
                    </div>

                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom Call to View All */}
          <div className="text-center mt-12">
            <button
              onClick={() => onNavigate('properties')}
              className="px-8 py-3.5 bg-primary hover:bg-primary/90 text-white font-bold text-base rounded-xl shadow-lg transition-all duration-300"
            >
              عرض كافة العقارات المتاحة
            </button>
          </div>

        </div>
      </section>

      {/* 4. SERVICES SUMMARY */}
      <section id="services-summary" className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <SectionHeader
            title="خدماتنا العقارية المتكاملة"
            subtitle="نقدم باقة من الخدمات الاحترافية التي تغطي كافة جوانب الاستثمار والتطوير والوساطة العقارية في السوق السعودي."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <motion.div
                id={`featured-service-card-${service.id}`}
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                onClick={() => onNavigate('services')}
                className="p-8 rounded-2xl bg-[#F8F9FB] border border-gray-100 hover:border-accent/30 hover:bg-white hover:shadow-[0_15px_30px_rgba(27,43,107,0.06)] transition-all duration-300 cursor-pointer group flex flex-col text-right"
              >
                <div className="w-14 h-14 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-2xl mb-6 group-hover:bg-accent group-hover:text-primary transition-colors duration-300">
                  <i className={`${service.icon} text-accent group-hover:text-primary`}></i>
                </div>
                <h3 className="text-gray-900 font-extrabold text-xl mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4 flex-1">
                  {service.description}
                </p>
                <span className="text-accent hover:text-primary font-bold text-xs flex items-center gap-1.5">
                  <span>اعرف المزيد</span>
                  <i className="fa-solid fa-arrow-left text-[10px]"></i>
                </span>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. WHY US / COMPANY OVERVIEW */}
      <section id="why-us" className="py-24 bg-[#F8F9FB] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Column: Premium Images Collage */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[550px]"
            >
              {/* Main Image */}
              <div className="absolute top-0 right-0 w-4/5 h-4/5 rounded-2xl overflow-hidden shadow-xl border-4 border-white">
                <img
                  src="https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80"
                  alt="مكتب صروح الضاحية"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Overlapping Image */}
              <div className="absolute bottom-0 left-0 w-3/5 h-3/5 rounded-2xl overflow-hidden shadow-2xl border-4 border-white z-10 hidden sm:block">
                <img
                  src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80"
                  alt="فريق عمل صروح الضاحية"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Decorative Gold Floating Card */}
              <div className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-primary text-white p-6 rounded-xl shadow-2xl z-20 border border-accent/30 max-w-[200px] text-right hidden lg:block">
                <div className="text-accent text-3xl font-extrabold mb-1">١٥+</div>
                <div className="text-xs font-semibold text-secondary leading-normal">عاماً من الريادة والتميّز في قطاع الخدمات العقارية بالمملكة</div>
              </div>
            </motion.div>

            {/* Right Column: Text Information */}
            <div className="space-y-8 text-right">
              
              <div className="space-y-4">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-accent/15 rounded-md text-accent text-xs font-bold">
                  <i className="fa-solid fa-trophy text-xs"></i>
                  <span>ريادة ثقة مصداقية</span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-primary leading-tight font-sans">
                  لماذا تختار شركة صروح الضاحية العقارية؟
                </h2>
                <p className="text-gray-500 text-sm sm:text-base leading-relaxed">
                  تأسست شركة صروح الضاحية للخدمات العقارية لتكون منارة متميزة للوساطة والتسويق العقاري الحصري في المملكة. نوفر لعملائنا تجربة متميزة وشاملة بفضل فهمنا الدقيق لحركة السوق المحلي والموثوقية المطلقة في كافة المعاملات.
                </p>
              </div>

              {/* 4 bullet points with checkmarks */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { title: 'موثوقية وتراخيص معتمدة', desc: 'نحمل تراخيص رسمية من الهيئة العامة للعقار وكافة معاملاتنا متوافقة مع الأنظمة.' },
                  { title: 'مستشارون عقاريون مؤهلون', desc: 'نخبة من المهندسين والاقتصاديين الذين يرشدونك نحو الخيار الأنسب لميزانيتك.' },
                  { title: 'شبكة علاقات كبرى وسيعة', desc: 'إمكانية الوصول لفرص عقارية استثمارية حصرية لا تعرض في المنصات العامة.' },
                  { title: 'شفافية ومصداقية كاملة', desc: 'لا توجد رسوم خفية أو بنود غير واضحة. رضا عميلنا وشريكنا هو رصيدنا الحقيقي.' }
                ].map((item, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center text-accent shrink-0">
                        <i className="fa-solid fa-shield-halved text-sm"></i>
                      </div>
                      <h4 className="text-gray-900 font-extrabold text-base">{item.title}</h4>
                    </div>
                    <p className="text-gray-500 text-xs sm:text-sm pr-8 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <button
                  onClick={() => onNavigate('about')}
                  className="px-8 py-3.5 bg-accent hover:bg-accent-hover text-primary font-bold text-sm sm:text-base rounded-xl shadow-lg transition-all duration-300"
                >
                  تعرّف على قصتنا ورؤيتنا كاملة
                </button>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS */}
      <section id="testimonials" className="py-24 bg-primary text-white overflow-hidden relative">
        <div className="absolute inset-0 z-0 opacity-10">
          <div className="absolute top-10 right-20 w-72 h-72 bg-accent rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-20 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <SectionHeader
            title="ماذا يقول شراؤنا وعملاؤنا؟"
            subtitle="نعتز بآراء عملائنا الذين شاركونا رحلة البحث والنجاح العقاري، لتصبح شهاداتهم الدافع الأكبر لتقديم الأفضل دائماً."
            light={true}
          />

          {/* Carousel Slider */}
          <div className="max-w-4xl mx-auto relative mt-16 text-center">
            
            {/* Carousel navigation buttons */}
            <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 z-20 flex justify-between px-2 pointer-events-none">
              <button
                onClick={() => setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                className="w-11 h-11 bg-white/10 hover:bg-accent hover:text-primary text-white rounded-xl backdrop-blur-sm flex items-center justify-center transition-all duration-300 pointer-events-auto"
                aria-label="Previous Testimonial"
              >
                <i className="fa-solid fa-chevron-right text-lg rtl-flip"></i>
              </button>
              <button
                onClick={() => setActiveTestimonial((prev) => (prev + 1) % testimonials.length)}
                className="w-11 h-11 bg-white/10 hover:bg-accent hover:text-primary text-white rounded-xl backdrop-blur-sm flex items-center justify-center transition-all duration-300 pointer-events-auto"
                aria-label="Next Testimonial"
              >
                <i className="fa-solid fa-chevron-left text-lg rtl-flip"></i>
              </button>
            </div>

            {/* Testimonial Active Display Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="px-6 sm:px-16"
              >
                {/* Custom premium quote icon */}
                <i className="fa-solid fa-quote-right text-accent text-4xl sm:text-5xl opacity-30 select-none block mb-4 mx-auto text-center"></i>
                
                <p className="text-white/90 text-base sm:text-xl md:text-2xl leading-relaxed italic mb-8">
                  {testimonials[activeTestimonial].text}
                </p>

                {/* Rating stars */}
                <div className="flex items-center justify-center gap-1 text-accent mb-6">
                  {Array.from({ length: testimonials[activeTestimonial].rating }).map((_, i) => (
                    <i key={i} className="fa-solid fa-star text-accent text-sm"></i>
                  ))}
                </div>

                {/* Profile Details */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <div className="w-14 h-14 rounded-full border-2 border-accent overflow-hidden shadow-lg">
                    <img
                      src={testimonials[activeTestimonial].avatar}
                      alt={testimonials[activeTestimonial].name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-right">
                    <h4 className="font-extrabold text-white text-lg">{testimonials[activeTestimonial].name}</h4>
                    <p className="text-secondary text-xs">{testimonials[activeTestimonial].role}</p>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>

            {/* Navigation Dots */}
            <div className="flex justify-center gap-2.5 mt-10">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTestimonial(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    idx === activeTestimonial ? 'bg-accent px-3' : 'bg-white/30 hover:bg-white/50'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* 7. CALL TO ACTION BANNER */}
      <section id="cta-banner" className="relative py-20 bg-accent overflow-hidden font-sans">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-primary via-primary/90 to-transparent"></div>
          <img
            src="https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80"
            alt="صروح الضاحية العقارية"
            className="w-full h-full object-cover mix-blend-overlay opacity-30"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-center text-right text-white">
            
            <div className="lg:col-span-2 space-y-4">
              <h2 className="text-2xl sm:text-4xl font-extrabold leading-tight">
                هل تريد عرض أو بيع عقارك بأفضل قيمة سوقية؟
              </h2>
              <p className="text-secondary text-sm sm:text-base max-w-2xl leading-relaxed">
                دع مستشارينا المعتمدين يتولون عنك عناء التسويق والتفاوض وإنهاء الإفراغ العقاري والمالي. نصل بعقارك السكني أو التجاري إلى آلاف المشترين الجادين بكل موثوقية وأمان.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-end gap-4">
              <button
                onClick={() => onNavigate('sell')}
                className="w-full sm:w-auto px-8 py-4 bg-accent hover:bg-accent-hover text-primary font-extrabold text-base rounded-xl shadow-[0_4px_20px_rgba(245,166,35,0.4)] transition-all duration-300 hover:scale-[1.03] text-center"
              >
                اعرض عقارك الآن
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/15 text-white font-extrabold text-base rounded-xl border border-white/20 transition-all duration-300 hover:scale-[1.03] text-center"
              >
                تواصل معنا
              </button>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
