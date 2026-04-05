'use client';

import React, { useEffect, useRef, useState } from 'react';
import AppImage from '@/components/ui/AppImage';

interface Testimonial {
  name: string;
  role: string;
  company: string;
  city: string;
  quote: string;
  position: number;
  referrals: number;
  avatar: string;
  tier: 'Founding' | 'Priority';
}

const testimonials: Testimonial[] = [
{
  name: 'Maya Chen',
  role: 'Product Lead',
  company: 'Nexus Labs',
  city: 'San Francisco, CA',
  quote: 'Checked my rank at 2am and immediately messaged our entire team. By noon, I had climbed from #528 to #41.',
  position: 41,
  referrals: 18,
  avatar: "https://images.unsplash.com/photo-1730099212869-d62f5d0ad623",
  tier: 'Pioneer'
},
{
  name: 'David Rodriguez',
  role: 'Growth Director',
  company: 'Flow State',
  city: 'Austin, TX',
  quote: "We spent $120k on marketing agencies last quarter. This platform converted better in 72 hours than that entire campaign.",
  position: 89,
  referrals: 11,
  avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
  tier: 'Pioneer'
},
{
  name: 'Emma Thompson',
  role: 'UX Designer',
  company: 'Freelance',
  city: 'London, UK',
  quote: "The live metrics changed everything. I wasn't planning to join until I saw 627 spots left and realized the urgency.",
  position: 156,
  referrals: 7,
  avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
  tier: 'Priority'
}];


const SocialProof: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-8 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <div
          className={`scroll-reveal mb-8 ${visible ? 'revealed' : ''}`}>
          
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-white/30 text-xs uppercase tracking-widest">
              From the community
            </span>
            <div className="flex-1 h-px bg-white/[0.06]" />
          </div>
          <h2
            className="font-bold tracking-tighter text-white-brand"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)' }}>
            
            Members already climbing.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-4 stagger-children">
          {testimonials.map((t, i) =>
          <div
            key={t.name}
            className={`bento-card p-6 flex flex-col scroll-reveal ${visible ? 'revealed' : ''}`}
            style={{ transitionDelay: `${i * 100}ms` }}>
            
              {/* Position badge */}
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-purple text-2xl font-bold">
                    #{t.position}
                  </span>
                  <span className="tag tag-purple">{t.tier}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="font-mono text-white/30 text-xs">{t.referrals} refs</span>
                  <span className="text-purple text-xs">↑</span>
                </div>
              </div>

              {/* Quote */}
              <p className="text-white/70 text-sm leading-relaxed flex-1 mb-6">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/[0.06]">
                <div className="w-9 h-9 rounded-full overflow-hidden flex-shrink-0">
                  <AppImage
                  src={t.avatar}
                  alt={`${t.name}, ${t.role} at ${t.company}`}
                  width={36}
                  height={36}
                  className="w-full h-full object-cover" />
                
                </div>
                <div>
                  <p className="text-white-brand font-semibold text-sm">{t.name}</p>
                  <p className="text-white/40 font-mono text-xs">{t.role} · {t.city}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Marquee strip */}
        <div className="mt-8 overflow-hidden bento-card py-4">
          <div className="flex gap-12 animate-marquee whitespace-nowrap">
            {[...Array(2)].map((_, i) =>
            <div key={i} className="flex gap-12 flex-shrink-0">
                {[
              '28,473 innovators',
              '47 regions',
              '4.2x avg invites',
              '627 pioneer spots left',
              '$0 ad spend',
              '427 joins last hour',
              'Pioneer tier: 63% full'].
              map((item) =>
              <span key={item} className="font-mono text-purple/50 text-xs uppercase tracking-widest">
                    ◆ {item}
                  </span>
              )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>);

};

export default SocialProof;