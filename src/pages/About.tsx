import React from 'react';
import { motion } from 'framer-motion';
import { PageWrapper } from '../components';
import { motionVariants } from '../utils/motion';
import { Link } from 'react-router-dom';

export const About: React.FC = () => {
  return (
    <PageWrapper title="Giới Thiệu" className="font-body-md text-[#FCF4CB] bg-[#131045] antialiased overflow-x-hidden selection:bg-[#EC1678] selection:text-cream">
      {/* Hero Section */}
      <section className="pt-40 pb-32 px-6 md:px-[80px] bg-[#131045] relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <motion.div 
            initial="initial" whileInView="animate" viewport={{ once: true }} variants={motionVariants.fadeUp}
            className="col-span-1 md:col-span-5 z-10"
          >

            <h1 className="text-[48px] md:text-[72px] font-extrabold text-[#FCF4CB] mb-8 leading-tight tracking-tight">
              Câu Chuyện <br/>
              <span className="text-[#EC1678] italic serif">Hình Thành</span>
            </h1>
            <p className="text-[18px] font-medium text-[#FCF4CB]/80 max-w-md border-l-2 border-[#EC1678] pl-6">
              Từ một ý tưởng táo bạo đến một thương hiệu cao cấp, đang định hình lại định nghĩa gelato tại Việt Nam.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
            className="col-span-1 md:col-span-7 relative mt-16 md:mt-0"
          >
            <div className="absolute inset-0 bg-[#EC1678]/5 blur-[120px] rounded-full"></div>
            <div className="relative p-4 border border-[#FCF4CB]/20">
              <img 
                alt="Story" 
                className="w-full h-auto object-cover relative z-10 shadow-[0_40px_60px_-15px_rgba(0,0,0,0.4)]" 
                src="/about-hero.png" 
                style={{ aspectRatio: '4/5' }}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Creamtail La Gi */}
      <section className="py-32 px-6 md:px-[80px] bg-[#FCF4CB] text-[#131045] relative z-20">
        <motion.div 
          initial="initial" whileInView="animate" viewport={{ once: true }} variants={motionVariants.fadeUp}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-[48px] font-extrabold mb-10">
            Creamtail Là <span className="text-[#EC1678] italic">Gì?</span>
          </h2>
          <p className="text-[18px] font-medium text-[#131045]/80 max-w-2xl mx-auto leading-relaxed">
            Hơn cả một ly kem, Creamtail là điểm chạm đầy ngẫu hứng giữa chất kem Gelato thủ công mềm mịn từ nước Ý và nghệ thuật lên men trái cây mang đậm dấu ấn Việt Nam. Một sự kết hợp mới mẻ, bùng nổ và đầy lôi cuốn.
          </p>
        </motion.div>
      </section>

      {/* Timeline Sections */}
      <section className="bg-[#131045] text-[#FCF4CB] py-[160px] relative">
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-[#FCF4CB]/10 hidden md:block"></div>
        <div className="max-w-7xl mx-auto px-6 md:px-[80px] relative">
          
          {/* Item 1 */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-40 items-center relative">
            <div className="hidden md:block absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 bg-[#EC1678] rounded-full z-10 shadow-[0_0_15px_rgba(236,22,120,0.5)]"></div>
            <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={motionVariants.slideLeft} className="col-span-1 md:col-span-5 md:text-right order-2 md:order-1 mt-8 md:mt-0 pr-0 md:pr-12">
              <span className="text-[14px] font-bold text-[#EC1678] uppercase tracking-widest mb-4 block">1. Ý Tưởng Kinh Doanh</span>
              <h3 className="text-[32px] font-bold mb-6">
                Kem Có Cồn Là <span className="text-[#EC1678] italic">Gì?</span>
              </h3>
              <p className="text-[16px] text-[#FCF4CB]/70 mb-6">
                Creamtail mang đến một trải nghiệm thú vị chưa từng có khi kết hợp kem tươi nguyên bản Việt Nam pha với những nốt cồn nhẹ, tạo ra những hương vị bùng nổ.
              </p>
              <p className="text-[16px] text-[#FCF4CB]/70 mb-8">
                Ý tưởng đó dần được nuôi dưỡng qua những tháng ngày thử nghiệm, đi từ những ý tưởng đơn giản đến tạo ra một công thức kem khác biệt không giống bất kì loại gelato trái cây nào trên thị trường.
              </p>
              <Link to="/story" className="inline-flex items-center gap-2 text-[20px] font-semibold text-[#EC1678] hover:text-[#FCF4CB] transition-colors uppercase tracking-wider text-sm">
                Về chúng tôi
              </Link>
            </motion.div>
            <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={motionVariants.slideRight} className="col-span-1 md:col-span-5 md:col-start-8 order-1 md:order-2 pl-0 md:pl-12">
              <div className="bg-[#131045]/40 backdrop-blur-[20px] p-8 relative overflow-hidden shadow-[0_40px_60px_-15px_rgba(0,0,0,0.4)] min-h-[400px] flex items-center justify-center border border-[#FCF4CB]/20 group">
                <img src="/timeline-1.png" alt="Ý Tưởng" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500 z-0" />
                <div className="absolute top-6 left-6 border border-[#FCF4CB]/30 text-[#FCF4CB] text-[10px] px-4 py-1 uppercase tracking-widest z-10 bg-[#131045]/60 backdrop-blur-sm">Đột Phá</div>
                <div className="absolute bottom-6 right-6 border border-[#FCF4CB]/30 text-[#FCF4CB] text-[10px] px-4 py-1 uppercase tracking-widest z-10 bg-[#131045]/60 backdrop-blur-sm">Sáng Tạo</div>
                <span className="material-symbols-outlined text-6xl text-[#FCF4CB]/30 z-10 relative hidden">science</span>
              </div>
            </motion.div>
          </div>

          {/* Item 2 */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-40 items-center relative">
            <div className="hidden md:block absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 bg-[#EC1678] rounded-full z-10 shadow-[0_0_15px_rgba(236,22,120,0.5)]"></div>
            <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={motionVariants.slideLeft} className="col-span-1 md:col-span-5 pr-0 md:pr-12">
              <div className="bg-[#131045]/40 backdrop-blur-[20px] p-8 relative overflow-hidden shadow-[0_40px_60px_-15px_rgba(0,0,0,0.4)] min-h-[400px] flex items-center justify-center border border-[#FCF4CB]/20 group">
                <img src="/timeline-2.png" alt="Hành Trình" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500 z-0" />
                <div className="absolute top-6 left-6 border border-[#FCF4CB]/30 text-[#FCF4CB] text-[10px] px-4 py-1 uppercase tracking-widest z-10 bg-[#131045]/60 backdrop-blur-sm">Tự Nhiên</div>
                <div className="absolute bottom-6 right-6 border border-[#FCF4CB]/30 text-[#FCF4CB] text-[10px] px-4 py-1 uppercase tracking-widest z-10 bg-[#131045]/60 backdrop-blur-sm">Văn Hóa</div>
                <span className="material-symbols-outlined text-6xl text-[#FCF4CB]/30 z-10 relative hidden">landscape</span>
              </div>
            </motion.div>
            <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={motionVariants.slideRight} className="col-span-1 md:col-span-5 md:col-start-8 mt-8 md:mt-0 pl-0 md:pl-12">
              <span className="text-[12px] font-semibold text-[#FCF4CB]/50 uppercase tracking-widest mb-4 block">2. Hành Trình Tìm Kiếm</span>
              <h3 className="text-[32px] font-bold mb-6">
                Khởi Nguồn Từ <span className="text-[#EC1678] italic">Đâu?</span>
              </h3>
              <p className="text-[16px] text-[#FCF4CB]/70 mb-6">
                Mọi chuyện bắt đầu từ một chuyến đi dọc dài dất hình chữ S, với những người nông dân tâm huyết chắt chiu từ những trái cây bản địa ngọt lịm mang đậm phong vị quê nhà.
              </p>
              <p className="text-[16px] text-[#FCF4CB]/70 mb-8">
                Chúng tôi được truyền cảm hứng để tôn vinh sự phong phú của những loại nông sản ấy — qua nghệ thuật làm gelato đậm chất Việt Nam.
              </p>
            </motion.div>
          </div>

          {/* Item 3 */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-40 items-center relative">
            <div className="hidden md:block absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 bg-[#EC1678] rounded-full z-10 shadow-[0_0_15px_rgba(236,22,120,0.5)]"></div>
            <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={motionVariants.slideLeft} className="col-span-1 md:col-span-5 md:text-right order-2 md:order-1 mt-8 md:mt-0 pr-0 md:pr-12">
              <span className="text-[12px] font-semibold text-[#FCF4CB]/50 uppercase tracking-widest mb-4 block">3. Hướng Thị Trường</span>
              <h3 className="text-[32px] font-bold mb-6">
                Cơ Hội <span className="text-[#EC1678] italic">Mở Rộng</span>
              </h3>
              <p className="text-[16px] text-[#FCF4CB]/70 mb-6">
                Thị trường đang khát một dòng sản phẩm tráng miệng cao cấp có hương vị trưởng thành, nơi rượu trái cây lên men tự nhiên làm nổi bật độ ngon của lớp gelato mịn màng.
              </p>
              <p className="text-[16px] text-[#FCF4CB]/70 mb-8">
                Không dừng lại ở việc phục vụ cá nhân, chúng tôi còn mở rộng sang dịch vụ phục vụ tại chỗ (Live Station Event) — mang trải nghiệm thưởng thức chuẩn bar đến các sự kiện, tiệc cưới và hội nghị cao cấp.
              </p>
              <Link to="/products" className="inline-flex items-center gap-2 font-bold text-[#EC1678] hover:text-[#FCF4CB] transition-colors uppercase tracking-widest text-[14px]">
                Xem Thêm →
              </Link>
            </motion.div>
            <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={motionVariants.slideRight} className="col-span-1 md:col-span-5 md:col-start-8 order-1 md:order-2 pl-0 md:pl-12">
              <div className="bg-[#131045]/40 backdrop-blur-[20px] p-8 relative overflow-hidden shadow-[0_40px_60px_-15px_rgba(0,0,0,0.4)] min-h-[400px] flex items-center justify-center border border-[#FCF4CB]/20 group">
                <img src="/timeline-3.png" alt="Thị Trường" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500 z-0" />
                <div className="absolute top-6 left-6 border border-[#FCF4CB]/30 text-[#FCF4CB] text-[10px] px-4 py-1 uppercase tracking-widest z-10 bg-[#131045]/60 backdrop-blur-sm">Tiềm Năng</div>
                <div className="absolute top-6 right-6 border border-[#FCF4CB]/30 text-[#FCF4CB] text-[10px] px-4 py-1 uppercase tracking-widest z-10 bg-[#131045]/60 backdrop-blur-sm">Cơ Hội</div>
                <div className="absolute bottom-6 right-6 border border-[#FCF4CB]/30 text-[#FCF4CB] text-[10px] px-4 py-1 uppercase tracking-widest z-10 bg-[#131045]/60 backdrop-blur-sm">Đột Phá</div>
                <span className="material-symbols-outlined text-6xl text-[#FCF4CB]/30 z-10 relative hidden">trending_up</span>
              </div>
            </motion.div>
          </div>

          {/* Item 4 */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative">
            <div className="hidden md:block absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 bg-[#EC1678] rounded-full z-10 shadow-[0_0_15px_rgba(236,22,120,0.5)]"></div>
            <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={motionVariants.slideLeft} className="col-span-1 md:col-span-5 pr-0 md:pr-12">
              <div className="bg-[#131045]/40 backdrop-blur-[20px] p-8 relative overflow-hidden shadow-[0_40px_60px_-15px_rgba(0,0,0,0.4)] min-h-[400px] flex items-center justify-center border border-[#FCF4CB]/20 group">
                <img src="/timeline-4.png" alt="Tầm Nhìn" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500 z-0" />
                <div className="absolute top-6 left-6 border border-[#FCF4CB]/30 text-[#FCF4CB] text-[10px] px-4 py-1 uppercase tracking-widest z-10 bg-[#131045]/60 backdrop-blur-sm">Khác Biệt</div>
                <div className="absolute bottom-6 right-6 border border-[#FCF4CB]/30 text-[#FCF4CB] text-[10px] px-4 py-1 uppercase tracking-widest z-10 bg-[#131045]/60 backdrop-blur-sm">Thương Hiệu</div>
                <span className="material-symbols-outlined text-6xl text-[#FCF4CB]/30 z-10 relative hidden">local_florist</span>
              </div>
            </motion.div>
            <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={motionVariants.slideRight} className="col-span-1 md:col-span-5 md:col-start-8 mt-8 md:mt-0 pl-0 md:pl-12">
              <span className="text-[12px] font-semibold text-[#FCF4CB]/50 uppercase tracking-widest mb-4 block">4. Tầm Nhìn</span>
              <h3 className="text-[32px] font-bold mb-6">
                Điều Gì Khiến Chúng Tôi <span className="text-[#EC1678] italic">Khác Biệt?</span>
              </h3>
              <p className="text-[16px] text-[#FCF4CB]/70 mb-6">
                Chúng tôi không chỉ bán kem — chúng tôi xây dựng một văn hóa tráng miệng cao cấp, nơi nguyên bản Việt Nam hòa quyện cùng công nghệ hiện đại.
              </p>
              <p className="text-[16px] text-[#FCF4CB]/70 mb-8">
                Trở thành biểu tượng của sự tiên phong, Creamtail hướng đến việc kết nối khách hàng Việt Nam với di sản nông sản quốc gia, đồng thời lan toả vị ngon đến toàn cầu.
              </p>
            </motion.div>
          </div>

        </div>
      </section>



      {/* CTA Section */}
      <section className="py-[160px] bg-[#FCF4CB] text-[#131045] text-center px-6 md:px-[80px] relative z-20">
        <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={motionVariants.fadeUp} className="max-w-3xl mx-auto">

          <h2 className="text-[48px] md:text-[72px] font-extrabold mb-8 leading-tight">
            Tìm Hiểu Thêm Về <br/><span className="text-[#EC1678] italic">Chúng Tôi</span>
          </h2>
          <p className="text-[18px] font-medium text-[#131045]/70 mb-12 max-w-xl mx-auto">
             Khám phá sâu hơn về hệ thống công nghệ gelato của chúng tôi và quy trình tạo ra từng mẻ kem đặc sắc.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link to="/story" className="bg-[#131045] text-[#FCF4CB] text-[20px] font-semibold px-10 py-4 hover:bg-[#EC1678] hover:text-cream transition-all duration-300 uppercase tracking-wider text-sm">
              Về Chúng Tôi
            </Link>
            <Link to="/products" className="border-2 border-[#131045] text-[#131045] text-[20px] font-semibold px-10 py-4 hover:bg-[#131045] hover:text-[#FCF4CB] transition-all duration-300 uppercase tracking-wider text-sm">
              Xem Sản Phẩm
            </Link>
          </div>
        </motion.div>
      </section>
    </PageWrapper>
  );
};
