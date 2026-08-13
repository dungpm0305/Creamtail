import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { navigationLinks } from '../services/staticData';
import { useUiStore } from '../store/uiStore';
import { cn } from '../utils/cn';

export const Navbar: React.FC = () => {
  const location = useLocation();
  const { isMobileMenuOpen, toggleMobileMenu, closeMobileMenu } = useUiStore();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={cn(
        "fixed z-50 transition-all duration-500 ease-in-out",
        isScrolled 
          ? "top-4 left-4 right-4 md:left-1/2 md:right-auto md:-translate-x-1/2 md:w-[95%] lg:max-w-6xl bg-white/10 backdrop-blur-lg shadow-[0_8px_32px_rgba(0,0,0,0.2)] py-1.5 md:py-1 rounded-full border border-white/20" 
          : "top-0 left-0 right-0 w-full bg-transparent pt-4"
      )}
    >
      <div className={cn(
        "mx-auto flex items-center justify-between transition-all duration-500 ease-in-out",
        isScrolled ? "h-14 md:h-16 px-6 lg:px-8" : "h-16 md:h-20 max-w-[1440px] px-4 md:px-8 lg:px-12"
      )}>
        {/* Left: Logo */}
        <div className="flex-1 flex justify-start">
          <Link to="/" className="flex items-center gap-2" onClick={closeMobileMenu}>
            <img src="/logo.png" alt="Creamtail Logo" className="h-10 md:h-12 object-contain" />
          </Link>
        </div>

        {/* Center: Desktop Navigation */}
        <nav className="hidden md:flex flex-1 justify-center gap-6 lg:gap-8">
          {navigationLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-[15px] font-semibold transition-all relative py-2 whitespace-nowrap",
                  isActive ? "text-secondary" : "text-cream opacity-80 hover:opacity-100 hover:text-cream"
                )}
              >
                {link.label}
                {/* Active Indicator Line */}
                {isActive && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-secondary rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Button & Mobile Toggle */}
        <div className="flex-1 flex justify-end items-center gap-4">
          <Link to="/products" className="hidden md:flex">
            <button className="bg-secondary text-cream hover:bg-[#d01368] transition-colors rounded-full px-6 py-2.5 text-sm font-bold shadow-[0_4px_14px_0_rgba(236,22,120,0.39)] hover:shadow-[0_6px_20px_rgba(236,22,120,0.23)] whitespace-nowrap">
              Khám Phá Sản Phẩm
            </button>
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            className="flex items-center justify-center md:hidden text-cream"
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <nav className="md:hidden border-t border-white/10 bg-primary p-4 flex flex-col gap-4">
          {navigationLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "block text-base font-semibold transition-colors",
                location.pathname === link.path ? "text-secondary" : "text-cream opacity-80"
              )}
              onClick={closeMobileMenu}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
};
