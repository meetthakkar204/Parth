import React from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import { WEDDING_DATA, type Language } from '../data/weddingData';
import { CornerFiligree, DiamondDivider } from './WeddingMotifs';
import { RevealSection } from './RevealSection';

interface VenuesSectionProps {
  lang: Language;
}

export const VenuesSection: React.FC<VenuesSectionProps> = ({ lang }) => {
  const venueList = [
    WEDDING_DATA.venues.deepak,
    WEDDING_DATA.venues['gk-parekh'],
    WEDDING_DATA.venues['rk-mangalam'],
  ];

  return (
    <section id="venues" className="relative bg-champagne py-16 sm:py-24 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <RevealSection className="text-center mb-12 sm:mb-14">
          <p className="eyebrow text-[#8A6B36] mb-2 font-gujarati">
            {lang === 'gu' ? 'ભાવનગર, ગુજરાત' : 'Bhavnagar, Gujarat · Directions'}
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-[#7A2E3A] font-normal font-gujarati-serif">
            {lang === 'gu' ? 'શુભ સ્થળો' : 'Ceremony Venues'}
          </h2>
          <DiamondDivider className="mt-4" />
        </RevealSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {venueList.map((venue, idx) => (
            <RevealSection key={venue.id} delayMs={idx * 90}>
              <article className="festive-card rounded-2xl p-6 sm:p-7 h-full flex flex-col justify-between overflow-hidden">
                <CornerFiligree className="absolute top-1.5 left-1.5 w-12 h-12" />

                <div className="relative z-10 pt-2">
                  <span className="eyebrow text-[#8A6B36] block mb-2 font-gujarati">
                    {lang === 'gu' ? venue.roleGu : venue.roleEn}
                  </span>

                  <h3
                    className={
                      lang === 'gu'
                        ? 'font-gujarati-serif text-2xl text-[#7A2E3A] font-semibold leading-snug'
                        : 'font-display text-2xl sm:text-3xl text-[#7A2E3A] leading-snug'
                    }
                  >
                    {lang === 'gu' ? venue.nameGu : venue.nameEn}
                  </h3>

                  <div className="mt-4 flex items-start gap-2 text-sm text-[#695054] font-gujarati">
                    <MapPin className="w-4 h-4 text-[#7A2E3A] shrink-0 mt-1" />
                    <p>{lang === 'gu' ? venue.addressGu : venue.addressEn}</p>
                  </div>

                  <ul className="mt-5 pt-4 border-t border-[#C9A76A]/40 space-y-1.5 text-xs text-[#2D181C] font-gujarati">
                    {(lang === 'gu' ? venue.occasionsGu : venue.occasionsEn).map((occ) => (
                      <li key={occ} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C9A76A] shrink-0" />
                        <span>{occ}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative z-10 mt-6 pt-2">
                  <a
                    href={venue.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full btn-festive px-5 py-2.5 text-xs tracking-wider uppercase whitespace-nowrap"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#EFE0BE]" />
                    <span className="font-gujarati">
                      {lang === 'gu' ? 'ગુગલ મેપ્સ પર જુઓ' : 'Get Directions'}
                    </span>
                    <ExternalLink className="w-3 h-3 opacity-80" />
                  </a>
                </div>
              </article>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
};
