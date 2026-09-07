import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, Droplets, Play, Pause, Headphones, Mic, Radio, Send, ExternalLink } from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { useLanguage } from '../i18n/LanguageContext';
import { useSiteSettings } from '../sanity/useSanityData';

export default function LearnPage() {
  const { language, t } = useLanguage();
  const { settings } = useSiteSettings();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [audioTab, setAudioTab] = useState('playlist'); // 'playlist' | 'podcast'

  const spotifyPlaylistUrl =
    settings.spotifyPlaylistUrl ||
    'https://open.spotify.com/playlist/0DFICFE2hgMizCZ5JNzVdc?si=u25tphOOSf-AllOsooDuKw&utm_source=whatsapp&pi=S3pDWYXcQeivA';
  const spotifyPodcastUrl = settings.spotifyPodcastUrl || '';
  const substackUrl =
    settings.substackUrl || 'https://substack.com/@theheartritual';

  const getSpotifyEmbedUrl = (url) => {
    if (!url) return 'https://open.spotify.com/embed/playlist/0DFICFE2hgMizCZ5JNzVdc?utm_source=generator&theme=0';
    if (url.includes('/embed/')) return url;
    const match = url.match(/open\.spotify\.com\/(playlist|track|album|artist)\/([a-zA-Z0-9]+)/);
    if (match) {
      return `https://open.spotify.com/embed/${match[1]}/${match[2]}?utm_source=generator&theme=0`;
    }
    return url;
  };

  const handleSubstackSubmit = (e) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      const target = substackUrl.includes('?')
        ? `${substackUrl}&email=${encodeURIComponent(newsletterEmail)}`
        : `${substackUrl}/subscribe?email=${encodeURIComponent(newsletterEmail)}`;
      window.open(target, '_blank');
      setNewsletterEmail('');
    } else {
      window.open(substackUrl, '_blank');
    }
  };

  // Breathing guide state
  const [breathingActive, setBreathingActive] = useState(false);
  const [breathPhaseIndex, setBreathPhaseIndex] = useState(0); // 0: Inhale, 1: Hold, 2: Exhale
  const [seconds, setSeconds] = useState(4);

  const phasesEn = ['Inhale (Expand)', 'Hold (Feel the water)', 'Exhale (Release control)'];
  const phasesEs = ['Inhala (Expande)', 'Sostén (Siente el agua)', 'Exhala (Suelta el control)'];
  const phases = language === 'es' ? phasesEs : phasesEn;

  useEffect(() => {
    let timer;
    if (breathingActive) {
      timer = setInterval(() => {
        setSeconds((prev) => {
          if (prev <= 1) {
            setBreathPhaseIndex((curr) => (curr + 1) % 3);
            return 4;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [breathingActive]);

  const materials = [
    {
      title: t('learn.m1Title'),
      desc: t('learn.m1Text'),
      icon: '📄',
    },
    {
      title: t('learn.m2Title'),
      desc: t('learn.m2Text'),
      icon: '🎨',
    },
    {
      title: t('learn.m3Title'),
      desc: t('learn.m3Text'),
      icon: '🖌️',
    },
    {
      title: t('learn.m4Title'),
      desc: t('learn.m4Text'),
      icon: '💧',
    },
  ];

  const steps = [
    {
      num: '01',
      title: t('learn.s1'),
      desc: t('learn.s1Text'),
    },
    {
      num: '02',
      title: t('learn.s2'),
      desc: t('learn.s2Text'),
    },
    {
      num: '03',
      title: t('learn.s3'),
      desc: t('learn.s3Text'),
    },
    {
      num: '04',
      title: t('learn.s4'),
      desc: t('learn.s4Text'),
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="pt-24 sm:pt-28 md:pt-36 pb-20 sm:pb-24 bg-beige min-h-screen relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          title={t('learn.title')}
          subtitle={t('learn.subtitle')}
          description={t('learn.description')}
          alignment="center"
        />

        {/* Interactive Mindful Breathing Section */}
        <div className="mb-14 sm:mb-20">
          <Card className="p-5 sm:p-12 bg-gradient-to-br from-sage/20 via-beige-50 to-rose/20 border border-sage/30 text-center max-w-3xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-widest text-sage-dark font-sans">
              {t('learn.badge')}
            </span>
            <h3 className="font-dancing text-3xl sm:text-5xl font-bold text-earth-dark mt-2 mb-3 sm:mb-4">
              {t('learn.breathingTitle')}
            </h3>
            <p className="font-serif text-xs sm:text-base text-earth-light max-w-lg mx-auto mb-6 sm:mb-8">
              {t('learn.breathingDesc')}
            </p>

            {/* Breathing Animated Orb */}
            <div className="py-4 sm:py-6 flex flex-col items-center justify-center">
              <motion.div
                animate={
                  breathingActive
                    ? {
                        scale: breathPhaseIndex === 0
                          ? [1, 1.38]
                          : breathPhaseIndex === 1
                          ? 1.38
                          : [1.38, 1],
                      }
                    : { scale: 1 }
                }
                transition={{ duration: 4, ease: 'easeInOut' }}
                className="w-32 h-32 sm:w-44 sm:h-44 rounded-full bg-gradient-to-tr from-sage via-terracotta to-rose text-offwhite-pure flex flex-col items-center justify-center shadow-lift border-4 border-white/60 select-none"
              >
                <Droplets className="w-6 h-6 sm:w-8 sm:h-8 mb-1" />
                <span className="font-sans font-bold text-base sm:text-xl">
                  {breathingActive ? seconds : '4s'}
                </span>
                <span className="text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold opacity-90 px-1 text-center">
                  {breathingActive
                    ? (breathPhaseIndex === 0 ? t('learn.inhale') : breathPhaseIndex === 1 ? t('learn.hold') : t('learn.exhale'))
                    : (language === 'es' ? 'Iniciar' : 'Start')}
                </span>
              </motion.div>

              <p className="font-serif text-xs sm:text-base text-earth-dark font-medium mt-5 sm:mt-6 h-6 px-2 text-center">
                {breathingActive
                  ? phases[breathPhaseIndex]
                  : (language === 'es' ? 'Tómate un momento de calma para estar presente' : 'Take a quiet breath and be present in this moment')}
              </p>

              <div className="mt-5 sm:mt-6 flex items-center justify-center space-x-3">
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => setBreathingActive(!breathingActive)}
                  icon={breathingActive ? Pause : Play}
                  className="shadow-sm py-3 px-6"
                >
                  {breathingActive
                    ? (language === 'es' ? 'Pausar' : 'Pause')
                    : (language === 'es' ? 'Iniciar Respiración' : 'Start Breathing')}
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* 4 Steps of the Mindful Painting Process */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-terracotta-dark font-sans">
              {language === 'es' ? 'Paso a Paso' : 'Step by Step'}
            </span>
            <h3 className="font-dancing text-4xl sm:text-5xl font-bold text-earth-dark mt-1">
              {t('learn.stepsTitle')}
            </h3>
            <div className="h-1 w-20 bg-terracotta rounded-full mx-auto my-3" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step) => (
              <Card
                key={step.num}
                className="p-6 bg-offwhite border border-beige-200 flex flex-col justify-between"
              >
                <div>
                  <span className="font-dancing text-4xl font-bold text-terracotta/40 block mb-2">
                    {step.num}
                  </span>
                  <h4 className="font-sans font-bold text-lg text-earth-dark mb-2">
                    {step.title}
                  </h4>
                  <p className="font-serif text-xs sm:text-sm text-earth-light leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Essential Materials */}
        <div className="mb-16">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-terracotta-dark font-sans">
              {language === 'es' ? 'Materiales Recomendados' : 'Supplies Checklist'}
            </span>
            <h3 className="font-dancing text-4xl sm:text-5xl font-bold text-earth-dark mt-1">
              {t('learn.materialsTitle')}
            </h3>
            <div className="h-1 w-20 bg-terracotta rounded-full mx-auto my-3" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {materials.map((mat, i) => (
              <Card
                key={i}
                className="p-6 bg-offwhite border border-beige-200 flex items-start space-x-4"
              >
                <span className="text-3xl p-2 rounded-2xl bg-beige-100 shrink-0 select-none">
                  {mat.icon}
                </span>
                <div>
                  <h4 className="font-sans font-bold text-base text-earth-dark">
                    {mat.title}
                  </h4>
                  <p className="font-serif text-xs sm:text-sm text-earth-light mt-1 leading-relaxed">
                    {mat.desc}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Music Playlist (Spotify) & Substack Newsletter */}
        <div className="mb-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Spotify Playlist & Podcast Hub */}
          <div className="lg:col-span-7 flex flex-col">
            <Card className="p-6 sm:p-8 bg-offwhite border border-beige-200 flex-1 flex flex-col justify-between">
              <div>
                {/* Audio Tabs Switcher: Playlist vs Podcast */}
                <div className="flex items-center justify-between flex-wrap gap-2 mb-4 pb-3 border-b border-beige-200">
                  <div className="flex items-center space-x-2">
                    <button
                      type="button"
                      onClick={() => setAudioTab('playlist')}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-sans font-bold transition-all flex items-center space-x-1.5 ${
                        audioTab === 'playlist'
                          ? 'bg-[#1DB954] text-white shadow-sm scale-105'
                          : 'bg-beige-100 text-earth-light hover:text-earth-dark hover:bg-beige-200'
                      }`}
                    >
                      <Headphones className="w-3.5 h-3.5" />
                      <span>{t('learn.musicBadge')}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setAudioTab('podcast')}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-sans font-bold transition-all flex items-center space-x-1.5 ${
                        audioTab === 'podcast'
                          ? 'bg-[#1DB954] text-white shadow-sm scale-105'
                          : 'bg-beige-100 text-earth-light hover:text-earth-dark hover:bg-beige-200'
                      }`}
                    >
                      <Mic className="w-3.5 h-3.5" />
                      <span>{t('learn.podcastBadge')}</span>
                    </button>
                  </div>

                  <span className="text-[11px] font-sans px-2.5 py-0.5 rounded-full bg-[#1DB954]/10 text-[#1DB954] font-semibold">
                    Spotify ✨
                  </span>
                </div>

                {audioTab === 'playlist' ? (
                  <div>
                    <h3 className="font-dancing text-3xl sm:text-4xl font-bold text-earth-dark mb-1">
                      {t('learn.musicTitle')}
                    </h3>
                    <p className="font-sans text-xs text-terracotta-dark font-medium mb-3">
                      {t('learn.musicSubtitle')}
                    </p>
                    <p className="font-serif text-xs sm:text-sm text-earth-light mb-5 leading-relaxed">
                      {t('learn.musicDesc')}
                    </p>
                  </div>
                ) : (
                  <div>
                    <h3 className="font-dancing text-3xl sm:text-4xl font-bold text-earth-dark mb-1">
                      {t('learn.podcastTitle')}
                    </h3>
                    <p className="font-sans text-xs text-terracotta-dark font-medium mb-3">
                      {t('learn.podcastSubtitle')}
                    </p>
                    <p className="font-serif text-xs sm:text-sm text-earth-light mb-5 leading-relaxed">
                      {t('learn.podcastDesc')}
                    </p>
                  </div>
                )}
              </div>

              {/* Dynamic Content */}
              {audioTab === 'playlist' ? (
                <div className="space-y-4">
                  <div className="w-full rounded-2xl overflow-hidden shadow-inner bg-black/5 border border-beige-300">
                    <iframe
                      src={getSpotifyEmbedUrl(spotifyPlaylistUrl)}
                      width="100%"
                      height="152"
                      frameBorder="0"
                      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                      loading="lazy"
                      title="The Heart Ritual Spotify Playlist"
                      className="rounded-2xl"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <a
                      href={spotifyPlaylistUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 text-xs font-sans font-semibold text-earth-dark hover:text-[#1DB954] transition-colors"
                    >
                      <span>{t('learn.musicOpenSpotify')}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <span className="text-[11px] text-earth-light/60 font-sans">
                      Curated by Zandee ✨
                    </span>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {spotifyPodcastUrl ? (
                    <div className="w-full rounded-2xl overflow-hidden shadow-inner bg-black/5 border border-beige-300">
                      <iframe
                        src={getSpotifyEmbedUrl(spotifyPodcastUrl)}
                        width="100%"
                        height="152"
                        frameBorder="0"
                        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                        loading="lazy"
                        title="The Heart Ritual Spotify Podcast"
                        className="rounded-2xl"
                      />
                    </div>
                  ) : (
                    <div className="p-6 rounded-2xl bg-gradient-to-br from-sage/20 via-beige-50 to-rose/20 border border-sage/30 text-center space-y-2">
                      <div className="w-10 h-10 mx-auto rounded-full bg-[#1DB954]/20 text-[#1DB954] flex items-center justify-center">
                        <Radio className="w-5 h-5 animate-pulse" />
                      </div>
                      <p className="font-dancing text-2xl font-bold text-earth-dark">
                        {t('learn.podcastTitle')}
                      </p>
                      <p className="font-serif text-xs text-earth-light max-w-sm mx-auto">
                        {t('learn.podcastComingSoon')}
                      </p>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-1">
                    <a
                      href={spotifyPodcastUrl || spotifyPlaylistUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 text-xs font-sans font-semibold text-earth-dark hover:text-[#1DB954] transition-colors"
                    >
                      <span>{t('learn.podcastListenBtn')}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <span className="text-[11px] text-earth-light/60 font-sans">
                      Hosted by Zandee 🎙️
                    </span>
                  </div>
                </div>
              )}
            </Card>
          </div>

          {/* Right: Substack Newsletter */}
          <div className="lg:col-span-5 flex flex-col">
            <Card className="p-6 sm:p-8 bg-gradient-to-br from-terracotta/15 via-rose/10 to-beige-50 border border-terracotta/30 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-widest text-terracotta-dark font-sans mb-1">
                  <span>💌</span>
                  <span>{t('learn.substackBadge')}</span>
                </div>
                <h3 className="font-dancing text-3xl sm:text-4xl font-bold text-earth-dark mb-1">
                  {t('learn.substackTitle')}
                </h3>
                <p className="font-sans text-xs text-terracotta font-medium mb-3">
                  {t('learn.substackSubtitle')}
                </p>
                <p className="font-serif text-xs sm:text-sm text-earth-light mb-6 leading-relaxed">
                  {t('learn.substackDesc')}
                </p>
              </div>

              <div className="space-y-4">
                <form onSubmit={handleSubstackSubmit} className="space-y-2">
                  <div className="relative">
                    <input
                      type="email"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder={t('footer.newsletterPlaceholder')}
                      className="w-full px-4 py-2.5 pr-10 text-xs rounded-full bg-offwhite border border-terracotta/40 text-earth placeholder:text-earth-light/50 focus:outline-none focus:ring-2 focus:ring-terracotta"
                    />
                    <button
                      type="submit"
                      className="absolute right-1.5 top-1.5 p-1.5 rounded-full bg-terracotta text-earth-dark hover:bg-terracotta-light transition-colors"
                      aria-label="Subscribe to Substack"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </form>

                <div className="pt-2">
                  <a
                    href={substackUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center space-x-2 px-4 py-2.5 rounded-full bg-terracotta text-earth-dark font-sans font-semibold text-xs hover:bg-terracotta-light transition-all shadow-sm hover:scale-[1.02]"
                  >
                    <span>{t('learn.substackBtn')}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Bottom CTA to workshops */}
        <div className="text-center pt-8">
          <p className="font-serif text-lg text-earth-light mb-6">
            {language === 'es'
              ? '¿Te gustaría vivir esta experiencia guiada en persona en Núremberg?'
              : 'Would you love to experience this guided journey in-person in Nuremberg?'}
          </p>
          <Link to="/eventos">
            <Button variant="primary" size="lg" icon={Sparkles}>
              {t('hero.ctaWorkshops')}
            </Button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
