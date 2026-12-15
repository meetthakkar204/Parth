import React, { useState } from 'react';
import { WEDDING_DATA, type Language } from '../data/weddingData';
import { FloralToran, MandalaBackdrop, DiamondDivider } from './WeddingMotifs';
import { Volume2, VolumeX } from 'lucide-react';

interface OpeningCoverProps {
  lang: Language;
  onToggleLang: () => void;
  onOpen: (withMusic: boolean) => void;
}

export const OpeningCover: React.FC<OpeningCoverProps> = ({ lang, onToggleLang, onOpen }) => {
  const [opening, setOpening] = useState(false);

  const handleOpen = (withMusic: boolean) => {
    if (opening) return;
    setOpening(true);
    window.setTimeout(() => {
      onOpen(withMusic);
    }, 950);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Cover"
      className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center"
    >
      {/* Left & Right Curtain Panels */}
      <div
        className={`absolute inset-y-0 left-0 w-1/2 bg-festive border-r border-[#C9A76A]/55 transition-transform duration-[1000ms] ease-[cubic-bezier(0.7,0,0.2,1)] ${
          opening ? '-translate-x-full' : 'translate-x-0'
        }`}
      />
      <div
        className={`absolute inset-y-0 right-0 w-1/2 bg-festive border-l border-[#C9A76A]/55 transition-transform duration-[1000ms] ease-[cubic-bezier(0.7,0,0.2,1)] ${
          opening ? 'translate-x-full' : 'translate-x-0'
        }`}
      />

      {/* Content overlay that fades cleanly as curtains part */}
      <div
        className={`relative z-10 w-full h-full overflow-y-auto flex flex-col items-center justify-between px-4 py-4 sm:py-6 text-center text-[#F8F5EC] transition-opacity duration-500 ${
          opening ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <FloralToran className="absolute top-0 left-0 right-0 opacity-85" />

        <MandalaBackdrop
          light
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] sm:w-[580px] opacity-15 mandala-spin"
        />

        {/* Top Bar with Language Toggle */}
        <div className="relative z-10 w-full max-w-xl flex items-center justify-between pt-7 sm:pt-9 px-2 shrink-0">
          <span className="eyebrow text-[#EFE0BE]/85 hidden sm:inline font-gujarati">
            {lang === 'gu' ? 'શુભ વિવાહ' : 'Shubh Vivah'}
          </span>
          <button
            type="button"
            onClick={onToggleLang}
            className="mx-auto sm:mx-0 inline-flex items-center gap-1.5 rounded-full border border-[#C9A76A]/70 bg-[#551E27]/80 px-4 py-1 text-xs font-gujarati text-[#EFE0BE] hover:bg-[#EFE0BE] hover:text-[#551E27] transition-colors cursor-pointer"
          >
            {lang === 'en' ? 'ગુજરાતી' : 'English'}
          </button>
          <span className="eyebrow text-[#EFE0BE]/85 hidden sm:inline font-gujarati">
            {lang === 'gu' ? 'ભાવનગર' : 'Bhavnagar'}
          </span>
        </div>

        {/* Centerpiece */}
        <div className="relative z-10 flex flex-col items-center max-w-lg mx-auto my-auto px-3 py-1.5">
          {/* Traditional Ganesh Illustration inside warm ivory medallion */}
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#F8F5EC] border-2 border-[#C9A76A] p-1.5 shadow-[0_0_28px_rgba(239,224,190,0.3)] mb-2 sm:mb-3 overflow-hidden">
            <img
              src="/images/ganesh.jpg"
              alt="Shree Ganeshay Namah"
              className="w-full h-full object-contain rounded-full illustration-blend"
            />
          </div>

          <p className="font-gujarati-serif text-base sm:text-lg text-[#EFE0BE] tracking-wide mb-0.5">
            {lang === 'gu' ? WEDDING_DATA.mantras.ganeshGu : WEDDING_DATA.mantras.ganeshEn}
          </p>
          <p className="font-gujarati text-xs sm:text-sm text-[#EFE0BE]/80 mb-2 sm:mb-2.5">
            {lang === 'gu' ? WEDDING_DATA.mantras.kuldeviGu : WEDDING_DATA.mantras.kuldeviEn}
          </p>

          <p className="eyebrow text-[#EFE0BE]/90 mb-1.5 font-gujarati">
            {lang === 'gu' ? 'પજવાણી પરિવારનું ભાવભર્યું નિમંત્રણ' : 'Pajwani Parivar Joyfully Invites You'}
          </p>

          {lang === 'gu' ? (
            <h1 className="font-gujarati-serif text-4xl sm:text-6xl leading-[1.2] text-[#F8F5EC] drop-shadow-sm font-semibold">
              ચિ. પાર્થ <span className="text-[#EFE0BE] font-normal mx-1.5">સંગ</span> ચિ. હેલી
            </h1>
          ) : (
            <h1 className="font-calligraphy text-5xl sm:text-6xl md:text-7xl leading-[1.04] text-[#F8F5EC] drop-shadow-sm">
              Parth <span className="gold-text">&amp;</span> Heli
            </h1>
          )}

          <DiamondDivider light className="my-2.5 sm:my-3.5" />

          <p className="font-display text-base sm:text-xl tracking-wide text-[#F8F5EC]/95 font-gujarati">
            {lang === 'gu'
              ? WEDDING_DATA.weddingDate.samvatGu
              : `${WEDDING_DATA.weddingDate.fullEn} · Bhavnagar, Gujarat`}
          </p>

          {/* Animated Open Invitation Button */}
          <div className="mt-4 sm:mt-5 flex flex-col items-center gap-2">
            <button
              type="button"
              onClick={() => handleOpen(true)}
              className="seal-pulse group relative inline-flex items-center gap-2.5 rounded-full bg-[#EFE0BE] px-7 sm:px-9 py-3 sm:py-3.5 text-[#551E27] font-medium tracking-wider uppercase text-xs sm:text-sm shadow-xl hover:bg-[#F8F5EC] transition-all cursor-pointer"
            >
              <Volume2 className="w-4 h-4 text-[#7A2E3A]" />
              <span className="font-gujarati">
                {lang === 'gu' ? 'આમંત્રણ ખોલો' : 'Open Invitation'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleOpen(false)}
              className="inline-flex items-center gap-1.5 text-xs text-[#EFE0BE]/80 hover:text-[#EFE0BE] underline-offset-4 hover:underline transition-colors cursor-pointer py-0.5"
            >
              <VolumeX className="w-3.5 h-3.5" />
              <span className="font-gujarati">
                {lang === 'gu' ? 'સંગીત વગર પ્રવેશો' : 'Open without music'}
              </span>
            </button>
          </div>
        </div>

        {/* Bottom line */}
        <p className="relative z-10 text-[11px] sm:text-xs text-[#EFE0BE]/80 font-gujarati pb-2 shrink-0">
          {lang === 'gu'
            ? WEDDING_DATA.family.residenceAddressGu
            : WEDDING_DATA.family.residenceAddressEn}
        </p>
      </div>
    </div>
  );
};
