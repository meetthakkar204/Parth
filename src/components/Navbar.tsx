import React, { useState } from 'react';
import { Languages, Menu, Share2, X } from 'lucide-react';
import type { Language } from '../data/weddingData';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
  onShareWhatsApp: () => void;
}

const NAV_LINKS = [
  { href: '#couple', en: 'Couple', gu: 'નવદંપત્તિ' },
  { href: '#events', en: 'Events', gu: 'શુભ અવસરો' },
  { href: '#yagnopavit', en: 'Yagnopavit', gu: 'યજ્ઞોપવિત' },
  { href: '#venues', en: 'Venues', gu: 'શુભ સ્થળો' },
  { href: '#family', en: 'Family', gu: 'પરિવાર' },
  { href: '#closing', en: 'Contact', gu: 'નિમંત્રક' },
];

export const Navbar: React.FC<NavbarProps> = ({ lang, onToggleLang, onShareWhatsApp }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#F8F5EC]/92 backdrop-blur-md border-b border-[#C9A76A]/45">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Brand Wordmark */}
        <a
          href="#hero"
          className="flex items-center gap-2 text-[#7A2E3A] hover:opacity-85 transition-opacity shrink-0"
        >
          {lang === 'gu' ? (
            <span className="font-gujarati-serif text-xl sm:text-2xl font-semibold leading-none">
              <span className="hidden lg:inline">પાર્થ અને હેલી</span>
              <span className="lg:hidden">પા અને હે</span>
            </span>
          ) : (
            <span className="font-calligraphy text-2xl sm:text-3xl leading-none">
              <span className="hidden lg:inline">Parth &amp; Heli</span>
              <span className="lg:hidden">P &amp; H</span>
            </span>
          )}
        </a>

        {/* Desktop Links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6 xl:gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap text-[#2D181C] hover:text-[#7A2E3A] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1.5px] after:bg-[#C9A76A] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-center"
            >
              <span className={lang === 'gu' ? 'font-gujarati text-sm font-medium' : 'eyebrow'}>
                {lang === 'gu' ? link.gu : link.en}
              </span>
            </a>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onShareWhatsApp}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full btn-festive px-3.5 py-1.5 text-xs tracking-wide whitespace-nowrap cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span className="font-gujarati">
              {lang === 'gu' ? 'શેર કરો' : 'Share'}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleLang}
            aria-label="Switch language between English and Gujarati"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A76A] bg-[#FDFBF6] px-3.5 py-1.5 text-xs text-[#7A2E3A] hover:bg-[#7A2E3A] hover:text-[#F8F5EC] transition-colors whitespace-nowrap cursor-pointer"
          >
            <Languages className="w-3.5 h-3.5" />
            <span className="font-gujarati font-medium">
              {lang === 'en' ? 'ગુજરાતી' : 'English'}
            </span>
          </button>

          {/* Mobile & Tablet Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#C9A76A]/70 text-[#7A2E3A] hover:bg-[#7A2E3A]/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Dropdown Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#F8F5EC] border-t border-[#C9A76A]/45 px-4 py-4 shadow-lg">
          <nav className="flex flex-col items-center gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="w-full text-center py-2 rounded-lg text-[#2D181C] hover:bg-[#EFE8D8]/70 hover:text-[#7A2E3A] transition-colors"
              >
                <span className={lang === 'gu' ? 'font-gujarati text-sm font-medium' : 'eyebrow'}>
                  {lang === 'gu' ? link.gu : link.en}
                </span>
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onShareWhatsApp();
              }}
              className="mt-1 w-full max-w-xs inline-flex items-center justify-center gap-2 rounded-full btn-festive px-5 py-2.5 text-xs tracking-wider uppercase cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span className="font-gujarati">
                {lang === 'gu' ? 'WhatsApp પર શેર કરો' : 'Share on WhatsApp'}
              </span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
