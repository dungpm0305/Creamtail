import React from 'react';
import { motion } from 'framer-motion';
import { Section, Container } from './index';
import { motionVariants } from '../utils/motion';
import { cn } from '../utils/cn';

export interface PageHeroProps {
  title: string;
  subtitle: string;
  backgroundImageUrl?: string;
  className?: string;
}

export const PageHero: React.FC<PageHeroProps> = ({ title, subtitle, backgroundImageUrl, className }) => {
  return (
    <Section background="primary" spacing="none" className={cn("min-h-[60vh] flex items-center relative overflow-hidden", className)}>
      <div className="absolute inset-0 w-full h-full z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/60 to-primary z-10" />
        {backgroundImageUrl ? (
          <motion.img 
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src={backgroundImageUrl}
            alt={title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-white/5 rounded-[40%_60%_70%_30%/40%_50%_60%_50%] animate-[spin_20s_linear_infinite] opacity-30" />
        )}
      </div>

      <Container className="relative z-20 text-center flex flex-col items-center justify-center pt-20">
        <motion.div
          initial="initial"
          animate="animate"
          variants={motionVariants.fadeUp}
          className="max-w-4xl flex flex-col gap-6 items-center"
        >
          <h1 className="text-display text-cream drop-shadow-lg">{title}</h1>
          <p className="text-body-large opacity-90 text-cream drop-shadow-md max-w-2xl">{subtitle}</p>
        </motion.div>
      </Container>
    </Section>
  );
};
