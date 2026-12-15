import React from 'react';
import { WEDDING_DATA, type Language } from '../data/weddingData';
import { CornerFiligree, OmCrest } from './WeddingMotifs';
import { RevealSection } from './RevealSection';

interface CoupleSectionProps {
  lang: Language;
}

export const CoupleSection: React.FC<CoupleSectionProps> = ({ lang }) => {
  return (
    <section id="couple" className="relative bg-aurora-light py-16 sm:py-24 px-4 sm:px-6 overflow-hidden">
      <RevealSection className="max-w-5xl mx-auto">
        <OmCrest className="mb-4" />

        <div className="text-center mb-10 sm:mb-12">
          <p className="eyebrow text-[#8A6B36] mb-2 font-gujarati">
            {lang === 'gu' ? 'મંગલ પરિણય · બે પરિવારોનું મિલન' : 'Mangal Parinay · Two Families Become One'}
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-[#7A2E3A] font-normal font-gujarati-serif">
            {lang === 'gu' ? 'શુભ લગ્ન પરિચય' : 'The Groom & The Bride'}
          </h2>
          <p className="font-gujarati text-sm sm:text-base text-[#695054] mt-3 max-w-2xl mx-auto leading-relaxed">
            {lang === 'gu'
              ? WEDDING_DATA.invitationText.cardOpeningGu
              : WEDDING_DATA.invitationText.cardOpeningEn}
          </p>
        </div>

        {/* Framed Luxury Couple Card */}
        <div className="festive-card rounded-2xl p-6 sm:p-10 md:p-12 overflow-hidden">
          <CornerFiligree className="absolute top-1.5 left-1.5 w-14 h-14 sm:w-20 sm:h-20" />
          <CornerFiligree className="absolute bottom-1.5 right-1.5 w-14 h-14 sm:w-20 sm:h-20" flip />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-8 md:gap-6 items-center text-center">
            {/* Groom */}
            <div className="flex flex-col items-center md:px-2">
              <span className="eyebrow text-[#8A6B36] mb-1 font-gujarati">
                {lang === 'gu' ? 'વરરાજા' : 'The Groom'}
              </span>
              {lang === 'gu' ? (
                <h3 className="font-gujarati-serif text-3xl sm:text-4xl text-[#7A2E3A] font-semibold leading-tight mt-1">
                  {WEDDING_DATA.couple.groom.titleGu}
                </h3>
              ) : (
                <>
                  <h3 className="font-calligraphy text-5xl sm:text-6xl text-[#7A2E3A] leading-tight">
                    {WEDDING_DATA.couple.groom.firstEn}
                  </h3>
                  <p className="font-display text-xl text-[#2D181C] font-medium mt-0.5">
                    {WEDDING_DATA.couple.groom.titleEn}
                  </p>
                </>
              )}

              <div className="w-12 h-px bg-[#C9A76A] my-3.5" />

              <p className="font-gujarati text-sm sm:text-[15px] text-[#2D181C] leading-relaxed max-w-xs">
                {lang === 'gu'
                  ? WEDDING_DATA.couple.groom.parentsGu
                  : `${WEDDING_DATA.couple.groom.parentsLabelEn} ${WEDDING_DATA.couple.groom.parentsEn}`}
              </p>
            </div>

            {/* Centerpiece Mandap Couple Artwork */}
            <div className="flex flex-col items-center justify-center mx-auto">
              <div className="relative w-52 h-52 sm:w-64 sm:h-64 rounded-t-full rounded-b-2xl border border-[#C9A76A] bg-[#F8F5EC] p-2 shadow-inner float-soft overflow-hidden">
                <img
                  src="/images/couple-mandap.jpg"
                  alt="Chir. Parth and Chir. Heli under traditional floral mandap"
                  loading="lazy"
                  className="w-full h-full object-contain rounded-t-full rounded-b-xl illustration-blend"
                />
              </div>
            </div>

            {/* Bride */}
            <div className="flex flex-col items-center md:px-2">
              <span className="eyebrow text-[#8A6B36] mb-1 font-gujarati">
                {lang === 'gu' ? 'વધૂ' : 'The Bride'}
              </span>
              {lang === 'gu' ? (
                <h3 className="font-gujarati-serif text-3xl sm:text-4xl text-[#7A2E3A] font-semibold leading-tight mt-1">
                  {WEDDING_DATA.couple.bride.titleGu}
                </h3>
              ) : (
                <>
                  <h3 className="font-calligraphy text-5xl sm:text-6xl text-[#7A2E3A] leading-tight">
                    {WEDDING_DATA.couple.bride.firstEn}
                  </h3>
                  <p className="font-display text-xl text-[#2D181C] font-medium mt-0.5">
                    {WEDDING_DATA.couple.bride.titleEn}
                  </p>
                </>
              )}

              <div className="w-12 h-px bg-[#C9A76A] my-3.5" />

              <p className="font-gujarati text-sm sm:text-[15px] text-[#2D181C] leading-relaxed max-w-xs">
                {lang === 'gu'
                  ? WEDDING_DATA.couple.bride.parentsGu
                  : `${WEDDING_DATA.couple.bride.parentsLabelEn} ${WEDDING_DATA.couple.bride.parentsEn}`}
              </p>
            </div>
          </div>

          {/* Closing Samvat Invitation Line */}
          <div className="relative z-10 mt-8 sm:mt-10 pt-6 border-t border-[#C9A76A]/45 text-center max-w-2xl mx-auto">
            <p className="font-gujarati text-sm sm:text-base text-[#2D181C] leading-relaxed">
              {lang === 'gu'
                ? WEDDING_DATA.invitationText.cardClosingGu
                : WEDDING_DATA.invitationText.cardClosingEn}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#F8F5EC] border border-[#C9A76A]/65 px-4 py-1.5 text-xs sm:text-sm text-[#7A2E3A] font-gujarati">
              <span>
                {lang === 'gu'
                  ? WEDDING_DATA.weddingDate.samvatGu
                  : WEDDING_DATA.weddingDate.samvatEn}
              </span>
            </div>
          </div>
        </div>
      </RevealSection>
    </section>
  );
};
