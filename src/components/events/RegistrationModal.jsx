import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, ShieldCheck, MessageCircle, Calendar, MapPin, Users } from 'lucide-react';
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
  const closeRef = useRef(null);
  const prevFocusRef = useRef(null);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    spots: 1,
    notes: '',
    workshopId: initialEvent?._id || initialEvent?.id || events[0]?._id || 'waitlist',
  });

  const [status, setStatus] = useState('idle'); // idle | success
  const [whatsappDirectUrl, setWhatsappDirectUrl] = useState('');

  useEffect(() => {
    if (initialEvent) {
      setFormData((prev) => ({
        ...prev,
        workshopId: initialEvent._id || initialEvent.id,
      }));
    } else if (events.length > 0) {
      setFormData((prev) => ({
        ...prev,
        workshopId:
          prev.workshopId && events.some((e) => (e._id || e.id) === prev.workshopId)
            ? prev.workshopId
            : events[0]._id || events[0].id,
      }));
    } else {
      setFormData((prev) => ({ ...prev, workshopId: 'waitlist' }));
    }
  }, [initialEvent, events, isOpen]);

  // Body scroll lock, Escape key, and focus management
  useEffect(() => {
    if (!isOpen) return;

    prevFocusRef.current = document.activeElement;
    closeRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      prevFocusRef.current?.focus?.();
    };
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
    formData.workshopId === 'waitlist'
      ? null
      : events.find((e) => e._id === formData.workshopId || e.id === formData.workshopId) ||
        initialEvent ||
        events[0] ||
        null;

  const handleSubmit = (e) => {
    e.preventDefault();

    const spotsCount = Number(formData.spots) || 1;
    const spotsWord =
      spotsCount === 1 ? t('modal.spotSingular') : t('modal.spotPlural');
    const noteLine = formData.notes.trim()
      ? language === 'es'
        ? `\n📝 *Notas*: ${formData.notes.trim()}`
        : `\n📝 *Notes*: ${formData.notes.trim()}`
      : '';

    let messageText = '';

    if (selectedWorkshop) {
      const workshopTitle = selectedWorkshop.title;
      const workshopDate = selectedWorkshop.formattedDate || selectedWorkshop.date || '';
      const workshopTime = selectedWorkshop.formattedTime || selectedWorkshop.time || '';
      const workshopLocation = selectedWorkshop.location || 'Nuremberg';
      const priceNote = selectedWorkshop.price
        ? language === 'es'
          ? `\n💶 *Aporte*: ${selectedWorkshop.price}`
          : `\n💶 *Contribution*: ${selectedWorkshop.price}`
        : '';

      messageText =
        language === 'es'
          ? `¡Hola Zandalee! 💗 Me gustaría solicitar plaza para el encuentro:\n\n` +
            `🌸 *Taller*: ${workshopTitle}\n` +
            `🗓️ *Fecha*: ${workshopDate}${workshopTime ? ` · ${workshopTime}` : ''}\n` +
            `📍 *Lugar*: ${workshopLocation}${priceNote}\n` +
            `👥 *Plazas*: ${spotsCount} ${spotsWord}\n\n` +
            `👤 *Nombre*: ${formData.fullName.trim()}\n` +
            `📧 *Email*: ${formData.email.trim()}${noteLine}\n\n` +
            `¿Me podrías confirmar disponibilidad y detalles de pago por favor? ¡Muchas gracias!`
          : `Hello Zandalee! 💗 I would love to request a spot for the gathering:\n\n` +
            `🌸 *Workshop*: ${workshopTitle}\n` +
            `🗓️ *Date*: ${workshopDate}${workshopTime ? ` · ${workshopTime}` : ''}\n` +
            `📍 *Location*: ${workshopLocation}${priceNote}\n` +
            `👥 *Spots*: ${spotsCount} ${spotsWord}\n\n` +
            `👤 *Name*: ${formData.fullName.trim()}\n` +
            `📧 *Email*: ${formData.email.trim()}${noteLine}\n\n` +
            `Could you please confirm availability and share the payment details? Thank you!`;
    } else {
      messageText =
        language === 'es'
          ? `¡Hola Zandalee! 💗 Me gustaría apuntarme a la lista de espera para los próximos talleres de The Heart Ritual en Núremberg:\n\n` +
            `👥 *Plazas de interés*: ${spotsCount} ${spotsWord}\n` +
            `👤 *Nombre*: ${formData.fullName.trim()}\n` +
            `📧 *Email*: ${formData.email.trim()}${noteLine}\n\n` +
            `¡Avísame cuando abran nuevas fechas por favor!`
          : `Hello Zandalee! 💗 I would love to join the waitlist for the next Heart Ritual workshops in Nuremberg:\n\n` +
            `👥 *Spots*: ${spotsCount} ${spotsWord}\n` +
            `👤 *Name*: ${formData.fullName.trim()}\n` +
            `📧 *Email*: ${formData.email.trim()}${noteLine}\n\n` +
            `Please let me know as soon as new dates open!`;
    }

    const generatedUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(messageText)}`;
    setWhatsappDirectUrl(generatedUrl);
    setStatus('success');

    // Open synchronously inside the click gesture so Safari/iOS and mobile browsers never block it
    try {
      window.open(generatedUrl, '_blank', 'noopener,noreferrer');
    } catch {
      // Fallback button is prominently visible in the success state
    }

    try {
      confetti({
        particleCount: 55,
        spread: 65,
        origin: { y: 0.65 },
        colors: ['#C98F5B', '#5D704C', '#E5B3B7', '#FAF7F2'],
      });
    } catch {
      // Safe fallback
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="registration-modal-title"
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 overflow-y-auto"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={handleClose}
          className="fixed inset-0 bg-earth-deep/65 backdrop-blur-sm"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ scale: 0.96, opacity: 0, y: 24 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.96, opacity: 0, y: 24 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="relative w-full max-w-lg bg-offwhite-pure rounded-t-3xl sm:rounded-3xl shadow-lift border border-beige-300 p-6 sm:p-8 z-10 my-0 sm:my-8 max-h-[92vh] sm:max-h-[88vh] overflow-y-auto"
        >
          {/* Close button */}
          <button
            ref={closeRef}
            type="button"
            onClick={handleClose}
            className="absolute top-4 right-4 sm:top-5 sm:right-5 w-10 h-10 flex items-center justify-center rounded-full hover:bg-beige-200 text-earth-dark transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta-dark"
            aria-label={t('modal.closeButton')}
          >
            <X className="w-5 h-5" />
          </button>

          {status === 'success' ? (
            /* Honest, Clear WhatsApp Confirmation View */
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-2 sm:py-3 space-y-4"
            >
              <div className="w-14 h-14 mx-auto rounded-full bg-sage-soft/25 text-sage-dark flex items-center justify-center">
                <CheckCircle className="w-8 h-8" />
              </div>

              <h3
                id="registration-modal-title"
                className="font-serif text-2xl sm:text-3xl text-earth-dark font-semibold"
              >
                {t('modal.successTitle')}
              </h3>

              <div className="bg-beige-100 rounded-2xl p-4 sm:p-5 border border-beige-300/70 text-left font-sans text-sm text-earth space-y-2">
                {selectedWorkshop ? (
                  <>
                    <p className="font-serif text-base font-semibold text-earth-dark">
                      {selectedWorkshop.title}
                    </p>
                    <p className="flex items-center gap-2 text-xs text-earth-light">
                      <Calendar className="w-3.5 h-3.5 text-terracotta-dark shrink-0" />
                      <span>
                        {selectedWorkshop.formattedDate || selectedWorkshop.date}
                        {selectedWorkshop.formattedTime
                          ? ` · ${selectedWorkshop.formattedTime}`
                          : ''}
                      </span>
                    </p>
                    <p className="flex items-center gap-2 text-xs text-earth-light">
                      <MapPin className="w-3.5 h-3.5 text-sage-dark shrink-0" />
                      <span>{selectedWorkshop.location}</span>
                    </p>
                  </>
                ) : (
                  <p className="font-serif text-base font-semibold text-earth-dark">
                    {t('modal.noEventOption')}
                  </p>
                )}
                <p className="flex items-center gap-2 text-xs text-earth-dark font-medium">
                  <Users className="w-3.5 h-3.5 text-terracotta-dark shrink-0" />
                  <span>
                    {formData.spots}{' '}
                    {Number(formData.spots) === 1
                      ? t('modal.spotSingular')
                      : t('modal.spotPlural')}
                  </span>
                </p>
                <p className="text-xs text-earth-light pt-2.5 border-t border-beige-300/70 leading-relaxed">
                  {t('modal.successMessage')}
                </p>
              </div>

              {whatsappDirectUrl && (
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full"
                >
                  <Button variant="sage" size="lg" icon={MessageCircle} className="w-full">
                    {t('modal.openWhatsappBtn')}
                  </Button>
                </a>
              )}

              <div className="pt-1 flex justify-center">
                <Button variant="ghost" size="sm" onClick={handleClose}>
                  {t('modal.closeButton')}
                </Button>
              </div>
            </motion.div>
          ) : (
            /* Form View */
            <div>
              <div className="mb-6 text-left pr-8">
                <div className="flex items-center space-x-2 mb-2">
                  <img
                    src="/images/logo-emblem.png"
                    alt=""
                    className="w-5 h-5 object-contain"
                  />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta-dark font-sans">
                    The Heart Ritual · Nuremberg
                  </span>
                </div>
                <h3
                  id="registration-modal-title"
                  className="font-serif text-2xl sm:text-3xl font-semibold text-earth-dark leading-tight"
                >
                  {t('modal.title')}
                </h3>
                <p className="font-sans text-sm text-earth-light mt-1.5 leading-relaxed">
                  {t('modal.subtitle')}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 font-sans text-left">
                {/* Workshop Selector */}
                <div>
                  <label
                    htmlFor="reg-workshop"
                    className="block text-xs font-semibold text-earth-dark mb-1.5"
                  >
                    {t('modal.eventLabel')}
                  </label>
                  <select
                    id="reg-workshop"
                    name="workshopId"
                    value={formData.workshopId}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-2xl bg-beige-50 border border-beige-300 text-earth-dark text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-dark/40 focus:border-terracotta-dark"
                  >
                    {events.length > 0 ? (
                      events.map((e) => (
                        <option key={e._id || e.id} value={e._id || e.id}>
                          {e.title} {e.shortDate ? `(${e.shortDate})` : ''}
                          {e.price ? ` · ${e.price}` : ''}
                        </option>
                      ))
                    ) : (
                      <option value="waitlist">{t('modal.noEventOption')}</option>
                    )}
                  </select>
                </div>

                {/* Number of Spots Selector (1-4) */}
                <div>
                  <span className="block text-xs font-semibold text-earth-dark mb-1.5">
                    {t('modal.spotsLabel')}
                  </span>
                  <div className="grid grid-cols-4 gap-2" role="radiogroup" aria-label={t('modal.spotsLabel')}>
                    {[1, 2, 3, 4].map((num) => {
                      const active = Number(formData.spots) === num;
                      return (
                        <button
                          key={num}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => setFormData((prev) => ({ ...prev, spots: num }))}
                          className={`py-2.5 min-h-[44px] rounded-xl text-sm font-semibold transition-colors border ${
                            active
                              ? 'bg-earth-dark text-offwhite-pure border-earth-dark'
                              : 'bg-beige-50 text-earth-dark border-beige-300 hover:bg-beige-200/70'
                          }`}
                        >
                          {num}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Full Name */}
                <div>
                  <label
                    htmlFor="reg-name"
                    className="block text-xs font-semibold text-earth-dark mb-1.5"
                  >
                    {t('modal.nameLabel')} <span className="text-rose-dark">*</span>
                  </label>
                  <input
                    id="reg-name"
                    type="text"
                    required
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder={t('modal.namePlaceholder')}
                    className="w-full px-4 py-3 rounded-2xl bg-beige-50 border border-beige-300 text-earth-dark text-base sm:text-sm placeholder:text-earth-light/65 focus:outline-none focus:ring-2 focus:ring-terracotta-dark/40 focus:border-terracotta-dark"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="reg-email"
                    className="block text-xs font-semibold text-earth-dark mb-1.5"
                  >
                    {t('modal.emailLabel')} <span className="text-rose-dark">*</span>
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    required
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={t('modal.emailPlaceholder')}
                    className="w-full px-4 py-3 rounded-2xl bg-beige-50 border border-beige-300 text-earth-dark text-base sm:text-sm placeholder:text-earth-light/65 focus:outline-none focus:ring-2 focus:ring-terracotta-dark/40 focus:border-terracotta-dark"
                  />
                </div>

                {/* Optional Notes / Companion */}
                <div>
                  <label
                    htmlFor="reg-notes"
                    className="block text-xs font-semibold text-earth-dark mb-1.5"
                  >
                    {t('modal.noteLabel')}
                  </label>
                  <input
                    id="reg-notes"
                    type="text"
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder={t('modal.notePlaceholder')}
                    className="w-full px-4 py-3 rounded-2xl bg-beige-50 border border-beige-300 text-earth-dark text-base sm:text-sm placeholder:text-earth-light/65 focus:outline-none focus:ring-2 focus:ring-terracotta-dark/40 focus:border-terracotta-dark"
                  />
                </div>

                <div className="pt-2">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    icon={MessageCircle}
                    className="w-full"
                  >
                    {t('modal.submitButton')}
                  </Button>
                </div>

                <div className="flex items-center justify-center space-x-1.5 text-earth-light text-xs pt-1 text-center">
                  <ShieldCheck className="w-4 h-4 text-sage-dark shrink-0" />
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
