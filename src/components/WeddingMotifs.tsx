import React from 'react';
import type { EventItem } from '../data/weddingData';

export const MandalaBackdrop: React.FC<{ className?: string; light?: boolean }> = ({
  className = '',
  light = false,
}) => {
  const stroke = light ? '#EFE0BE' : '#C9A76A';
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <g stroke={stroke} strokeWidth="0.8">
        <circle cx="200" cy="200" r="190" strokeDasharray="4 4" />
        <circle cx="200" cy="200" r="165" />
        <circle cx="200" cy="200" r="130" strokeDasharray="2 5" />
        <circle cx="200" cy="200" r="95" />
        <circle cx="200" cy="200" r="55" />
        {Array.from({ length: 16 }).map((_, i) => {
          const angle = i * 22.5;
          return (
            <g key={i} transform={`rotate(${angle} 200 200)`}>
              <path d="M200 12 Q216 55 200 95 Q184 55 200 12 Z" strokeOpacity="0.65" />
              <path d="M200 105 Q210 135 200 160 Q190 135 200 105 Z" strokeOpacity="0.5" />
              <circle cx="200" cy="24" r="2.2" fill={stroke} fillOpacity="0.7" />
            </g>
          );
        })}
      </g>
    </svg>
  );
};

export const FloralToran: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`pointer-events-none select-none overflow-hidden w-full ${className}`} aria-hidden="true">
    <svg
      viewBox="0 0 1200 72"
      preserveAspectRatio="none"
      className="w-full h-11 sm:h-14 md:h-16 toran-swing"
      fill="none"
    >
      {Array.from({ length: 12 }).map((_, i) => {
        const x = i * 100;
        const cx = x + 50;
        return (
          <g key={i}>
            {/* Mango leaf & floral festoon arch */}
            <path
              d={`M${x} 0 Q${cx} 48 ${x + 100} 0`}
              stroke="#C9A76A"
              strokeWidth="1.6"
              fill="none"
            />
            <path
              d={`M${x + 12} 4 Q${cx} 36 ${x + 88} 4`}
              stroke="#7A2E3A"
              strokeWidth="1"
              strokeDasharray="3 4"
              fill="none"
              opacity="0.7"
            />
            {/* Hanging marigold & rose drops */}
            <circle cx={x + 25} cy="16" r="4" fill="#D98A2B" opacity="0.85" />
            <circle cx={x + 75} cy="16" r="4" fill="#D98A2B" opacity="0.85" />
            <circle cx={cx} cy="25" r="5.5" fill="#9E3B4A" />
            <circle cx={cx} cy="25" r="2.5" fill="#EFE0BE" />
            {/* Central hanging bell / tassel */}
            <line x1={cx} y1="30" x2={cx} y2="48" stroke="#C9A76A" strokeWidth="1.2" />
            <path d={`M${cx - 5} 48 L${cx + 5} 48 L${cx + 7} 56 L${cx - 7} 56 Z`} fill="#C9A76A" />
            <circle cx={cx} cy="60" r="2.6" fill="#7A2E3A" />
            {/* Corner joint flower */}
            <circle cx={x} cy="5" r="4.5" fill="#EFE0BE" stroke="#C9A76A" strokeWidth="1" />
          </g>
        );
      })}
    </svg>
  </div>
);

export const CornerFiligree: React.FC<{ className?: string; flip?: boolean }> = ({
  className = '',
  flip = false,
}) => (
  <svg
    viewBox="0 0 90 90"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none select-none ${flip ? 'rotate-180' : ''} ${className}`}
  >
    <path d="M8 8 C28 8 44 14 58 28" stroke="#C9A76A" strokeWidth="1.2" />
    <path d="M8 8 C8 28 14 44 28 58" stroke="#C9A76A" strokeWidth="1.2" />
    <path d="M14 14 Q26 12 30 22 Q20 26 14 14 Z" fill="#C9A76A" fillOpacity="0.28" stroke="#C9A76A" strokeWidth="0.9" />
    <path d="M14 14 Q12 26 22 30 Q26 20 14 14 Z" fill="#7A2E3A" fillOpacity="0.2" stroke="#7A2E3A" strokeWidth="0.9" />
    <circle cx="14" cy="14" r="3.5" fill="#7A2E3A" />
    <circle cx="14" cy="14" r="1.4" fill="#EFE0BE" />
    <circle cx="42" cy="16" r="2" fill="#C9A76A" />
    <circle cx="16" cy="42" r="2" fill="#C9A76A" />
  </svg>
);

export const DiamondDivider: React.FC<{ light?: boolean; className?: string }> = ({
  light = false,
  className = '',
}) => {
  const line = light ? 'bg-[#EFE0BE]/45' : 'bg-[#C9A76A]/65';
  const stroke = light ? '#EFE0BE' : '#C9A76A';
  const dot = light ? '#EFE0BE' : '#7A2E3A';
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className={`h-px w-12 sm:w-20 ${line}`} />
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M10 2 L18 10 L10 18 L2 10 Z" stroke={stroke} strokeWidth="1.2" />
        <circle cx="10" cy="10" r="2.2" fill={dot} />
      </svg>
      <span className={`h-px w-12 sm:w-20 ${line}`} />
    </div>
  );
};

export const OmCrest: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
    <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#C9A76A]" />
    <div className="w-11 h-11 rounded-full border border-[#C9A76A] bg-[#FDFBF6] flex items-center justify-center shadow-sm">
      <span className="font-gujarati-serif text-xl text-[#7A2E3A] leading-none">ૐ</span>
    </div>
    <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#C9A76A]" />
  </div>
);

export const SwastikaMedallion: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 56 56" fill="none" aria-hidden="true" className={className}>
    <circle cx="28" cy="28" r="25" stroke="#C9A76A" strokeWidth="1" strokeDasharray="3 3" />
    <circle cx="28" cy="28" r="20" stroke="#7A2E3A" strokeOpacity="0.35" strokeWidth="1" fill="#FDFBF6" />
    <path
      d="M28 16 V40 M16 28 H40 M28 16 H36 M40 28 V36 M28 40 H20 M16 28 V20"
      stroke="#7A2E3A"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="22" cy="22" r="1.4" fill="#C9A76A" />
    <circle cx="34" cy="22" r="1.4" fill="#C9A76A" />
    <circle cx="22" cy="34" r="1.4" fill="#C9A76A" />
    <circle cx="34" cy="34" r="1.4" fill="#C9A76A" />
  </svg>
);

export const EventMotifIcon: React.FC<{ type: EventItem['iconType']; className?: string }> = ({
  type,
  className = 'w-11 h-11',
}) => {
  switch (type) {
    case 'music':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="21" stroke="#C9A76A" strokeWidth="1.2" fill="#F8F5EC" />
          <path d="M18 32 V17 L32 14 V29" stroke="#7A2E3A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="15.5" cy="32.5" r="3" fill="#7A2E3A" />
          <circle cx="29.5" cy="29.5" r="3" fill="#7A2E3A" />
        </svg>
      );
    case 'mandap':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="21" stroke="#C9A76A" strokeWidth="1.2" fill="#F8F5EC" />
          <path d="M12 20 L24 12 L36 20" stroke="#7A2E3A" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M16 20 V35 M32 20 V35 M12 35 H36" stroke="#7A2E3A" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M17 22 Q24 27 31 22" stroke="#C9A76A" strokeWidth="1.5" />
          <circle cx="24" cy="29" r="2.2" fill="#D98A2B" />
        </svg>
      );
    case 'kalash':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="21" stroke="#C9A76A" strokeWidth="1.2" fill="#F8F5EC" />
          <path d="M19 22 C16 26 17 34 24 34 C31 34 32 26 29 22 Z" stroke="#7A2E3A" strokeWidth="1.7" fill="#C9A76A" fillOpacity="0.25" />
          <circle cx="24" cy="18" r="3" fill="#7A2E3A" />
          <path d="M18 20 Q20 14 24 15 Q28 14 30 20" stroke="#4D7C4D" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'yagnopavit':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="21" stroke="#C9A76A" strokeWidth="1.2" fill="#F8F5EC" />
          <ellipse cx="24" cy="24" rx="8" ry="12" transform="rotate(-28 24 24)" stroke="#7A2E3A" strokeWidth="1.8" />
          <ellipse cx="24" cy="24" rx="5.5" ry="9.5" transform="rotate(-28 24 24)" stroke="#C9A76A" strokeWidth="1.1" strokeDasharray="2 2" />
          <circle cx="24" cy="13.5" r="2" fill="#D98A2B" />
        </svg>
      );
    case 'kashi':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="21" stroke="#C9A76A" strokeWidth="1.2" fill="#F8F5EC" />
          <path d="M14 23 C14 16 18.5 13 24 13 C29.5 13 34 16 34 23 Z" fill="#C9A76A" fillOpacity="0.3" stroke="#7A2E3A" strokeWidth="1.6" />
          <path d="M24 13 V35" stroke="#7A2E3A" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M24 35 C24 36.5 26 36.5 26 35" stroke="#7A2E3A" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="24" cy="11.5" r="1.5" fill="#7A2E3A" />
        </svg>
      );
    case 'feast':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="21" stroke="#C9A76A" strokeWidth="1.2" fill="#F8F5EC" />
          <circle cx="24" cy="25" r="10.5" stroke="#7A2E3A" strokeWidth="1.6" />
          <circle cx="24" cy="25" r="4" stroke="#C9A76A" strokeWidth="1.2" />
          <circle cx="19" cy="20" r="1.8" fill="#7A2E3A" />
          <circle cx="29" cy="20" r="1.8" fill="#7A2E3A" />
          <circle cx="24" cy="31" r="1.8" fill="#D98A2B" />
        </svg>
      );
    case 'haldi':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="21" stroke="#C9A76A" strokeWidth="1.2" fill="#F8F5EC" />
          <path d="M14 24 H34 C33 31 29 34 24 34 C19 34 15 31 14 24 Z" fill="#E3A82B" fillOpacity="0.45" stroke="#7A2E3A" strokeWidth="1.6" />
          <path d="M19 20 Q24 14 29 20" stroke="#D98A2B" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="24" cy="15" r="2" fill="#D98A2B" />
        </svg>
      );
    case 'garba':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="21" stroke="#C9A76A" strokeWidth="1.2" fill="#F8F5EC" />
          <path d="M15 33 L32 15 M16 15 L33 33" stroke="#7A2E3A" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="15.5" cy="14.5" r="2" fill="#C9A76A" />
          <circle cx="32.5" cy="14.5" r="2" fill="#C9A76A" />
          <circle cx="24" cy="35" r="2" fill="#D98A2B" />
        </svg>
      );
    case 'jaan':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="21" stroke="#C9A76A" strokeWidth="1.2" fill="#F8F5EC" />
          <path d="M16 31 C16 22 20 17 24 17 C28 17 32 22 32 31 Z" stroke="#7A2E3A" strokeWidth="1.6" fill="#C9A76A" fillOpacity="0.25" />
          <path d="M24 17 V11 M21 13 L24 10 L27 13" stroke="#7A2E3A" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="24" cy="25" r="2.3" fill="#7A2E3A" />
        </svg>
      );
    case 'hastamelap':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="21" stroke="#C9A76A" strokeWidth="1.2" fill="#F8F5EC" />
          <circle cx="20.5" cy="24" r="7" stroke="#7A2E3A" strokeWidth="1.7" />
          <circle cx="27.5" cy="24" r="7" stroke="#C9A76A" strokeWidth="1.7" />
          <circle cx="24" cy="17" r="2" fill="#7A2E3A" />
        </svg>
      );
  }
};

const PETAL_ITEMS = [
  { left: '6%', delay: '0s', duration: '19s', sway: '35px', color: '#E8A598' },
  { left: '18%', delay: '4s', duration: '22s', sway: '-30px', color: '#E3B448' },
  { left: '34%', delay: '2s', duration: '17s', sway: '45px', color: '#D48A95' },
  { left: '52%', delay: '7s', duration: '21s', sway: '-40px', color: '#E8A598' },
  { left: '68%', delay: '1.5s', duration: '18s', sway: '28px', color: '#E3B448' },
  { left: '84%', delay: '5.5s', duration: '23s', sway: '-35px', color: '#D48A95' },
  { left: '93%', delay: '9s', duration: '20s', sway: '-25px', color: '#E3B448' },
];

export const AmbientPetals: React.FC = () => (
  <div className="fixed inset-0 pointer-events-none overflow-hidden z-[5]" aria-hidden="true">
    {PETAL_ITEMS.map((p, idx) => (
      <span
        key={idx}
        className="ambient-petal absolute -top-8 block w-2.5 h-3.5 rounded-full opacity-0"
        style={
          {
            left: p.left,
            backgroundColor: p.color,
            borderRadius: '60% 40% 65% 35%',
            '--petal-delay': p.delay,
            '--petal-duration': p.duration,
            '--petal-sway': p.sway,
          } as React.CSSProperties
        }
      />
    ))}
  </div>
);
