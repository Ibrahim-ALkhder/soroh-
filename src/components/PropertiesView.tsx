import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { properties } from '../data';
import SectionHeader from './SectionHeader';

interface PropertiesViewProps {
  initialFilters: { type: string; location: string; maxPrice: number } | null;
  onSelectProperty: (propertyId: string) => void;
}

export default function PropertiesView({ initialFilters, onSelectProperty }: PropertiesViewProps) {
  // Filters State
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedLocation, setSelectedLocation] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<number>(25000000);
  const [minPrice, setMinPrice] = useState<number>(100000);
  const [selectedBedrooms, setSelectedBedrooms] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('newest'); // newest, cheapest, expensive
  const [isGridView, setIsGridView] = useState<boolean>(true);
  
  // Mobile drawer state
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState<boolean>(false);

  // Favorites state
  const [favorites, setFavorites] = useState<string[]>([]);

  // Pagination state
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 6;

  // Apply initial filters if any
  useEffect(() => {
    if (initialFilters) {
      if (initialFilters.type) setSelectedType(initialFilters.type);
      if (initialFilters.location) setSelectedLocation(initialFilters.location);
      if (initialFilters.maxPrice) setMaxPrice(initialFilters.maxPrice);
    }
  }, [initialFilters]);

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]
    );
  };

  // Filter and sort logic
  const filteredProperties = properties.filter((item) => {
    // Type Filter
    if (selectedType !== 'all' && item.type !== selectedType) return false;
    // Location Filter
    if (selectedLocation !== 'all' && !item.location.includes(selectedLocation)) return false;
    // Price Filter
    if (item.price < minPrice || item.price > maxPrice) return false;
    // Bedrooms Filter
    if (selectedBedrooms !== 'all') {
      if (selectedBedrooms === '4+') {
        if (item.bedrooms < 4) return false;
      } else {
        if (item.bedrooms !== parseInt(selectedBedrooms)) return false;
      }
    }
    return true;
  }).sort((a, b) => {
    if (sortBy === 'cheapest') {
      return a.price - b.price;
    } else if (sortBy === 'expensive') {
      return b.price - a.price;
    } else {
      // newest
      return b.yearBuilt && a.yearBuilt ? b.yearBuilt - a.yearBuilt : 0;
    }
  });

  // Pagination calculation
  const totalItems = filteredProperties.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const paginatedProperties = filteredProperties.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const resetFilters = () => {
    setSelectedType('all');
    setSelectedLocation('all');
    setMinPrice(100000);
    setMaxPrice(25000000);
    setSelectedBedrooms('all');
    setSortBy('newest');
    setCurrentPage(1);
  };

  const handleApplyFilters = () => {
    setCurrentPage(1);
    setIsFilterDrawerOpen(false);
  };

  return (
    <div id="properties-view-container" className="pt-24 min-h-screen font-sans">
      
      {/* Page Header */}
      <section className="bg-primary text-white py-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-20 w-72 h-72 bg-accent rounded-full blur-3xl"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-right flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-secondary text-xs font-semibold mb-3">
              <span className="hover:text-accent cursor-pointer">الرئيسية</span>
              <span>/</span>
              <span className="text-white">تصفح العقارات</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black">جميع العقارات المتاحة</h1>
            <p className="text-secondary text-xs sm:text-sm mt-1">ابحث وصنّف وحدد عقارك المناسب من بين أفضل العروض الحصرية.</p>
          </div>
          <button
            onClick={() => setIsFilterDrawerOpen(true)}
            className="md:hidden self-start flex items-center gap-2 px-4 py-2 bg-accent text-primary rounded-xl font-bold text-sm shadow-md"
          >
            <i className="fa-solid fa-sliders"></i>
            <span>عرض الفلاتر</span>
          </button>
        </div>
      </section>

      {/* Main Catalog Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* 1. FILTER SIDEBAR (Desktop) */}
          <aside className="hidden lg:block bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-8 text-right self-start sticky top-28">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <h3 className="text-primary font-extrabold text-lg flex items-center gap-2">
                <i className="fa-solid fa-sliders text-accent ml-1.5 text-base"></i>
                <span>فرز وتصنيف العقارات</span>
              </h3>
              <button
                onClick={resetFilters}
                className="text-gray-400 hover:text-accent text-xs font-bold transition-colors"
              >
                إعادة ضبط
              </button>
            </div>

            {/* Property Type Filter */}
            <div className="space-y-3">
              <h4 className="text-gray-900 font-extrabold text-sm">نوع العقار</h4>
              <div className="space-y-2">
                {[
                  { id: 'all', label: 'كافة العقارات' },
                  { id: 'villa', label: 'فلل وقصور فاخرة' },
                  { id: 'apartment', label: 'شقق وبنتهاوس' },
                  { id: 'commercial', label: 'مكاتب ومجمعات تجارية' },
                  { id: 'land', label: 'أراضي استثمارية وسكنية' },
                ].map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setSelectedType(type.id)}
                    className={`w-full text-right px-3 py-2 text-xs sm:text-sm rounded-lg border transition-all ${
                      selectedType === type.id
                        ? 'bg-primary/5 border-primary text-primary font-bold'
                        : 'bg-transparent border-gray-100 text-gray-500 hover:bg-gray-50'
                    }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Location / City Filter */}
            <div className="space-y-3">
              <h4 className="text-gray-900 font-extrabold text-sm">الموقع / المدينة</h4>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full px-3 py-2.5 bg-gray-50 border border-gray-100 rounded-xl text-xs sm:text-sm text-gray-700 focus:outline-none focus:border-accent cursor-pointer font-semibold"
              >
                <option value="all">كل مناطق المملكة</option>
                <option value="الرياض">الرياض (شمال ووسط)</option>
                <option value="جدة">جدة (كورنيش وحي الشاطئ)</option>
                <option value="الخبر">الخبر (المنطقة الشرقية)</option>
                <option value="الدمام">الدمام (حي الحمراء)</option>
              </select>
            </div>

            {/* Price Range Slider */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <h4 className="text-gray-900 font-extrabold text-sm">نطاق السعر المطلوب</h4>
                <span className="text-accent text-xs font-black font-mono">
                  {(maxPrice / 1000000).toFixed(1)}M ر.س
                </span>
              </div>
              <input
                type="range"
                min="100000"
                max="25000000"
                step="500000"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-accent bg-gray-200 h-1 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-gray-400 font-semibold font-mono">
                <span>١٠٠ ألف ر.س</span>
                <span>٢٥ مليون ر.س</span>
              </div>
            </div>

            {/* Bedrooms Count */}
            <div className="space-y-3">
              <h4 className="text-gray-900 font-extrabold text-sm">عدد الغرف السكنية</h4>
              <div className="grid grid-cols-5 gap-1 text-center">
                {['all', '1', '2', '3', '4+'].map((bed) => (
                  <button
                    key={bed}
                    onClick={() => setSelectedBedrooms(bed)}
                    className={`py-2 text-xs font-bold rounded-lg border transition-all ${
                      selectedBedrooms === bed
                        ? 'bg-accent/15 border-accent text-accent'
                        : 'bg-transparent border-gray-100 text-gray-400 hover:bg-gray-50'
                    }`}
                  >
                    {bed === 'all' ? 'الكل' : bed}
                  </button>
                ))}
              </div>
            </div>

            {/* Filter Apply button */}
            <button
              onClick={handleApplyFilters}
              className="w-full py-3 bg-accent hover:bg-accent-hover text-primary font-black rounded-xl text-sm shadow-md transition-all hover:scale-[1.02]"
            >
              تطبيق الفلاتر
            </button>
          </aside>

          {/* 2. CATALOG RESULTS GRID */}
          <main className="lg:col-span-3 space-y-6 text-right">
            
            {/* Top Bar Controls */}
            <div className="bg-white px-5 py-4 rounded-xl border border-gray-100 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm">
              <div className="text-gray-500 font-medium">
                تم العثور على <span className="text-primary font-black">{totalItems}</span> عقار متاح
              </div>

              {/* Sorting and Grid Switch */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-gray-400 shrink-0 font-medium font-sans">ترتيب حسب:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => {
                      setSortBy(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="px-2 py-1.5 bg-gray-50 border border-gray-100 rounded-lg text-xs font-semibold text-gray-700 focus:outline-none cursor-pointer"
                  >
                    <option value="newest">العقارات الأحدث</option>
                    <option value="cheapest">الأرخص سعراً</option>
                    <option value="expensive">الأغلى سعراً</option>
                  </select>
                </div>

                {/* Grid vs List View toggle */}
                <div className="flex border border-gray-100 rounded-lg overflow-hidden shrink-0">
                  <button
                    onClick={() => setIsGridView(true)}
                    className={`p-2.5 transition-colors text-xs ${
                      isGridView ? 'bg-primary text-white' : 'bg-gray-50 text-gray-400 hover:text-gray-600'
                    }`}
                    aria-label="Grid View"
                  >
                    <i className="fa-solid fa-table-cells-large"></i>
                  </button>
                  <button
                    onClick={() => setIsGridView(false)}
                    className={`p-2.5 transition-colors text-xs ${
                      !isGridView ? 'bg-primary text-white' : 'bg-gray-50 text-gray-400 hover:text-gray-600'
                    }`}
                    aria-label="List View"
                  >
                    <i className="fa-solid fa-list"></i>
                  </button>
                </div>
              </div>
            </div>

            {/* Property Display List/Grid */}
            {paginatedProperties.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white py-16 px-6 text-center rounded-2xl border border-gray-100 shadow-sm space-y-4"
              >
                <div className="w-16 h-16 bg-accent/10 text-accent rounded-full flex items-center justify-center mx-auto text-2xl">
                  <i className="fa-solid fa-magnifying-glass"></i>
                </div>
                <h3 className="text-gray-900 font-extrabold text-xl">عذراً، لم نجد نتائج تطابق بحثك!</h3>
                <p className="text-gray-400 text-sm max-w-md mx-auto leading-relaxed">
                  حاول ضبط فلاتر البحث أو تغيير نطاق السعر أو اختيار مدينة أخرى للعثور على خيارات ممتازة متاحة.
                </p>
                <button
                  onClick={resetFilters}
                  className="px-6 py-2.5 bg-primary text-white font-bold text-xs sm:text-sm rounded-lg"
                >
                  إعادة تعيين كافة الفلاتر
                </button>
              </motion.div>
            ) : (
              <div className={isGridView ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-6'}>
                <AnimatePresence mode="popLayout">
                  {paginatedProperties.map((property) => {
                    const isFav = favorites.includes(property.id);
                    
                    if (isGridView) {
                      return (
                        <motion.div
                          id={`properties-list-grid-card-${property.id}`}
                          key={property.id}
                          layout
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ duration: 0.4 }}
                          onClick={() => onSelectProperty(property.id)}
                          className="bg-white rounded-2xl shadow-sm hover:shadow-xl overflow-hidden border border-gray-100 group transition-all duration-300 cursor-pointer flex flex-col hover:-translate-y-1.5"
                        >
                          {/* Image & Badge */}
                          <div className="relative h-56 overflow-hidden">
                            <img
                              src={property.images[0]}
                              alt={property.title}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                            />
                            <div className="absolute top-3 right-3 left-3 flex justify-between items-center">
                              <span className="px-2.5 py-0.5 bg-accent/95 backdrop-blur-sm text-primary font-bold text-[11px] rounded-md shadow-sm">
                                {property.statusArabic}
                              </span>
                              <button
                                onClick={(e) => toggleFavorite(property.id, e)}
                                className={`w-8 h-8 rounded-lg bg-white/95 backdrop-blur-sm hover:bg-white flex items-center justify-center shadow-md transition-all ${
                                  isFav ? 'text-red-500 scale-105' : 'text-gray-400 hover:text-red-500'
                                }`}
                              >
                                <i className={`fa-${isFav ? 'solid' : 'regular'} fa-heart text-sm`}></i>
                              </button>
                            </div>

                            {/* Price Label */}
                            <div className="absolute bottom-3 left-3">
                              <span className="px-3 py-1 bg-primary text-white font-black text-xs rounded-md shadow-md">
                                {property.priceFormatted}
                              </span>
                            </div>

                            {/* Property Type Badge */}
                            <div className="absolute bottom-3 right-3">
                              <span className="px-2.5 py-0.5 bg-white/20 backdrop-blur-md text-white border border-white/20 text-[10px] font-bold rounded-md">
                                {property.typeArabic}
                              </span>
                            </div>
                          </div>

                          {/* Info Text */}
                          <div className="p-5 flex-1 flex flex-col">
                            
                            <div className="flex items-center gap-1.5 text-secondary text-[11px] font-bold mb-1.5">
                              <i className="fa-solid fa-location-dot text-accent ml-1 text-xs shrink-0"></i>
                              <span>{property.location}</span>
                            </div>

                            <h3 className="text-gray-900 font-extrabold text-base leading-snug mb-3 group-hover:text-primary transition-colors">
                              {property.title}
                            </h3>

                            {property.area > 0 && (
                              <div className="grid grid-cols-3 gap-1 py-2.5 border-y border-gray-100 text-gray-500 text-[10px] sm:text-xs font-semibold mb-3 text-center">
                                <div className="border-l border-gray-100">
                                  <span>{property.area} م²</span>
                                </div>
                                <div className="border-l border-gray-100">
                                  <span>{property.bedrooms > 0 ? `${property.bedrooms} غرف` : 'أرض فضاء'}</span>
                                </div>
                                <div>
                                  <span>{property.bathrooms > 0 ? `${property.bathrooms} حمامات` : 'فضاء'}</span>
                                </div>
                              </div>
                            )}

                            <div className="mt-auto pt-2 flex items-center justify-between text-xs">
                              <div className="flex items-center gap-1 bg-amber-50 px-1.5 py-0.5 rounded text-amber-600 font-extrabold">
                                <i className="fa-solid fa-star text-amber-500 text-[10px]"></i>
                                <span>{property.rating}</span>
                              </div>
                              <span className="text-primary hover:text-accent font-extrabold flex items-center gap-1 group/btn">
                                <span>تفاصيل</span>
                                <i className="fa-solid fa-chevron-left text-[10px] group-hover/btn:-translate-x-1 transition-transform"></i>
                              </span>
                            </div>

                          </div>
                        </motion.div>
                      );
                    } else {
                      // LIST VIEW
                      return (
                        <motion.div
                          id={`properties-list-list-card-${property.id}`}
                          key={property.id}
                          layout
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 20 }}
                          transition={{ duration: 0.4 }}
                          onClick={() => onSelectProperty(property.id)}
                          className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col sm:flex-row group"
                        >
                          {/* Image Box */}
                          <div className="relative w-full sm:w-72 h-48 sm:h-auto shrink-0 overflow-hidden">
                            <img
                              src={property.images[0]}
                              alt={property.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <span className="absolute top-3 right-3 px-2.5 py-0.5 bg-accent text-primary font-bold text-[11px] rounded shadow-sm">
                              {property.statusArabic}
                            </span>
                          </div>

                          {/* Content Box */}
                          <div className="p-6 flex-1 flex flex-col text-right">
                            <div className="flex items-center justify-between mb-2">
                              <span className="px-2 py-0.5 bg-gray-50 text-secondary border border-gray-100 text-[10px] font-bold rounded">
                                {property.typeArabic}
                              </span>
                              <span className="text-accent font-black font-mono text-base sm:text-lg">
                                {property.priceFormatted}
                              </span>
                            </div>

                            <h3 className="text-gray-900 font-extrabold text-lg group-hover:text-primary transition-colors leading-snug mb-2">
                              {property.title}
                            </h3>

                            <div className="flex items-center gap-1 text-gray-400 text-xs mb-4">
                              <i className="fa-solid fa-location-dot text-accent ml-1 text-xs shrink-0"></i>
                              <span>{property.location}</span>
                            </div>

                            <p className="text-gray-400 text-xs leading-relaxed line-clamp-2 mb-4">
                              {property.description}
                            </p>

                            <div className="mt-auto pt-3 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-gray-500 font-semibold">
                              <div className="flex gap-4">
                                <span><i className="fa-solid fa-ruler-combined ml-1 text-gray-400"></i> {property.area} م²</span>
                                {property.bedrooms > 0 && <span><i className="fa-solid fa-bed ml-1 text-gray-400"></i> {property.bedrooms} غرف</span>}
                                {property.bathrooms > 0 && <span><i className="fa-solid fa-bath ml-1 text-gray-400"></i> {property.bathrooms} حمامات</span>}
                              </div>
                              <button className="text-primary hover:text-accent font-extrabold flex items-center gap-1 self-end">
                                <span>شاهد التفاصيل</span>
                                <i className="fa-solid fa-chevron-left text-[10px]"></i>
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      );
                    }
                  })}
                </AnimatePresence>
              </div>
            )}

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 pt-8">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="w-10 h-10 rounded-xl border border-gray-100 bg-white hover:bg-gray-50 text-gray-500 flex items-center justify-center disabled:opacity-40 transition-colors"
                >
                  <i className="fa-solid fa-chevron-right text-xs"></i>
                </button>
                
                {Array.from({ length: totalPages }).map((_, i) => {
                  const pageNum = i + 1;
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`w-10 h-10 rounded-xl text-sm font-bold transition-all ${
                        currentPage === pageNum
                          ? 'bg-accent text-primary shadow-md shadow-accent/20'
                          : 'border border-gray-100 bg-white hover:bg-gray-50 text-gray-500'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}

                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="w-10 h-10 rounded-xl border border-gray-100 bg-white hover:bg-gray-50 text-gray-500 flex items-center justify-center disabled:opacity-40 transition-colors"
                >
                  <i className="fa-solid fa-chevron-left text-xs"></i>
                </button>
              </div>
            )}

          </main>

        </div>
      </div>

      {/* 3. FILTER MOBILE DRAWER OVERLAY */}
      <AnimatePresence>
        {isFilterDrawerOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFilterDrawerOpen(false)}
              className="fixed inset-0 z-50 bg-black/50 lg:hidden"
            />

            {/* Drawer Body */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 z-51 w-80 bg-white p-6 shadow-2xl flex flex-col lg:hidden text-right overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-6">
                <button
                  onClick={() => setIsFilterDrawerOpen(false)}
                  className="p-1 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-50"
                >
                  <i className="fa-solid fa-xmark text-lg"></i>
                </button>
                <h3 className="text-primary font-black text-base flex items-center gap-2">
                  <i className="fa-solid fa-sliders text-accent ml-1.5 text-base"></i>
                  <span>تصفية النتائج</span>
                </h3>
              </div>

              <div className="flex-1 space-y-6">
                {/* Property Type */}
                <div className="space-y-2">
                  <h4 className="text-gray-900 font-extrabold text-sm">نوع العقار</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'all', label: 'كل العقارات' },
                      { id: 'villa', label: 'فلل وقصور' },
                      { id: 'apartment', label: 'شقق وبنتهاوس' },
                      { id: 'commercial', label: 'مكاتب ومحلات' },
                      { id: 'land', label: 'أراضي' },
                    ].map((type) => (
                      <button
                        key={type.id}
                        onClick={() => setSelectedType(type.id)}
                        className={`text-center px-2 py-2 text-xs rounded-lg border transition-all ${
                          selectedType === type.id
                            ? 'bg-primary/5 border-primary text-primary font-bold'
                            : 'bg-transparent border-gray-100 text-gray-500'
                        }`}
                      >
                        {type.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* City */}
                <div className="space-y-2">
                  <h4 className="text-gray-900 font-extrabold text-sm">المدينة</h4>
                  <select
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-100 rounded-xl text-xs sm:text-sm text-gray-700 focus:outline-none"
                  >
                    <option value="all">كل مدن المملكة</option>
                    <option value="الرياض">الرياض</option>
                    <option value="جدة">جدة</option>
                    <option value="الخبر">الخبر</option>
                    <option value="الدمام">الدمام</option>
                  </select>
                </div>

                {/* Price Limit */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <h4 className="text-gray-900 font-extrabold text-sm">الحد الأقصى للسعر</h4>
                    <span className="text-accent text-xs font-black font-mono">
                      {(maxPrice / 1000000).toFixed(1)}M ر.س
                    </span>
                  </div>
                  <input
                    type="range"
                    min="100000"
                    max="25000000"
                    step="500000"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full accent-accent bg-gray-200 h-1 rounded cursor-pointer"
                  />
                </div>

                {/* Beds */}
                <div className="space-y-2">
                  <h4 className="text-gray-900 font-extrabold text-sm">عدد الغرف السكنية</h4>
                  <div className="grid grid-cols-5 gap-1 text-center">
                    {['all', '1', '2', '3', '4+'].map((bed) => (
                      <button
                        key={bed}
                        onClick={() => setSelectedBedrooms(bed)}
                        className={`py-1.5 text-xs font-bold rounded-lg border transition-all ${
                          selectedBedrooms === bed
                            ? 'bg-accent/15 border-accent text-accent'
                            : 'bg-transparent border-gray-100 text-gray-400'
                        }`}
                      >
                        {bed === 'all' ? 'الكل' : bed}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-gray-100 mt-6 space-y-2">
                <button
                  onClick={handleApplyFilters}
                  className="w-full py-3 bg-accent hover:bg-accent-hover text-primary font-black rounded-xl text-sm"
                >
                  تطبيق الفلاتر وتحديث النتائج
                </button>
                <button
                  onClick={() => {
                    resetFilters();
                    setIsFilterDrawerOpen(false);
                  }}
                  className="w-full py-2 bg-gray-100 text-gray-500 font-bold rounded-xl text-xs"
                >
                  إلغاء وتصفير
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
 
    </div>
  );
}
