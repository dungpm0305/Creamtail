import React from 'react';
import { motion } from 'framer-motion';
import { Product } from '../services/staticData';
import { motionVariants } from '../utils/motion';

interface GradientProductCardProps {
  product: Product;
  index: number;
}

export const GradientProductCard: React.FC<GradientProductCardProps> = ({ product, index }) => {
  return (
    <motion.div 
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, margin: "-50px" }}
      variants={motionVariants.fadeUp}
      transition={{ delay: index * 0.1 }}
      className="bg-white rounded-[2rem] overflow-hidden flex flex-col h-full shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_50px_-10px_rgba(0,0,0,0.1)] hover:-translate-y-2 transition-all duration-500 group"
    >
      {/* Top Half: Gradient & Sphere */}
      <div className={`h-[280px] w-full bg-gradient-to-b ${product.gradientClass} relative flex items-center justify-center p-6 overflow-hidden`}>
        {/* Alcohol Badge */}
        {product.abv && (
          <div className="absolute top-6 right-6 bg-black/40 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold text-cream z-20 border border-white/10">
            {product.abv}
          </div>
        )}

        {/* 3D Sphere */}
        <div 
          className="w-32 h-32 rounded-full relative z-10 group-hover:scale-110 transition-transform duration-700 ease-out"
          style={{
            background: `radial-gradient(circle at 35% 35%, #fff, ${product.sphereColor} 45%, #000 150%)`,
            boxShadow: `0 20px 40px rgba(0,0,0,0.3), inset -10px -10px 30px rgba(0,0,0,0.3)`
          }}
        >
          <div className="absolute top-[15%] left-[20%] w-[30%] h-[30%] bg-white/50 rounded-full blur-[4px]" />
        </div>
      </div>

      {/* Bottom Half: Content */}
      <div className="p-8 flex flex-col flex-1">
        <h3 className="text-2xl font-serif text-primary mb-3 leading-snug">{product.name}</h3>
        <p className="text-sm text-gray-500 leading-relaxed mb-8 flex-1">
          {product.description}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between mt-auto border-t border-gray-100 pt-6">
          <span className="text-xs font-bold tracking-wider text-secondary uppercase w-1/2 pr-2">
            {product.categoryText}
          </span>
          <button className="bg-secondary text-cream text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-primary transition-colors duration-300 shadow-md">
            Chi Tiết
          </button>
        </div>
      </div>
    </motion.div>
  );
};
