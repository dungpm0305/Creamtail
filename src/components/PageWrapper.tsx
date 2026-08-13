import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { motionVariants } from '../utils/motion';
import { cn } from '../utils/cn';

import { HTMLMotionProps } from 'framer-motion';

export interface PageWrapperProps extends HTMLMotionProps<"div"> {
  title?: string;
  children: React.ReactNode;
}

export const PageWrapper = React.forwardRef<HTMLDivElement, PageWrapperProps>(({
  className,
  title,
  children,
  ...props
}, ref) => {
  
  useEffect(() => {
    if (title) {
      document.title = `${title} | Creamtail Premium Gelato`;
    }
  }, [title]);

  return (
    <motion.div
      ref={ref}
      initial="initial"
      animate="animate"
      exit="exit"
      variants={motionVariants.fadeIn}
      className={cn("w-full flex flex-col min-h-screen", className)}
      {...props}
    >
      {children}
    </motion.div>
  );
});

PageWrapper.displayName = 'PageWrapper';
