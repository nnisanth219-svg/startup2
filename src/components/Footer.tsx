import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/[0.06] py-8">
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <AppLogo
          text="Momentum"
          size={22}
          className="text-white/40 text-sm font-medium"
        />

        <nav className="flex items-center gap-8">
          {['About', 'Blog', 'Privacy', 'Terms'].map((link) => (
            <a
              key={link}
              href="#"
              className="text-white/30 hover:text-white/70 transition-colors text-sm font-medium"
            >
              {link}
            </a>
          ))}
        </nav>

        <p className="font-mono text-white/20 text-xs">
          © 2026 Momentum
        </p>
      </div>
    </footer>
  );
};

export default Footer;