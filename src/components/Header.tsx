import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/schoolData';

interface HeaderProps {
  activePage: string;
  onNavigate: (pageId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ activePage, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FDD71A] border-b border-[#6D0863]/15 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-4">
        <a
          href="#/"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="flex items-center gap-2.5 shrink-0 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D0863]"
        >
          <img
            src="/assets/aistudio/logo_0582ba92.jpeg"
            alt="Swaranjali Music School logo"
            className="w-11 h-11 lg:w-12 lg:h-12 rounded-full object-cover shrink-0 shadow-sm"
          />
          <span className="font-serif text-xl sm:text-2xl lg:text-[1.65rem] font-bold tracking-tight text-[#6D0863] whitespace-nowrap">
            Swaranjali Music School
          </span>
        </a>

        <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-5 2xl:gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-[13.5px] font-semibold tracking-normal transition-colors duration-150 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D0863] rounded-sm ${
                  isActive
                    ? 'text-[#6D0863]'
                    : 'text-[#333333] hover:text-[#6D0863]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0.5 h-[2px] bg-[#6D0863] transition-transform duration-150 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#6D0863] hover:bg-[#6D0863]/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D0863]"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile Navigation"
          className="xl:hidden bg-[#FFFBE8] border-t border-[#E8E2D8] shadow-lg"
        >
          <div className="max-w-7xl mx-auto px-4 py-3 grid grid-cols-1 sm:grid-cols-2 gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <a
                  key={item.id}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center justify-between px-4 py-3 rounded-lg text-sm font-semibold transition-colors min-h-[44px] ${
                    isActive
                      ? 'bg-[#FDD71A]/35 text-[#6D0863]'
                      : 'text-[#333333] hover:bg-[#FDD71A]/20 hover:text-[#6D0863]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs font-medium text-[#00597A]">Current</span>
                  )}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
};
