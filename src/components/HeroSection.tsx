import React from 'react';
import { CalendarHeart, ChevronDown } from 'lucide-react';
import { WEDDING_DATA, type Language } from '../data/weddingData';
import {
  DiamondDivider,
  FloralToran,
  MandalaBackdrop,
  SwastikaMedallion,
} from './WeddingMotifs';

interface HeroSectionProps {
  lang: Language;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang }) => {
  return (
    <section
      id="hero"
      className="relative bg-hero overflow-hidden pt-12 sm:pt-16 pb-16 sm:pb-24 px-4 sm:px-6"
    >
      {/* Top swinging traditional toran */}
      <FloralToran className="absolute top-0 left-0 right-0" />

      {/* Subtle rotating sacred mandala behind hero content */}
      <MandalaBackdrop className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] sm:w-[620px] opacity-25 mandala-spin" />

      <div className="relative z-10 max-w-4xl mx-auto text-center pt-4 sm:pt-6">
        {/* Mantras */}
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[#7A2E3A] font-gujarati-serif text-sm sm:text-base mb-5">
          <span>
            {lang === 'gu' ? WEDDING_DATA.mantras.ganeshGu : WEDDING_DATA.mantras.ganeshEn}
          </span>
          <span className="hidden sm:inline text-[#C9A76A]">•</span>
          <span>
            {lang === 'gu' ? WEDDING_DATA.mantras.kuldeviGu : WEDDING_DATA.mantras.kuldeviEn}
          </span>
        </div>

        {/* Ganesh flanked by Swastika medallions */}
        <div className="flex items-center justify-center gap-4 sm:gap-8 mb-5 sm:mb-7">
          <SwastikaMedallion className="w-10 h-10 sm:w-12 sm:h-12 opacity-90" />
          <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full border border-[#C9A76A] bg-[#F8F5EC] p-1.5 shadow-[0_10px_30px_-14px_rgba(122,46,58,0.45)] overflow-hidden">
            <img
              src="/images/ganesh.jpg"
              alt="Lord Ganesha"
              className="w-full h-full object-contain rounded-full illustration-blend"
            />
          </div>
          <SwastikaMedallion className="w-10 h-10 sm:w-12 sm:h-12 opacity-90" />
        </div>

        {/* Invitation header */}
        <p className="eyebrow text-[#8A6B36] mb-2 font-gujarati">
          {lang === 'gu' ? 'શુભ વિવાહ નિમંત્રણ' : 'Shubh Vivah · Wedding Invitation'}
        </p>

        {/* Couple Grand Script Title */}
        {lang === 'gu' ? (
          <h1 className="font-gujarati-serif text-4xl sm:text-6xl lg:text-7xl text-[#7A2E3A] font-semibold leading-[1.2] px-2">
            {WEDDING_DATA.couple.groom.titleGu}{' '}
            <span className="text-[#8A6B36] font-normal mx-2 text-3xl sm:text-5xl">સંગ</span>{' '}
            {WEDDING_DATA.couple.bride.titleGu}
          </h1>
        ) : (
          <h1 className="font-calligraphy text-6xl sm:text-8xl lg:text-9xl text-[#7A2E3A] leading-[1.05] px-2">
            Parth <span className="gold-text">&amp;</span> Heli
          </h1>
        )}

        <DiamondDivider className="my-5 sm:my-6" />

        {/* Short invitation message */}
        <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg leading-relaxed text-[#695054] font-gujarati px-2">
          {lang === 'gu' ? WEDDING_DATA.invitationText.heroGu : WEDDING_DATA.invitationText.heroEn}
        </p>

        {/* Wedding Date & Location Pill */}
        <div className="mt-6 sm:mt-7 inline-flex flex-col sm:flex-row items-center gap-1.5 sm:gap-3 rounded-2xl sm:rounded-full border border-[#C9A76A]/80 bg-[#FDFBF6]/85 px-5 sm:px-7 py-2.5 shadow-sm">
          <span className="inline-flex items-center gap-2 font-display text-base sm:text-lg font-semibold text-[#7A2E3A] font-gujarati">
            <CalendarHeart className="w-4 h-4 text-[#8A6B36]" />
            {lang === 'gu' ? WEDDING_DATA.weddingDate.fullGu : WEDDING_DATA.weddingDate.fullEn}
          </span>
          <span className="hidden sm:inline text-[#C9A76A]">|</span>
          <span className="text-xs sm:text-sm text-[#695054] font-gujarati">
            {lang === 'gu'
              ? WEDDING_DATA.weddingDate.locationGu
              : WEDDING_DATA.weddingDate.locationEn}
          </span>
        </div>

        {/* Single primary Hero CTA */}
        <div className="mt-7 flex justify-center">
          <a
            href="#events"
            className="inline-flex items-center gap-2 rounded-full btn-festive px-7 py-2.5 text-xs sm:text-sm tracking-wider uppercase"
          >
            <span className="font-gujarati">
              {lang === 'gu' ? 'શુભ અવસરો જુઓ' : 'View Celebrations'}
            </span>
          </a>
        </div>

        {/* Scroll cue */}
        <a
          href="#couple"
          aria-label="Scroll to Couple Introduction"
          className="mt-10 inline-flex flex-col items-center gap-1 text-[#8A6B36] hover:text-[#7A2E3A] transition-colors"
        >
          <span className="text-[11px] tracking-[0.22em] uppercase font-gujarati">
            {lang === 'gu' ? 'આમંત્રણ વાંચો' : 'Explore Invitation'}
          </span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
};
