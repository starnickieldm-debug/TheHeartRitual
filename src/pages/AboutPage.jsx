import React from 'react';
import { motion } from 'framer-motion';
import AboutHero from '../components/about/AboutHero';
import PhilosophyCards from '../components/about/PhilosophyCards';
import ContactSection from '../components/about/ContactSection';

export default function AboutPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-beige"
    >
      <AboutHero />
      <PhilosophyCards />
      <ContactSection />
    </motion.div>
  );
}
