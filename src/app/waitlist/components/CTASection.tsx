'use client';

import React, { useState, useRef, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

type Step = 'form' | 'success';

interface FormState {
  email: string;
  referralCode: string;
  showReferral: boolean;
}

const CTASection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState<Step>('form');
  const [form, setForm] = useState<FormState>({
    email: '',
    referralCode: '',
    showReferral: false,
  });
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [userPosition] = useState(() => Math.floor(Math.random() * 400) + 600);
  const [shareLink] = useState(() =>
    `momentum.app/ref/${Math.random().toString(36).substring(2, 9).toUpperCase()}`
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.email) return;
    setLoading(true);
    // Mock submit — backend connection point
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setStep('success');
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(`https://${shareLink}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="cta" ref={sectionRef} className="py-16 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-6">

          {/* Left: CTA card */}
          <div
            className={`md:col-span-7 bento-card p-8 md:p-12 scroll-reveal ${visible ? 'revealed' : ''}`}
            style={{ transitionDelay: '0ms' }}
          >
            {step === 'form' ? (
              <>
                <div className="flex items-center gap-2 mb-6">
                  <span className="w-2 h-2 rounded-full bg-purple animate-dot-pulse" />
                  <span className="font-mono text-purple text-xs uppercase tracking-widest">
                    Pioneer access open
                  </span>
                </div>

                <h2
                  className="font-bold tracking-tighter text-white-brand mb-3"
                  style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
                >
                  Claim my spot.
                  <br />
                  <span style={{ color: '#8b5cf6' }}>Before it&apos;s gone.</span>
                </h2>
                <p className="text-white/40 text-base mb-8 leading-relaxed max-w-lg">
                  Join 28,473 innovators and builders who are already positioned. Every moment you wait, someone else claims their place.
                </p>

                <form onSubmit={handleSubmit} className="space-y-3">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm(f => ({ ...f, email: e.target.value }))}
                      onFocus={() => setForm(f => ({ ...f, showReferral: true }))}
                      placeholder="your@email.com"
                      className="input-field flex-1"
                      required
                      suppressHydrationWarning
                    />
                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-primary whitespace-nowrap flex items-center gap-2"
                    >
                      {loading ? (
                        <>
                          <span className="w-4 h-4 border-2 border-bg-primary/30 border-t-bg-primary rounded-full animate-spin" />
                          Locking...
                        </>
                      ) : (
                        <>
                          Lock My Spot
                          <Icon name="ArrowRightIcon" size={16} variant="outline" />
                        </>
                      )}
                    </button>
                  </div>

                  {/* Referral code — expands on focus */}
                  <div
                    className="overflow-hidden transition-all duration-500"
                    style={{ maxHeight: form.showReferral ? '80px' : '0px', opacity: form.showReferral ? 1 : 0 }}
                  >
                    <input
                      type="text"
                      value={form.referralCode}
                      onChange={(e) => setForm(f => ({ ...f, referralCode: e.target.value }))}
                      placeholder="Referral code (optional — skip the line)"
                      className="input-field"
                      suppressHydrationWarning
                    />
                  </div>
                </form>

                <p className="text-white/25 text-xs font-mono mt-4">
                  No spam. No payment required. Just your position.
                </p>
              </>
            ) : (
              /* Success state */
              <div className="animate-fade-slide-up">
                <div className="position-badge mb-8 text-center">
                  <p className="font-mono text-purple/60 text-xs uppercase tracking-widest mb-2">
                    Your position
                  </p>
                  <p className="stat-number" style={{ fontSize: 'clamp(4rem, 8vw, 7rem)' }}>
                    {mounted ? `#${userPosition}` : '#—'}
                  </p>
                  <p className="text-white/40 font-mono text-sm mt-1">
                    of {mounted ? '28,474' : '—'} on the list
                  </p>
                </div>

                <div className="mb-8">
                  <p className="text-white-brand font-bold text-lg mb-2">
                    Share to climb higher.
                  </p>
                  <p className="text-white/40 text-sm mb-4">
                    Each referral boosts your rank. 3 referrals = Pioneer tier. 10 = first-day access.
                  </p>

                  <div className="flex gap-2">
                    <div className="input-field flex-1 font-mono text-purple text-sm truncate py-3" suppressHydrationWarning>
                      {mounted ? shareLink : 'Generating link...'}
                    </div>
                    <button
                      onClick={handleCopy}
                      className="btn-primary px-4 py-3 flex items-center gap-2 whitespace-nowrap"
                    >
                      {copied ? (
                        <>
                          <Icon name="CheckIcon" size={16} variant="outline" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Icon name="LinkIcon" size={16} variant="outline" />
                          Copy Link
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 pt-6 border-t border-white/[0.06]">
                  {[
                    { label: 'Referrals needed', value: '3', sub: 'for Pioneer tier' },
                    { label: 'Positions gained', value: '+0', sub: 'share to climb' },
                    { label: 'Your tier', value: 'Priority', sub: 'current status' },
                  ].map((m) => (
                    <div key={m.label} className="text-center">
                      <p className="stat-number text-2xl mb-0.5">{m.value}</p>
                      <p className="text-white/30 font-mono text-[10px]">{m.sub}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: How referrals work */}
          <div
            className={`md:col-span-5 flex flex-col gap-4 scroll-reveal ${visible ? 'revealed' : ''}`}
            style={{ transitionDelay: '120ms' }}
          >
            <div className="bento-card p-7 flex-1">
              <span className="tag tag-white mb-5 inline-block">Referral System</span>
              <h3 className="text-white-brand font-bold text-xl mb-6">
                Share to climb higher.
              </h3>

              <div className="space-y-5">
                {[
                  {
                    refs: 1,
                    reward: 'Move up 75 spots',
                    icon: 'ArrowUpIcon',
                  },
                  {
                    refs: 3,
                    reward: 'Unlock Pioneer tier',
                    icon: 'StarIcon',
                    highlight: true,
                  },
                  {
                    refs: 10,
                    reward: 'Day-one product access',
                    icon: 'BoltIcon',
                    highlight: true,
                  },
                ].map((r) => (
                  <div
                    key={r.refs}
                    className={`flex items-center gap-4 p-4 rounded-xl transition-all ${
                      r.highlight
                        ? 'bg-purple/10 border border-purple/20'
                        : 'bg-white/[0.03] border border-white/[0.05]'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        r.highlight ? 'bg-purple/20' : 'bg-white/[0.05]'
                      }`}
                    >
                      <span className={`font-mono font-bold text-sm ${r.highlight ? 'text-purple' : 'text-white/40'}`}>
                        {r.refs}×
                      </span>
                    </div>
                    <div>
                      <p className={`font-semibold text-sm ${r.highlight ? 'text-white-brand' : 'text-white/60'}`}>
                        {r.reward}
                      </p>
                      <p className="font-mono text-white/25 text-xs">
                        {r.refs} referral{r.refs > 1 ? 's' : ''}
                      </p>
                    </div>
                    {r.highlight && (
                      <Icon name="ArrowRightIcon" size={14} variant="outline" className="ml-auto text-purple/60" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Urgency card */}
            <div className="bento-card p-6 animate-border-glow">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-dot-pulse" style={{ background: '#f59e0b' }} />
                <span className="font-mono text-amber-500/80 text-xs uppercase tracking-widest">
                  Pioneer tier closing
                </span>
              </div>
              <p className="stat-number text-3xl mb-1" style={{ color: '#f8fafc' }}>
                373 spots
              </p>
              <p className="text-white/40 font-mono text-xs">until Pioneer tier closes permanently</p>
              <div className="mt-4 progress-track">
                <div
                  className="progress-fill"
                  style={{
                    width: '85%',
                    background: 'linear-gradient(90deg, #f59e0b, #d97706)',
                    transition: 'width 2s cubic-bezier(0.16,1,0.3,1) 0.5s',
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;