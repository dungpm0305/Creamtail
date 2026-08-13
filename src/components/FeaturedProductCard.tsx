import React from 'react';
import { motion } from 'framer-motion';
import { Product } from '../services/staticData';
import { motionVariants } from '../utils/motion';

interface FeaturedProductCardProps {
  product: Product;
}

export const FeaturedProductCard: React.FC<FeaturedProductCardProps> = ({ product }) => {
  return (
    <motion.div 
      initial="initial"
      whileInView="animate"
      viewport={{ once: true }}
      variants={motionVariants.fadeUp}
      className="bg-primary rounded-[2rem] p-8 md:p-12 lg:p-16 text-cream shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center gap-12"
    >
      {/* Glow background effect */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-secondary/20 rounded-full blur-[100px] pointer-events-none" />

      {/* Content */}
      <div className="flex-1 relative z-10 w-full">
        <div className="flex items-center gap-2 text-secondary text-sm font-bold tracking-widest uppercase mb-6">
          <span className="text-lg">★</span> HƯƠNG VỊ ĐẶC TRƯNG
        </div>
        
        <h2 className="text-h1 md:text-display font-serif mb-6">{product.name}</h2>
        <p className="text-body-large opacity-80 mb-8 max-w-xl leading-relaxed">
          {product.description}
        </p>

        <div className="flex flex-wrap gap-4 mb-10">
          {product.abv && (
            <span className="bg-black/40 backdrop-blur-md px-5 py-2 rounded-full text-sm text-secondary font-medium border border-white/10">
              {product.abv}
            </span>
          )}
          {product.tags?.map((tag, i) => (
            <span key={i} className="bg-black/40 backdrop-blur-md px-5 py-2 rounded-full text-sm text-cream opacity-90 border border-white/10">
              {tag}
            </span>
          ))}
        </div>

        <button className="bg-secondary text-cream hover:bg-white hover:text-secondary hover:shadow-[0_0_20px_rgba(236,22,120,0.4)] transition-system-normal px-8 py-4 rounded-full font-bold">
          Xem Tất Cả Sản Phẩm
        </button>
      </div>

      {/* 3D Sphere */}
      <div className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 shrink-0 relative z-10 flex items-center justify-center mt-10 md:mt-0">
        <div 
          className="w-full h-full rounded-full animate-[float_6s_ease-in-out_infinite] relative flex items-center justify-center overflow-hidden"
          style={{
            background: `radial-gradient(circle at 35% 35%, #fff, ${product.sphereColor} 45%, #000 120%)`,
            boxShadow: `0 30px 60px rgba(0,0,0,0.6), inset -15px -15px 40px rgba(0,0,0,0.4)`
          }}
        >
          {/* Subtle highlight to enhance 3D effect */}
          <div className="absolute top-[15%] left-[20%] w-[30%] h-[30%] bg-white/50 rounded-full blur-md" />
          
          {/* Emoji */}
          {product.emoji && (
            <span className="text-6xl md:text-8xl relative z-10 drop-shadow-[0_10px_10px_rgba(0,0,0,0.3)] animate-[float_4s_ease-in-out_infinite_reverse]">
              {product.emoji}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};
