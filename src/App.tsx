import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Page Views
import HomeView from './components/HomeView';
import AboutView from './components/AboutView';
import PropertiesView from './components/PropertiesView';
import PropertyDetailsView from './components/PropertyDetailsView';
import ServicesView from './components/ServicesView';
import SellPropertyView from './components/SellPropertyView';
import ContactView from './components/ContactView';
import FAQView from './components/FAQView';

type PageId = 'home' | 'about' | 'properties' | 'details' | 'services' | 'sell' | 'contact' | 'faq';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(null);
  const [searchFilters, setSearchFilters] = useState<{ type: string; location: string; maxPrice: number } | null>(null);

  // Quick Contact Modal State
  const [isQuickContactOpen, setIsQuickContactOpen] = useState<boolean>(false);
  const [quickName, setQuickName] = useState<string>('');
  const [quickPhone, setQuickPhone] = useState<string>('');
  const [quickMsg, setQuickMsg] = useState<string>('مرحباً صروح الضاحية، أود الاستفسار عن عروضكم المتاحة.');
  const [isQuickSuccess, setIsQuickSuccess] = useState<boolean>(false);

  // Custom Cursor state (desktop only)
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isMobileDevice, setIsMobileDevice] = useState(true);

  // Detect screen touch availability or screen size for custom cursor
  useEffect(() => {
    const checkMobile = () => {
      setIsMobileDevice(
        window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 1024
      );
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOverClickable = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.tagName === 'SELECT' ||
        target.tagName === 'INPUT' ||
        target.closest('button') ||
        target.closest('a') ||
        target.closest('.cursor-pointer')
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    if (!isMobileDevice) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseover', handleMouseOverClickable);
    }

    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOverClickable);
    };
  }, [isMobileDevice]);

  // Page selection handler
  const handleNavigate = (pageId: string) => {
    setCurrentPage(pageId as PageId);
    if (pageId !== 'properties') {
      setSearchFilters(null);
    }
  };

  // Property selection handler
  const handleSelectProperty = (id: string) => {
    setSelectedPropertyId(id);
    setCurrentPage('details');
  };

  // Home search bar submitted handler
  const handleHomeSearch = (filters: { type: string; location: string; maxPrice: number }) => {
    setSearchFilters(filters);
    setCurrentPage('properties');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Submit quick contact form
  const handleQuickContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickName || !quickPhone) return;
    setIsQuickSuccess(true);
    setTimeout(() => {
      setIsQuickSuccess(false);
      setIsQuickContactOpen(false);
      setQuickName('');
      setQuickPhone('');
    }, 4000);
  };

  // Render correct page body
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomeView
            onNavigate={handleNavigate}
            onSelectProperty={handleSelectProperty}
            onSearch={handleHomeSearch}
          />
        );
      case 'about':
        return <AboutView />;
      case 'properties':
        return (
          <PropertiesView
            initialFilters={searchFilters}
            onSelectProperty={handleSelectProperty}
          />
        );
      case 'details':
        return (
          <PropertyDetailsView
            propertyId={selectedPropertyId || 'prop-1'}
            onSelectProperty={handleSelectProperty}
            onNavigate={handleNavigate}
          />
        );
      case 'services':
        return <ServicesView onNavigate={handleNavigate} />;
      case 'sell':
        return <SellPropertyView />;
      case 'contact':
        return <ContactView />;
      case 'faq':
        return <FAQView onNavigate={handleNavigate} />;
      default:
        return (
          <HomeView
            onNavigate={handleNavigate}
            onSelectProperty={handleSelectProperty}
            onSearch={handleHomeSearch}
          />
        );
    }
  };

  return (
    <div id="sorooh-root-layout" className="relative min-h-screen bg-surface selection:bg-accent selection:text-primary overflow-x-hidden">
      
      {/* 1. CUSTOM DESKTOP CURSOR */}
      {!isMobileDevice && (
        <>
          {/* Main Gold Dot */}
          <motion.div
            id="custom-cursor-dot"
            className="fixed top-0 left-0 w-2.5 h-2.5 bg-accent rounded-full pointer-events-none z-[9999]"
            animate={{
              x: mousePos.x - 5,
              y: mousePos.y - 5,
              scale: isHovered ? 1.5 : 1,
            }}
            transition={{ type: 'spring', stiffness: 500, damping: 28, mass: 0.2 }}
          />
          {/* Soft Gold Outer Halo Ring */}
          <motion.div
            id="custom-cursor-ring"
            className="fixed top-0 left-0 w-8 h-8 border border-accent/40 rounded-full pointer-events-none z-[9998]"
            animate={{
              x: mousePos.x - 16,
              y: mousePos.y - 16,
              scale: isHovered ? 1.6 : 1,
              backgroundColor: isHovered ? 'rgba(245, 166, 35, 0.1)' : 'rgba(245, 166, 35, 0)',
            }}
            transition={{ type: 'spring', stiffness: 250, damping: 20, mass: 0.6 }}
          />
        </>
      )}

      {/* 2. STICKY NAVBAR NAVIGATION */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenQuickContact={() => setIsQuickContactOpen(true)}
      />

      {/* 3. DYNAMIC CONTENT VIEWPORT WITH ENTRANCE EFFECTS */}
      <main id="main-content-wrapper" className="flex-1 pb-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage + (selectedPropertyId || '')}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 4. FOOTER */}
      <Footer onNavigate={handleNavigate} />

      {/* 5. FIXED PERSISTENT FLOATING WHATSAPP BUTTON */}
      <div 
        id="whatsapp-float-container" 
        className="fixed bottom-6 right-6 z-40 group"
      >
        {/* Hover speech tag tooltip */}
        <div className="absolute right-14 bottom-2 bg-primary text-white text-xs font-bold py-1.5 px-3 rounded-lg shadow-md border border-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap hidden sm:block">
          تواصل فوري مع مستشار المبيعات
        </div>
        
        {/* Outer pulse ring */}
        <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-35"></div>
        
        {/* WhatsApp core button link */}
        <a
          href="https://wa.me/966500001111?text=أهلاً%20صروح%20الضاحية،%20أرغب%20في%20معرفة%20المزيد%20عن%20خدماتكم%20العقارية"
          target="_blank"
          rel="noreferrer"
          className="relative w-14 h-14 rounded-full bg-green-600 text-white flex items-center justify-center shadow-[0_4px_20px_rgba(22,163,74,0.4)] hover:bg-green-700 transition-all duration-300 hover:scale-110 active:scale-95 border border-white/15"
          aria-label="Contact Sorooh on WhatsApp"
        >
          <i className="fa-brands fa-whatsapp text-3xl"></i>
        </a>
      </div>

      {/* 6. "تواصل الآن" QUICK MODAL OVERLAY */}
      <AnimatePresence>
        {isQuickContactOpen && (
          <>
            {/* Dark glass backdrop overlay */}
            <motion.div
              id="modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsQuickContactOpen(false)}
              className="fixed inset-0 z-50 bg-[#070b19]/80 backdrop-blur-sm"
            />

            {/* Modal Body Container */}
            <motion.div
              id="quick-contact-modal"
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-51 w-[90%] max-w-lg bg-white p-6 sm:p-8 rounded-2xl shadow-2xl border border-gray-100 text-right"
            >
              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-6">
                <button
                  onClick={() => setIsQuickContactOpen(false)}
                  className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors"
                  aria-label="Close Modal"
                >
                  <i className="fa-solid fa-xmark text-lg"></i>
                </button>
                <div className="flex items-center gap-2">
                  <i className="fa-solid fa-phone text-accent text-lg"></i>
                  <h3 className="text-primary font-black text-lg">طلب تواصل فوري من مستشار</h3>
                </div>
              </div>

              {/* Success Screen Inside Modal */}
              {isQuickSuccess ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto border border-green-200">
                    <i className="fa-solid fa-circle-check text-green-600 text-4xl block"></i>
                  </div>
                  <h4 className="font-extrabold text-green-800 text-lg">تم تسجيل طلب التواصل!</h4>
                  <p className="text-gray-500 text-xs sm:text-sm leading-relaxed max-w-sm mx-auto">
                    سيقوم المستشار العقاري المناوب لمدينة الرياض وجدة بالاتصال بك هاتفياً عبر الرقم المقدم في غضون ١٥ دقيقة كحد أقصى.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleQuickContactSubmit} className="space-y-4">
                  <div className="space-y-1">
                    <label className="block text-gray-700 text-xs font-bold mr-1">الاسم الكريم</label>
                    <input
                      type="text"
                      required
                      placeholder="عبد الرحمن"
                      value={quickName}
                      onChange={(e) => setQuickName(e.target.value)}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:border-accent text-sm"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-gray-700 text-xs font-bold mr-1">رقم الجوال الصحيح</label>
                    <input
                      type="tel"
                      required
                      placeholder="05xxxxxxxx"
                      value={quickPhone}
                      onChange={(e) => setQuickPhone(e.target.value)}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:border-accent text-sm text-right"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-gray-700 text-xs font-bold mr-1">نص الرسالة أو غرض الاستفسار</label>
                    <textarea
                      rows={2}
                      value={quickMsg}
                      onChange={(e) => setQuickMsg(e.target.value)}
                      className="w-full p-3.5 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:border-accent text-sm leading-relaxed"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-3 bg-accent hover:bg-accent-hover text-primary font-black rounded-xl text-sm shadow-md transition-all hover:scale-[1.01] flex items-center justify-center gap-1.5"
                    >
                      <span>اتصل بي الآن</span>
                      <i className="fa-solid fa-phone-flip text-xs"></i>
                    </button>
                  </div>
                  <p className="text-[10px] text-gray-400 text-center leading-normal">
                    * نلتزم بالسرية المطلقة لبياناتك الشخصية وتطبيق لائحة الخصوصية وحماية بيانات المستهلك.
                  </p>
                </form>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
