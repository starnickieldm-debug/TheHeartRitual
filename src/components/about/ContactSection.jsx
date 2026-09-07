import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Instagram, Send, CheckCircle2, Mail } from 'lucide-react';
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
  const [status, setStatus] = useState('idle'); // idle | loading | success

  const cleanNumber = (settings.whatsappNumber || '491758117303').replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(
    "Hello Zandalee! I have a question about The Heart Ritual workshops in Nuremberg ✨"
  )}`;

  const instagramUrl = settings.instagramHandle?.startsWith('http')
    ? settings.instagramHandle
    : `https://instagram.com/${(settings.instagramHandle || 'the.heartritual').replace('@', '')}`;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('loading');

    const msg =
      language === 'es'
        ? `¡Hola Zandalee! 💗\n\n` +
          `👤 *Nombre*: ${formData.name}\n` +
          `📧 *Email*: ${formData.email}\n` +
          `💬 *Mensaje*: ${formData.message}`
        : `Hello Zandalee! 💗\n\n` +
          `👤 *Name*: ${formData.name}\n` +
          `📧 *Email*: ${formData.email}\n` +
          `💬 *Message*: ${formData.message}`;

    const url = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(msg)}`;

    setTimeout(() => {
      setStatus('success');
      try {
        window.open(url, '_blank');
      } catch (err) {
        // Safe fallback
      }
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 6000);
    }, 800);
  };

  return (
    <section className="py-20 md:py-28 bg-beige relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          title={t('contact.title')}
          subtitle={t('contact.subtitle')}
          description={t('contact.description')}
          alignment="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Quick Direct Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            {/* WhatsApp Card */}
            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              className="block"
            >
              <Card className="p-6 bg-offwhite border border-beige-200 flex items-center space-x-4 hover:border-terracotta transition-colors">
                <div className="w-14 h-14 rounded-2xl bg-[#25D366]/20 text-[#25D366] flex items-center justify-center shrink-0">
                  <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
                    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.971.53 1.771.815 2.796.815 3.18 0 5.766-2.587 5.767-5.767.001-3.182-2.584-5.767-5.767-5.767zm0 10.518c-.899 0-1.637-.253-2.378-.692l-.17-.101-1.764.463.471-1.72-.112-.178c-.482-.767-.736-1.532-.736-2.524 0-2.618 2.13-4.748 4.749-4.748 2.619 0 4.748 2.13 4.748 4.748 0 2.62-2.129 4.752-4.748 4.752zm3.327-3.52c-.183-.092-1.082-.534-1.25-.595-.168-.061-.29-.092-.412.092-.122.183-.473.595-.58.718-.107.122-.214.137-.397.046-.183-.092-.773-.285-1.472-.908-.544-.485-.912-1.085-1.019-1.268-.107-.183-.011-.282.08-.373.083-.082.183-.214.275-.32.091-.107.122-.183.183-.306.061-.122.031-.229-.015-.32-.046-.092-.412-.992-.565-1.358-.148-.357-.298-.308-.412-.314l-.351-.006c-.122 0-.32.046-.488.229-.168.183-.641.626-.641 1.527 0 .901.656 1.771.748 1.893.092.122 1.291 1.972 3.128 2.764.437.189.778.301 1.044.386.439.14.839.12 1.155.073.353-.053 1.082-.443 1.235-.87.153-.427.153-.794.107-.87-.046-.076-.168-.122-.351-.214z"/>
                  </svg>
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm text-earth-dark">{t('contact.whatsappTitle')}</h4>
                  <p className="font-serif text-xs text-earth-light">{t('contact.whatsappSub')}</p>
                  <span className="text-xs font-semibold text-terracotta-dark mt-1 inline-block">
                    {t('contact.whatsappLink')}
                  </span>
                </div>
              </Card>
            </motion.a>

            {/* Instagram Card */}
            <motion.a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              className="block"
            >
              <Card className="p-6 bg-offwhite border border-beige-200 flex items-center space-x-4 hover:border-terracotta transition-colors">
                <div className="w-14 h-14 rounded-2xl bg-rose/30 text-rose-dark flex items-center justify-center shrink-0">
                  <Instagram className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm text-earth-dark">
                    {t('contact.instaTitle')}
                  </h4>
                  <p className="font-serif text-xs text-earth-light">{t('contact.instaSub')}</p>
                  <span className="text-xs font-semibold text-terracotta-dark mt-1 inline-block">
                    {t('contact.instaLink')}
                  </span>
                </div>
              </Card>
            </motion.a>

            {/* Direct Email Info */}
            <Card
              className="p-6 bg-beige-100/60 border border-beige-200 flex items-center space-x-4"
              hoverEffect={false}
            >
              <div className="w-14 h-14 rounded-2xl bg-sage/25 text-sage-dark flex items-center justify-center shrink-0">
                <Mail className="w-7 h-7" />
              </div>
              <div>
                <h4 className="font-sans font-bold text-sm text-earth-dark">{t('contact.emailTitle')}</h4>
                <p className="font-serif text-xs text-earth-light">
                  {settings.contactEmail || 'hello@theheartritual.de'}
                </p>
                <span className="text-xs text-earth-light/70 font-sans mt-0.5 block">
                  {settings.locationAddress || 'Nuremberg, Germany'}
                </span>
              </div>
            </Card>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <Card className="p-6 sm:p-8 bg-offwhite border border-beige-200" hoverEffect={false}>
              {status === 'success' ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-full bg-sage/20 text-sage flex items-center justify-center">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h4 className="font-dancing text-3xl font-bold text-earth-dark">
                    {t('contact.successTitle')}
                  </h4>
                  <p className="font-serif text-sm text-earth-light max-w-md mx-auto">
                    {t('contact.successMsg')}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 font-sans text-left">
                  <h3 className="font-dancing text-3xl font-bold text-earth-dark mb-2">
                    {t('contact.formTitle')}
                  </h3>

                  <div>
                    <label className="block text-xs font-semibold text-earth-dark mb-1">
                      {t('contact.formName')}
                    </label>
                    <input
                      type="text"
                      required
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder={t('contact.formNamePlaceholder')}
                      className="w-full px-4 py-2.5 rounded-2xl bg-beige-50 border border-beige-300 text-earth text-sm placeholder:text-earth-light/40 focus:outline-none focus:ring-2 focus:ring-terracotta"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-earth-dark mb-1">
                      {t('contact.formEmail')}
                    </label>
                    <input
                      type="email"
                      required
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder={t('contact.formEmailPlaceholder')}
                      className="w-full px-4 py-2.5 rounded-2xl bg-beige-50 border border-beige-300 text-earth text-sm placeholder:text-earth-light/40 focus:outline-none focus:ring-2 focus:ring-terracotta"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-earth-dark mb-1">
                      {t('contact.formMsg')}
                    </label>
                    <textarea
                      required
                      rows={4}
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder={t('contact.formMsgPlaceholder')}
                      className="w-full px-4 py-2.5 rounded-2xl bg-beige-50 border border-beige-300 text-earth text-sm placeholder:text-earth-light/40 focus:outline-none focus:ring-2 focus:ring-terracotta resize-none"
                    />
                  </div>

                  <div className="pt-2">
                    <Button
                      type="submit"
                      variant="primary"
                      size="md"
                      isLoading={status === 'loading'}
                      icon={Send}
                      className="w-full sm:w-auto shadow-md"
                    >
                      {status === 'loading' ? t('contact.sendingBtn') : t('contact.sendBtn')}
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
