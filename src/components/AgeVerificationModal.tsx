import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const AgeVerificationModal: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isRejected, setIsRejected] = useState(false);

  useEffect(() => {
    // Check if user has already verified their age
    const hasVerified = localStorage.getItem('age_verified') === 'true';
    if (!hasVerified) {
      // Small delay to make sure styles load before showing
      setTimeout(() => setIsVisible(true), 100);
      
      // Prevent scrolling when modal is open
      document.body.style.overflow = 'hidden';
    }
  }, []);

  const handleVerify = () => {
    localStorage.setItem('age_verified', 'true');
    setIsVisible(false);
    document.body.style.overflow = 'auto';
  };

  const handleReject = () => {
    setIsRejected(true);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] bg-primary/95 backdrop-blur-md flex items-center justify-center p-6"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="bg-primary border border-cream/20 p-8 md:p-12 rounded-[32px] shadow-2xl max-w-lg w-full text-center relative overflow-hidden"
          >
            {/* Decorative background blur */}
            <div className="absolute -top-32 -right-32 w-64 h-64 bg-secondary/20 rounded-full blur-[80px] pointer-events-none" />
            <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-secondary/10 rounded-full blur-[80px] pointer-events-none" />

            <div className="relative z-10">
              <h2 className="text-[32px] leading-[40px] text-cream font-extrabold mb-6 tracking-tight">Xác Nhận Độ Tuổi</h2>
              
              {!isRejected ? (
                <>
                  <p className="text-[18px] leading-[28px] text-cream/80 font-medium mb-10">
                    Vui lòng xác nhận bạn đã đủ 18 tuổi để tiếp tục truy cập.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                      onClick={handleReject}
                      className="px-8 py-4 rounded-full border border-cream/20 text-cream font-bold tracking-wider hover:bg-cream/10 transition-colors uppercase text-[14px]"
                    >
                      Dưới 18 tuổi
                    </button>
                    <button
                      onClick={handleVerify}
                      className="px-8 py-4 rounded-full bg-secondary text-cream font-bold tracking-wider hover:bg-secondary/90 shadow-[0_10px_20px_rgba(236,22,120,0.3)] transition-all uppercase text-[14px]"
                    >
                      Đã Đủ 18 tuổi
                    </button>
                  </div>
                  <p className="mt-8 text-[12px] text-cream/50 italic">
                    * Thưởng thức có trách nhiệm. Không chia sẻ nội dung này cho người dưới 18 tuổi.
                  </p>
                </>
              ) : (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="py-8"
                >
                  <p className="text-[20px] text-secondary font-medium mb-6">
                    Rất tiếc, bạn phải đủ 18 tuổi mới có thể truy cập trang web này.
                  </p>
                  <a 
                    href="https://google.com" 
                    className="inline-block px-8 py-4 rounded-full bg-white/10 border border-cream/20 text-cream font-bold hover:bg-white/20 transition-colors"
                  >
                    Quay lại trang an toàn
                  </a>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
