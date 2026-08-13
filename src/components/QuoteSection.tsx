import React from 'react';
import { motion } from 'framer-motion';
import { Section, Container } from './index';
import { motionVariants } from '../utils/motion';

interface QuoteSectionProps {
  quote: string;
  background?: 'primary' | 'cream';
}

export const QuoteSection: React.FC<QuoteSectionProps> = ({ quote, background = 'primary' }) => {
  return (
    <Section background={background} spacing="lg" className="overflow-hidden relative">
      {background === 'primary' && (
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-secondary/5 via-primary to-primary z-0" />
      )}
      <Container className="relative z-10">
        <motion.div 
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={motionVariants.scaleIn}
          className="max-w-5xl mx-auto text-center"
        >
          <span className="text-secondary text-display opacity-50 block mb-4 font-serif">"</span>
          <h2 className={`text-h1 md:text-display font-serif italic ${background === 'primary' ? 'text-cream' : 'text-primary'}`}>
            {quote}
          </h2>
          <span className="text-secondary text-display opacity-50 block mt-4 font-serif">"</span>
        </motion.div>
      </Container>
    </Section>
  );
};
