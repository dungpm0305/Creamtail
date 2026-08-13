import React from 'react';
import { motion } from 'framer-motion';
import { Card } from './Card';
import { motionVariants } from '../utils/motion';
import { Icons } from '../utils/icons';

export interface CardItem {
  id: string;
  title: string;
  description: string;
}

interface CardGridProps {
  items: CardItem[];
}

export const CardGrid: React.FC<CardGridProps> = ({ items }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {items.map((item, index) => (
        <motion.div
          key={item.id}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-50px" }}
          variants={motionVariants.fadeUp}
          transition={{ delay: index * 0.1 }}
          className="h-full"
        >
          <Card variant="feature" className="h-full flex flex-col items-center text-center p-8 group relative overflow-hidden">
            <div className="absolute inset-0 bg-secondary/0 group-hover:bg-secondary/10 transition-system-slow z-0" />
            <div className="relative z-10 flex flex-col h-full">
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-6 text-cream group-hover:text-secondary group-hover:scale-110 transition-system-normal backdrop-blur-md mx-auto">
                <Icons.Sparkles size={28} />
              </div>
              <h3 className="text-h3 text-cream mb-4 group-hover:text-cream transition-system-normal">{item.title}</h3>
              <p className="text-body text-cream opacity-70 group-hover:opacity-100 transition-system-normal mt-auto">{item.description}</p>
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  );
};
