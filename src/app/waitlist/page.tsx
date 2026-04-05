'use client';

import React, { useEffect, useRef } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import LiveStatsHero from './components/LiveStatsHero';
import MarketBriefBento from './components/MarketBriefBento';
import SocialProof from './components/SocialProof';
import CTASection from './components/CTASection';

export default function WaitlistPage() {
  const cursorGlowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (cursorGlowRef.current) {
        cursorGlowRef.current.style.left = `${e.clientX}px`;
        cursorGlowRef.current.style.top = `${e.clientY}px`;
      }
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Scroll reveal observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    const elements = document.querySelectorAll('.scroll-reveal');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-bg-primary relative" suppressHydrationWarning>
      {/* Noise overlay */}
      <div className="noise-overlay" />

      {/* Cursor glow */}
      <div ref={cursorGlowRef} className="cursor-glow hidden lg:block" />

      <Header />

      <main>
        <LiveStatsHero />
        <MarketBriefBento />
        <SocialProof />
        <CTASection />
      </main>

      <Footer />
    </div>
  );
}