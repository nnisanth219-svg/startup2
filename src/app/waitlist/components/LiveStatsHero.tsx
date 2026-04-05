'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';

interface StatConfig {
  label: string;
  value: number;
  target: number;
  suffix: string;
  prefix?: string;
  increment: number;
  decimals?: number;
  subLabel: string;
  pulse?: boolean;
}

const initialStats: StatConfig[] = [
  {
    label: 'Total Innovators',
    value: 0,
    target: 28473,
    suffix: '',
    increment: 53,
    subLabel: '↑ 427 in last hour',
    pulse: true,
  },
  {
    label: 'Spots Available',
    value: 0,
    target: 627,
    suffix: '',
    increment: 9,
    subLabel: '↓ Limited time',
    pulse: true,
  },
  {
    label: 'Avg Invites',
    value: 0,
    target: 4.2,
    suffix: 'x',
    increment: 0.1,
    decimals: 1,
    subLabel: 'per member',
  },
  {
    label: 'Regions',
    value: 0,
    target: 47,
    suffix: '',
    increment: 1,
    subLabel: 'worldwide reach',
  },
];

// Geographic dots data (percentage positions on a simplified world map)
const geoDots = [
  { x: 22, y: 38, size: 'lg', delay: 0 },      // NYC
  { x: 25, y: 35, size: 'md', delay: 0.3 },    // Chicago
  { x: 17, y: 42, size: 'sm', delay: 0.6 },    // LA
  { x: 47, y: 30, size: 'lg', delay: 0.2 },    // London
  { x: 50, y: 33, size: 'md', delay: 0.5 },    // Berlin
  { x: 53, y: 35, size: 'sm', delay: 0.8 },    // Paris
  { x: 75, y: 38, size: 'md', delay: 0.4 },    // Tokyo
  { x: 72, y: 45, size: 'sm', delay: 0.7 },    // Singapore
  { x: 68, y: 42, size: 'sm', delay: 1.0 },    // Mumbai
  { x: 31, y: 55, size: 'sm', delay: 0.9 },    // São Paulo
  { x: 49, y: 60, size: 'sm', delay: 1.2 },    // Cape Town
  { x: 80, y: 65, size: 'sm', delay: 1.1 },    // Sydney
];

const LiveStatsHero: React.FC = () => {
  const [stats, setStats] = useState(initialStats);
  const [mounted, setMounted] = useState(false);
  const [tick, setTick] = useState(0);
  const animFrameRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Animate counters on mount
  useEffect(() => {
    if (!mounted) return;
    const duration = 2000;

    const animate = (timestamp: number) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setStats(prev =>
        prev.map(s => ({
          ...s,
          value: s.target * eased,
        }))
      );

      if (progress < 1) {
        animFrameRef.current = requestAnimationFrame(animate);
      }
    };

    animFrameRef.current = requestAnimationFrame(animate);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [mounted]);

  // Live tick for pulsing stats
  useEffect(() => {
    const interval = setInterval(() => setTick(t => t + 1), 3200);
    return () => clearInterval(interval);
  }, []);

  const formatValue = useCallback((s: StatConfig) => {
    const v = s.value;
    if (s.decimals) return v.toFixed(s.decimals);
    if (v >= 1000) return Math.floor(v).toLocaleString();
    return Math.floor(v).toString();
  }, []);

  return (
    <section className="relative pt-32 pb-16 px-6 md:px-10 overflow-hidden">
      {/* Background grid lines */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(240,246,252,1) 1px, transparent 1px), linear-gradient(90deg, rgba(240,246,252,1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        <div className="scan-line" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-10">
          <span className="w-2 h-2 rounded-full bg-purple animate-dot-pulse" />
          <span className="font-mono text-purple text-xs tracking-widest uppercase">
            Live Analytics — Updated continuously
          </span>
        </div>

        {/* Main headline */}
        <div className="mb-12 max-w-4xl">
          <h1 className="font-sans font-bold leading-[0.95] tracking-tighter mb-6"
            style={{ fontSize: 'clamp(2.8rem, 7vw, 6.5rem)', color: '#f8fafc' }}
          >
            The movement everyone
            <br />
            <span className="animate-purple-pulse" style={{ color: '#8b5cf6' }}>
              is joining now.
            </span>
          </h1>
          <p className="text-white/50 text-lg font-light max-w-xl leading-relaxed">
            Early access expires when capacity is reached. You&apos;re witnessing genuine momentum,
            not just another landing page.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="bento-card p-5 md:p-7 animate-border-glow"
              style={{ animationDelay: `${i * 0.5}s` }}
            >
              {/* Live indicator */}
              {stat.pulse && (
                <div className="flex items-center gap-1.5 mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple animate-dot-pulse" />
                  <span className="font-mono text-purple/60 text-[10px] uppercase tracking-widest">
                    Live
                  </span>
                </div>
              )}
              <div className="stat-number mb-1" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}>
                {stat.prefix}
                {mounted ? formatValue(stat) : '—'}
                {stat.suffix}
              </div>
              <p className="text-white/40 text-xs font-mono uppercase tracking-wider mb-1">
                {stat.label}
              </p>
              <p className="text-purple/70 text-xs font-mono">{stat.subLabel}</p>
            </div>
          ))}
        </div>

        {/* Geo heat map */}
        <div className="bento-card p-6 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="font-mono text-purple text-xs uppercase tracking-widest mb-1">
                Global Distribution
              </p>
              <p className="text-white/40 text-sm">Innovators joining across 47 regions</p>
            </div>
            <span className="tag tag-purple">Worldwide</span>
          </div>
          <div
            className="relative w-full rounded-xl overflow-hidden"
            style={{
              height: '180px',
              background:
                'radial-gradient(ellipse at center, rgba(139,92,246,0.04) 0%, transparent 70%), #0a0e1a',
            }}
          >
            {/* Simplified continent silhouettes via SVG */}
            <svg
              viewBox="0 0 100 75"
              className="absolute inset-0 w-full h-full"
              preserveAspectRatio="xMidYMid meet"
            >
              {/* North America */}
              <path
                d="M10 25 Q15 20 22 22 Q28 20 30 28 Q28 35 24 38 Q18 42 14 38 Q10 34 10 25Z"
                fill="rgba(240,246,252,0.04)"
                stroke="rgba(240,246,252,0.08)"
                strokeWidth="0.3"
              />
              {/* South America */}
              <path
                d="M22 45 Q28 42 32 48 Q34 55 30 62 Q26 66 22 62 Q18 56 20 50Z"
                fill="rgba(240,246,252,0.04)"
                stroke="rgba(240,246,252,0.08)"
                strokeWidth="0.3"
              />
              {/* Europe */}
              <path
                d="M44 22 Q50 18 54 22 Q56 28 52 32 Q48 34 44 30 Q42 26 44 22Z"
                fill="rgba(240,246,252,0.04)"
                stroke="rgba(240,246,252,0.08)"
                strokeWidth="0.3"
              />
              {/* Africa */}
              <path
                d="M44 35 Q52 32 56 38 Q58 48 54 58 Q50 64 46 60 Q42 52 42 44Z"
                fill="rgba(240,246,252,0.04)"
                stroke="rgba(240,246,252,0.08)"
                strokeWidth="0.3"
              />
              {/* Asia */}
              <path
                d="M56 18 Q68 14 78 20 Q82 28 78 36 Q70 40 62 36 Q56 32 54 24Z"
                fill="rgba(240,246,252,0.04)"
                stroke="rgba(240,246,252,0.08)"
                strokeWidth="0.3"
              />
              {/* Australia */}
              <path
                d="M74 52 Q82 50 86 56 Q86 64 80 66 Q74 64 72 58Z"
                fill="rgba(240,246,252,0.04)"
                stroke="rgba(240,246,252,0.08)"
                strokeWidth="0.3"
              />
            </svg>

            {/* Geo dots */}
            {geoDots.map((dot, i) => (
              <div
                key={i}
                className="geo-dot"
                style={{
                  left: `${dot.x}%`,
                  top: `${dot.y}%`,
                  width: dot.size === 'lg' ? '10px' : dot.size === 'md' ? '7px' : '5px',
                  height: dot.size === 'lg' ? '10px' : dot.size === 'md' ? '7px' : '5px',
                  animationDelay: `${dot.delay}s`,
                  animationDuration: `${1.8 + dot.delay * 0.3}s`,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LiveStatsHero;