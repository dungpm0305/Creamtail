import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PageWrapper } from '../components';
import { motionVariants } from '../utils/motion';

export const Products: React.FC = () => {
  const [expandedProducts, setExpandedProducts] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) => {
    setExpandedProducts(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <PageWrapper title="Sản Phẩm" className="bg-[#131045] text-cream font-body-md antialiased overflow-x-hidden selection:bg-[#EC1678] selection:text-cream">
      {/* Mobile Nav Spacer */}
      <div className="h-24 md:hidden"></div>
      
      {/* Hero Section */}
      <section className="pt-[160px] pb-[80px] px-6 md:px-[80px] relative">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 lg:gap-16">
          <motion.div initial="initial" animate="animate" variants={motionVariants.fadeUp} className="flex-1 w-full z-10">
            <h1 className="text-[48px] md:text-[72px] font-extrabold text-cream mb-4 leading-tight tracking-tight">
              Danh Mục <span className="text-[#EC1678] italic font-serif">Hương Vị</span>
            </h1>
            <p className="text-[18px] font-medium text-cream/80 max-w-md">
              Mỗi hương vị là sự kết hợp hoàn hảo giữa kỹ thuật gelato thủ công và một loại rượu trái cây Việt Nam đặc trưng.
            </p>
          </motion.div>

          {/* Hero Banner Image */}
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }} className="flex-1 w-full z-10 mt-12 md:mt-0 relative group">
            <div className="absolute inset-0 bg-[#EC1678]/20 rounded-full blur-[100px] -z-10 group-hover:bg-[#EC1678]/30 transition-colors duration-700"></div>
            <div className="w-full rounded-[2rem] overflow-hidden relative bg-white/5 border border-white/10 flex items-center justify-center shadow-2xl">
              <img src="/products-hero.png" alt="Creamtail Gelato Products" className="w-full h-auto transform scale-105 group-hover:scale-100 transition-transform duration-700" onError={(e) => e.currentTarget.style.display = 'none'} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Flavor */}
      <section className="py-[80px] px-6 md:px-[80px]">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={motionVariants.fadeUp} className="bg-[#131045]/60 backdrop-blur-[20px] rounded-[32px] p-8 md:p-16 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-[32px] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.5)] border border-[#FCF4CB]/15">
            <div className="z-10 max-w-xl">
              <div className="flex items-center gap-2 text-[#EC1678] mb-4">
                <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <span className="text-[12px] font-semibold uppercase tracking-widest text-[#EC1678]">HƯƠNG VỊ ĐẶC TRƯNG</span>
              </div>
              <h2 className="text-[48px] font-extrabold text-cream mb-6">Kem Quất Hồng Bì</h2>
              <p className="text-[16px] text-cream/80 mb-8">Rượu quất hồng bì lên men hòa quyện hoàn hảo cùng cốt kem dẻo mịn. Vị chua ngọt thanh tao điểm xuyết chút mật ong tự nhiên mang đến hương hoa thoang thoảng và một hậu vị mượt mà đầy lôi cuốn.</p>
              <div className="flex flex-wrap gap-4 mb-8">
                <span className="px-4 py-2 rounded-full border border-[#FCF4CB]/20 text-[#FCF4CB] text-[12px] font-semibold">Dưới 5% ABV</span>
                <span className="px-4 py-2 rounded-full border border-[#FCF4CB]/20 text-[#FCF4CB] text-[12px] font-semibold">Rượu Quất Hồng Bì</span>
                <span className="px-4 py-2 rounded-full border border-[#FCF4CB]/20 text-[#FCF4CB] text-[12px] font-semibold">Mật Ong Tự Nhiên</span>
              </div>
              <button className="bg-[#EC1678] text-cream px-8 py-4 rounded-full text-[20px] font-semibold hover:opacity-90 transition-all duration-300 shadow-[inset_0_0_10px_rgba(255,255,255,0.2)]">
                Xem Tất Cả Sản Phẩm
              </button>
            </div>
            <div className="w-full md:w-1/2 relative flex justify-center items-center">
              <div className="absolute inset-0 bg-[#EC1678]/10 blur-[100px] rounded-full"></div>
              <div className="w-full max-w-lg aspect-[4/3] rounded-[32px] overflow-hidden shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)] z-10 border border-[#FCF4CB]/20">
                <img alt="Kem Quất Hồng Bì" className="w-full h-full object-cover" src="/kem-quat-hong-bi.png"/>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Full Collection */}
      <section className="py-[160px] px-6 md:px-[80px] bg-[#131045] text-cream">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-[32px]">
            <span className="text-[12px] font-semibold uppercase tracking-widest text-[#EC1678] mb-2 block">BỘ SƯU TẬP ĐẦY ĐỦ</span>
            <h2 className="text-[48px] md:text-[72px] font-extrabold tracking-tight">Tất Cả <span className="text-[#EC1678] italic font-serif">Hương Vị</span></h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[32px] mt-16">
            {/* Product Card 1 */}
            <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={motionVariants.fadeUp} className="bg-white/5 backdrop-blur-md rounded-[32px] p-8 shadow-sm hover:shadow-[0_0_30px_rgba(236,22,120,0.2)] hover:scale-[1.02] transition-all duration-500 group flex flex-col md:flex-row gap-8 items-center border border-[#FCF4CB]/20">
              <div className="w-48 h-48 rounded-[32px] bg-[#ffd9e1] flex-shrink-0 relative overflow-hidden">
                <span className="absolute top-2 right-2 bg-[#EC1678] text-cream px-3 py-1 rounded-full text-[12px] font-semibold z-10 shadow-md">Dưới 5% ABV</span>
                <img alt="Kem Chanh Dây" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src="/product-1.png"/>
              </div>
              <div>
                <h3 className="text-[32px] font-bold mb-2 text-cream">Kem Chanh Dây</h3>
                <p className={`text-[16px] text-cream/70 mb-2 ${expandedProducts['prod-p1'] ? '' : 'line-clamp-2'}`}>
                  Sự bùng nổ giữa rượu chanh dây lên men và cốt kem dẻo mịn. Hương nhiệt đới quyến rũ cùng vị chua ngọt thanh mát đánh thức trọn vẹn mọi giác quan.
                </p>
                <button onClick={() => toggleExpand('prod-p1')} className="text-[#EC1678] text-[12px] font-bold uppercase hover:underline text-left mb-4">
                  {expandedProducts['prod-p1'] ? 'Thu gọn' : 'Đọc thêm'}
                </button>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full border border-white/20 text-cream/90 text-[10px] font-semibold tracking-wider uppercase">Rượu Chanh Dây</span>
                </div>
              </div>
            </motion.div>

            {/* Product Card 2 */}
            <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={motionVariants.fadeUp} className="bg-white/5 backdrop-blur-md rounded-[32px] p-8 shadow-sm hover:shadow-[0_0_30px_rgba(236,22,120,0.2)] hover:scale-[1.02] transition-all duration-500 group flex flex-col md:flex-row gap-8 items-center border border-[#FCF4CB]/20">
              <div className="w-48 h-48 rounded-[32px] bg-[#E2DFFF] flex-shrink-0 relative overflow-hidden">
                <span className="absolute top-2 right-2 bg-[#EC1678] text-cream px-3 py-1 rounded-full text-[12px] font-semibold z-10 shadow-md">Dưới 5% ABV</span>
                <img alt="Kem Dâu Tằm" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src="/product-2.png"/>
              </div>
              <div>
                <h3 className="text-[32px] font-bold mb-2 text-cream">Kem Dâu Tằm</h3>
                <p className={`text-[16px] text-cream/70 mb-2 ${expandedProducts['prod-p2'] ? '' : 'line-clamp-2'}`}>
                  Cốt kem êm ái hòa quyện cùng rượu dâu tằm lên men thủ công. Vị ngọt dịu cân bằng mang đến sắc màu bắt mắt và hậu vị mượt như nhung nơi đầu lưỡi.
                </p>
                <button onClick={() => toggleExpand('prod-p2')} className="text-[#EC1678] text-[12px] font-bold uppercase hover:underline text-left mb-4">
                  {expandedProducts['prod-p2'] ? 'Thu gọn' : 'Đọc thêm'}
                </button>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full border border-white/20 text-cream/90 text-[10px] font-semibold tracking-wider uppercase">Rượu Dâu Tằm</span>
                </div>
              </div>
            </motion.div>

            {/* Product Card 3 */}
            <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={motionVariants.fadeUp} className="bg-white/5 backdrop-blur-md rounded-[32px] p-8 shadow-sm hover:shadow-[0_0_30px_rgba(236,22,120,0.2)] hover:scale-[1.02] transition-all duration-500 group flex flex-col md:flex-row gap-8 items-center border border-[#FCF4CB]/20">
              <div className="w-48 h-48 rounded-[32px] bg-[#FCF4CB] flex-shrink-0 relative overflow-hidden">
                <span className="absolute top-2 right-2 bg-[#EC1678] text-cream px-3 py-1 rounded-full text-[12px] font-semibold z-10 shadow-md">Dưới 5% ABV</span>
                <img alt="Kem Mận Hà Nội" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src="/product-3.png"/>
              </div>
              <div>
                <h3 className="text-[32px] font-bold mb-2 text-cream">Kem Mận Hà Nội</h3>
                <p className={`text-[16px] text-cream/70 mb-2 ${expandedProducts['prod-p3'] ? '' : 'line-clamp-2'}`}>
                  Sự giao thoa độc đáo giữa rượu mận lên men và nền kem nguyên bản. Vị chua thanh tao đặc trưng của mận Hà Nội tạo nên điểm nhấn đầy lôi cuốn.
                </p>
                <button onClick={() => toggleExpand('prod-p3')} className="text-[#EC1678] text-[12px] font-bold uppercase hover:underline text-left mb-4">
                  {expandedProducts['prod-p3'] ? 'Thu gọn' : 'Đọc thêm'}
                </button>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full border border-white/20 text-cream/90 text-[10px] font-semibold tracking-wider uppercase">Rượu Mận Hà Nội</span>
                </div>
              </div>
            </motion.div>

            {/* Product Card 4 */}
            <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={motionVariants.fadeUp} className="bg-white/5 backdrop-blur-md rounded-[32px] p-8 shadow-sm hover:shadow-[0_0_30px_rgba(236,22,120,0.2)] hover:scale-[1.02] transition-all duration-500 group flex flex-col md:flex-row gap-8 items-center border border-[#FCF4CB]/20">
              <div className="w-48 h-48 rounded-[32px] bg-[#EBE3BB] flex-shrink-0 relative overflow-hidden">
                <span className="absolute top-2 right-2 bg-[#EC1678] text-cream px-3 py-1 rounded-full text-[12px] font-semibold z-10 shadow-md">Dưới 5% ABV</span>
                <img alt="Kem Mơ Má Đào" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src="/product-4.png"/>
              </div>
              <div>
                <h3 className="text-[32px] font-bold mb-2 text-cream">Kem Mơ Má Đào</h3>
                <p className={`text-[16px] text-cream/70 mb-2 ${expandedProducts['prod-p4'] ? '' : 'line-clamp-2'}`}>
                  Rượu mơ má đào thanh mát kết hợp cùng cốt kem nguyên bản. Hương thơm dịu nhẹ và vị chua ngọt tự nhiên mang lại cảm giác tươi mới tức thì.
                </p>
                <button onClick={() => toggleExpand('prod-p4')} className="text-[#EC1678] text-[12px] font-bold uppercase hover:underline text-left mb-4">
                  {expandedProducts['prod-p4'] ? 'Thu gọn' : 'Đọc thêm'}
                </button>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full border border-white/20 text-cream/90 text-[10px] font-semibold tracking-wider uppercase">Rượu Mơ Má Đào</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-[160px] px-6 md:px-[80px] bg-[#131045] relative overflow-hidden">
        <div className="absolute inset-0 bg-[#EC1678]/5 opacity-50 blur-[150px] rounded-full w-full h-[300px] top-1/2 -translate-y-1/2 pointer-events-none z-0"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-24">
            <h2 className="text-[48px] md:text-[64px] font-extrabold text-cream">Từ Vườn Đến <span className="text-[#EC1678] italic font-serif">Muỗng Kem</span></h2>
          </div>
          
          <div className="relative max-w-5xl mx-auto">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-[60px] left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-transparent via-[#EC1678]/50 to-transparent z-0"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-16 md:gap-4 relative z-10">
              {[
                { icon: 'agriculture', title: '01. Thu Mua' },
                { icon: 'science', title: '02. Lên Men' },
                { icon: 'icecream', title: '03. Tạo Kem' },
                { icon: 'verified', title: '04. Kiểm Tra' }
              ].map((step, idx) => (
                <motion.div key={idx} initial={{ opacity: 0, scale: 0.8, y: 20 }} whileInView={{ opacity: 1, scale: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.15, duration: 0.6 }} className="text-center group">
                  <div className="relative inline-block mb-8">
                    {/* Glowing effect behind icon */}
                    <div className="absolute inset-0 bg-[#EC1678]/20 rounded-full blur-xl group-hover:bg-[#EC1678]/50 group-hover:blur-2xl transition-all duration-500"></div>
                    <div className="w-[120px] h-[120px] mx-auto rounded-full border border-[#EC1678]/30 flex items-center justify-center bg-[#131045] relative z-10 group-hover:border-[#EC1678] group-hover:-translate-y-2 transition-all duration-500 shadow-[0_0_40px_rgba(236,22,120,0.15)] group-hover:shadow-[0_20px_60px_rgba(236,22,120,0.4)]">
                      <span className="material-symbols-outlined text-[48px] text-[#FCF4CB] group-hover:text-[#EC1678] transition-colors duration-500" style={{ fontVariationSettings: "'FILL' 0, 'wght' 200" }}>{step.icon}</span>
                    </div>
                  </div>
                  <h3 className="text-[24px] font-bold text-cream group-hover:text-[#EC1678] transition-colors duration-500 tracking-wide">{step.title}</h3>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-[160px] px-6 md:px-[80px] bg-[#131045] text-cream text-center">
        <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={motionVariants.fadeUp} className="max-w-5xl mx-auto flex flex-col items-center">
          <h2 className="text-[48px] md:text-[72px] font-extrabold mb-6 tracking-tight whitespace-nowrap">Sẵn Sàng <span className="text-[#EC1678] italic font-serif">Trải Nghiệm?</span></h2>
          <p className="text-[18px] font-medium text-cream/80 mb-10 max-w-xl mx-auto">Liên hệ với chúng tôi để đặt hàng thử, hỏi về nhượng quyền hoặc trở thành đối tác phân phối.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16 w-full">
            <button className="bg-[#EC1678] text-cream px-8 py-4 rounded-full text-[20px] font-semibold hover:opacity-90 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-[#EC1678]/20">
              Liên Hệ Đặt Hàng →
            </button>
            <button className="bg-transparent text-[#FCF4CB] border border-[#FCF4CB] px-8 py-4 rounded-full text-[20px] font-semibold hover:bg-[#FCF4CB] hover:text-[#131045] transition-all duration-300">
              Tìm Hiểu Quy Trình
            </button>
          </div>
          
          <div className="inline-flex items-start md:items-center gap-3 border border-[#FCF4CB]/20 rounded-[2rem] py-4 px-8 mx-auto w-fit max-w-full text-left md:text-center">
            <span className="material-symbols-outlined text-[#EC1678] text-[20px] mt-0.5 md:mt-0">warning</span>
            <span className="text-[15px] font-medium text-cream/80 leading-relaxed md:whitespace-nowrap">Tất cả sản phẩm Creamtail có chứa cồn. Chỉ dành cho người từ 18 tuổi trở lên. Hãy thưởng thức có trách nhiệm.</span>
          </div>
        </motion.div>
      </section>
    </PageWrapper>
  );
};
