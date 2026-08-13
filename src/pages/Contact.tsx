import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PageWrapper } from '../components';
import { motionVariants } from '../utils/motion';
import { Icons } from '../utils/icons';
import { socialLinks } from '../services/staticData';

export const Contact: React.FC = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  
  const faqs = [
    {
      q: 'Sản phẩm có thể mua ở đâu?',
      a: 'Hiện tại các sản phẩm của Creamtail có mặt tại các cửa hàng đối tác phân phối chính thức và chuỗi nhà hàng cao cấp. Bạn cũng có thể đặt mua trực tiếp qua website của chúng tôi để được giao hàng tận nơi với quy trình bảo quản lạnh khép kín.'
    },
    {
      q: 'Sản phẩm bảo quản như thế nào?',
      a: 'Creamtail nên được bảo quản trong tủ đông ở nhiệt độ -18°C. Khi thưởng thức, vui lòng để ngoài nhiệt độ phòng khoảng 3-5 phút để kem mềm và đạt được hương vị tươi ngon nhất.'
    },
    {
      q: 'Creamtail có nhận đơn hàng số lượng lớn không?',
      a: 'Chúng tôi có chính sách chiết khấu ưu đãi cho các đơn hàng số lượng lớn dành cho tiệc, sự kiện, quà tặng doanh nghiệp hoặc đối tác nhà hàng/khách sạn. Vui lòng liên hệ trực tiếp qua Email hoặc Zalo để nhận báo giá chi tiết.'
    },
    {
      q: 'Sản phẩm có an toàn cho phụ nữ có thai không?',
      a: 'Các dòng sản phẩm của Creamtail có chứa nồng độ cồn từ 5.5% đến 8% ABV do quá trình lên men tự nhiên. Dù được kết hợp dưới dạng kem gelato, chúng tôi khuyến cáo phụ nữ có thai và người dưới 18 tuổi không nên sử dụng.'
    }
  ];

  return (
    <PageWrapper title="Liên Hệ" className="min-h-screen flex flex-col font-body-md overflow-x-hidden bg-[#131045] text-[#e3e3de] antialiased">
      <main className="flex-grow pt-[100px]">
        {/* Hero Section */}
        <section className="relative w-full bg-[#131045]">
          <div className="relative w-full max-w-[1920px] mx-auto">
            {/* Full size image, no cropping */}
            <img src="/contact-hero.png" alt="Liên Hệ Creamtail" className="w-full h-auto block" onError={(e) => e.currentTarget.style.display = 'none'} />
            
            {/* Reduced gradient fade at the bottom */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#131045] via-[#131045]/40 to-transparent pointer-events-none"></div>
            
            {/* Text Overlay placed at the bottom */}
            <div className="absolute inset-x-0 bottom-0 pb-[8%] px-6 md:px-[80px] text-center">
              <motion.h1 initial="initial" animate="animate" variants={motionVariants.fadeUp} className="text-[36px] md:text-[56px] lg:text-[72px] font-extrabold text-cream max-w-5xl mx-auto tracking-tight leading-tight drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
                Cùng Tạo Nên <br className="hidden md:block"/> <span className="italic text-[#EC1678]">Điều Phi Thường</span>
              </motion.h1>
            </div>
          </div>
        </section>

        {/* Contact Form & Info Section */}
        <section className="py-[160px] px-6 md:px-[80px] relative">
          <div className="text-center mb-16">
            <h2 className="text-[48px] font-extrabold text-cream tracking-tight">
              Chúng Tôi Luôn <span className="italic text-[#EC1678]">Sẵn Sàng</span>
            </h2>
          </div>
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-[32px] overflow-hidden shadow-[0_40px_60px_-20px_rgba(10,8,35,0.8)] border border-[rgba(252,244,203,0.15)]">
            
            {/* Contact Info Panel */}
            <div className="bg-[#131045]/40 backdrop-blur-[20px] p-12 lg:p-16 flex flex-col justify-between relative z-10" style={{ backgroundColor: '#131045' }}>
              <div className="space-y-12">
                {[
                  { icon: 'mail', label: 'EMAIL', value: 'creamtailvn@gmail.com' },
                  { icon: 'call', label: 'SỐ ĐIỆN THOẠI (ZALO)', value: '0337045407' },
                  { icon: 'location_on', label: 'ĐỊA CHỈ', value: '30 An Thượng 20, Ngũ Hành Sơn, Đà Nẵng' },
                  { icon: 'schedule', label: 'THỜI GIAN LÀM VIỆC', value: '14:00 - 23:00' }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start space-x-6">
                    <span className="material-symbols-outlined text-[#FCF4CB] mt-1" style={{ fontVariationSettings: "'FILL' 0" }}>{item.icon}</span>
                    <div>
                      <p className="text-[12px] font-semibold text-[#FCF4CB] opacity-70 uppercase tracking-widest mb-2">{item.label}</p>
                      <p className="text-[20px] font-semibold text-cream">
                        {item.value}
                        {item.sub && <><br/><span className="text-[16px] font-normal text-[#e3e3de] opacity-80">{item.sub}</span></>}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-16 pt-8 border-t border-[rgba(252,244,203,0.15)]">
                <p className="text-[12px] font-semibold text-[#FCF4CB] opacity-70 uppercase tracking-widest mb-4">KẾT NỐI VỚI CREAMTAIL</p>
                <div className="flex gap-4">
                  <a href={socialLinks.facebook} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-cream/20 flex items-center justify-center hover:bg-[#EC1678] hover:border-[#EC1678] text-cream transition-colors duration-300">
                    <Icons.Facebook size={24} />
                  </a>
                  <a href={socialLinks.instagram} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-cream/20 flex items-center justify-center hover:bg-[#EC1678] hover:border-[#EC1678] text-cream transition-colors duration-300">
                    <Icons.Instagram size={24} />
                  </a>
                  {socialLinks.tiktok && (
                    <a href={socialLinks.tiktok} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-cream/20 flex items-center justify-center hover:bg-[#EC1678] hover:border-[#EC1678] text-cream transition-colors duration-300">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Form Panel */}
            <div className="bg-[#131045]/40 backdrop-blur-[20px] p-12 lg:p-16 text-cream border-l border-[rgba(252,244,203,0.15)]">
              <h3 className="text-[32px] font-bold mb-2">Gửi Tin Nhắn</h3>
              <p className="text-[16px] text-[#e3e3de] mb-10">Xin điền đủ thông tin, chúng tôi sẽ liên hệ trong thời gian sớm nhất.</p>
              <form className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-[12px] font-semibold uppercase tracking-widest text-[#FCF4CB] mb-3">HỌ VÀ TÊN *</label>
                    <input className="w-full bg-[#131045]/90 border border-[#FCF4CB]/20 text-[#FCF4CB] rounded-xl px-6 py-4 focus:ring-2 focus:ring-[#EC1678] focus:border-[#EC1678] focus:outline-none placeholder-[#FCF4CB]/50 text-[16px]" placeholder="Nguyễn Văn A" type="text"/>
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold uppercase tracking-widest text-[#FCF4CB] mb-3">SỐ ĐIỆN THOẠI *</label>
                    <input className="w-full bg-[#131045]/90 border border-[#FCF4CB]/20 text-[#FCF4CB] rounded-xl px-6 py-4 focus:ring-2 focus:ring-[#EC1678] focus:border-[#EC1678] focus:outline-none placeholder-[#FCF4CB]/50 text-[16px]" placeholder="+84 90 000 0000" type="tel"/>
                  </div>
                </div>
                <div>
                  <label className="block text-[12px] font-semibold uppercase tracking-widest text-[#FCF4CB] mb-3">ĐỊA CHỈ EMAIL *</label>
                  <input className="w-full bg-[#131045]/90 border border-[#FCF4CB]/20 text-[#FCF4CB] rounded-xl px-6 py-4 focus:ring-2 focus:ring-[#EC1678] focus:border-[#EC1678] focus:outline-none placeholder-[#FCF4CB]/50 text-[16px]" placeholder="email@domain.com" type="email"/>
                </div>
                <div>
                  <label className="block text-[12px] font-semibold uppercase tracking-widest text-[#FCF4CB] mb-3">MỤC ĐÍCH LIÊN HỆ</label>
                  <div className="relative">
                    <select className="w-full bg-[#131045]/90 border border-[#FCF4CB]/20 text-[#FCF4CB] rounded-xl px-6 py-4 appearance-none focus:ring-2 focus:ring-[#EC1678] focus:border-[#EC1678] focus:outline-none text-[16px]">
                      <option>Chọn mục đích...</option>
                      <option>Đầu Tư</option>
                      <option>Phân Phối</option>
                      <option>Báo Chí</option>
                    </select>
                    <span className="material-symbols-outlined absolute right-6 top-1/2 -translate-y-1/2 text-[#FCF4CB] pointer-events-none">expand_more</span>
                  </div>
                </div>
                <div>
                  <label className="block text-[12px] font-semibold uppercase tracking-widest text-[#FCF4CB] mb-3">NỘI DUNG LIÊN HỆ *</label>
                  <textarea className="w-full bg-[#131045]/90 border border-[#FCF4CB]/20 text-[#FCF4CB] rounded-xl px-6 py-4 focus:ring-2 focus:ring-[#EC1678] focus:border-[#EC1678] focus:outline-none placeholder-[#FCF4CB]/50 text-[16px] resize-none" placeholder="Chia sẻ với chúng tôi về sự quan tâm của bạn, dự án cần hợp tác hoặc bất kỳ câu hỏi nào..." rows={4}></textarea>
                </div>
                <button className="w-full bg-[#EC1678] text-cream text-[20px] font-semibold py-5 rounded-full mt-8 hover:opacity-90 transition-opacity shadow-[inset_0_2px_4px_rgba(255,255,255,0.3)]" type="submit">
                  Gửi Tin Nhắn
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="pt-[160px] pb-[80px] px-6 md:px-[80px] bg-[#131045] relative overflow-hidden">
          <div className="absolute inset-0 bg-[#EC1678]/5 opacity-50 blur-[150px] rounded-full w-full h-[300px] top-1/2 -translate-y-1/2 pointer-events-none z-0"></div>
          <div className="max-w-6xl mx-auto relative z-10">
            <div className="text-center mb-24">
              <h2 className="text-[48px] md:text-[64px] font-extrabold text-[#e3e3de] tracking-tight">
                Tại Sao Nên <span className="italic text-[#EC1678]">Kết Nối</span> Với Chúng Tôi?
              </h2>
            </div>
            
            <div className="relative max-w-5xl mx-auto">
              {/* Connecting Line (Desktop) */}
              <div className="hidden md:block absolute top-[60px] left-[15%] right-[15%] h-[2px] bg-gradient-to-r from-transparent via-[#EC1678]/50 to-transparent z-0"></div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 relative z-10">
                {[
                  { icon: 'work', title: 'Nhà Đầu Tư' },
                  { icon: 'handshake', title: 'Đối Tác Phân Phối' },
                  { icon: 'newspaper', title: 'Truyền Thông & Báo Chí' }
                ].map((val, idx) => (
                  <motion.div key={idx} initial={{ opacity: 0, scale: 0.8, y: 20 }} whileInView={{ opacity: 1, scale: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.15, duration: 0.6 }} className="text-center group">
                    <div className="relative inline-block mb-8">
                      {/* Glowing effect behind icon */}
                      <div className="absolute inset-0 bg-[#EC1678]/20 rounded-full blur-xl group-hover:bg-[#EC1678]/50 group-hover:blur-2xl transition-all duration-500"></div>
                      <div className="w-[120px] h-[120px] mx-auto rounded-full border border-[#EC1678]/30 flex items-center justify-center bg-[#131045] relative z-10 group-hover:border-[#EC1678] group-hover:-translate-y-2 transition-all duration-500 shadow-[0_0_40px_rgba(236,22,120,0.15)] group-hover:shadow-[0_20px_60px_rgba(236,22,120,0.4)]">
                        <span className="material-symbols-outlined text-[48px] text-[#FCF4CB] group-hover:text-[#EC1678] transition-colors duration-500" style={{ fontVariationSettings: "'FILL' 0, 'wght' 200" }}>{val.icon}</span>
                      </div>
                    </div>
                    <h3 className="text-[24px] font-bold text-cream group-hover:text-[#EC1678] transition-colors duration-500 tracking-wide">{val.title}</h3>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="pt-[80px] pb-[160px] px-6 md:px-[80px]">
          <div className="text-center mb-16">
            <h2 className="text-[48px] font-extrabold text-cream tracking-tight">
              Giải Đáp <span className="italic text-[#EC1678]">Nhanh</span>
            </h2>
          </div>
          <div className="max-w-4xl mx-auto space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <motion.div 
                  key={idx} 
                  initial={{ opacity: 0, y: 10 }} 
                  whileInView={{ opacity: 1, y: 0 }} 
                  viewport={{ once: true }} 
                  transition={{ delay: idx * 0.1 }} 
                  className={`bg-[#131045]/40 backdrop-blur-[20px] rounded-2xl p-8 cursor-pointer shadow-sm border ${isOpen ? 'border-[#EC1678]/50' : 'border-[rgba(252,244,203,0.15)] hover:border-[#FCF4CB]/30'} transition-colors duration-300`}
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                >
                  <div className="flex justify-between items-center">
                    <h4 className={`text-[20px] font-semibold transition-colors duration-300 ${isOpen ? 'text-[#EC1678]' : 'text-[#FCF4CB]'}`}>{faq.q}</h4>
                    <span className={`material-symbols-outlined transition-transform duration-300 ${isOpen ? 'text-[#EC1678] rotate-180' : 'text-[#FCF4CB] rotate-0'}`}>expand_more</span>
                  </div>
                  {/* Expandable content */}
                  <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-[500px] opacity-100 mt-4' : 'max-h-0 opacity-0 mt-0'}`}>
                    <p className="text-[16px] text-[#e3e3de] pr-8">{faq.a}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>
      </main>
    </PageWrapper>
  );
};
