import React from 'react';
import { motion } from 'framer-motion';
import { Product } from '../services/staticData';
import { motionVariants } from '../utils/motion';

interface HorizontalProductCardProps {
  product: Product;
  index: number;
}

export const HorizontalProductCard: React.FC<HorizontalProductCardProps> = ({ product, index }) => {
  return (
    <motion.div 
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, margin: "-50px" }}
      variants={motionVariants.fadeUp}
      transition={{ delay: index * 0.1 }}
      className="bg-white rounded-3xl p-4 md:p-6 flex flex-col md:flex-row gap-6 md:gap-8 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_50px_-10px_rgba(0,0,0,0.1)] transition-all duration-500 group border border-primary/5"
    >
      {/* Left Box (Image/Emoji Area) */}
      <div className={`w-full md:w-48 lg:w-56 aspect-square shrink-0 rounded-2xl ${product.bgColor || 'bg-cream'} relative flex items-center justify-center overflow-hidden transition-colors duration-500`}>
        {/* Alcohol Badge */}
        {product.abv && (
          <div className="absolute top-4 right-4 bg-secondary px-3 py-1 rounded-full text-[10px] font-bold text-cream z-20 shadow-md">
            {product.abv}
          </div>
        )}

        {/* Emoji */}
        {product.emoji && (
          <div className="text-6xl md:text-7xl group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500 ease-out drop-shadow-md">
            {product.emoji}
          </div>
        )}
      </div>

      {/* Right Content */}
      <div className="flex-1 flex flex-col py-2">
        <h3 className="text-2xl font-serif text-primary mb-3">{product.name}</h3>
        <p className="text-sm text-gray-500 leading-relaxed mb-6 flex-1">
          {product.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-auto">
          {product.horizontalTags?.map((tag, i) => (
            <span 
              key={i} 
              className={`px-4 py-1.5 rounded-full text-xs font-semibold border ${
                i === 0 
                  ? 'border-secondary/30 text-secondary bg-secondary/5' 
                  : 'border-gray-200 text-gray-500 bg-gray-50/50'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
