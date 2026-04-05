'use client';

import React, { useEffect, useState } from 'react';
import AppLogo from '@/components/ui/AppLogo';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [spots, setSpots] = useState(847);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Simulate spots decreasing
  useEffect(() => {
    const interval = setInterval(() => {
      setSpots(prev => {
        if (prev <= 800) return prev;
        return prev - Math.floor(Math.random() * 2);
      });
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled ? 'nav-blur py-4' : 'py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
        <AppLogo
          text="Momentum"
          size={28}
          className="text-white-brand font-bold tracking-tight text-lg"
        />

        {/* Live spot counter */}
        <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full border border-purple/30 bg-purple-dim">
          <span className="w-2 h-2 rounded-full bg-purple animate-dot-pulse" />
          <span className="font-mono text-purple text-xs font-medium">
            {mounted ? `${spots.toLocaleString()} spots remaining` : 'Loading...'}
          </span>
        </div>

        <a
          href="#cta"
          className="btn-primary text-sm px-5 py-2.5"
        >
          Claim My Spot
        </a>
      </div>
    </header>
  );
};

export default Header;