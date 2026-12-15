import React from 'react';
import { Building2, HeartHandshake } from 'lucide-react';
import { WEDDING_DATA, type Language } from '../data/weddingData';
import { CornerFiligree, DiamondDivider } from './WeddingMotifs';
import { RevealSection } from './RevealSection';

interface FamilySectionProps {
  lang: Language;
}

export const FamilySection: React.FC<FamilySectionProps> = ({ lang }) => {
  const { family } = WEDDING_DATA;
  const snehadhinLeft = lang === 'gu' ? family.snehadhinLeftGu : family.snehadhinLeftEn;
  const snehadhinRight = lang === 'gu' ? family.snehadhinRightGu : family.snehadhinRightEn;
  const satkarLeft =
    lang === 'gu' ? family.snehathiSatkarsheLeftGu : family.snehathiSatkarsheLeftEn;
  const satkarRight =
    lang === 'gu' ? family.snehathiSatkarsheRightGu : family.snehathiSatkarsheRightEn;

  return (
    <section id="family" className="relative bg-aurora-light py-16 sm:py-24 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <RevealSection className="text-center mb-12">
          <p className="eyebrow text-[#8A6B36] mb-2 font-gujarati">
            {lang === 'gu' ? 'પજવાણી પરિવાર' : 'Pajwani Parivar · Traditional Invitation'}
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-[#7A2E3A] font-normal font-gujarati-serif">
            {lang === 'gu' ? 'પરિવાર પરિચય અને સત્કાર' : 'Family Invitation & Blessings'}
          </h2>
          <DiamondDivider className="mt-4" />
        </RevealSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {/* Card 1: સ્નેહાધિન (Snehadhin) & Firm */}
          <RevealSection>
            <article className="festive-card rounded-2xl p-6 sm:p-8 h-full flex flex-col justify-between overflow-hidden">
              <CornerFiligree className="absolute top-1.5 left-1.5 w-12 h-12" />
              <CornerFiligree className="absolute bottom-1.5 right-1.5 w-12 h-12" flip />

              <div className="relative z-10">
                <div className="text-center mb-5">
                  <span className="eyebrow text-[#8A6B36] block mb-1 font-gujarati">
                    {lang === 'gu' ? 'વડીલોના આશીર્વાદ સહ' : 'With Blessings of Elders'}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl text-[#7A2E3A] font-semibold font-gujarati-serif">
                    {lang === 'gu' ? 'સ્નેહાધિન' : 'Snehadhin · Family Elders'}
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2 text-sm text-[#2D181C] font-gujarati leading-relaxed">
                  <ul className="space-y-2">
                    {snehadhinLeft.map((name) => (
                      <li key={name} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C9A76A] mt-2 shrink-0" />
                        <span>{name}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="space-y-2">
                    {snehadhinRight.map((name) => (
                      <li key={name} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C9A76A] mt-2 shrink-0" />
                        <span>{name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Firm */}
              <div className="relative z-10 mt-7 pt-5 border-t border-[#C9A76A]/45 text-center">
                <p className="font-gujarati-serif text-base font-semibold text-[#7A2E3A] mb-1">
                  {lang === 'gu' ? 'ફર્મ' : 'Family Enterprise'}
                </p>
                <p className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-[#2D181C]">
                  <Building2 className="w-4 h-4 text-[#8A6B36]" />
                  <span>{family.firm}</span>
                </p>
              </div>
            </article>
          </RevealSection>

          {/* Card 2: સ્નેહથી સત્કારશે (Snehathi Satkarshe) & ટહુકો (shown only in Gujarati mode) */}
          <RevealSection delayMs={100}>
            <article className="festive-card rounded-2xl p-6 sm:p-8 h-full flex flex-col justify-between overflow-hidden">
              <CornerFiligree className="absolute top-1.5 left-1.5 w-12 h-12" />
              <CornerFiligree className="absolute bottom-1.5 right-1.5 w-12 h-12" flip />

              <div className="relative z-10">
                <div className="text-center mb-5">
                  <span className="eyebrow text-[#8A6B36] block mb-1 font-gujarati">
                    {lang === 'gu' ? 'હાર્દિક સ્વાગત' : 'Welcoming With Love'}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl text-[#7A2E3A] font-semibold font-gujarati-serif">
                    {lang === 'gu' ? 'સ્નેહથી સત્કારશે' : 'Warmly Welcoming You'}
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2 text-sm text-[#2D181C] font-gujarati leading-relaxed">
                  <ul className="space-y-2">
                    {satkarLeft.map((name) => (
                      <li key={name} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C9A76A] mt-2 shrink-0" />
                        <span>{name}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="space-y-2">
                    {satkarRight.map((name) => (
                      <li key={name} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C9A76A] mt-2 shrink-0" />
                        <span>{name}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Traditional Gujarati Tahuko — enabled only in Gujarati mode */}
                {lang === 'gu' && (
                  <div className="mt-7 pt-5 border-t border-[#C9A76A]/45 text-center">
                    <h4 className="font-gujarati-serif text-xl text-[#7A2E3A] font-semibold mb-2">
                      ટહુકો
                    </h4>
                    <p className="font-gujarati text-sm text-[#2D181C] italic leading-relaxed">
                      {family.tahukoVerseGu}
                    </p>
                    <p className="font-gujarati text-xs sm:text-sm font-medium text-[#7A2E3A] mt-2.5">
                      {family.tahukoChildrenGu}
                    </p>
                  </div>
                )}
              </div>

              {/* No Gifts / Chandla Note */}
              <div className="relative z-10 mt-6 rounded-xl border border-[#C9A76A]/70 bg-[#F8F5EC] px-4 py-3 text-center">
                <p className="inline-flex items-center justify-center gap-2 font-gujarati text-sm font-semibold text-[#7A2E3A]">
                  <HeartHandshake className="w-4 h-4 text-[#8A6B36] shrink-0" />
                  <span>{lang === 'gu' ? family.noGiftNoteGu : family.noGiftNoteEn}</span>
                </p>
              </div>
            </article>
          </RevealSection>
        </div>
      </div>
    </section>
  );
};
