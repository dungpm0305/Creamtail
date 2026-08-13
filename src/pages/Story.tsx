import React from 'react';
import { motion } from 'framer-motion';
import { PageWrapper } from '../components';
import { motionVariants } from '../utils/motion';
import { Link } from 'react-router-dom';

export const Story: React.FC = () => {
  return (
    <PageWrapper title="Về Chúng Tôi" className="bg-[#131045] text-cream font-body-md antialiased overflow-x-hidden selection:bg-[#EC1678] selection:text-cream">
      
      {/* Hero Section */}
      <section className="pt-[140px] md:pt-[200px] pb-[160px] px-6 md:px-[80px] relative bg-[#131045]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-[32px] items-center">
          <motion.div initial="initial" animate="animate" variants={motionVariants.fadeUp} className="lg:col-span-5 z-10 flex flex-col justify-center">
            <span className="text-[12px] font-semibold text-[#EC1678] uppercase tracking-[0.2em] mb-4 block border border-[#EC1678]/30 px-3 py-1 rounded-full w-max">
              CHÚNG TÔI LÀ AI
            </span>
            <h1 className="text-[48px] md:text-[64px] lg:text-[68px] font-extrabold text-cream mb-6 leading-tight tracking-tight">
              <span className="whitespace-nowrap">Được Tạo Ra Với</span> <br/>
              <span className="text-[#EC1678] italic" style={{ textShadow: '0 0 20px rgba(236, 22, 120, 0.4)' }}>Mục Đích</span>
            </h1>
            <p className="text-[18px] font-medium text-[#FCF4CB]/80 max-w-md">
              Creamtail được sinh ra từ niềm đam mê đem tinh hoa nông sản Việt Nam hòa quyện cùng nghệ thuật ẩm thực thế giới.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }} className="lg:col-span-7 relative mt-12 lg:mt-0">
            <div className="relative rounded-[2rem] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.4)] group border border-[#FCF4CB]/10">
              <div className="absolute inset-0 bg-[#131045]/20 mix-blend-overlay z-10 group-hover:bg-transparent transition-all duration-700"></div>
              <img alt="Gelato ingredients" className="w-full h-auto object-cover transform scale-105 group-hover:scale-100 transition-transform duration-1000 ease-out" src="/team-banner.png"/>
            </div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[#EC1678]/20 rounded-full blur-3xl z-0"></div>
          </motion.div>
        </div>
      </section>

      {/* Manifesto Quote Section */}
      <section className="py-[160px] px-6 md:px-[80px] bg-[#131045] relative overflow-hidden text-center flex flex-col items-center justify-center min-h-[60vh] border-t border-[#FCF4CB]/10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-full max-h-[300px] bg-[#EC1678]/10 rounded-full blur-[120px] pointer-events-none z-0"></div>
        <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={motionVariants.fadeUp} className="max-w-5xl mx-auto z-10 relative bg-[#FCF4CB]/5 border border-[#FCF4CB]/15 p-12 md:p-24 rounded-[3rem] shadow-[0_40px_80px_rgba(0,0,0,0.5)] backdrop-blur-xl group hover:border-[#EC1678]/30 transition-colors duration-500">
          <span className="text-[100px] md:text-[140px] leading-none text-[#EC1678]/20 absolute -top-12 -left-2 md:-top-16 md:-left-6 group-hover:text-[#EC1678]/40 transition-colors duration-500 select-none font-mono">"</span>
          <h2 className="text-[36px] md:text-[48px] font-extrabold text-cream mb-8 leading-snug tracking-tight">
            Chúng tôi không chỉ làm kem.<br/>
            Chúng tôi tạo ra <span className="text-[#EC1678] italic">kỳ tích</span> từ đất mẹ Việt Nam.
          </h2>
          <div className="w-16 h-[2px] bg-[#EC1678]/50 mx-auto mb-8 rounded-full"></div>
          <p className="text-[12px] md:text-[14px] text-[#FCF4CB]/60 uppercase tracking-[0.2em] font-bold">
            NHÀ SÁNG LẬP CREAMTAIL
          </p>
          <span className="text-[100px] md:text-[140px] leading-none text-[#EC1678]/20 absolute -bottom-20 -right-2 md:-bottom-28 md:-right-6 group-hover:text-[#EC1678]/40 transition-colors duration-500 select-none font-mono">"</span>
        </motion.div>
      </section>

      {/* Vision & Mission Section */}
      <section className="py-[160px] px-6 md:px-[80px] bg-[#131045] relative -mt-1 rounded-b-[40px]">
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-[48px] font-extrabold text-cream tracking-tight">
              Định Hướng <span className="text-[#EC1678] italic">Phát Triển</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[32px] max-w-5xl mx-auto">
            {/* Mission Card */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-white/5 p-8 md:p-10 rounded-[2rem] flex flex-col min-h-[400px] relative overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.4)] border border-[#FCF4CB]/10 group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#EC1678]/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none z-0"></div>
              
              <div className="w-full h-[240px] md:h-[280px] rounded-2xl overflow-hidden mb-8 relative z-10 bg-white/5 border border-white/5 flex items-center justify-center">
                <img src="/mission.png" alt="Sứ Mệnh Creamtail" className="w-full h-full object-cover transform scale-105 group-hover:scale-100 transition-transform duration-700" onError={(e) => e.currentTarget.style.display = 'none'} />
              </div>

              <div className="relative z-10 flex flex-col flex-1 justify-center">
                <span className="material-symbols-outlined text-[#EC1678] mb-6">flag</span>
                <h3 className="text-[12px] font-semibold text-[#EC1678] uppercase tracking-[0.2em] mb-4">SỨ MỆNH</h3>
                <h4 className="text-[28px] md:text-[32px] font-bold text-cream mb-0 leading-tight">
                  Trải Nghiệm Tráng Miệng <span className="text-[#EC1678] italic">Khác Biệt</span> Cho Người Trẻ
                </h4>
              </div>
            </motion.div>
            
            {/* Vision Card */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="bg-white/5 p-8 md:p-10 rounded-[2rem] flex flex-col min-h-[400px] border border-[#FCF4CB]/10 shadow-[0_20px_60px_rgba(0,0,0,0.4)] relative overflow-hidden group">
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#EC1678]/10 rounded-full blur-3xl -ml-20 -mb-20 pointer-events-none z-0"></div>

              <div className="w-full h-[240px] md:h-[280px] rounded-2xl overflow-hidden mb-8 relative z-10 bg-white/5 border border-white/5 flex items-center justify-center">
                <img src="/vision.png" alt="Tầm Nhìn Creamtail" className="w-full h-full object-cover transform scale-105 group-hover:scale-100 transition-transform duration-700" onError={(e) => e.currentTarget.style.display = 'none'} />
              </div>

              <div className="relative z-10 flex flex-col flex-1 justify-center">
                <span className="material-symbols-outlined text-[#EC1678] mb-6">visibility</span>
                <h3 className="text-[12px] font-semibold text-[#EC1678]/80 uppercase tracking-[0.2em] mb-4">TẦM NHÌN</h3>
                <h4 className="text-[28px] md:text-[32px] font-bold text-cream mb-0 leading-tight">
                  Điểm Đến Gelato Trải Nghiệm Hàng Đầu <span className="text-[#EC1678] italic">Đà Nẵng</span>
                </h4>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Future Goals Section */}
      <section className="py-[160px] px-6 md:px-[80px] bg-[#131045] relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-[48px] font-extrabold text-cream tracking-tight">
              Chúng Tôi Đang Hướng Tới <span className="text-[#EC1678] italic">Đâu</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { img: 'future-1.png', icon: 'public', title: 'Mở Rộng Quốc Tế' },
              { img: 'future-2.png', icon: 'storefront', title: 'Mở Rộng Dịch Vụ, Đa Dạng Hóa Sản Phẩm' },
              { img: 'future-3.png', icon: 'psychiatry', title: 'Phát Triển Bền Vững' }
            ].map((goal, idx) => (
              <motion.div key={idx} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className="bg-[#FCF4CB]/5 border border-[#FCF4CB]/15 backdrop-blur-[20px] p-6 rounded-3xl text-center hover:bg-white/10 transition-colors duration-300 flex flex-col group">
                <div className="w-full h-[180px] rounded-2xl overflow-hidden mb-6 relative bg-white/5 border border-white/5">
                  <img src={`/${goal.img}`} alt={goal.title} className="w-full h-full object-cover transform scale-105 group-hover:scale-100 transition-transform duration-700" onError={(e) => e.currentTarget.style.display = 'none'} />
                </div>
                <div className="flex flex-col flex-1 justify-center items-center">
                  <span className="material-symbols-outlined text-4xl text-[#EC1678] mb-4">{goal.icon}</span>
                  <h4 className="text-[20px] font-semibold text-cream mb-0">{goal.title}</h4>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-[120px] px-6 md:px-[80px] bg-[#131045] text-center border-t border-[#FCF4CB]/10">
        <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={motionVariants.fadeUp} className="max-w-3xl mx-auto flex flex-col items-center">
          <h2 className="text-[48px] md:text-[72px] font-extrabold text-cream mb-6 leading-tight tracking-tight">
            Khám Phá Sản Phẩm Của <span className="text-[#EC1678] italic">Chúng Tôi</span>
          </h2>
          <p className="text-[18px] font-medium text-[#FCF4CB]/70 mb-10 max-w-lg">
            Thưởng thức những hương vị kem độc đáo nhất đang chờ bạn nếm thử.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/products" className="bg-[#EC1678] text-cream px-8 py-4 rounded-full text-[20px] font-semibold hover:opacity-90 transition-opacity shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
              Xem Sản Phẩm →
            </Link>
            <Link to="/contact" className="bg-transparent border border-[#FCF4CB]/20 text-[#FCF4CB] px-8 py-4 rounded-full text-[20px] font-semibold hover:bg-white/5 transition-colors">
              Liên Hệ Với Chúng Tôi
            </Link>
          </div>
        </motion.div>
      </section>

    </PageWrapper>
  );
};
