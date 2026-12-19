import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Droplets,
  Play,
  Pause,
  RotateCcw,
  BookOpen,
  Palette,
  Brush,
  CheckCircle2,
} from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import AudioAndLettersHub from '../components/common/AudioAndLettersHub';
import { useLanguage } from '../i18n/LanguageContext';

const TOTAL_SECONDS = 60;
const PHASE_SECONDS = 4; // 4-4-4-4 Box Breathing

export default function LearnPage() {
  const { language, t } = useLanguage();

  // Clean single-state timer (StrictMode safe, real 60-second session)
  const [breathingActive, setBreathingActive] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const isCompleted = elapsedSeconds >= TOTAL_SECONDS;

  useEffect(() => {
    if (!breathingActive || isCompleted) return;
    const interval = setInterval(() => {
      setElapsedSeconds((prev) => {
        if (prev + 1 >= TOTAL_SECONDS) {
          setBreathingActive(false);
          return TOTAL_SECONDS;
        }
        return prev + 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [breathingActive, isCompleted]);

  const phaseIndex = Math.floor((elapsedSeconds % (PHASE_SECONDS * 4)) / PHASE_SECONDS); // 0: Inhale, 1: Hold, 2: Exhale, 3: Rest
  const secondsLeftInPhase = PHASE_SECONDS - (elapsedSeconds % PHASE_SECONDS);
  const remainingTotal = Math.max(0, TOTAL_SECONDS - elapsedSeconds);
  const progressRatio = elapsedSeconds / TOTAL_SECONDS;

  const phaseLabels = [
    t('learn.inhale'),
    t('learn.hold'),
    t('learn.exhale'),
    t('learn.rest'),
  ];

  const phasePrompts =
    language === 'es'
      ? [
          'Inhala suave por la nariz — expande el pecho',
          'Sostén con calma — siente el agua quieta',
          'Exhala despacio — suelta el perfeccionismo',
          'Descansa en silencio — prepara el siguiente trazo',
        ]
      : [
          'Inhale softly through your nose — expand gently',
          'Hold with ease — feel the stillness of water',
          'Exhale slowly — release perfectionism',
          'Rest quietly — soften your shoulders',
        ];

  const orbScale = !breathingActive
    ? 1
    : phaseIndex === 0
    ? 1.1
    : phaseIndex === 1
    ? 1.1
    : phaseIndex === 2
    ? 0.9
    : 0.9;

  const handleToggleBreathing = () => {
    if (isCompleted) {
      setElapsedSeconds(0);
      setBreathingActive(true);
    } else {
      setBreathingActive((prev) => !prev);
    }
  };

  const handleResetBreathing = () => {
    setBreathingActive(false);
    setElapsedSeconds(0);
  };

  const materials = [
    { title: t('learn.m1Title'), desc: t('learn.m1Text'), Icon: BookOpen },
    { title: t('learn.m2Title'), desc: t('learn.m2Text'), Icon: Palette },
    { title: t('learn.m3Title'), desc: t('learn.m3Text'), Icon: Brush },
    { title: t('learn.m4Title'), desc: t('learn.m4Text'), Icon: Droplets },
  ];

  const steps = [
    { num: '01', title: t('learn.s1'), desc: t('learn.s1Text') },
    { num: '02', title: t('learn.s2'), desc: t('learn.s2Text') },
    { num: '03', title: t('learn.s3'), desc: t('learn.s3Text') },
    { num: '04', title: t('learn.s4'), desc: t('learn.s4Text') },
  ];

  const ringRadius = 86;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const strokeDashoffset = ringCircumference * (1 - progressRatio);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="pt-28 sm:pt-32 pb-20 sm:pb-24 bg-beige paper-grain min-h-screen relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          as="h1"
          badge={t('learn.badge')}
          title={t('learn.title')}
          description={t('learn.description')}
          alignment="center"
        />

        {/* Interactive 60-Second Water Breathing Section */}
        <div className="mb-16 sm:mb-20">
          <Card
            hoverEffect={false}
            className="p-6 sm:p-10 md:p-12 bg-offwhite-pure border-beige-300/80 text-center max-w-3xl mx-auto watercolor-wash-botanical"
          >
            <span className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-sage-dark font-sans">
              <span className="w-5 h-[1px] bg-sage-soft" aria-hidden="true" />
              <span>{t('learn.breathingBadge')}</span>
              <span className="w-5 h-[1px] bg-sage-soft" aria-hidden="true" />
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-earth-dark mt-3 mb-2">
              {t('learn.breathingTitle')}
            </h2>
            <p className="font-sans text-sm sm:text-base text-earth-light max-w-lg mx-auto mb-8">
              {t('learn.breathingDesc')}
            </p>

            {/* Animated Breathing Orb with 60s Progress Ring */}
            <div className="py-4 flex flex-col items-center justify-center">
              <div className="relative w-48 h-48 sm:w-52 sm:h-52 flex items-center justify-center">
                <svg
                  className="absolute inset-0 w-full h-full -rotate-90"
                  viewBox="0 0 200 200"
                  aria-hidden="true"
                >
                  <circle
                    cx="100"
                    cy="100"
                    r={ringRadius}
                    fill="none"
                    stroke="#EAE0D2"
                    strokeWidth="4"
                  />
                  <circle
                    cx="100"
                    cy="100"
                    r={ringRadius}
                    fill="none"
                    stroke="#5D704C"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={strokeDashoffset}
                    className="transition-[stroke-dashoffset] duration-1000 ease-linear"
                  />
                </svg>

                <motion.div
                  animate={{ scale: orbScale }}
                  transition={{ duration: 3.6, ease: 'easeInOut' }}
                  className="w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-gradient-to-tr from-sage-dark via-sage to-terracotta text-offwhite-pure flex flex-col items-center justify-center shadow-medium select-none"
                >
                  {isCompleted ? (
                    <CheckCircle2 className="w-8 h-8 mb-1" />
                  ) : (
                    <Droplets className="w-6 h-6 mb-1" />
                  )}
                  <span className="font-serif font-semibold text-xl sm:text-2xl leading-none">
                    {isCompleted
                      ? '60s'
                      : breathingActive
                      ? `${secondsLeftInPhase}s`
                      : '4·4·4·4'}
                  </span>
                  <span className="text-[11px] uppercase tracking-widest font-sans font-semibold mt-1 opacity-95">
                    {isCompleted
                      ? language === 'es'
                        ? 'Listo'
                        : 'Done'
                      : breathingActive
                      ? phaseLabels[phaseIndex]
                      : language === 'es'
                      ? 'Iniciar'
                      : 'Begin'}
                  </span>
                </motion.div>
              </div>

              <div aria-live="polite" className="mt-6 min-h-[3rem] px-2 max-w-md">
                {isCompleted ? (
                  <>
                    <p className="font-serif text-lg font-semibold text-earth-dark">
                      {t('learn.breathCompleteTitle')}
                    </p>
                    <p className="font-sans text-sm text-earth-light mt-1">
                      {t('learn.breathCompleteDesc')}
                    </p>
                  </>
                ) : (
                  <>
                    <p className="font-sans text-sm sm:text-base text-earth-dark font-medium">
                      {breathingActive
                        ? phasePrompts[phaseIndex]
                        : language === 'es'
                        ? 'Apoya los pies en el suelo y regálate un minuto de calma.'
                        : 'Rest your feet on the floor and gift yourself one unhurried minute.'}
                    </p>
                    <p className="font-sans text-xs text-earth-light mt-1">
                      {language === 'es'
                        ? `Tiempo restante: ${remainingTotal}s`
                        : `Time remaining: ${remainingTotal}s`}
                    </p>
                  </>
                )}
              </div>

              <div className="mt-5 flex items-center justify-center gap-3">
                <Button
                  variant="primary"
                  size="md"
                  onClick={handleToggleBreathing}
                  icon={breathingActive ? Pause : Play}
                >
                  {isCompleted
                    ? language === 'es'
                      ? 'Repetir Pausa'
                      : 'Repeat Pause'
                    : breathingActive
                    ? language === 'es'
                      ? 'Pausar'
                      : 'Pause'
                    : elapsedSeconds > 0
                    ? language === 'es'
                      ? 'Continuar'
                      : 'Resume'
                    : language === 'es'
                    ? 'Iniciar Pausa (60s)'
                    : 'Start 60s Pause'}
                </Button>

                {elapsedSeconds > 0 && (
                  <Button
                    variant="secondary"
                    size="md"
                    onClick={handleResetBreathing}
                    icon={RotateCcw}
                  >
                    {language === 'es' ? 'Reiniciar' : 'Reset'}
                  </Button>
                )}
              </div>
            </div>
          </Card>
        </div>

        {/* 4 Steps of the Mindful Painting Process */}
        <div className="mb-16 sm:mb-20">
          <SectionHeading
            badge={t('learn.stepsSubtitle')}
            title={t('learn.stepsTitle')}
            alignment="center"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step) => (
              <Card key={step.num} className="p-6 flex flex-col justify-between text-left">
                <div>
                  <span className="font-serif text-3xl font-medium text-beige-400 block mb-3 select-none">
                    {step.num}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-earth-dark mb-2 leading-snug">
                    {step.title}
                  </h3>
                  <p className="font-sans text-sm text-earth-light leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Essential Materials (Clean lucide icons instead of system emojis) */}
        <div className="mb-16 sm:mb-20">
          <SectionHeading
            badge={t('learn.materialsSubtitle')}
            title={t('learn.materialsTitle')}
            description={t('learn.materialsDesc')}
            alignment="center"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {materials.map((mat, i) => {
              const Icon = mat.Icon;
              return (
                <Card key={i} className="p-6 flex items-start space-x-4 text-left">
                  <span className="w-12 h-12 rounded-2xl bg-terracotta/15 text-terracotta-dark flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" strokeWidth={1.8} />
                  </span>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-earth-dark">
                      {mat.title}
                    </h3>
                    <p className="font-sans text-sm text-earth-light mt-1 leading-relaxed">
                      {mat.desc}
                    </p>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Shared Soundtrack, Podcast & Substack Hub */}
        <div className="mb-16 sm:mb-20">
          <SectionHeading
            badge={t('ecosystem.badge')}
            title={t('ecosystem.title')}
            description={t('ecosystem.description')}
            alignment="center"
          />
          <AudioAndLettersHub />
        </div>

        {/* Bottom CTA to Workshops */}
        <div className="text-center pt-6 border-t border-beige-300/70">
          <p className="font-serif italic text-xl text-earth-dark mb-5">
            {language === 'es'
              ? '¿Te gustaría vivir este ritual guiado en persona en Núremberg?'
              : 'Would you love to experience this guided ritual in person in Nuremberg?'}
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
