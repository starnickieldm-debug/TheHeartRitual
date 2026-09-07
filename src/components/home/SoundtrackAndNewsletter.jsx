import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Headphones, Mic, ExternalLink, Send, Sparkles, Radio } from 'lucide-react';
import Card from '../common/Card';
import SectionHeading from '../common/SectionHeading';
import { useSiteSettings } from '../../sanity/useSanityData';
import { useLanguage } from '../../i18n/LanguageContext';

export default function SoundtrackAndNewsletter() {
  const { settings } = useSiteSettings();
  const { language, t } = useLanguage();
  const [email, setEmail] = useState('');
  const [audioTab, setAudioTab] = useState('playlist'); // 'playlist' | 'podcast'

  const spotifyPlaylistUrl =
    settings.spotifyPlaylistUrl ||
    'https://open.spotify.com/playlist/0DFICFE2hgMizCZ5JNzVdc?si=u25tphOOSf-AllOsooDuKw&utm_source=whatsapp&pi=S3pDWYXcQeivA';

  const spotifyPodcastUrl = settings.spotifyPodcastUrl || '';

  const substackUrl =
    settings.substackUrl || 'https://substack.com/@theheartritual';

  const getSpotifyEmbedUrl = (url) => {
    if (!url) return '';
    if (url.includes('/embed/')) return url;
    const match = url.match(/open\.spotify\.com\/(playlist|track|album|artist|show|episode)\/([a-zA-Z0-9]+)/);
    if (match) {
      return `https://open.spotify.com/embed/${match[1]}/${match[2]}?utm_source=generator&theme=0`;
    }
    return url;
  };

  const handleSubstackSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      const target = substackUrl.includes('?')
        ? `${substackUrl}&email=${encodeURIComponent(email)}`
        : `${substackUrl}/subscribe?email=${encodeURIComponent(email)}`;
      window.open(target, '_blank');
      setEmail('');
    } else {
      window.open(substackUrl, '_blank');
    }
  };

  return (
    <section className="py-14 sm:py-20 md:py-28 bg-beige relative overflow-hidden">
      {/* Decorative blurred backgrounds */}
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-sage/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-terracotta/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          title={language === 'es' ? 'Música, Podcast y Cartitas' : 'Music, Podcast & Letters from the Heart'}
          subtitle={language === 'es' ? 'Spotify & Substack' : 'Spotify & Substack'}
          description={
            language === 'es'
              ? 'Conéctate con la atmósfera de The Heart Ritual: escucha nuestra playlist o el podcast en Spotify, y recibe reflexiones en tu correo.'
              : 'Connect with the atmosphere of The Heart Ritual: listen to our curated playlist & podcast on Spotify, and read gentle reflections in your inbox.'
          }
          alignment="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch mt-8 sm:mt-12">
          {/* Left: Spotify Media Hub (Playlist & Podcast) */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col"
          >
            <Card className="p-5 sm:p-8 bg-offwhite border border-beige-200 flex-1 flex flex-col justify-between shadow-soft hover:shadow-lift transition-all">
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
                      <span>{language === 'es' ? 'Playlist Oficial' : 'Official Playlist'}</span>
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
                      <span>{language === 'es' ? 'Podcast' : 'Podcast'}</span>
                    </button>
                  </div>

                  <span className="text-[11px] font-sans px-2.5 py-0.5 rounded-full bg-[#1DB954]/10 text-[#1DB954] font-semibold">
                    Spotify ✨
                  </span>
                </div>

                {audioTab === 'playlist' ? (
                  /* Playlist View */
                  <div>
                    <h3 className="font-dancing text-3xl sm:text-4xl font-bold text-earth-dark mb-2">
                      {language === 'es' ? 'Música para Pintar y Bajar el Ritmo' : 'Music to Flow & Create'}
                    </h3>
                    <p className="font-serif text-sm text-earth-light mb-6 leading-relaxed">
                      {language === 'es'
                        ? 'La música acústica y relajante que nos acompaña en cada taller en Núremberg. Ponla mientras pintas en casa o cuando necesites una pausa de calma.'
                        : 'The gentle acoustic and ambient melodies that accompany us during our Nuremberg gatherings. Play it while painting at home or whenever you need calm.'}
                    </p>
                  </div>
                ) : (
                  /* Podcast View */
                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-rose-dark bg-rose/20 px-2.5 py-0.5 rounded-full font-sans">
                        {language === 'es' ? 'Nuevo Proyecto' : 'New Project'}
                      </span>
                    </div>
                    <h3 className="font-dancing text-3xl sm:text-4xl font-bold text-earth-dark mb-2">
                      {language === 'es' ? 'The Heart Ritual Podcast' : 'The Heart Ritual Podcast'}
                    </h3>
                    <p className="font-serif text-sm text-earth-light mb-6 leading-relaxed">
                      {language === 'es'
                        ? 'Charlas íntimas sobre arte, sanación, reconexión personal y vivir con presencia. Un espacio sonoro para escucharte y reconectar.'
                        : 'Intimate conversations about art, healing, personal reconnection, and living with presence. A cozy audio sanctuary for the soul.'}
                    </p>
                  </div>
                )}
              </div>

              {/* Dynamic Embed / Content depending on tab */}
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
                      <span>{language === 'es' ? 'Abrir Playlist en Spotify' : 'Open Playlist on Spotify'}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <span className="text-xs text-earth-light/60 font-sans">
                      The Heart Ritual • Nuremberg
                    </span>
                  </div>
                </div>
              ) : (
                /* Podcast Player or Coming Soon State */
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
                    <div className="p-6 rounded-2xl bg-gradient-to-br from-sage/20 via-beige-50 to-rose/20 border border-sage/30 text-center space-y-3">
                      <div className="w-12 h-12 mx-auto rounded-full bg-[#1DB954]/20 text-[#1DB954] flex items-center justify-center">
                        <Radio className="w-6 h-6 animate-pulse" />
                      </div>
                      <h4 className="font-dancing text-2xl font-bold text-earth-dark">
                        {language === 'es' ? 'The Heart Ritual Podcast' : 'The Heart Ritual Podcast'}
                      </h4>
                      <p className="font-serif text-xs sm:text-sm text-earth-light max-w-sm mx-auto">
                        {language === 'es'
                          ? 'Estamos preparando los primeros episodios llenos de calma e inspiración. ¡Muy pronto disponible en Spotify!'
                          : 'We are curating the first episodes filled with calm and inspiration. Coming very soon on Spotify!'}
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
                      <span>
                        {spotifyPodcastUrl
                          ? language === 'es'
                            ? 'Escuchar Podcast en Spotify'
                            : 'Listen to Podcast on Spotify'
                          : language === 'es'
                          ? 'Seguir a The Heart Ritual en Spotify'
                          : 'Follow The Heart Ritual on Spotify'}
                      </span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <span className="text-xs text-earth-light/60 font-sans">
                      Hosted by Zandee 🎙️
                    </span>
                  </div>
                </div>
              )}
            </Card>
          </motion.div>

          {/* Right: Substack Newsletter Card */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 flex flex-col"
          >
            <Card className="p-6 sm:p-8 bg-gradient-to-br from-terracotta/15 via-rose/10 to-beige-50 border border-terracotta/30 flex-1 flex flex-col justify-between shadow-soft hover:shadow-lift transition-all">
              <div>
                <div className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-widest text-terracotta-dark font-sans mb-3">
                  <span>💌</span>
                  <span>Substack Newsletter</span>
                </div>

                <h3 className="font-dancing text-3xl sm:text-4xl font-bold text-earth-dark mb-2">
                  {language === 'es' ? 'Cartitas del Corazón' : 'Letters from the Heart'}
                </h3>
                <p className="font-serif text-sm text-earth-light mb-6 leading-relaxed">
                  {language === 'es'
                    ? 'Historias personales, reflexiones para vivir más despacio, avisos de nuevos talleres y regalitos creativos directos a tu bandeja de entrada.'
                    : 'Personal stories, gentle reflections to slow down, secret dates for upcoming workshops, and mindful inspirations delivered to your inbox.'}
                </p>
              </div>

              <div className="space-y-4">
                <form onSubmit={handleSubstackSubmit} className="space-y-2">
                  <div className="relative">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={language === 'es' ? 'Tu correo electrónico...' : 'Your email address...'}
                      className="w-full px-4 py-3 pr-11 text-xs rounded-full bg-offwhite border border-terracotta/40 text-earth placeholder:text-earth-light/50 focus:outline-none focus:ring-2 focus:ring-terracotta shadow-sm"
                    />
                    <button
                      type="submit"
                      className="absolute right-1.5 top-1.5 p-2 rounded-full bg-terracotta text-earth-dark hover:bg-terracotta-light transition-colors"
                      aria-label="Subscribe to Substack"
                      title="Suscribirse en Substack"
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
                    className="w-full inline-flex items-center justify-center space-x-2 px-5 py-3 rounded-full bg-terracotta text-earth-dark font-sans font-semibold text-xs hover:bg-terracotta-light transition-all shadow-sm hover:scale-[1.02]"
                  >
                    <span>{language === 'es' ? 'Leer y Suscribirme en Substack (@theheartritual)' : 'Read & Subscribe on Substack (@theheartritual)'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
