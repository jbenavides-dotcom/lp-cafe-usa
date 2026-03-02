import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { NAV_LINKS } from '../constants';
import Logo from './Logo';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-brand-dark/95 backdrop-blur-xl py-2 sm:py-3 shadow-xl'
          : 'bg-transparent py-4 sm:py-6 lg:py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center">
        <a href="#hero" className="flex items-center group" aria-label="La Palma & El Tucán - Home">
          <Logo size="md" />
        </a>

        <div className="flex items-center gap-6 lg:gap-10">
          <div className="hidden lg:flex items-center space-x-10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`text-[10px] font-bold transition-colors uppercase tracking-[0.3em] ${
                  scrolled ? 'text-white hover:text-brand-gold' : 'text-white/80 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <a
            href="#order"
            className="hidden sm:flex items-center gap-2 bg-brand-gold hover:bg-brand-gold/80 text-brand-dark px-4 sm:px-6 py-2.5 sm:py-3 text-[9px] sm:text-[10px] font-bold uppercase tracking-widest transition-all shadow-lg active:scale-95 rounded-lg"
            aria-label="Order specialty coffee"
          >
            <ShoppingBag className="w-4 h-4" />
            Order Now
          </a>

          <button
            className="lg:hidden text-white p-2 -mr-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute top-full left-0 right-0 bg-brand-dark/98 backdrop-blur-xl border-t border-white/5 transition-all duration-300 overflow-hidden ${
          isOpen ? 'max-h-[100vh]' : 'max-h-0'
        }`}
      >
        <div className="flex flex-col p-6 sm:p-10 space-y-6 sm:space-y-8 min-h-[60vh]">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xl sm:text-2xl font-serif text-white hover:text-brand-gold transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#order"
            onClick={() => setIsOpen(false)}
            className="bg-brand-gold hover:bg-brand-gold/80 text-brand-dark px-6 py-4 sm:py-5 text-center text-xs font-bold uppercase tracking-widest mt-4 active:scale-95 transition-transform rounded-xl flex items-center justify-center gap-2 w-full"
          >
            <ShoppingBag className="w-5 h-5" />
            Order Now
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
