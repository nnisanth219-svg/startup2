'use client';

import React, { useEffect, useRef, useState } from 'react';

interface ChartBarData {
  label: string;
  value: number;
  highlight?: boolean;
}

const growthData: ChartBarData[] = [
  { label: "'21", value: 22 },
  { label: "'22", value: 35 },
  { label: "'23", value: 51 },
  { label: "'24", value: 68 },
  { label: "'25", value: 87 },
  { label: "'26", value: 100, highlight: true },
];

const specComparison = [
  { label: 'Traditional Methods', value: 15, max: 100, unit: '/10' },
  { label: 'DIY Solutions', value: 38, max: 100, unit: '/10' },
  { label: 'Momentum', value: 91, max: 100, unit: '/10', highlight: true },
];

const MarketBriefBento: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [barsAnimated, setBarsAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            setTimeout(() => setBarsAnimated(true), 300);
          }
        });
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-8 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div
          className={`scroll-reveal mb-8 ${visible ? 'revealed' : ''}`}
          style={{ transitionDelay: '0ms' }}
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-white/30 text-xs uppercase tracking-widest">
              Market Insights
            </span>
            <div className="flex-1 h-px bg-white/[0.06]" />
            <span className="tag tag-white">Q2 2026</span>
          </div>
          <h2
            className="font-bold tracking-tighter text-white-brand"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
          >
            The insights you need
            <br />
            <span style={{ color: '#8b5cf6' }}>before you commit.</span>
          </h2>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">

          {/* Cell 1: Growth curve — large */}
          <div
            className={`md:col-span-7 bento-card p-7 scroll-reveal ${visible ? 'revealed' : ''}`}
            style={{ transitionDelay: '80ms' }}
          >
            <div className="flex items-start justify-between mb-6">
              <div>
                <span className="tag tag-purple mb-3 inline-block">Category Growth</span>
                <h3 className="text-white-brand font-bold text-xl leading-tight">
                  Pre-launch momentum up 284% since 2021
                </h3>
              </div>
              <div className="text-right">
                <p className="stat-number text-4xl">284%</p>
                <p className="font-mono text-white/30 text-xs mt-1">5yr CAGR</p>
              </div>
            </div>

            {/* Bar chart */}
            <div className="flex items-end gap-2 h-28 mt-auto">
              {growthData.map((bar, i) => (
                <div key={bar.label} className="flex-1 flex flex-col items-center gap-1.5">
                  <div className="w-full flex items-end" style={{ height: '88px' }}>
                    <div
                      className="w-full chart-bar transition-all duration-1000"
                      style={{
                        height: barsAnimated ? `${bar.value}%` : '0%',
                        transitionDelay: `${i * 100}ms`,
                        opacity: bar.highlight ? 1 : 0.5,
                        background: bar.highlight
                          ? 'linear-gradient(to top, #0ABAB5, rgba(10,186,181,0.6))'
                          : 'linear-gradient(to top, rgba(240,246,252,0.3), rgba(240,246,252,0.1))',
                      }}
                    />
                  </div>
                  <span className="font-mono text-white/30 text-[10px]">{bar.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Cell 2: Pain point stat — tall */}
          <div
            className={`md:col-span-5 bento-card p-7 flex flex-col scroll-reveal ${visible ? 'revealed' : ''}`}
            style={{ transitionDelay: '160ms' }}
          >
            <span className="tag tag-purple mb-4 inline-block">User Research</span>
            <p className="font-mono text-white/30 text-xs uppercase tracking-widest mb-4">
              n=2,800 early adopters · Feb 2026
            </p>

            <div className="flex-1 flex flex-col justify-center">
              <p className="stat-number mb-3" style={{ fontSize: 'clamp(3.5rem, 6vw, 5rem)' }}>
                82%
              </p>
              <p className="text-white-brand font-bold text-lg leading-snug mb-4">
                of users feel they missed opportunities after discovering projects post-launch
              </p>
              <p className="text-white/40 text-sm leading-relaxed">
                The anticipation phase drives engagement. Projects that build pre-launch communities see 4.2× higher conversion rates.
              </p>
            </div>

            <div className="mt-6 pt-6 border-t border-white/[0.06]">
              <p className="font-mono text-purple text-xs">
                ↑ 19pts vs 2023 study
              </p>
            </div>
          </div>

          {/* Cell 3: Differentiator spec */}
          <div
            className={`md:col-span-5 bento-card p-7 scroll-reveal ${visible ? 'revealed' : ''}`}
            style={{ transitionDelay: '240ms' }}
          >
            <span className="tag tag-purple mb-4 inline-block">Performance Analysis</span>
            <h3 className="text-white-brand font-bold text-lg mb-6">
              Time-to-first-engagement
            </h3>

            <div className="space-y-4">
              {specComparison.map((spec, i) => (
                <div key={spec.label}>
                  <div className="flex justify-between items-center mb-1.5">
                    <span
                      className={`font-mono text-xs ${spec.highlight ? 'text-purple' : 'text-white/40'}`}
                    >
                      {spec.label}
                    </span>
                    <span
                      className={`font-mono text-sm font-bold ${spec.highlight ? 'text-purple' : 'text-white/40'}`}
                    >
                      {spec.value}{spec.unit}
                    </span>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{
                        width: barsAnimated ? `${spec.value}%` : '0%',
                        transitionDelay: `${i * 150 + 200}ms`,
                        background: spec.highlight
                          ? 'linear-gradient(90deg, #8b5cf6, #7c3aed)'
                          : 'rgba(248,250,252,0.15)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Cell 4: Pull quote */}
          <div
            className={`md:col-span-7 bento-card p-7 flex flex-col justify-between scroll-reveal ${visible ? 'revealed' : ''}`}
            style={{ transitionDelay: '320ms' }}
          >
            <div>
              <span className="tag tag-white mb-5 inline-block">Industry Perspective</span>
              <p
                className="font-bold leading-tight text-white-brand mb-6"
                style={{ fontSize: 'clamp(1.25rem, 2.5vw, 2rem)' }}
              >
                &ldquo;The innovations that capture attention aren&apos;t just the ones with great features — they&apos;re the ones with passionate communities before launch.&rdquo;
              </p>
            </div>
            <div className="flex items-center gap-4 pt-6 border-t border-white/[0.06]">
              <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 bg-purple/20 flex items-center justify-center">
                <span className="font-mono text-purple text-sm font-bold">SK</span>
              </div>
              <div>
                <p className="text-white-brand font-semibold text-sm">Sarah Kim</p>
                <p className="text-white/40 font-mono text-xs">Partner, Velocity Ventures · San Francisco</p>
              </div>
              <div className="ml-auto">
                <span className="tag tag-purple">Verified</span>
              </div>
            </div>
          </div>

          {/* Cell 5: Countdown urgency */}
          <div
            className={`md:col-span-12 bento-card p-7 md:p-10 scroll-reveal ${visible ? 'revealed' : ''}`}
            style={{ transitionDelay: '400ms' }}
          >
            <div className="grid md:grid-cols-3 gap-8 items-center">
              <div className="md:col-span-2">
                <span className="tag tag-purple mb-4 inline-block">Access Levels</span>
                <h3 className="text-white-brand font-bold text-2xl md:text-3xl mb-2">
                  Three tiers. One opportunity.
                </h3>
                <p className="text-white/40 text-sm leading-relaxed max-w-lg">
                  Pioneer access closes at 1,000 members. Priority access at 5,000. General access at 25,000. Your tier is permanent.
                </p>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { tier: 'Pioneer', total: 1000, filled: 627, pct: 63 },
                  { tier: 'Priority', total: 5000, filled: 2847, pct: 57 },
                  { tier: 'General', total: 25000, filled: 9126, pct: 36 },
                ].map((t) => (
                  <div key={t.tier} className="text-center">
                    <p className="font-mono text-white/30 text-[10px] uppercase tracking-widest mb-2">
                      {t.tier}
                    </p>
                    <div className="relative w-12 h-12 mx-auto mb-2">
                      <svg viewBox="0 0 44 44" className="w-full h-full -rotate-90">
                        <circle cx="22" cy="22" r="18" fill="none" stroke="rgba(240,246,252,0.08)" strokeWidth="3" />
                        <circle
                          cx="22" cy="22" r="18"
                          fill="none"
                          stroke={t.pct > 60 ? '#8b5cf6' : 'rgba(139,92,246,0.4)'}
                          strokeWidth="3"
                          strokeDasharray={`${2 * Math.PI * 18}`}
                          strokeDashoffset={`${2 * Math.PI * 18 * (1 - t.pct / 100)}`}
                          strokeLinecap="round"
                          style={{ transition: 'stroke-dashoffset 1.5s cubic-bezier(0.16,1,0.3,1) 0.5s' }}
                        />
                      </svg>
                      <span className="absolute inset-0 flex items-center justify-center font-mono text-purple text-xs font-bold">
                        {t.pct}%
                      </span>
                    </div>
                    <p className="font-mono text-white/30 text-[9px]">{t.filled.toLocaleString()}/{t.total.toLocaleString()}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MarketBriefBento;