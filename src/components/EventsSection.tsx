import React from 'react';
import { Clock, MapPin, Sparkles } from 'lucide-react';
import { WEDDING_DATA, type EventDay, type Language } from '../data/weddingData';
import { CornerFiligree, DiamondDivider, EventMotifIcon } from './WeddingMotifs';
import { RevealSection } from './RevealSection';

interface EventsSectionProps {
  lang: Language;
}

const DayHeader: React.FC<{ day: EventDay; lang: Language }> = ({ day, lang }) => (
  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-[#C9A76A]/55 mb-7">
    <div>
      <span className="eyebrow text-[#8A6B36] block mb-1 font-gujarati">
        {lang === 'gu' ? `${day.dayNumberGu} · ${day.dayGu}` : `${day.dayNumber} · ${day.dayEn}`}
      </span>
      <h3 className="font-display text-2xl sm:text-3xl md:text-4xl text-[#7A2E3A] font-normal font-gujarati-serif">
        {lang === 'gu' ? day.dateGu : day.dateEn}
      </h3>
    </div>
    <p className="font-gujarati text-sm sm:text-base italic text-[#695054]">
      {lang === 'gu' ? day.bannerGu : day.bannerEn}
    </p>
  </div>
);

export const EventsSection: React.FC<EventsSectionProps> = ({ lang }) => {
  const day1 = WEDDING_DATA.eventDays[0];
  const day2 = WEDDING_DATA.eventDays[1];
  const day3 = WEDDING_DATA.eventDays[2];

  return (
    <section id="events" className="relative bg-aurora-light py-16 sm:py-24 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <RevealSection className="text-center mb-12 sm:mb-16">
          <p className="eyebrow text-[#8A6B36] mb-2 font-gujarati">
            {lang === 'gu' ? 'માંગલિક પ્રસંગો' : 'Manglik Prasango · Wedding Schedule'}
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#7A2E3A] font-normal font-gujarati-serif">
            {lang === 'gu' ? 'શુભ અવસરો' : 'The Celebrations'}
          </h2>
          <DiamondDivider className="mt-4" />
        </RevealSection>

        <div className="space-y-16 sm:space-y-20">
          {/* DAY 1 — Featured Wide Horizontal Prelude Card */}
          <RevealSection>
            <DayHeader day={day1} lang={lang} />
            {day1.events.map((ev) => {
              const venue = WEDDING_DATA.venues[ev.venueId];
              return (
                <div
                  key={ev.id}
                  className="festive-card rounded-2xl p-6 sm:p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 overflow-hidden"
                >
                  <CornerFiligree className="absolute top-1.5 left-1.5 w-12 h-12 sm:w-16 sm:h-16" />
                  <div className="relative z-10 flex items-start sm:items-center gap-4 sm:gap-5">
                    <EventMotifIcon type={ev.iconType} className="w-14 h-14 shrink-0" />
                    <div>
                      <h4
                        className={
                          lang === 'gu'
                            ? 'font-gujarati-serif text-2xl sm:text-3xl text-[#7A2E3A] font-semibold leading-tight'
                            : 'font-display text-2xl sm:text-3xl text-[#7A2E3A] leading-tight'
                        }
                      >
                        {lang === 'gu' ? ev.nameGu : ev.nameEn}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#695054] mt-1 font-gujarati">
                        {lang === 'gu' ? ev.subtitleGu : ev.subtitleEn}
                      </p>
                    </div>
                  </div>

                  <div className="relative z-10 flex flex-col sm:flex-row md:flex-col lg:flex-row items-start sm:items-center md:items-end lg:items-center gap-4 sm:gap-6 w-full md:w-auto pt-4 md:pt-0 border-t md:border-t-0 border-[#C9A76A]/35">
                    <div className="space-y-1.5 text-sm">
                      <div className="inline-flex items-center gap-2 rounded-full bg-[#7A2E3A] text-[#F8F5EC] px-3.5 py-1 text-xs font-medium">
                        <Clock className="w-3.5 h-3.5 text-[#EFE0BE]" />
                        <span className="font-gujarati">
                          {lang === 'gu' ? ev.timeGu : ev.timeEn}
                        </span>
                      </div>
                      <div className="flex items-start gap-2 text-[#2D181C] pt-1">
                        <MapPin className="w-4 h-4 text-[#8A6B36] shrink-0 mt-0.5" />
                        <div className="font-gujarati text-xs sm:text-sm">
                          <span className="font-semibold block">
                            {lang === 'gu' ? venue.nameGu : venue.nameEn}
                          </span>
                          <span className="text-[#695054]">
                            {lang === 'gu' ? venue.addressGu : venue.addressEn}
                          </span>
                        </div>
                      </div>
                    </div>

                    <a
                      href={venue.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full btn-outline-festive px-4 py-2 text-xs tracking-wide whitespace-nowrap shrink-0"
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      <span className="font-gujarati">
                        {lang === 'gu' ? 'સ્થળ નકશો' : 'Get Directions'}
                      </span>
                    </a>
                  </div>
                </div>
              );
            })}
          </RevealSection>

          {/* DAY 2 — Jharokha Arch Grid for All 5 Events */}
          <RevealSection>
            <DayHeader day={day2} lang={lang} />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
              {day2.events.map((ev) => {
                const venue = WEDDING_DATA.venues[ev.venueId];
                return (
                  <article
                    key={ev.id}
                    className="arch-card pt-10 pb-7 px-6 flex flex-col items-center text-center justify-between"
                  >
                    <div className="flex flex-col items-center">
                      <EventMotifIcon
                        type={ev.iconType}
                        className="w-14 h-14 mb-4 transition-transform duration-500 hover:scale-110"
                      />
                      {(ev.badgeEn || ev.badgeGu) && (
                        <span className="mb-2 inline-block rounded-full border border-[#C9A76A]/80 bg-[#F8F5EC] px-3 py-0.5 text-[11px] font-medium text-[#7A2E3A] font-gujarati">
                          {lang === 'gu' ? ev.badgeGu : ev.badgeEn}
                        </span>
                      )}
                      <h4
                        className={
                          lang === 'gu'
                            ? 'font-gujarati-serif text-xl sm:text-2xl text-[#7A2E3A] font-semibold'
                            : 'font-display text-2xl sm:text-3xl text-[#7A2E3A]'
                        }
                      >
                        {lang === 'gu' ? ev.nameGu : ev.nameEn}
                      </h4>
                      <p className="text-xs text-[#695054] italic mt-1 font-gujarati">
                        {lang === 'gu' ? ev.subtitleGu : ev.subtitleEn}
                      </p>

                      <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#7A2E3A] text-[#F8F5EC] px-4 py-1 text-xs font-medium shadow-xs">
                        <Clock className="w-3 h-3 text-[#EFE0BE]" />
                        <span className="font-gujarati">
                          {lang === 'gu' ? ev.timeGu : ev.timeEn}
                        </span>
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#C9A76A]/35 w-full text-xs text-[#695054] font-gujarati">
                      <span className="font-medium text-[#2D181C] block">
                        {lang === 'gu' ? venue.nameGu : venue.nameEn}
                      </span>
                      <span className="block mt-0.5">
                        {lang === 'gu' ? venue.addressGu : venue.addressEn}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </RevealSection>

          {/* DAY 3 — THE WEDDING DAY (Visually Special Royal Maroon & Gold Frame) */}
          <RevealSection>
            <DayHeader day={day3} lang={lang} />
            <div className="relative rounded-3xl bg-festive text-[#F8F5EC] p-6 sm:p-10 md:p-12 border border-[#C9A76A] shadow-[0_24px_48px_-20px_rgba(85,30,39,0.55)] overflow-hidden">
              {/* Decorative Inner Gold Frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 sm:inset-4 rounded-2xl border border-[#EFE0BE]/35"
              />

              <div className="relative z-10 text-center max-w-2xl mx-auto mb-8 sm:mb-10">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A76A]/70 bg-[#551E27]/80 px-4 py-1 text-xs tracking-[0.2em] uppercase text-[#EFE0BE] mb-3 font-gujarati">
                  <Sparkles className="w-3.5 h-3.5" />
                  {lang === 'gu' ? 'શુભ લગ્નોત્સવ' : 'The Royal Wedding Day'}
                </span>
                {lang === 'gu' ? (
                  <h4 className="font-gujarati-serif text-3xl sm:text-5xl text-[#EFE0BE] font-semibold">
                    શુભ વિવાહ · ચિ. પાર્થ સંગ ચિ. હેલી
                  </h4>
                ) : (
                  <h4 className="font-calligraphy text-4xl sm:text-6xl text-[#EFE0BE]">
                    Shubh Vivah · Parth &amp; Heli
                  </h4>
                )}
                <p className="font-gujarati text-sm sm:text-base text-[#F8F5EC]/90 mt-2">
                  {lang === 'gu'
                    ? WEDDING_DATA.weddingDate.samvatGu
                    : WEDDING_DATA.weddingDate.samvatEn}
                </p>
              </div>

              <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6">
                {day3.events.map((ev) => {
                  const venue = WEDDING_DATA.venues[ev.venueId];
                  return (
                    <div
                      key={ev.id}
                      className={`rounded-2xl p-6 sm:p-7 border transition-transform duration-300 hover:-translate-y-1 ${
                        ev.highlight
                          ? 'bg-[#FDFBF6] text-[#2D181C] border-[#EFE0BE] shadow-lg'
                          : 'bg-[#551E27]/75 text-[#F8F5EC] border-[#C9A76A]/55'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3.5">
                          <EventMotifIcon type={ev.iconType} className="w-12 h-12 shrink-0" />
                          <div>
                            <h5
                              className={`${
                                lang === 'gu'
                                  ? 'font-gujarati-serif text-xl sm:text-2xl font-semibold'
                                  : 'font-display text-2xl sm:text-3xl leading-tight'
                              } ${ev.highlight ? 'text-[#7A2E3A]' : 'text-[#EFE0BE]'}`}
                            >
                              {lang === 'gu' ? ev.nameGu : ev.nameEn}
                            </h5>
                          </div>
                        </div>
                        {ev.highlight && (
                          <span className="rounded-full bg-[#7A2E3A] text-[#EFE0BE] px-2.5 py-0.5 text-[10px] tracking-wider uppercase font-medium shrink-0 font-gujarati">
                            {lang === 'gu' ? 'શુભ મુહુર્ત' : 'Muhurat'}
                          </span>
                        )}
                      </div>

                      <p
                        className={`text-xs sm:text-sm mt-3 font-gujarati ${
                          ev.highlight ? 'text-[#695054]' : 'text-[#F8F5EC]/80'
                        }`}
                      >
                        {lang === 'gu' ? ev.subtitleGu : ev.subtitleEn}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-medium font-gujarati ${
                            ev.highlight
                              ? 'bg-[#7A2E3A] text-[#F8F5EC]'
                              : 'bg-[#EFE0BE] text-[#551E27]'
                          }`}
                        >
                          <Clock className="w-3.5 h-3.5" />
                          {lang === 'gu' ? ev.timeGu : ev.timeEn}
                        </span>
                      </div>

                      <div
                        className={`mt-4 pt-3 border-t text-xs font-gujarati ${
                          ev.highlight
                            ? 'border-[#C9A76A]/45 text-[#695054]'
                            : 'border-[#EFE0BE]/20 text-[#F8F5EC]/85'
                        }`}
                      >
                        <span className="font-semibold block">
                          {lang === 'gu'
                            ? `શુભ લગ્ન સ્થળ : ${venue.nameGu}`
                            : `Wedding Venue: ${venue.nameEn}`}
                        </span>
                        <span>{lang === 'gu' ? venue.addressGu : venue.addressEn}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Direct Wedding Venue Directions */}
              <div className="relative z-10 mt-8 text-center">
                <a
                  href={WEDDING_DATA.venues['rk-mangalam'].mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#EFE0BE] text-[#551E27] px-6 py-2.5 text-xs sm:text-sm font-medium tracking-wide hover:bg-[#F8F5EC] transition-colors shadow-md"
                >
                  <MapPin className="w-4 h-4 text-[#7A2E3A]" />
                  <span className="font-gujarati">
                    {lang === 'gu'
                      ? 'શુભ લગ્ન સ્થળનો નકશો (આર.કે. મંગલમ હોલ)'
                      : 'Get Directions to R.K. Mangalam Hall'}
                  </span>
                </a>
              </div>
            </div>
          </RevealSection>
        </div>
      </div>
    </section>
  );
};
