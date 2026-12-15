import React from 'react';
import { Check, Copy, MapPin, Phone, RotateCcw, Share2 } from 'lucide-react';
import { WEDDING_DATA, type Language } from '../data/weddingData';
import { DiamondDivider, FloralToran } from './WeddingMotifs';
import { RevealSection } from './RevealSection';

interface ClosingSectionProps {
  lang: Language;
  copied: boolean;
  onCopyLink: () => void;
  onShareWhatsApp: () => void;
  onReplayCover: () => void;
}

export const ClosingSection: React.FC<ClosingSectionProps> = ({
  lang,
  copied,
  onCopyLink,
  onShareWhatsApp,
  onReplayCover,
}) => {
  const { family } = WEDDING_DATA;
  const hosts = lang === 'gu' ? family.nimantrakGu : family.nimantrakEn;

  return (
    <footer
      id="closing"
      className="relative bg-festive text-[#F8F5EC] pt-16 sm:pt-24 pb-12 px-4 sm:px-6 overflow-hidden"
    >
      <FloralToran className="absolute top-0 left-0 right-0 opacity-85" />

      <RevealSection className="relative z-10 max-w-4xl mx-auto text-center pt-4">
        <p className="eyebrow text-[#EFE0BE] mb-2 font-gujarati">
          {lang === 'gu' ? 'સ્નેહ અને આશીર્વાદ સહ' : 'With Love & Blessings'}
        </p>

        {lang === 'gu' ? (
          <h2 className="font-gujarati-serif text-4xl sm:text-6xl text-[#F8F5EC] font-semibold leading-tight">
            ચિ. પાર્થ <span className="text-[#EFE0BE] font-normal mx-1.5">સંગ</span> ચિ. હેલી
          </h2>
        ) : (
          <h2 className="font-calligraphy text-5xl sm:text-7xl text-[#F8F5EC] leading-tight">
            Parth <span className="gold-text">&amp;</span> Heli
          </h2>
        )}

        <p className="font-gujarati text-sm sm:text-base text-[#EFE0BE]/95 mt-4 max-w-2xl mx-auto leading-relaxed">
          {lang === 'gu'
            ? WEDDING_DATA.invitationText.cardClosingGu
            : WEDDING_DATA.invitationText.cardClosingEn}
        </p>

        <DiamondDivider light className="my-6 sm:my-8" />

        {/* Nimantrak & Contact Card */}
        <div className="rounded-3xl border border-[#C9A76A]/65 bg-[#551E27]/70 backdrop-blur-xs p-6 sm:p-9 max-w-2xl mx-auto shadow-xl">
          <p className="eyebrow text-[#EFE0BE] mb-2 font-gujarati">
            {lang === 'gu' ? 'નિમંત્રક' : 'Invited By · Nimantrak'}
          </p>

          <div className="space-y-1 font-gujarati-serif text-lg sm:text-xl text-[#F8F5EC] font-medium">
            {hosts.map((host) => (
              <p key={host}>{host}</p>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-center gap-2 text-xs sm:text-sm text-[#EFE0BE]/90 font-gujarati">
            <MapPin className="w-4 h-4 text-[#C9A76A] shrink-0" />
            <span>
              {lang === 'gu' ? family.residenceAddressGu : family.residenceAddressEn}
            </span>
          </div>

          {/* Phone Contacts */}
          <div className="mt-6 pt-5 border-t border-[#C9A76A]/35">
            <p className="text-xs uppercase tracking-[0.2em] text-[#EFE0BE]/80 mb-3 font-gujarati">
              {lang === 'gu' ? 'સંપર્ક નંબર (મો.)' : 'Contact Numbers'}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
              {family.phones.map((phone) => (
                <a
                  key={phone.tel}
                  href={phone.tel}
                  className="inline-flex items-center gap-2 rounded-full border border-[#C9A76A]/65 bg-[#7A2E3A]/85 px-4 py-2 text-xs sm:text-sm text-[#F8F5EC] hover:bg-[#EFE0BE] hover:text-[#551E27] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span className="font-gujarati">
                    {lang === 'gu' ? phone.displayGu : phone.displayEn}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Share / Copy / Replay */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onShareWhatsApp}
              className="inline-flex items-center gap-2 rounded-full bg-[#EFE0BE] text-[#551E27] px-5 py-2.5 text-xs sm:text-sm font-medium hover:bg-[#F8F5EC] transition-colors cursor-pointer"
            >
              <Share2 className="w-4 h-4 text-[#7A2E3A]" />
              <span className="font-gujarati">
                {lang === 'gu' ? 'WhatsApp પર આમંત્રણ મોકલો' : 'Share on WhatsApp'}
              </span>
            </button>

            <button
              type="button"
              onClick={onCopyLink}
              className="inline-flex items-center gap-2 rounded-full border border-[#EFE0BE]/65 px-5 py-2.5 text-xs sm:text-sm text-[#EFE0BE] hover:bg-[#EFE0BE] hover:text-[#551E27] transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span className="font-gujarati">
                {copied
                  ? lang === 'gu'
                    ? 'લિંક કોપી થઈ!'
                    : 'Copied!'
                  : lang === 'gu'
                    ? 'લિંક કોપી કરો'
                    : 'Copy Invitation Link'}
              </span>
            </button>

            <button
              type="button"
              onClick={onReplayCover}
              className="inline-flex items-center gap-2 rounded-full border border-[#C9A76A]/50 px-4 py-2.5 text-xs text-[#EFE0BE]/85 hover:text-[#EFE0BE] hover:border-[#EFE0BE] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="font-gujarati">
                {lang === 'gu' ? 'કવર ફરી જુઓ' : 'Replay Cover'}
              </span>
            </button>
          </div>
        </div>

        <p className="mt-10 text-xs text-[#EFE0BE]/70 font-gujarati">
          {lang === 'gu'
            ? `${WEDDING_DATA.mantras.ganeshGu} • ${WEDDING_DATA.mantras.kuldeviGu} • ${WEDDING_DATA.family.firm}`
            : `${WEDDING_DATA.mantras.ganeshEn} • ${WEDDING_DATA.mantras.kuldeviEn} • ${WEDDING_DATA.family.firm}`}
        </p>
      </RevealSection>
    </footer>
  );
};
