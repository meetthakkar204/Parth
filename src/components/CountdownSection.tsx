import React, { useEffect, useState } from 'react';
import { WEDDING_DATA, type Language } from '../data/weddingData';
import { DiamondDivider, MandalaBackdrop } from './WeddingMotifs';
import { RevealSection } from './RevealSection';

interface CountdownSectionProps {
  lang: Language;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  arrived: boolean;
}

function getISTCountdown(): TimeLeft {
  const targetMs = new Date(WEDDING_DATA.hastamelapIsoIST).getTime();
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, arrived: false };
}

function toGujaratiDigits(value: number): string {
  const map = ['૦', '૧', '૨', '૩', '૪', '૫', '૬', '૭', '૮', '૯'];
  return String(value)
    .padStart(2, '0')
    .replace(/\d/g, (d) => map[Number(d)]);
}

export const CountdownSection: React.FC<CountdownSectionProps> = ({ lang }) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getISTCountdown());

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(getISTCountdown());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const units = [
    { value: timeLeft.days, en: 'Days', gu: 'દિવસ' },
    { value: timeLeft.hours, en: 'Hours', gu: 'કલાક' },
    { value: timeLeft.minutes, en: 'Minutes', gu: 'મિનિટ' },
    { value: timeLeft.seconds, en: 'Seconds', gu: 'સેકન્ડ' },
  ];

  return (
    <section
      aria-label="Wedding Countdown"
      className="relative bg-festive text-[#F8F5EC] py-14 sm:py-20 px-4 sm:px-6 overflow-hidden"
    >
      <MandalaBackdrop
        light
        className="absolute -left-28 sm:-left-40 top-1/2 -translate-y-1/2 w-64 sm:w-96 opacity-15 mandala-spin"
      />
      <MandalaBackdrop
        light
        className="absolute -right-28 sm:-right-40 top-1/2 -translate-y-1/2 w-64 sm:w-96 opacity-15 mandala-spin-reverse"
      />

      <RevealSection className="relative z-10 max-w-4xl mx-auto text-center">
        <p className="eyebrow text-[#EFE0BE] mb-2 font-gujarati">
          {lang === 'gu'
            ? 'હસ્તમેળાપના શુભ મુહુર્તની ક્ષણો'
            : 'Counting Every Moment to Hastamelap'}
        </p>
        <h2 className="font-display text-3xl sm:text-5xl font-normal text-[#F8F5EC] font-gujarati-serif">
          {lang === 'gu'
            ? 'તા. ૨ ફેબ્રુઆરી ૨૦૨૭ · સવારે ૧૧-૩૫ કલાકે'
            : '2 February 2027 · 11:35 AM IST'}
        </h2>

        <DiamondDivider light className="my-5 sm:my-6" />

        {timeLeft.arrived ? (
          <div className="inline-block rounded-2xl border border-[#C9A76A]/65 bg-[#551E27]/70 px-8 py-6">
            <p className="font-calligraphy text-4xl sm:text-5xl text-[#EFE0BE]">
              {lang === 'gu' ? 'શુભ લગ્નોત્સવનો પાવન દિવસ!' : 'Shubh Vivah Day Has Arrived!'}
            </p>
            <p className="font-gujarati text-base text-[#F8F5EC]/90 mt-2">
              {lang === 'gu'
                ? 'શુભ લગ્નોત્સવનો પાવન દિવસ પધારી ચૂક્યો છે — આપના આશીર્વાદની અભિલાષા સહ.'
                : 'The auspicious wedding day has arrived — seeking your warm blessings.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-5 max-w-2xl mx-auto mt-6">
            {units.map((u) => (
              <div
                key={u.en}
                className="rounded-2xl border border-[#C9A76A]/55 bg-[#551E27]/65 backdrop-blur-xs py-5 px-3 shadow-[inset_0_0_0_1px_rgba(239,224,190,0.12)]"
              >
                <div className="font-display text-4xl sm:text-5xl font-semibold text-[#EFE0BE] tabular-nums leading-none">
                  {lang === 'gu'
                    ? toGujaratiDigits(u.value)
                    : String(u.value).padStart(2, '0')}
                </div>
                <div className="mt-2.5 text-xs tracking-[0.2em] uppercase text-[#F8F5EC]/85 font-gujarati">
                  {lang === 'gu' ? u.gu : u.en}
                </div>
              </div>
            ))}
          </div>
        )}
      </RevealSection>
    </section>
  );
};
