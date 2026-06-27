import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  onOpenQuickContact: () => void;
}

// Custom Premium Hamburger-to-X Animation with motion lines
const HamburgerIcon = ({ isOpen }: { isOpen: boolean }) => {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="relative z-50">
      <motion.line
        x1="4"
        y1="6"
        x2="20"
        y2="6"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        animate={{
          y1: isOpen ? 12 : 6,
          y2: isOpen ? 12 : 6,
          rotate: isOpen ? 45 : 0,
        }}
        style={{ originX: '12px', originY: '6px' }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
      />
      <motion.line
        x1="4"
        y1="12"
        x2="20"
        y2="12"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        animate={{
          opacity: isOpen ? 0 : 1,
          scaleX: isOpen ? 0 : 1,
        }}
        transition={{ duration: 0.2, ease: 'easeInOut' }}
      />
      <motion.line
        x1="4"
        y1="18"
        x2="20"
        y2="18"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        animate={{
          y1: isOpen ? 12 : 18,
          y2: isOpen ? 12 : 18,
          rotate: isOpen ? -45 : 0,
        }}
        style={{ originX: '12px', originY: '18px' }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
      />
    </svg>
  );
};

export default function Navbar({ currentPage, onNavigate, onOpenQuickContact }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navItems = [
    { id: 'home', label: 'الرئيسية' },
    { id: 'about', label: 'من نحن' },
    { id: 'properties', label: 'العقارات' },
    { id: 'services', label: 'خدماتنا' },
    { id: 'sell', label: 'بيع عقارك' },
    { id: 'faq', label: 'الأسئلة الشائعة' },
    { id: 'contact', label: 'تواصل معنا' },
  ];

  const handleNavItemClick = (pageId: string) => {
    onNavigate(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Menu Animation Variants
  const menuVariants = {
    hidden: { opacity: 0, x: '100%' },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: 'spring',
        stiffness: 140,
        damping: 20,
        staggerChildren: 0.08,
        delayChildren: 0.15,
      },
    },
    exit: {
      opacity: 0,
      x: '100%',
      transition: {
        ease: 'easeInOut',
        duration: 0.3,
        staggerChildren: 0.05,
        staggerDirection: -1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: 35 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: 'spring', stiffness: 120, damping: 14 },
    },
    exit: { opacity: 0, x: 35, transition: { duration: 0.2 } },
  };

  return (
    <>
      <header
        id="main-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled || mobileMenuOpen
            ? 'bg-primary/95 backdrop-blur-md shadow-lg py-3 border-b border-accent/20'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Logo / Company Identity */}
            <div 
              id="logo-container"
              className="flex items-center gap-3 cursor-pointer select-none"
              onClick={() => handleNavItemClick('home')}
            >
              <div className="relative w-11 h-11 bg-accent rounded-xl flex items-center justify-center shadow-[0_4px_20px_rgba(245,166,35,0.3)] border border-white/20 overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary to-accent opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                <span className="text-white font-serif text-2xl font-black tracking-tighter drop-shadow-md">ص</span>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-primary rotate-45 transform"></div>
                <div className="absolute -top-1 -left-1 w-3 h-3 bg-white rotate-45 transform"></div>
              </div>
              <div className="flex flex-col text-right">
                <span className="text-white font-extrabold text-xl tracking-tight leading-none font-sans drop-shadow-sm">
                  صروح <span className="text-accent">الضاحية</span>
                </span>
                <span className="text-secondary text-[10px] font-semibold mt-1 tracking-widest leading-none">
                  للخدمات العقارية • SOROOH
                </span>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <nav id="desktop-nav" className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <button
                    id={`nav-link-${item.id}`}
                    key={item.id}
                    onClick={() => handleNavItemClick(item.id)}
                    className={`relative px-4 py-2 text-[15px] font-medium transition-colors duration-300 ${
                      isActive ? 'text-accent' : 'text-white hover:text-accent/80'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.div
                        layoutId="activeUnderline"
                        className="absolute bottom-0 left-2 right-2 h-0.5 bg-accent"
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* CTA Button Desktop */}
            <div id="cta-desktop-container" className="hidden lg:flex items-center gap-5">
              <a
                href="https://wa.me/966500001111"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-white/90 hover:text-accent font-sans text-sm font-semibold transition-colors duration-300"
              >
                <i className="fa-solid fa-phone text-accent"></i>
                <span className="font-mono">966500001111</span>
              </a>
              <button
                id="cta-connect-btn"
                onClick={onOpenQuickContact}
                className="relative px-6 py-2.5 bg-accent hover:bg-accent-hover text-primary font-bold text-[14px] rounded-lg shadow-[0_4px_15px_rgba(245,166,35,0.25)] hover:shadow-[0_6px_20px_rgba(245,166,35,0.4)] transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-1.5"
              >
                <span>تواصل الآن</span>
                <i className="fa-solid fa-arrow-up-right-from-square text-xs"></i>
              </button>
            </div>

            {/* Mobile Menu Button / Compact controls */}
            <div id="mobile-menu-btn-container" className="lg:hidden flex items-center gap-3">
              <button
                id="cta-connect-mobile"
                onClick={onOpenQuickContact}
                className="px-3 py-1.5 bg-accent text-primary font-bold text-xs rounded-md shadow-sm hover:bg-accent-hover active:scale-95 transition-all"
              >
                تواصل الآن
              </button>
              <button
                id="hamburger-btn"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-white hover:bg-white/10 active:scale-90 transition-all focus:outline-none"
                aria-label="Toggle Menu"
              >
                <HamburgerIcon isOpen={mobileMenuOpen} />
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Elegant Full-Screen Slide-Out Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-menu"
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-40 bg-primary/98 backdrop-blur-xl lg:hidden flex flex-col pt-28 px-6 pb-8 overflow-y-auto"
          >
            {/* Nav list elements */}
            <div className="flex flex-col gap-2 mt-2">
              {navItems.map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <motion.button
                    id={`mobile-nav-link-${item.id}`}
                    key={item.id}
                    variants={itemVariants}
                    onClick={() => handleNavItemClick(item.id)}
                    className={`w-full text-right py-3.5 px-5 rounded-xl text-lg font-bold transition-all duration-300 flex items-center justify-between ${
                      isActive 
                        ? 'bg-accent/15 text-accent border-r-4 border-accent' 
                        : 'text-white/90 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive ? (
                      <i className="fa-solid fa-chevron-left text-xs text-accent"></i>
                    ) : (
                      <i className="fa-solid fa-arrow-left text-xs opacity-0 hover:opacity-100 text-white/40 transition-opacity"></i>
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* Footer info in the slide-out */}
            <motion.div 
              variants={itemVariants}
              className="mt-auto pt-8 space-y-4"
            >
              <div className="h-px bg-white/10 w-full"></div>
              <div className="flex items-center justify-between px-2 text-sm">
                <span className="text-secondary">تواصل معنا مباشرة</span>
                <a href="tel:+966500001111" className="text-accent font-bold font-mono">
                  966 50 000 1111 <i className="fa-solid fa-phone text-xs mr-1"></i>
                </a>
              </div>
              <a
                href="https://wa.me/966500001111"
                target="_blank"
                rel="noreferrer"
                className="w-full py-4 bg-green-600 hover:bg-green-700 active:scale-95 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg transition-all"
              >
                <i className="fa-brands fa-whatsapp text-xl"></i>
                <span>محادثة واتساب فورية</span>
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
