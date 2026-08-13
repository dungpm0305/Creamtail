import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Container } from '../components';
import { Icons } from '../utils/icons';
import { navigationLinks, socialLinks } from '../services/staticData';

export const MainLayout: React.FC = () => {
  return (
    <div className="flex min-h-screen flex-col bg-primary text-cream font-primary">
      <Navbar />
      <main className="flex-1 w-full">
        <Outlet />
      </main>
      <footer className="bg-primary text-cream pt-16 pb-8 border-t border-white/10">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <img src="/logo.png" alt="Creamtail Logo" className="h-10 md:h-12 object-contain mb-6" />
              <p className="text-body text-cream opacity-80 max-w-sm mb-6">
                Premium Gelato thủ công kết hợp cùng cảm hứng trái cây lên men. Tinh tế, tươi mới và tràn đầy cảm xúc.
              </p>
              <div className="flex gap-4">
                <a href={socialLinks.facebook} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-cream/20 flex items-center justify-center hover:bg-secondary hover:border-secondary hover:text-cream transition-system-normal">
                  <Icons.Facebook size={20} />
                </a>
                <a href={socialLinks.instagram} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-cream/20 flex items-center justify-center hover:bg-secondary hover:border-secondary hover:text-cream transition-system-normal">
                  <Icons.Instagram size={20} />
                </a>
                {socialLinks.tiktok && (
                  <a href={socialLinks.tiktok} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-cream/20 flex items-center justify-center hover:bg-secondary hover:border-secondary hover:text-cream transition-system-normal">
                    {/* Simple TikTok SVG since lucide doesn't have it natively */}
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                    </svg>
                  </a>
                )}
              </div>
            </div>
            
            <div className="flex flex-col gap-4">
              <h4 className="text-body-large font-bold text-cream mb-2">Khám Phá</h4>
              {navigationLinks.map((link) => (
                <Link key={link.path} to={link.path} className="text-body text-cream opacity-80 hover:opacity-100 hover:text-secondary hover:translate-x-1 transition-system-fast w-fit">
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="flex flex-col gap-4">
              <h4 className="text-body-large font-bold text-cream mb-2">Liên Hệ</h4>
              <p className="text-body text-cream opacity-80 flex items-start gap-2">
                <Icons.MapPin size={18} className="shrink-0 mt-1" /> 30 An Thượng 20, Ngũ Hành Sơn, Đà Nẵng
              </p>
              <p className="text-body text-cream opacity-80 flex items-center gap-2">
                <Icons.Phone size={18} className="shrink-0" /> 0337045407
              </p>
              <p className="text-body text-cream opacity-80 flex items-center gap-2">
                <Icons.Mail size={18} className="shrink-0" /> creamtailvn@gmail.com
              </p>
              <p className="text-body text-cream opacity-80 flex items-center gap-2">
                <Icons.Clock size={18} className="shrink-0" /> Giờ hoạt động: 14:00 - 23:00
              </p>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-caption text-cream opacity-60">
            <p>&copy; {new Date().getFullYear()} Creamtail. Premium Gelato.</p>
            <div className="flex gap-4">
              <span className="hover:text-cream cursor-pointer">Điều khoản sử dụng</span>
              <span className="hover:text-cream cursor-pointer">Bảo mật</span>
            </div>
          </div>
        </Container>
      </footer>
    </div>
  );
};
