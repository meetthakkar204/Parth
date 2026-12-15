import React from 'react';
import { Clock, MapPin, Sparkles } from 'lucide-react';
import { WEDDING_DATA, type Language } from '../data/weddingData';
import { CornerFiligree, DiamondDivider } from './WeddingMotifs';
import { RevealSection } from './RevealSection';

interface YagnopavitSectionProps {
  lang: Language;
}

export const YagnopavitSection: React.FC<YagnopavitSectionProps> = ({ lang }) => {
  const yag = WEDDING_DATA.yagnopavit;
  const venue = WEDDING_DATA.venues[yag.venueId];

  return (
    <section
      id="yagnopavit"
      className="relative bg-[#F4EFE2] border-y border-[#C9A76A]/45 py-16 sm:py-24 px-4 sm:px-6 overflow-hidden"
    >
      <RevealSection className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A76A] bg-[#FDFBF6] px-4 py-1 text-[11px] tracking-[0.22em] uppercase text-[#8A6B36] mb-3 font-gujarati">
            <Sparkles className="w-3.5 h-3.5 text-[#7A2E3A]" />
            {lang === 'gu' ? 'પાવન ઉપનયન સંસ્કાર' : 'Sacred Thread Ceremony'}
          </span>
          <h2 className="font-display text-4xl sm:text-5xl text-[#7A2E3A] font-normal font-gujarati-serif">
            {lang === 'gu' ? yag.titleGu : yag.titleEn}
          </h2>
          <DiamondDivider className="mt-4" />
        </div>

        <div className="festive-card rounded-3xl p-6 sm:p-10 md:p-12 overflow-hidden">
          <CornerFiligree className="absolute top-1.5 left-1.5 w-14 h-14 sm:w-20 sm:h-20" />
          <CornerFiligree className="absolute bottom-1.5 right-1.5 w-14 h-14 sm:w-20 sm:h-20" flip />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-[260px_1fr] gap-8 sm:gap-10 items-center">
            {/* Illustration */}
            <div className="flex flex-col items-center">
              <div className="w-52 h-52 sm:w-60 sm:h-60 rounded-t-full rounded-b-2xl border border-[#C9A76A] bg-[#F8F5EC] p-2 shadow-inner overflow-hidden">
                <img
                  src="/images/yagnopavit.jpg"
                  alt="Chir. Jeel Yagnopavit Sanskar illustration"
                  loading="lazy"
                  className="w-full h-full object-contain rounded-t-full rounded-b-xl illustration-blend"
                />
              </div>
              <p className="mt-3 font-gujarati text-xs text-[#8A6B36] text-center">
                {lang === 'gu' ? yag.dateGu : yag.dateEn}
              </p>
            </div>

            {/* Details */}
            <div className="text-center md:text-left">
              <p className="font-gujarati text-xs sm:text-sm text-[#695054]">
                {lang === 'gu'
                  ? WEDDING_DATA.invitationText.cardOpeningGu
                  : WEDDING_DATA.invitationText.cardOpeningEn}
              </p>

              <p className="font-gujarati text-sm sm:text-base text-[#2D181C] font-medium mt-2">
                {lang === 'gu' ? yag.parentsGu : yag.parentsEn}
              </p>

              <h3
                className={
                  lang === 'gu'
                    ? 'font-gujarati-serif text-3xl sm:text-4xl text-[#7A2E3A] font-bold mt-4'
                    : 'font-display text-3xl sm:text-4xl text-[#7A2E3A] font-semibold mt-4'
                }
              >
                {lang === 'gu' ? yag.childNameGu : yag.childNameEn}
              </h3>

              <p className="font-gujarati text-sm text-[#2D181C] mt-3 leading-relaxed">
                {lang === 'gu' ? yag.samvatGu : yag.samvatEn}{' '}
                <span className="font-medium text-[#7A2E3A]">
                  {lang === 'gu' ? yag.blessingRequestGu : yag.blessingRequestEn}
                </span>
              </p>

              {/* Ceremony Timings */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {yag.ceremonies.map((c) => (
                  <div
                    key={c.nameEn}
                    className="rounded-xl border border-[#C9A76A]/65 bg-[#F8F5EC] p-4 text-left"
                  >
                    <p
                      className={
                        lang === 'gu'
                          ? 'font-gujarati-serif text-base sm:text-lg font-semibold text-[#7A2E3A]'
                          : 'font-display text-xl font-semibold text-[#7A2E3A]'
                      }
                    >
                      {lang === 'gu' ? c.nameGu : c.nameEn}
                    </p>
                    <div className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#2D181C]">
                      <Clock className="w-3.5 h-3.5 text-[#8A6B36]" />
                      <span className="font-gujarati">
                        {lang === 'gu' ? c.timeGu : c.timeEn}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Venue & Directions */}
              <div className="mt-6 pt-4 border-t border-[#C9A76A]/45 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start justify-center md:justify-start gap-2 text-left">
                  <MapPin className="w-4 h-4 text-[#7A2E3A] shrink-0 mt-1" />
                  <div className="text-xs sm:text-sm font-gujarati">
                    <span className="font-semibold text-[#2D181C] block">
                      {lang === 'gu' ? venue.nameGu : venue.nameEn}
                    </span>
                    <span className="text-[#695054]">
                      {lang === 'gu' ? venue.addressGu : venue.addressEn}
                    </span>
                  </div>
                </div>

                <a
                  href={venue.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full btn-festive px-5 py-2 text-xs tracking-wide whitespace-nowrap shrink-0"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span className="font-gujarati">
                    {lang === 'gu' ? 'સ્થળ નકશો' : 'Get Directions'}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>
    </section>
  );
};
