import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';
import Button from '../common/Button';
import { useEvents, useSiteSettings } from '../../sanity/useSanityData';
import { useLanguage } from '../../i18n/LanguageContext';

export default function RegistrationModal({
  isOpen,
  onClose,
  initialEvent = null,
}) {
  const { events } = useEvents();
  const { settings } = useSiteSettings();
  const { language, t } = useLanguage();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    workshopId: initialEvent?._id || initialEvent?.id || events[0]?._id || '',
  });

  const [status, setStatus] = useState('idle'); // idle | loading | success
  const [whatsappDirectUrl, setWhatsappDirectUrl] = useState('');

  // Sync initial event when changed
  useEffect(() => {
    if (initialEvent) {
      setFormData((prev) => ({
        ...prev,
        workshopId: initialEvent._id || initialEvent.id,
      }));
    } else if (events.length > 0 && !formData.workshopId) {
      setFormData((prev) => ({
        ...prev,
        workshopId: events[0]._id || events[0].id,
      }));
    }
  }, [initialEvent, events]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleClose = () => {
    setStatus('idle');
    onClose();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const cleanNumber = (settings?.whatsappNumber || '491758117303').replace(/[^0-9]/g, '');

  const selectedWorkshop =
    events.find((e) => e._id === formData.workshopId || e.id === formData.workshopId) ||
    initialEvent ||
    events[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('loading');

    const workshopTitle = selectedWorkshop?.title || 'Taller The Heart Ritual';
    const workshopDate = selectedWorkshop?.formattedDate || selectedWorkshop?.date || '';
    const workshopLocation = selectedWorkshop?.location || 'Nuremberg';

    // Format clean, complete WhatsApp message asking for pricing and payment details directly
    const messageText =
      language === 'es'
        ? `¡Hola Zandalee! 💗 Me gustaría reservar mi plaza para el taller:\n\n` +
          `🌸 *Taller*: ${workshopTitle}\n` +
          `🗓️ *Fecha*: ${workshopDate}\n` +
          `📍 *Lugar*: ${workshopLocation}\n\n` +
          `👤 *Nombre*: ${formData.fullName}\n` +
          `📧 *Email*: ${formData.email}\n\n` +
          `¿Me podrías confirmar por favor el valor del taller y los métodos de pago disponibles? ✨ ¡Muchas gracias!`
        : `Hello Zandalee! 💗 I would love to reserve my spot for the workshop:\n\n` +
          `🌸 *Workshop*: ${workshopTitle}\n` +
          `🗓️ *Date*: ${workshopDate}\n` +
          `📍 *Location*: ${workshopLocation}\n\n` +
          `👤 *Name*: ${formData.fullName}\n` +
          `📧 *Email*: ${formData.email}\n\n` +
          `Could you please let me know the workshop price and payment options? ✨ Thank you!`;

    const generatedUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(messageText)}`;
    setWhatsappDirectUrl(generatedUrl);

    setTimeout(() => {
      setStatus('success');

      // Attempt to open WhatsApp tab directly
      try {
        window.open(generatedUrl, '_blank');
      } catch (err) {
        // Fallback handled by the prominent button in the success view
      }

      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#D4A574', '#8B9D77', '#E8B4B8', '#FAF8F5'],
        });
      } catch (err) {
        // Safe fallback
      }
    }, 800);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={handleClose}
          className="fixed inset-0 bg-earth-deep/60 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 30 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-lg bg-offwhite rounded-t-3xl sm:rounded-3xl shadow-lift border border-beige-200 p-5 sm:p-8 z-10 my-0 sm:my-8 max-h-[92vh] sm:max-h-[88vh] overflow-y-auto"
        >
          {/* Close button */}
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 sm:top-5 sm:right-5 w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full hover:bg-beige-200 text-earth transition-colors focus:outline-none"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {status === 'success' ? (
            /* Success View */
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-2 sm:py-4 space-y-3.5 sm:space-y-4"
            >
              <div className="w-14 h-14 sm:w-16 sm:h-16 mx-auto rounded-full bg-sage/20 text-sage-dark flex items-center justify-center">
                <CheckCircle className="w-8 h-8 sm:w-10 sm:h-10 text-sage" />
              </div>

              <h3 className="font-dancing text-3xl sm:text-4xl text-earth-dark font-bold">
                {t('modal.successTitle')}
              </h3>

              <div className="bg-beige-100 rounded-2xl p-4 border border-beige-200 text-left font-sans text-xs sm:text-sm text-earth space-y-2">
                <p className="font-semibold text-terracotta-dark">
                  🌸 {selectedWorkshop?.title}
                </p>
                <p>📍 {selectedWorkshop?.location}</p>
                <p>
                  🗓️ {selectedWorkshop?.formattedDate || selectedWorkshop?.date} (
                  {selectedWorkshop?.formattedTime || selectedWorkshop?.time || '10:00 AM'})
                </p>
                <p className="text-xs text-earth-light pt-1 border-t border-beige-200">
                  {language === 'es'
                    ? 'Tu mensaje se ha preparado para WhatsApp. Si no se abrió automáticamente, haz clic abajo para enviarlo a Zandalee y confirmar los detalles:'
                    : 'Your booking has been prepared for WhatsApp. If it did not open automatically, click below to send it to Zandalee:'}
                </p>
              </div>

              {/* Direct WhatsApp Action Button */}
              {whatsappDirectUrl && (
                <div className="pt-2">
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-full px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-sans font-semibold text-sm shadow-md hover:shadow-lg transition-all space-x-2"
                  >
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.971.53 1.771.815 2.796.815 3.18 0 5.766-2.587 5.767-5.767.001-3.182-2.584-5.767-5.767-5.767zm0 10.518c-.899 0-1.637-.253-2.378-.692l-.17-.101-1.764.463.471-1.72-.112-.178c-.482-.767-.736-1.532-.736-2.524 0-2.618 2.13-4.748 4.749-4.748 2.619 0 4.748 2.13 4.748 4.748 0 2.62-2.129 4.752-4.748 4.752zm3.327-3.52c-.183-.092-1.082-.534-1.25-.595-.168-.061-.29-.092-.412.092-.122.183-.473.595-.58.718-.107.122-.214.137-.397.046-.183-.092-.773-.285-1.472-.908-.544-.485-.912-1.085-1.019-1.268-.107-.183-.011-.282.08-.373.083-.082.183-.214.275-.32.091-.107.122-.183.183-.306.061-.122.031-.229-.015-.32-.046-.092-.412-.992-.565-1.358-.148-.357-.298-.308-.412-.314l-.351-.006c-.122 0-.32.046-.488.229-.168.183-.641.626-.641 1.527 0 .901.656 1.771.748 1.893.092.122 1.291 1.972 3.128 2.764.437.189.778.301 1.044.386.439.14.839.12 1.155.073.353-.053 1.082-.443 1.235-.87.153-.427.153-.794.107-.87-.046-.076-.168-.122-.351-.214z" />
                    </svg>
                    <span>
                      {language === 'es'
                        ? 'Confirmar mensaje en WhatsApp'
                        : 'Confirm message in WhatsApp'}
                    </span>
                  </a>
                </div>
              )}

              <div className="pt-2 flex justify-center">
                <Button variant="ghost" size="sm" onClick={handleClose}>
                  {t('modal.closeButton')}
                </Button>
              </div>
            </motion.div>
          ) : (
            /* Form View */
            <div>
              <div className="mb-5 sm:mb-6 text-left">
                <div className="flex items-center space-x-2 mb-1">
                  <img
                    src="/images/logo-emblem.png"
                    alt="The Heart Ritual"
                    className="w-5 h-5 object-contain"
                  />
                  <span className="text-xs font-semibold uppercase tracking-widest text-terracotta-dark font-sans">
                    The Heart Ritual
                  </span>
                </div>
                <h3 className="font-dancing text-2xl sm:text-4xl font-bold text-earth-dark leading-tight mt-1">
                  {t('modal.title')}
                </h3>
                <p className="font-serif text-xs sm:text-sm text-earth-light mt-1">
                  {t('modal.subtitle')}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4 font-sans text-left">
                {/* Workshop selector */}
                <div>
                  <label className="block text-xs font-semibold text-earth-dark mb-1">
                    {t('modal.eventLabel')}:
                  </label>
                  <select
                    name="workshopId"
                    value={formData.workshopId}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-2xl bg-beige-50 border border-beige-300 text-earth text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-terracotta"
                  >
                    {events.map((e) => (
                      <option key={e._id || e.id} value={e._id || e.id}>
                        {e.title} {e.formattedDate ? `(${e.formattedDate})` : ''}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Full Name */}
                <div>
                  <label className="block text-xs font-semibold text-earth-dark mb-1">
                    {t('modal.nameLabel')} <span className="text-rose-dark">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder={t('modal.namePlaceholder')}
                    className="w-full px-4 py-3 rounded-2xl bg-beige-50 border border-beige-300 text-earth text-base sm:text-sm placeholder:text-earth-light/40 focus:outline-none focus:ring-2 focus:ring-terracotta"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-semibold text-earth-dark mb-1">
                    {t('modal.emailLabel')} <span className="text-rose-dark">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@email.com"
                    className="w-full px-4 py-3 rounded-2xl bg-beige-50 border border-beige-300 text-earth text-base sm:text-sm placeholder:text-earth-light/40 focus:outline-none focus:ring-2 focus:ring-terracotta"
                  />
                </div>

                <div className="pt-2">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-full py-3.5 font-semibold"
                    disabled={status === 'loading'}
                  >
                    {status === 'loading'
                      ? t('modal.submitting')
                      : t('modal.submitButton')}
                  </Button>
                </div>

                {/* Privacy note */}
                <div className="flex items-center justify-center space-x-1.5 text-earth-light/70 text-xs pt-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-sage" />
                  <span>{t('modal.privacy')}</span>
                </div>
              </form>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
