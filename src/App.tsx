import { useCallback, useEffect, useState } from 'react';
import { Pause, Volume2 } from 'lucide-react';
import { OpeningCover } from './components/OpeningCover';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CoupleSection } from './components/CoupleSection';
import { CountdownSection } from './components/CountdownSection';
import { EventsSection } from './components/EventsSection';
import { YagnopavitSection } from './components/YagnopavitSection';
import { VenuesSection } from './components/VenuesSection';
import { FamilySection } from './components/FamilySection';
import { ClosingSection } from './components/ClosingSection';
import { AmbientPetals } from './components/WeddingMotifs';
import { weddingMusic } from './utils/musicEngine';
import type { Language } from './data/weddingData';

export function App() {
  const [coverOpen, setCoverOpen] = useState(true);
  const [lang, setLang] = useState<Language>('en');
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    return () => {
      weddingMusic.stop();
    };
  }, []);

  const handleOpenInvitation = useCallback((withMusic: boolean) => {
    setCoverOpen(false);
    if (withMusic) {
      const started = weddingMusic.start();
      setMusicPlaying(started);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleToggleMusic = useCallback(() => {
    if (weddingMusic.isPlaying()) {
      weddingMusic.stop();
      setMusicPlaying(false);
    } else {
      const started = weddingMusic.start();
      setMusicPlaying(started);
    }
  }, []);

  const handleToggleLang = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'gu' : 'en'));
  }, []);

  const handleCopyLink = useCallback(async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      const input = document.createElement('input');
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  }, []);

  const handleShareWhatsApp = useCallback(() => {
    const shareUrl = window.location.href;
    const message =
      lang === 'gu'
        ? [
            '।। શ્રી ગણેશાય નમઃ ।।',
            '',
            'સહર્ષ ખુશાલી સાથે જણાવવાનું કે પજવાણી પરિવારના આંગણે',
            '*ચિ. પાર્થ સંગ ચિ. હેલી* ના શુભ લગ્ન (તા. ૨-૨-૨૦૨૭, મંગળવાર)',
            'તેમજ *ચિ. જીલ* ના યજ્ઞોપવિત સંસ્કાર (તા. ૧-૨-૨૦૨૭, સોમવાર) નિર્ધાર્યા છે.',
            '',
            'આમંત્રણ જોવા અને સ્થળની વિગત માટે નીચેની લિંક ખોલશોજી:',
            shareUrl,
            '',
            'નિમંત્રક: ધર્મેશભાઈ તથા જીતેન્દ્રભાઈ પજવાણી (અધેવાડા, ભાવનગર)',
          ].join('\n')
        : [
            '|| Shree Ganeshay Namah ||',
            '',
            'Pajwani Parivar joyfully invites you to the wedding of',
            '*Chir. Parth & Chir. Heli* on Tuesday, 2 February 2027,',
            'and the Yagnopavit Sanskar of *Chir. Jeel* on Monday, 1 February 2027.',
            '',
            'View full invitation, schedule & venue directions:',
            shareUrl,
            '',
            'Invited By: Dharmeshbhai & Jitendrabhai Pajwani (Adhevada, Bhavnagar)',
          ].join('\n');

    const waUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  }, [lang]);

  const handleReplayCover = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCoverOpen(true);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#F8F5EC] text-[#2D181C]">
      {coverOpen && (
        <OpeningCover
          lang={lang}
          onToggleLang={handleToggleLang}
          onOpen={handleOpenInvitation}
        />
      )}

      <AmbientPetals />

      <Navbar
        lang={lang}
        onToggleLang={handleToggleLang}
        onShareWhatsApp={handleShareWhatsApp}
      />

      <main>
        <HeroSection lang={lang} />
        <CoupleSection lang={lang} />
        <CountdownSection lang={lang} />
        <YagnopavitSection lang={lang} />
        <EventsSection lang={lang} />
        <VenuesSection lang={lang} />
        <FamilySection lang={lang} />
      </main>

      <ClosingSection
        lang={lang}
        copied={copied}
        onCopyLink={handleCopyLink}
        onShareWhatsApp={handleShareWhatsApp}
        onReplayCover={handleReplayCover}
      />

      {/* Floating Background Music Toggle (visible after opening cover) */}
      {!coverOpen && (
        <button
          type="button"
          onClick={handleToggleMusic}
          aria-label={musicPlaying ? 'Pause wedding music' : 'Play wedding music'}
          title={musicPlaying ? 'Pause Music' : 'Play Wedding Music'}
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#7A2E3A] text-[#EFE0BE] border border-[#C9A76A] px-3.5 py-3 shadow-[0_8px_24px_rgba(85,30,39,0.45)] hover:bg-[#551E27] transition-all cursor-pointer"
        >
          {musicPlaying ? (
            <>
              <Pause className="w-4 h-4" />
              <span className="hidden sm:inline text-xs tracking-wide font-gujarati">
                {lang === 'gu' ? 'સંગીત બંધ' : 'Pause Music'}
              </span>
            </>
          ) : (
            <>
              <Volume2 className="w-4 h-4" />
              <span className="hidden sm:inline text-xs tracking-wide font-gujarati">
                {lang === 'gu' ? 'સંગીત ચાલુ' : 'Play Music'}
              </span>
            </>
          )}
        </button>
      )}
    </div>
  );
}

export default App;
