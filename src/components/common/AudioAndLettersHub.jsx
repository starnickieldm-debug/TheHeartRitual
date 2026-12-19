import React, { useState } from 'react';
import { Headphones, Mic, ExternalLink, Send, Radio, Mail, Check } from 'lucide-react';
import Card from './Card';
import { useSiteSettings } from '../../sanity/useSanityData';
import { useLanguage } from '../../i18n/LanguageContext';

export function getSpotifyEmbedUrl(url) {
  if (!url) return '';
  if (url.includes('/embed/')) return url;
  const match = url.match(
    /open\.spotify\.com\/(playlist|track|album|artist|show|episode)\/([a-zA-Z0-9]+)/
  );
  if (match) {
    return `https://open.spotify.com/embed/${match[1]}/${match[2]}?utm_source=generator&theme=0`;
  }
  return url;
}

export default function AudioAndLettersHub() {
  const { settings } = useSiteSettings();
  const { language, t, tRaw } = useLanguage();
  const [email, setEmail] = useState('');
  const [audioTab, setAudioTab] = useState('playlist'); // 'playlist' | 'podcast'
  const substackPerks = tRaw('ecosystem.substackPerks', []);

  const spotifyPlaylistUrl =
    settings.spotifyPlaylistUrl ||
    'https://open.spotify.com/playlist/0DFICFE2hgMizCZ5JNzVdc?si=u25tphOOSf-AllOsooDuKw&utm_source=whatsapp&pi=S3pDWYXcQeivA';
  const spotifyPodcastUrl = settings.spotifyPodcastUrl || '';
  const substackUrl = settings.substackUrl || 'https://substack.com/@theheartritual';

  const handleSubstackSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      const target = substackUrl.includes('?')
        ? `${substackUrl}&email=${encodeURIComponent(email.trim())}`
        : `${substackUrl}/subscribe?email=${encodeURIComponent(email.trim())}`;
      window.open(target, '_blank', 'noopener,noreferrer');
      setEmail('');
    } else {
      window.open(substackUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
      {/* Left: Spotify Playlist & Podcast (harmonized botanical palette) */}
      <div className="lg:col-span-7 flex flex-col">
        <Card hoverEffect={false} className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between flex-wrap gap-2 mb-5 pb-4 border-b border-beige-200">
              <div role="tablist" className="flex items-center space-x-2">
                <button
                  type="button"
                  role="tab"
                  aria-selected={audioTab === 'playlist'}
                  onClick={() => setAudioTab('playlist')}
                  className={`px-4 py-2 rounded-full text-xs font-sans font-semibold transition-colors flex items-center space-x-1.5 min-h-[38px] ${
                    audioTab === 'playlist'
                      ? 'bg-sage-dark text-offwhite-pure'
                      : 'bg-beige-100 text-earth-light hover:text-earth-dark hover:bg-beige-200'
                  }`}
                >
                  <Headphones className="w-3.5 h-3.5" />
                  <span>{t('ecosystem.playlistTab')}</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={audioTab === 'podcast'}
                  onClick={() => setAudioTab('podcast')}
                  className={`px-4 py-2 rounded-full text-xs font-sans font-semibold transition-colors flex items-center space-x-1.5 min-h-[38px] ${
                    audioTab === 'podcast'
                      ? 'bg-sage-dark text-offwhite-pure'
                      : 'bg-beige-100 text-earth-light hover:text-earth-dark hover:bg-beige-200'
                  }`}
                >
                  <Mic className="w-3.5 h-3.5" />
                  <span>{t('ecosystem.podcastTab')}</span>
                </button>
              </div>

              <span className="text-[11px] font-sans px-3 py-1 rounded-full bg-sage-soft/20 text-sage-deep font-semibold uppercase tracking-wider">
                Spotify
              </span>
            </div>

            {audioTab === 'playlist' ? (
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-earth-dark mb-2">
                  {t('ecosystem.playlistTitle')}
                </h3>
                <p className="font-sans text-sm text-earth-light mb-6 leading-relaxed">
                  {t('ecosystem.playlistDesc')}
                </p>
              </div>
            ) : (
              <div>
                <span className="inline-block text-[11px] font-semibold uppercase tracking-widest text-rose-dark mb-2 font-sans">
                  {t('ecosystem.podcastBadge')}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-earth-dark mb-2">
                  {t('ecosystem.podcastTitle')}
                </h3>
                <p className="font-sans text-sm text-earth-light mb-6 leading-relaxed">
                  {t('ecosystem.podcastDesc')}
                </p>
              </div>
            )}
          </div>

          {audioTab === 'playlist' ? (
            <div className="space-y-4">
              <div className="w-full rounded-2xl overflow-hidden bg-beige-100 border border-beige-300/70">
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
                  className="inline-flex items-center space-x-1.5 text-xs font-sans font-semibold text-earth-dark hover:text-terracotta-dark transition-colors"
                >
                  <span>{t('ecosystem.playlistOpen')}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <span className="text-xs text-earth-light font-sans">
                  The Heart Ritual · Nuremberg
                </span>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {spotifyPodcastUrl ? (
                <div className="w-full rounded-2xl overflow-hidden bg-beige-100 border border-beige-300/70">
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
                <div className="p-6 rounded-2xl bg-beige-50 border border-beige-200 text-center space-y-2.5">
                  <div className="w-11 h-11 mx-auto rounded-full bg-sage-soft/25 text-sage-dark flex items-center justify-center">
                    <Radio className="w-5 h-5" />
                  </div>
                  <p className="font-serif text-xl font-semibold text-earth-dark">
                    {t('ecosystem.podcastTitle')}
                  </p>
                  <p className="font-sans text-xs sm:text-sm text-earth-light max-w-sm mx-auto leading-relaxed">
                    {t('ecosystem.podcastComingSoon')}
                  </p>
                </div>
              )}

              <div className="flex items-center justify-between pt-1">
                <a
                  href={spotifyPodcastUrl || spotifyPlaylistUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 text-xs font-sans font-semibold text-earth-dark hover:text-terracotta-dark transition-colors"
                >
                  <span>
                    {spotifyPodcastUrl
                      ? t('ecosystem.podcastListenBtn')
                      : t('ecosystem.podcastFollowBtn')}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <span className="text-xs text-earth-light font-sans">Hosted by Zandalee</span>
              </div>
            </div>
          )}
        </Card>
      </div>

      {/* Right: Substack Letters Card */}
      <div className="lg:col-span-5 flex flex-col">
        <Card
          hoverEffect={false}
          className="p-6 sm:p-8 bg-beige-50 border-beige-300/90 flex-1 flex flex-col justify-between"
        >
          <div>
            <div className="inline-flex items-center space-x-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta-dark font-sans mb-3">
              <Mail className="w-3.5 h-3.5" />
              <span>{t('ecosystem.substackBadge')}</span>
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-earth-dark mb-2.5">
              {t('ecosystem.substackTitle')}
            </h3>
            <p className="font-sans text-sm text-earth-light mb-5 leading-relaxed">
              {t('ecosystem.substackDesc')}
            </p>

            {Array.isArray(substackPerks) && substackPerks.length > 0 && (
              <ul className="space-y-2.5 mb-6 pt-4 border-t border-beige-200/80">
                {substackPerks.map((perk, idx) => (
                  <li
                    key={idx}
                    className="flex items-start space-x-2.5 text-xs sm:text-sm font-sans text-earth-dark"
                  >
                    <span className="p-0.5 rounded-full bg-sage-soft/25 text-sage-dark shrink-0 mt-0.5">
                      <Check className="w-3 h-3" strokeWidth={2.5} />
                    </span>
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="space-y-3.5">
            <form onSubmit={handleSubstackSubmit}>
              <label htmlFor="hub-substack-email" className="sr-only">
                {t('footer.newsletterPlaceholder')}
              </label>
              <div className="relative">
                <input
                  id="hub-substack-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t('footer.newsletterPlaceholder')}
                  className="w-full px-4 py-3 pr-12 text-base sm:text-sm rounded-full bg-offwhite-pure border border-beige-300 text-earth-dark placeholder:text-earth-light/70 focus:outline-none focus:ring-2 focus:ring-terracotta-dark/40 focus:border-terracotta-dark"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-terracotta-dark text-offwhite-pure hover:bg-terracotta-deep transition-colors flex items-center justify-center"
                  aria-label={language === 'es' ? 'Suscribirse en Substack' : 'Subscribe on Substack'}
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>

            <a
              href={substackUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center space-x-2 px-5 py-3 min-h-[44px] rounded-full border border-earth-dark/70 text-earth-dark hover:bg-earth-dark hover:text-offwhite-pure font-sans font-semibold text-xs sm:text-sm transition-colors"
            >
              <span>{t('ecosystem.substackBtn')}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </Card>
      </div>
    </div>
  );
}
