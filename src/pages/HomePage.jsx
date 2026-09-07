import React from 'react';
import { motion } from 'framer-motion';
import Hero from '../components/home/Hero';
import FeaturedEvents from '../components/home/FeaturedEvents';
import ConceptSection from '../components/home/ConceptSection';
import MasonryGallery from '../components/home/MasonryGallery';
import CommunitySection from '../components/home/CommunitySection';
import SoundtrackAndNewsletter from '../components/home/SoundtrackAndNewsletter';
import FAQSection from '../components/common/FAQSection';
import WhatsAppCommunity from '../components/home/WhatsAppCommunity';

export default function HomePage({ onOpenRegistration }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen"
    >
      <Hero onOpenRegistration={onOpenRegistration} />
      <FeaturedEvents />
      <ConceptSection />
      <MasonryGallery />
      <SoundtrackAndNewsletter />
      <CommunitySection />
      <FAQSection onOpenRegistration={onOpenRegistration} />
      <WhatsAppCommunity />
    </motion.div>
  );
}
