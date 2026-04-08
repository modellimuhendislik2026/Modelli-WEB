import React, { useState, useEffect } from 'react';
import { Menu, X, Cpu } from 'lucide-react';

const UstMenu: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  const navLinks = [
    { name: 'Ana Sayfa', href: '#' },
    { name: 'Kurumsal', href: '#kurumsal' },
    { name: 'Hizmetlerimiz', href: '#blog' },
    { name: 'Neden Biz?', href: '#benefits' },
    { name: 'İletişim', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Handle Navbar Background
      setScrolled(window.scrollY > 20);

      // Handle Active Section (Scroll Spy)
      const scrollPosition = window.scrollY + 100; // Offset for navbar height

      // Check each section's position
      let currentSection = '';
      for (const link of navLinks) {
        const sectionId = link.href.substring(1);
        const element = document.getElementById(sectionId);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            currentSection = link.href;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    
    const targetId = href.substring(1);
    const element = document.getElementById(targetId);
    
    if (element) {
      // Calculate offset position manually to ensure perfect alignment with fixed header
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    } else if (href === '#') {
       window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/90 backdrop-blur-md border-b border-slate-200/50 py-3 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <a 
              href="#" 
              onClick={(e) => handleLinkClick(e, '#')}
              className="flex items-center gap-2 group"
            >
              <img 
                src="/logo.svg" 
                alt="Modelli Mühendislik" 
                className={`h-10 w-auto transition-all duration-300 ${!scrolled ? 'brightness-0 invert' : ''}`}
                referrerPolicy="no-referrer"
              />
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8">
            <div className="flex items-center gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 ${
                    activeSection === link.href
                      ? 'text-brand-600 font-semibold'
                      : scrolled 
                        ? 'text-slate-600 hover:text-brand-600' 
                        : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </div>
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all shadow-lg hover:shadow-brand-500/25 hover:scale-105 active:scale-95 ${
                scrolled 
                  ? 'bg-brand-600 text-white hover:bg-brand-700' 
                  : 'bg-white text-brand-700 hover:bg-brand-50'
              }`}
            >
              Teklif Alın
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md transition-colors ${scrolled ? 'text-slate-900 hover:bg-slate-100' : 'text-white hover:bg-white/10'}`}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-slate-100 transition-all duration-300 origin-top transform ${isOpen ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0 pointer-events-none'}`}>
        <div className="px-4 pt-2 pb-6 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`block px-4 py-3 text-base font-medium rounded-xl transition-colors ${
                activeSection === link.href 
                  ? 'text-brand-700 bg-brand-50' 
                  : 'text-slate-600 hover:text-brand-600 hover:bg-brand-50'
              }`}
              onClick={(e) => handleLinkClick(e, link.href)}
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 px-2">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="block w-full text-center px-5 py-3 rounded-xl text-base font-semibold bg-brand-600 text-white hover:bg-brand-700 shadow-md transition-transform active:scale-95"
            >
              Teklif Alın
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default UstMenu;