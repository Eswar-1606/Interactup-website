import React, { useState, useEffect } from 'react';
import { ArrowRight, Check, Copy, Building2, Sparkles } from 'lucide-react';
import { IMPACT_KPIS, DEVELOPMENT_PILLARS, BRAND_SWATCHES } from '../data/ecosystemData';
import { LogoMark } from '../components/LogoMark';

interface ImpactBrandPageProps {
  onOpenJoinCircle: (defaultInterest?: string) => void;
}

const AnimatedNumber: React.FC<{ target: number; suffix: string }> = ({ target, suffix }) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setValue(target);
      return;
    }

    const duration = 900;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [target]);

  return (
    <span className="tabular-nums">
      {value.toLocaleString()}
      {suffix}
    </span>
  );
};

export const ImpactBrandPage: React.FC<ImpactBrandPageProps> = ({ onOpenJoinCircle }) => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopyHex = (hex: string) => {
    try {
      navigator.clipboard?.writeText(hex);
    } catch {
      // ignore
    }
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1500);
  };

  return (
    <main id="top">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 pt-14 pb-12">
        <div className="max-w-4xl flex flex-col gap-5">
          <span className="font-label text-label-sm uppercase text-electric-purple">
            Impact &amp; Brand
          </span>
          <h1 className="font-display text-display-hero text-on-canvas text-balance">
            Built for development. Designed for joy.
          </h1>
          <p className="font-body text-body-lg text-muted-gray text-pretty max-w-2xl">
            InteractUp unites 6,000+ ambitious young voices across 45+ campuses—completely free and zero-equity—around speaking confidence, real execution, and genuine community warmth.
          </p>
        </div>
      </section>

      {/* Animated KPI Grid */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {IMPACT_KPIS.map((kpi) => (
            <div
              key={kpi.id}
              className="rounded-2xl bg-[#0B0B0E] border border-white/10 p-7 flex flex-col gap-2"
            >
              <p className="font-display text-5xl font-bold text-white tracking-tight">
                <AnimatedNumber target={kpi.target} suffix={kpi.suffix} />
              </p>
              <p className="font-title text-title-md text-electric-purple-hover">
                {kpi.label}
              </p>
              <p className="font-body text-body-md text-muted-gray mt-1">
                {kpi.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Development & Happiness 3-Pillar Promise */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 py-20">
        <div className="max-w-2xl mb-12">
          <span className="font-label text-label-sm uppercase text-warm-solar-orange">
            Core Philosophy
          </span>
          <h2 className="font-headline text-headline-lg text-white mt-2">
            Development &amp; Happiness
          </h2>
          <p className="font-body text-body-lg text-muted-gray mt-2">
            Skill growth shouldn&apos;t feel lonely or transactional. Every InteractUp circle balances real outcomes with supportive friendship.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {DEVELOPMENT_PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              className="rounded-2xl bg-[#0B0B0E] border border-white/10 p-7 flex flex-col gap-5 h-full"
            >
              <div>
                <span className="font-label text-label-sm uppercase text-electric-purple">
                  {pillar.title}
                </span>
                <h3 className="font-headline text-headline-md text-white mt-2">
                  {pillar.headline}
                </h3>
                <p className="font-body text-body-md text-muted-gray mt-3 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
              <ul className="mt-auto pt-4 border-t border-white/10 flex flex-col gap-2 font-body text-body-md text-white/85">
                {pillar.outcomes.map((out) => (
                  <li key={out}>— {out}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Institutional & Brand Partnerships */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 py-16 border-t border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <div className="rounded-[24px] bg-[#0B0B0E] border border-white/10 p-8 flex flex-col gap-4">
            <Building2 className="w-6 h-6 text-electric-purple" aria-hidden="true" />
            <h2 className="font-headline text-headline-md text-white">
              For Colleges &amp; Universities
            </h2>
            <p className="font-body text-body-md text-muted-gray leading-relaxed">
              Launch a turnkey, zero-cost student chapter bringing weekly Speak Booth rooms, national debate opens, and career-readiness sessions directly to your campus calendar.
            </p>
          </div>

          <div className="rounded-[24px] bg-[#0B0B0E] border border-white/10 p-8 flex flex-col gap-4">
            <Sparkles className="w-6 h-6 text-warm-solar-orange" aria-hidden="true" />
            <h2 className="font-headline text-headline-md text-white">
              For Companies &amp; Brands
            </h2>
            <p className="font-body text-body-md text-muted-gray leading-relaxed">
              Sponsor live youth competitions, run honest campus product audits with Gen-Z testers, or host mentorship hours with high-agency emerging leaders across 45+ institutions.
            </p>
          </div>
        </div>
      </section>

      {/* Brand Identity Kit Preview */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 py-16 border-t border-white/10">
        <div className="mb-10">
          <h2 className="font-headline text-headline-lg text-white">Brand Identity Kit</h2>
          <p className="font-body text-body-md text-muted-gray mt-2">
            Logo marks, palette tokens, and typographic guidelines. Click any color swatch to copy its hex value.
          </p>
        </div>

        {/* Logo lockups */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
          <div className="rounded-2xl bg-black border border-white/15 p-10 flex flex-col items-center justify-center gap-4">
            <LogoMark width={64} height={40} className="text-white" />
            <span className="font-display text-2xl font-bold tracking-tight text-white">
              interactup
            </span>
            <span className="font-label text-label-sm uppercase text-muted-gray">
              Primary Dark Surface Lockup
            </span>
          </div>
          <div className="rounded-2xl bg-white border border-white/15 p-10 flex flex-col items-center justify-center gap-4">
            <LogoMark width={64} height={40} className="text-black" />
            <span className="font-display text-2xl font-bold tracking-tight text-black">
              interactup
            </span>
            <span className="font-label text-label-sm uppercase text-black/60">
              High-Contrast Light Surface Lockup
            </span>
          </div>
        </div>

        {/* Color Swatches */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
          {BRAND_SWATCHES.map((swatch) => {
            const isCopied = copiedHex === swatch.hex;
            return (
              <button
                key={swatch.hex}
                type="button"
                onClick={() => handleCopyHex(swatch.hex)}
                className="group rounded-2xl bg-[#0B0B0E] border border-white/10 hover:border-electric-purple/50 p-3 flex flex-col gap-3 text-left transition-colors cursor-pointer"
              >
                <div
                  className="w-full h-16 rounded-xl border border-white/15"
                  style={{ backgroundColor: swatch.hex }}
                />
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-label-md text-white font-medium truncate">
                    {swatch.name}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-gray group-hover:text-electric-purple transition-colors">
                    {isCopied ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" aria-hidden="true" />
                        {swatch.hex}
                      </>
                    )}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Typography Preview */}
        <div className="rounded-[24px] bg-[#0B0B0E] border border-white/10 p-8 flex flex-col gap-6">
          <span className="font-label text-label-sm uppercase text-muted-gray">
            Typography Scale
          </span>
          <div className="flex flex-col gap-4 border-t border-white/10 pt-5">
            <div>
              <p className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white">
                Plus Jakarta Sans — Display &amp; Headlines
              </p>
              <p className="font-label text-label-sm text-muted-gray mt-1">
                Weight 700–800 · Tracking -0.03em
              </p>
            </div>
            <div>
              <p className="font-body text-lg text-white/85">
                Body Prose — Designed for crisp readability across editorial landing sections, live challenge briefs, and knowledge library reads.
              </p>
              <p className="font-label text-label-sm text-muted-gray mt-1">
                Weight 400–500 · Line-height 1.55
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Partner With Us CTA */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 py-16">
        <div className="rounded-[28px] bg-[#0B0B0E] border border-white/15 p-8 md:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="font-headline text-headline-lg text-white">
              Ready to partner with InteractUp?
            </h2>
            <p className="font-body text-body-lg text-muted-gray mt-2">
              Collaborate on live student competitions, campus workshops, or brand showcases.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenJoinCircle('Brand & Institutional Partnership')}
            className="inline-flex items-center justify-center gap-2 bg-warm-solar-orange hover:bg-warm-solar-orange-hover text-black font-label text-label-md font-semibold px-8 py-4 rounded-full transition-colors shrink-0 cursor-pointer whitespace-nowrap"
          >
            <span>Partner With Us</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </main>
  );
};
