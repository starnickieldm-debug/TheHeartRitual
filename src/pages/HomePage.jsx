import React from 'react';
import { motion } from 'framer-motion';
import Hero from '../components/home/Hero';
import ExperienceStrip from '../components/home/ExperienceStrip';
import FeaturedEvents from '../components/home/FeaturedEvents';
import MasonryGallery from '../components/home/MasonryGallery';
import CommunitySection from '../components/home/CommunitySection';
import ConceptSection from '../components/home/ConceptSection';
import FAQSection from '../components/common/FAQSection';
import PrivateGatheringsBanner from '../components/home/PrivateGatheringsBanner';
import SoundtrackAndNewsletter from '../components/home/SoundtrackAndNewsletter';
import WhatsAppCommunity from '../components/home/WhatsAppCommunity';

export default function HomePage({ onOpenRegistration }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen"
    >
      {/* 1. Above the fold: Benefit-driven Hero + Reassurance */}
      <Hero onOpenRegistration={onOpenRegistration} />

      {/* 2. Dissolve #1 objection ("I can't paint") + Creativity Passport */}
      <ExperienceStrip />

      {/* 3. Core Offer: Upcoming Workshops (or Early-Access Waitlist) */}
      <FeaturedEvents onOpenRegistration={onOpenRegistration} />

      {/* 4. Visual Atmosphere right after Offer */}
      <MasonryGallery />

      {/* 5. Social Proof / Testimonials */}
      <CommunitySection />

      {/* 6. Founder Story (concise editorial teaser) */}
      <ConceptSection />

      {/* 7. Objection Handling (FAQ) */}
      <FAQSection onOpenRegistration={onOpenRegistration} />

      {/* 8. High-margin Private Celebrations & Team Gatherings */}
      <PrivateGatheringsBanner />

      {/* 9. Beyond the Table: Spotify & Substack */}
      <SoundtrackAndNewsletter />

      {/* 10. Closing Community Capture */}
      <WhatsAppCommunity />
    </motion.div>
  );
}
