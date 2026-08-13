import React from 'react';
import { motion } from 'framer-motion';
import { motionVariants } from '../utils/motion';

export interface ProcessStep {
  id: string;
  title: string;
  description: string;
}

interface ProcessStepsProps {
  steps: ProcessStep[];
}

export const ProcessSteps: React.FC<ProcessStepsProps> = ({ steps }) => {
  return (
    <div className="flex flex-col gap-8 md:gap-12 relative">
      {steps.map((step, index) => (
        <motion.div 
          key={step.id}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-50px" }}
          variants={motionVariants.fadeUp}
          transition={{ delay: index * 0.1 }}
          className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-8 relative"
        >
          {/* Connector Line */}
          {index < steps.length - 1 && (
            <div className="hidden md:block absolute left-[3.5rem] top-24 bottom-[-3rem] w-[1px] bg-white/10 z-0" />
          )}

          <div className="w-24 h-24 md:w-28 md:h-28 shrink-0 rounded-full bg-primary border border-white/10 flex items-center justify-center z-10 shadow-lg group hover:border-secondary transition-system-normal relative">
            <span className="text-h2 text-cream/20 group-hover:text-secondary transition-system-normal font-serif italic relative z-10">0{index + 1}</span>
            <div className="absolute inset-0 bg-secondary/0 group-hover:bg-secondary/10 rounded-full transition-system-normal" />
          </div>

          <div className="bg-white/5 border border-white/10 p-6 md:p-8 rounded-2xl flex-1 backdrop-blur-sm hover:bg-white/10 transition-system-normal w-full">
            <h3 className="text-h3 text-cream mb-4">{step.title}</h3>
            <p className="text-body text-cream opacity-70 leading-relaxed">{step.description}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};
