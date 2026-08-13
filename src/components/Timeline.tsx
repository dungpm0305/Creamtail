import React from 'react';
import { motion } from 'framer-motion';
import { motionVariants } from '../utils/motion';

export interface TimelineItem {
  id: string;
  title: string;
  description: string;
}

interface TimelineProps {
  items: TimelineItem[];
}

export const Timeline: React.FC<TimelineProps> = ({ items }) => {
  return (
    <div className="relative ml-4 md:ml-0 md:pl-0">
      {/* Centered vertical line for desktop */}
      <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-white/10 z-0" />
      {/* Left line for mobile */}
      <div className="md:hidden absolute left-0 top-0 bottom-0 w-[1px] bg-white/10 z-0" />

      {items.map((item, index) => (
        <motion.div 
          key={item.id}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-50px" }}
          variants={motionVariants.fadeUp}
          transition={{ delay: index * 0.1 }}
          className="mb-16 relative pl-8 md:pl-0 flex flex-col md:flex-row items-center w-full"
        >
          {/* Timeline Dot */}
          <div className="absolute left-[-15px] md:left-1/2 md:-ml-4 top-2 md:top-auto bg-primary border border-white/20 w-8 h-8 rounded-full flex items-center justify-center z-10 shadow-lg">
            <div className="w-2 h-2 bg-secondary rounded-full" />
          </div>

          <div className={`md:w-1/2 w-full ${index % 2 === 0 ? 'md:pr-16 md:text-right md:ml-0' : 'md:pl-16 md:ml-auto md:text-left'}`}>
            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-system-normal backdrop-blur-sm">
              <span className="text-secondary font-serif italic text-xl mb-2 block">Giai đoạn 0{index + 1}</span>
              <h3 className="text-h3 text-cream mb-4">{item.title}</h3>
              <p className="text-body text-cream opacity-70">{item.description}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};
