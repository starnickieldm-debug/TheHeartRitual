import React, { useState } from 'react';
import { Instagram, Send, CheckCircle2, Mail, MessageCircle, ArrowRight } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';
import Card from '../common/Card';
import { useSiteSettings } from '../../sanity/useSanityData';
import { useLanguage } from '../../i18n/LanguageContext';

export default function ContactSection() {
  const { settings } = useSiteSettings();
  const { language, t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState('idle'); // idle | success
  const [generatedUrl, setGeneratedUrl] = useState('');

  const cleanNumber = (settings.whatsappNumber || '491758117303').replace(/[^0-9]/g, '');
  const directWhatsappMsg =
    language === 'es'
      ? '¡Hola Zandalee! Tengo una pregunta sobre los talleres de The Heart Ritual en Núremberg.'
      : 'Hello Zandalee! I have a question about The Heart Ritual workshops in Nuremberg.';
  const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(directWhatsappMsg)}`;

  const instagramUrl = settings.instagramHandle?.startsWith('http')
    ? settings.instagramHandle
    : `https://instagram.com/${(settings.instagramHandle || 'the.heartritual').replace('@', '')}`;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const msg =
      language === 'es'
        ? `¡Hola Zandalee! 💗\n\n` +
          `👤 *Nombre*: ${formData.name.trim()}\n` +
          `📧 *Email*: ${formData.email.trim()}\n` +
          `💬 *Mensaje*: ${formData.message.trim()}`
        : `Hello Zandalee! 💗\n\n` +
          `👤 *Name*: ${formData.name.trim()}\n` +
          `📧 *Email*: ${formData.email.trim()}\n` +
          `💬 *Message*: ${formData.message.trim()}`;

    const url = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(msg)}`;
    setGeneratedUrl(url);
    setStatus('success');

    // Open synchronously inside the form submit gesture so Safari/iOS never blocks it
    try {
      window.open(url, '_blank', 'noopener,noreferrer');
    } catch {
      // Fallback button visible in success view
    }

    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section className="py-16 sm:py-20 md:py-24 bg-beige paper-grain relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge={t('contact.badge')}
          title={t('contact.title')}
          description={t('contact.description')}
          alignment="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-5 space-y-4 text-left">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="block group">
              <Card className="p-5 sm:p-6 flex items-center space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-sage-soft/25 text-sage-dark flex items-center justify-center shrink-0">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-sans font-semibold text-sm text-earth-dark">
                    {t('contact.whatsappTitle')}
                  </h3>
                  <p className="font-sans text-xs text-earth-light mt-0.5">
                    {t('contact.whatsappSub')}
                  </p>
                  <span className="text-xs font-semibold text-terracotta-dark mt-1.5 inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                    <span>{t('contact.whatsappLink')}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Card>
            </a>

            <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="block group">
              <Card className="p-5 sm:p-6 flex items-center space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-rose-light/70 text-rose-dark flex items-center justify-center shrink-0">
                  <Instagram className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-sans font-semibold text-sm text-earth-dark">
                    {t('contact.instaTitle')}
                  </h3>
                  <p className="font-sans text-xs text-earth-light mt-0.5">
                    {t('contact.instaSub')}
                  </p>
                  <span className="text-xs font-semibold text-terracotta-dark mt-1.5 inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                    <span>{t('contact.instaLink')}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Card>
            </a>

            <Card hoverEffect={false} className="p-5 sm:p-6 bg-beige-50 flex items-center space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-terracotta/15 text-terracotta-dark flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <h3 className="font-sans font-semibold text-sm text-earth-dark">
                  {t('contact.emailTitle')}
                </h3>
                <a
                  href={`mailto:${settings.contactEmail || 'hello@theheartritual.de'}`}
                  className="font-sans text-sm text-terracotta-dark hover:underline block truncate"
                >
                  {settings.contactEmail || 'hello@theheartritual.de'}
                </a>
                <span className="text-xs text-earth-light font-sans mt-0.5 block">
                  {settings.locationAddress || 'Nuremberg, Germany'}
                </span>
              </div>
            </Card>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <Card className="p-6 sm:p-8" hoverEffect={false}>
              {status === 'success' ? (
                <div className="text-center py-8 space-y-4">
                  <div className="w-14 h-14 mx-auto rounded-full bg-sage-soft/25 text-sage-dark flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-earth-dark">
                    {t('contact.successTitle')}
                  </h3>
                  <p className="font-sans text-sm text-earth-light max-w-md mx-auto leading-relaxed">
                    {t('contact.successMsg')}
                  </p>
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                    {generatedUrl && (
                      <a href={generatedUrl} target="_blank" rel="noopener noreferrer">
                        <Button variant="sage" size="md" icon={MessageCircle}>
                          {t('contact.openAgainBtn')}
                        </Button>
                      </a>
                    )}
                    <Button variant="ghost" size="sm" onClick={() => setStatus('idle')}>
                      {language === 'es' ? 'Enviar otro mensaje' : 'Send another message'}
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 font-sans text-left">
                  <div className="mb-2">
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-earth-dark">
                      {t('contact.formTitle')}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-earth-light mt-1">
                      {t('contact.formSubtitle')}
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-earth-dark mb-1.5"
                    >
                      {t('contact.formName')}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder={t('contact.formNamePlaceholder')}
                      className="w-full px-4 py-3 rounded-2xl bg-beige-50 border border-beige-300 text-earth-dark text-base sm:text-sm placeholder:text-earth-light/65 focus:outline-none focus:ring-2 focus:ring-terracotta-dark/40 focus:border-terracotta-dark"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-earth-dark mb-1.5"
                    >
                      {t('contact.formEmail')}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder={t('contact.formEmailPlaceholder')}
                      className="w-full px-4 py-3 rounded-2xl bg-beige-50 border border-beige-300 text-earth-dark text-base sm:text-sm placeholder:text-earth-light/65 focus:outline-none focus:ring-2 focus:ring-terracotta-dark/40 focus:border-terracotta-dark"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-earth-dark mb-1.5"
                    >
                      {t('contact.formMsg')}
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder={t('contact.formMsgPlaceholder')}
                      className="w-full px-4 py-3 rounded-2xl bg-beige-50 border border-beige-300 text-earth-dark text-base sm:text-sm placeholder:text-earth-light/65 focus:outline-none focus:ring-2 focus:ring-terracotta-dark/40 focus:border-terracotta-dark resize-none"
                    />
                  </div>

                  <div className="pt-2">
                    <Button
                      type="submit"
                      variant="primary"
                      size="md"
                      icon={Send}
                      className="w-full sm:w-auto"
                    >
                      {t('contact.sendBtn')}
                    </Button>
                  </div>
                </form>
              )}
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
