import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PageWrapper } from '../components';
import { motionVariants } from '../utils/motion';
import { Link } from 'react-router-dom';
import { Mouse, Droplet, Sliders, Film, Star, ArrowRight, AlertTriangle, Handshake, Store, Globe } from 'lucide-react';

export const Home: React.FC = () => {
  const [expandedProducts, setExpandedProducts] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) => {
    setExpandedProducts(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <PageWrapper title="Trang Chủ" className="bg-primary text-cream font-primary antialiased overflow-x-hidden selection:bg-secondary selection:text-cream">
      
      {/* Hero Section */}
      <section className="relative min-h-[95vh] flex items-center px-6 md:px-20 py-[160px] overflow-hidden">
        <div className="absolute inset-0 z-0 bg-primary">
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary via-40% to-transparent z-10 pointer-events-none"></div>
          <img alt="Gelato" className="w-full h-full object-contain object-right opacity-100 [mask-image:linear-gradient(to_right,transparent_20%,black_80%)]" src="/hero-banner.png"/>
        </div>
        <div className="relative z-20 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
          <motion.div 
            initial="initial"
            animate="animate"
            variants={motionVariants.fadeUp}
            className="lg:col-span-8 flex flex-col justify-center"
          >
            <h1 className="text-[48px] md:text-[72px] leading-[56px] md:leading-[84px] text-cream mb-8 font-extrabold tracking-tight uppercase">
              Ngọt Vị Kem<br/>
              <span className="text-secondary italic">Đậm Vị Men</span>
            </h1>
            <p className="text-[18px] leading-[30px] text-cream/80 max-w-2xl mb-12 border-l-2 border-secondary/50 pl-8 font-medium">
              Gelato thủ công kết hợp rượu trái cây lên men từ nông sản Việt. Một trải nghiệm tráng miệng xa xỉ, không giống bất cứ điều gì bạn từng thử qua.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <Link to="/products">
                <button className="px-10 py-5 bg-secondary text-cream rounded-full text-[12px] uppercase tracking-[0.15em] hover:bg-opacity-90 transition-all shadow-[0_0_20px_rgba(236,22,120,0.4)] font-bold">Khám Phá Sản Phẩm</button>
              </Link>
              <Link to="/story">
                <button className="px-10 py-5 border border-cream text-cream bg-transparent rounded-full text-[12px] uppercase tracking-[0.15em] hover:bg-cream/10 transition-all font-bold">Câu Chuyện Của Chúng Tôi</button>
              </Link>
            </div>
          </motion.div>
        </div>
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2 flex flex-col items-center z-20 animate-bounce"
        >
          <Mouse className="mb-3 font-light text-cream" size={24} />
          <span className="text-[10px] tracking-[0.2em] uppercase text-cream font-bold">Cuộn Xuống</span>
        </motion.div>
      </section>

      {/* Features Section — 2 USPs */}
      <section className="pt-[80px] pb-[80px] px-6 md:px-20 bg-primary relative overflow-hidden">
        {/* Background ambient glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-secondary/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Heading */}
          <motion.div 
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-50px" }}
            variants={motionVariants.fadeUp}
            className="text-center mb-20"
          >
            <span className="inline-block text-[11px] font-bold text-secondary uppercase tracking-[0.3em] mb-5 border border-secondary/40 px-5 py-2">
              Điểm Khác Biệt
            </span>
            <h2 className="text-[48px] md:text-[60px] leading-[1.1] text-cream font-extrabold mt-4">
              Tại Sao Chọn <span className="text-secondary italic">Creamtail?</span>
            </h2>
            <p className="text-[17px] leading-[30px] text-cream/60 max-w-2xl mx-auto mt-6 font-medium">
              Hai trải nghiệm cốt lõi tạo nên bản sắc riêng biệt không thể nhầm lẫn của thương hiệu.
            </p>
          </motion.div>

          {/* 2-Column USP Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* USP Card 1 */}
            <motion.div 
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, margin: "-50px" }}
              variants={motionVariants.slideLeft}
              className="group relative overflow-hidden border border-cream/10 hover:border-secondary/50 transition-all duration-500 shadow-[0_30px_80px_-15px_rgba(0,0,0,0.6)] aspect-[4/3]"
            >
              {/* Image */}
              <img
                src="/usp-1.png"
                alt="Gelato kết hợp rượu"
                className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-primary/70 to-transparent opacity-95 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Number badge */}
              <div className="absolute top-8 left-8 w-12 h-12 border border-secondary flex items-center justify-center bg-primary/40 backdrop-blur-sm">
                <span className="text-secondary font-extrabold text-lg leading-none">01</span>
              </div>
              
              {/* Content */}
              <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-end pointer-events-none">
                <div className="w-10 h-[2px] bg-secondary mb-5" />
                <h3 className="text-[28px] md:text-[34px] leading-[1.3] text-cream font-extrabold group-hover:text-secondary transition-colors duration-300 drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)]">
                  Gelato & Rượu<br />Trái Cây Lên Men
                </h3>
              </div>
            </motion.div>

            {/* USP Card 2 */}
            <motion.div 
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, margin: "-50px" }}
              variants={motionVariants.slideRight}
              transition={{ delay: 0.1 }}
              className="group relative overflow-hidden border border-cream/10 hover:border-secondary/50 transition-all duration-500 shadow-[0_30px_80px_-15px_rgba(0,0,0,0.6)] aspect-[4/3]"
            >
              {/* Image */}
              <img
                src="/usp-2.png"
                alt="Phong cách quán cocktail"
                className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-primary/70 to-transparent opacity-95 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Number badge */}
              <div className="absolute top-8 left-8 w-12 h-12 border border-secondary flex items-center justify-center bg-primary/40 backdrop-blur-sm">
                <span className="text-secondary font-extrabold text-lg leading-none">02</span>
              </div>
              
              {/* Content */}
              <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-end pointer-events-none">
                <div className="w-10 h-[2px] bg-secondary mb-5" />
                <h3 className="text-[28px] md:text-[34px] leading-[1.3] text-cream font-extrabold group-hover:text-secondary transition-colors duration-300 drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)]">
                  Trải Nghiệm Chuẩn<br />Cocktail Bar
                </h3>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="pt-[60px] pb-[80px] px-6 md:px-20 bg-primary">
        <motion.div 
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-50px" }}
          variants={motionVariants.fadeUp}
          className="text-center mb-24"
        >
          <h2 className="text-[48px] leading-[58px] text-cream font-extrabold">Sản Phẩm <span className="text-secondary italic">Nổi Bật</span></h2>
          <p className="text-[18px] leading-[30px] text-cream/80 max-w-2xl mx-auto mt-8 font-medium">
            Tận hưởng sự hoà quyện hoàn hảo giữa kỹ thuật làm gelato Ý và trái cây đặc sản Việt Nam.
          </p>
        </motion.div>

        <div className="max-w-7xl mx-auto">
          {/* Highlight Product */}
          <motion.div 
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-50px" }}
            variants={motionVariants.fadeUp}
            className="bg-primary/60 backdrop-blur-xl border border-cream/20 rounded-[48px] p-10 md:p-24 relative overflow-hidden mb-24 flex flex-col md:flex-row items-center gap-16 shadow-[0_40px_80px_-15px_rgba(0,0,0,0.5)]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 to-transparent opacity-40"></div>
            <div className="relative z-10 md:w-1/2">
              <span className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-secondary/40 text-secondary text-[12px] uppercase tracking-[0.2em] mb-8 font-bold bg-secondary/5">
                <Star size={16} /> HƯƠNG VỊ ĐẶC TRƯNG
              </span>
              <h3 className="text-[48px] md:text-[72px] leading-[56px] md:leading-[84px] text-cream mb-6 font-extrabold tracking-tight">Kem Quất Hồng Bì</h3>
              <p className="text-[18px] leading-[30px] text-cream/80 mb-10 font-medium">
                Rượu quất hồng bì lên men hòa quyện hoàn hảo cùng cốt kem dẻo mịn. Vị chua ngọt thanh tao điểm xuyết chút mật ong tự nhiên mang đến hương hoa thoang thoảng và một hậu vị mượt mà đầy lôi cuốn.
              </p>
              <div className="flex gap-2 md:gap-4 mb-12 flex-nowrap whitespace-nowrap overflow-x-auto">
                <span className="px-4 md:px-5 py-2.5 rounded-full bg-primary/60 text-cream text-[12px] border border-cream/30 tracking-wider font-bold">Dưới 5% ABV</span>
                <span className="px-4 md:px-5 py-2.5 rounded-full bg-primary/60 text-cream text-[12px] border border-cream/30 tracking-wider font-bold">Rượu Quất Hồng Bì</span>
                <span className="px-4 md:px-5 py-2.5 rounded-full bg-primary/60 text-cream text-[12px] border border-cream/30 tracking-wider font-bold">Mật Ong Tự Nhiên</span>
              </div>
              <Link to="/products">
                <button className="px-10 py-5 bg-secondary text-cream rounded-full text-[12px] uppercase tracking-[0.15em] hover:bg-opacity-90 transition-all shadow-[0_0_20px_rgba(236,22,120,0.4)] font-bold">Xem Tất Cả Sản Phẩm</button>
              </Link>
            </div>
            <div className="relative z-10 md:w-1/2 flex justify-center">
              <div className="w-full max-w-lg aspect-[4/3] rounded-[32px] overflow-hidden shadow-[0_20px_60px_rgba(236,22,120,0.3)] border border-cream/20">
                <img alt="Kem Quất Hồng Bì" className="w-full h-full object-cover" src="/kem-quat-hong-bi.png"/>
              </div>
            </div>
          </motion.div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Product 1 */}
            <motion.div 
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, margin: "-50px" }}
              variants={motionVariants.fadeUp}
              className="bg-primary/60 backdrop-blur-xl rounded-[32px] p-8 flex flex-col group hover:border-secondary/50 transition-all duration-500 border border-cream/15 hover:shadow-[0_20px_40px_rgba(236,22,120,0.15)] hover:-translate-y-2"
            >
              <div className="h-56 mb-8 relative rounded-2xl overflow-hidden border border-cream/10">
                <span className="absolute top-4 right-4 px-4 py-1.5 rounded-full bg-primary/80 text-cream text-[10px] tracking-wider backdrop-blur-md border border-cream/30 z-10 font-bold">Dưới 5% ABV</span>
                <img alt="Kem Chanh Dây" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="/product-1.png"/>
              </div>
              <h4 className="text-[20px] leading-[28px] text-cream mb-3 group-hover:text-secondary transition-colors font-bold">Kem Chanh Dây</h4>
              <p className={`text-[14px] leading-[22px] text-cream/70 mb-2 font-medium ${expandedProducts['home-p1'] ? '' : 'line-clamp-2'}`}>
                Sự bùng nổ giữa rượu chanh dây lên men và cốt kem dẻo mịn. Hương nhiệt đới quyến rũ cùng vị chua ngọt thanh mát đánh thức trọn vẹn mọi giác quan.
              </p>
              <button onClick={() => toggleExpand('home-p1')} className="text-secondary text-[12px] font-bold uppercase hover:underline text-left mb-8 flex-grow self-start">
                {expandedProducts['home-p1'] ? 'Thu gọn' : 'Đọc thêm'}
              </button>
              <div className="flex items-center justify-between pt-5 border-t border-cream/15">
                <span className="text-secondary uppercase text-[11px] tracking-[0.2em] font-bold">RƯỢU CHANH DÂY</span>
                <Link to="/products" className="w-12 h-12 rounded-full bg-secondary text-cream flex items-center justify-center hover:scale-110 transition-transform shadow-[0_0_20px_rgba(236,22,120,0.4)]">
                  <ArrowRight size={20} />
                </Link>
              </div>
            </motion.div>

            {/* Product 2 */}
            <motion.div 
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, margin: "-50px" }}
              variants={motionVariants.fadeUp}
              transition={{ delay: 0.1 }}
              className="bg-primary/60 backdrop-blur-xl rounded-[32px] p-8 flex flex-col group hover:border-secondary/50 transition-all duration-500 border border-cream/15 hover:shadow-[0_20px_40px_rgba(236,22,120,0.15)] hover:-translate-y-2"
            >
              <div className="h-56 mb-8 relative rounded-2xl overflow-hidden border border-cream/10">
                <span className="absolute top-4 right-4 px-4 py-1.5 rounded-full bg-primary/80 text-cream text-[10px] tracking-wider backdrop-blur-md border border-cream/30 z-10 font-bold">Dưới 5% ABV</span>
                <img alt="Kem Dâu Tằm" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="/product-2.png"/>
              </div>
              <h4 className="text-[20px] leading-[28px] text-cream mb-3 group-hover:text-secondary transition-colors font-bold">Kem Dâu Tằm</h4>
              <p className={`text-[14px] leading-[22px] text-cream/70 mb-2 font-medium ${expandedProducts['home-p2'] ? '' : 'line-clamp-2'}`}>
                Cốt kem êm ái hòa quyện cùng rượu dâu tằm lên men thủ công. Vị ngọt dịu cân bằng mang đến sắc màu bắt mắt và hậu vị mượt như nhung nơi đầu lưỡi.
              </p>
              <button onClick={() => toggleExpand('home-p2')} className="text-secondary text-[12px] font-bold uppercase hover:underline text-left mb-8 flex-grow self-start">
                {expandedProducts['home-p2'] ? 'Thu gọn' : 'Đọc thêm'}
              </button>
              <div className="flex items-center justify-between pt-5 border-t border-cream/15">
                <span className="text-secondary uppercase text-[11px] tracking-[0.2em] font-bold">RƯỢU DÂU TẰM</span>
                <Link to="/products" className="w-12 h-12 rounded-full bg-secondary text-cream flex items-center justify-center hover:scale-110 transition-transform shadow-[0_0_20px_rgba(236,22,120,0.4)]">
                  <ArrowRight size={20} />
                </Link>
              </div>
            </motion.div>

            {/* Product 3 */}
            <motion.div 
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, margin: "-50px" }}
              variants={motionVariants.fadeUp}
              transition={{ delay: 0.2 }}
              className="bg-primary/60 backdrop-blur-xl rounded-[32px] p-8 flex flex-col group hover:border-secondary/50 transition-all duration-500 border border-cream/15 hover:shadow-[0_20px_40px_rgba(236,22,120,0.15)] hover:-translate-y-2"
            >
              <div className="h-56 mb-8 relative rounded-2xl overflow-hidden border border-cream/10">
                <span className="absolute top-4 right-4 px-4 py-1.5 rounded-full bg-primary/80 text-cream text-[10px] tracking-wider backdrop-blur-md border border-cream/30 z-10 font-bold">Dưới 5% ABV</span>
                <img alt="Kem Mận Hà Nội" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="/product-3.png"/>
              </div>
              <h4 className="text-[20px] leading-[28px] text-cream mb-3 group-hover:text-secondary transition-colors font-bold">Kem Mận Hà Nội</h4>
              <p className={`text-[14px] leading-[22px] text-cream/70 mb-2 font-medium ${expandedProducts['home-p3'] ? '' : 'line-clamp-2'}`}>
                Sự giao thoa độc đáo giữa rượu mận lên men và nền kem nguyên bản. Vị chua thanh tao đặc trưng của mận Hà Nội tạo nên điểm nhấn đầy lôi cuốn.
              </p>
              <button onClick={() => toggleExpand('home-p3')} className="text-secondary text-[12px] font-bold uppercase hover:underline text-left mb-8 flex-grow self-start">
                {expandedProducts['home-p3'] ? 'Thu gọn' : 'Đọc thêm'}
              </button>
              <div className="flex items-center justify-between pt-5 border-t border-cream/15">
                <span className="text-secondary uppercase text-[11px] tracking-[0.2em] font-bold">RƯỢU MẬN HÀ NỘI</span>
                <Link to="/products" className="w-12 h-12 rounded-full bg-secondary text-cream flex items-center justify-center hover:scale-110 transition-transform shadow-[0_0_20px_rgba(236,22,120,0.4)]">
                  <ArrowRight size={20} />
                </Link>
              </div>
            </motion.div>

            {/* Product 4 */}
            <motion.div 
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, margin: "-50px" }}
              variants={motionVariants.fadeUp}
              transition={{ delay: 0.3 }}
              className="bg-primary/60 backdrop-blur-xl rounded-[32px] p-8 flex flex-col group hover:border-secondary/50 transition-all duration-500 border border-cream/15 hover:shadow-[0_20px_40px_rgba(236,22,120,0.15)] hover:-translate-y-2"
            >
              <div className="h-56 mb-8 relative rounded-2xl overflow-hidden border border-cream/10">
                <span className="absolute top-4 right-4 px-4 py-1.5 rounded-full bg-primary/80 text-cream text-[10px] tracking-wider backdrop-blur-md border border-cream/30 z-10 font-bold">Dưới 5% ABV</span>
                <img alt="Kem Mơ Má Đào" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="/product-4.png"/>
              </div>
              <h4 className="text-[20px] leading-[28px] text-cream mb-3 group-hover:text-secondary transition-colors font-bold">Kem Mơ Má Đào</h4>
              <p className={`text-[14px] leading-[22px] text-cream/70 mb-2 font-medium ${expandedProducts['home-p4'] ? '' : 'line-clamp-2'}`}>
                Rượu mơ má đào thanh mát kết hợp cùng cốt kem nguyên bản. Hương thơm dịu nhẹ và vị chua ngọt tự nhiên mang lại cảm giác tươi mới tức thì.
              </p>
              <button onClick={() => toggleExpand('home-p4')} className="text-secondary text-[12px] font-bold uppercase hover:underline text-left mb-8 flex-grow self-start">
                {expandedProducts['home-p4'] ? 'Thu gọn' : 'Đọc thêm'}
              </button>
              <div className="flex items-center justify-between pt-5 border-t border-cream/15">
                <span className="text-secondary uppercase text-[11px] tracking-[0.2em] font-bold">RƯỢU MƠ MÁ ĐÀO</span>
                <Link to="/products" className="w-12 h-12 rounded-full bg-secondary text-cream flex items-center justify-center hover:scale-110 transition-transform shadow-[0_0_20px_rgba(236,22,120,0.4)]">
                  <ArrowRight size={20} />
                </Link>
              </div>
            </motion.div>
          </div>

          <div className="text-center mt-16 flex justify-center">
            <span className="text-cream/60 text-[16px] tracking-wider flex items-center gap-2 font-bold">
              <AlertTriangle size={20} className="text-secondary" /> 
              Tất cả sản phẩm Creamtail có chứa cồn. Chỉ dành cho người từ 18 tuổi trở lên.
            </span>
          </div>
        </div>
      </section>


    </PageWrapper>
  );
};
