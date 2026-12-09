import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowUpRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import registry from '../data/registry.json';

export default function HubHome() {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hub-hero-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
      });

      gsap.from('.hub-card', {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        delay: 0.25,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Scroll card into view smoothly when selected via controls or keyboard
  const focusCard = (index) => {
    const clamped = (index + registry.length) % registry.length;
    setActiveIndex(clamped);
    const target = cardRefs.current[clamped];
    if (target && trackRef.current) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center',
      });
    }
  };

  // Keyboard Left/Right navigation across menu concepts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        focusCard(activeIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        focusCard(activeIndex - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex]);

  const activeAccent = registry[activeIndex]?.accentColor || '#D4AF37';

  return (
    <div ref={containerRef} className="min-h-screen bg-obsidian text-ivory">
      {/* Dynamic Ambient Top Glow tied to Active Concept */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 h-96 opacity-35 transition-all duration-700"
        style={{
          background: `radial-gradient(ellipse 65% 50% at 50% 0%, ${activeAccent}33, transparent)`,
        }}
      />

      {/* Top Agency Bar */}
      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between border-b border-white/10 px-6 py-6">
        <div className="flex items-center gap-3">
          <span
            className="inline-block h-2 w-2 rounded-full transition-colors duration-500"
            style={{ backgroundColor: activeAccent }}
          />
          <span className="font-serif text-lg tracking-[0.22em] text-ivory uppercase">
            Atelier Carte
          </span>
        </div>
        <span className="text-xs tracking-[0.2em] text-ivory/50 uppercase">
          Hospitality Digital Lookbook
        </span>
      </header>

      {/* Minimalist Hero Header */}
      <main className="relative z-10 mx-auto max-w-6xl px-6 pt-14 pb-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <div className="hub-hero-reveal mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-charcoal/80 px-3.5 py-1.5 text-xs tracking-widest text-ivory/80 uppercase">
              <Sparkles className="h-3.5 w-3.5" style={{ color: activeAccent }} />
              <span>Curated Interactive Menu Systems</span>
            </div>

            <h1 className="hub-hero-reveal font-serif text-4xl leading-tight font-semibold tracking-tight text-ivory sm:text-6xl">
              Menus crafted to be{' '}
              <span
                className="italic font-normal transition-colors duration-500"
                style={{ color: activeAccent }}
              >
                felt, explored,
              </span>{' '}
              and remembered.
            </h1>

            <p className="hub-hero-reveal mt-5 max-w-2xl text-base leading-relaxed text-ivory/70 sm:text-lg">
              A bespoke collection of tactile, interactive digital menus engineered for fine
              dining rooms, artisan cafes, and modern culinary concepts. Hover or select a style to
              experience it live.
            </p>
          </div>

          {/* Horizontal Carousel Controls */}
          {registry.length > 1 && (
            <div className="hub-hero-reveal flex items-center gap-3 self-start md:self-end">
              <span className="mr-1 font-mono text-xs tracking-widest text-ivory/50">
                0{activeIndex + 1} / 0{registry.length}
              </span>
              <button
                type="button"
                onClick={() => focusCard(activeIndex - 1)}
                aria-label="Previous Menu Concept"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-charcoal/90 text-ivory transition hover:border-white/40 hover:bg-white/10"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => focusCard(activeIndex + 1)}
                aria-label="Next Menu Concept"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-charcoal/90 text-ivory transition hover:border-white/40 hover:bg-white/10"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* Horizontal Scrollable & Focus-Aware Registry Track */}
        <section
          ref={trackRef}
          className="mt-12 flex snap-x snap-mandatory gap-7 overflow-x-auto pt-3 pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {registry.map((menu, idx) => {
            const isActive = idx === activeIndex;
            const accent = menu.accentColor || '#D4AF37';

            return (
              <Link
                key={menu.id}
                ref={(el) => (cardRefs.current[idx] = el)}
                to={menu.route}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                style={{
                  borderColor: isActive ? `${accent}88` : 'rgba(255,255,255,0.1)',
                  boxShadow: isActive ? `0 20px 45px -15px ${accent}30` : 'none',
                }}
                className={`hub-card group relative flex w-full shrink-0 snap-center flex-col justify-between overflow-hidden rounded-2xl border bg-charcoal/90 p-7 transition-all duration-500 md:w-[calc(50%-0.875rem)] ${
                  isActive ? '-translate-y-1.5 opacity-100' : 'opacity-80 hover:opacity-100'
                }`}
              >
                {/* Atmospheric Visual Header */}
                <div
                  className={`relative mb-7 flex h-56 w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br ${menu.previewGradient} p-6`}
                >
                  {/* Dynamic Accent Frame Inside Card Preview */}
                  <div
                    style={{
                      borderColor: isActive ? `${accent}70` : 'rgba(255,255,255,0.18)',
                    }}
                    className="flex h-full w-full flex-col items-center justify-center rounded-lg border px-4 text-center transition-all duration-500 group-hover:scale-[1.03]"
                  >
                    <span
                      style={{ color: isActive ? accent : 'rgba(255,255,255,0.65)' }}
                      className="text-[10px] tracking-[0.3em] uppercase transition-colors duration-300"
                    >
                      Concept 0{idx + 1}
                    </span>
                    <h3 className="mt-2 font-serif text-2xl tracking-wide text-ivory">
                      {menu.title}
                    </h3>
                    <div
                      style={{ backgroundColor: isActive ? accent : 'rgba(255,255,255,0.3)' }}
                      className="mt-3 h-px w-12 transition-all duration-300 group-hover:w-20"
                    />
                  </div>
                </div>

                {/* Card Body */}
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p
                        style={{ color: isActive ? accent : 'rgba(255,255,255,0.6)' }}
                        className="text-xs font-medium tracking-[0.18em] uppercase transition-colors duration-300"
                      >
                        {menu.subtitle}
                      </p>
                      <h2 className="mt-1.5 font-serif text-2xl font-semibold text-ivory transition-colors">
                        {menu.title}
                      </h2>
                    </div>

                    <span
                      style={
                        isActive
                          ? {
                              backgroundColor: accent,
                              borderColor: accent,
                              color: '#0B0B0C',
                            }
                          : undefined
                      }
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-obsidian text-ivory transition-all duration-300"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <p className="mt-3.5 text-sm leading-relaxed text-ivory/65">
                    {menu.description}
                  </p>

                  {/* Interactive Feature Badges */}
                  <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                                    {/* Interactive Feature Badges */}
                  <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                    {menu.badges.map((badge) => (
                      <span
                        key={badge}
                        style={{
                          borderColor: isActive ? `${accent}45` : 'rgba(255,255,255,0.12)',
                        }}
                        className="rounded-full border bg-obsidian/75 px-3 py-1 text-xs font-medium text-ivory/85 transition-colors duration-300"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </section>

        {/* Dot Indicators */}
        {registry.length > 1 && (
          <div className="mt-4 flex items-center justify-center gap-2">
            {registry.map((menu, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={menu.id}
                  type="button"
                  onClick={() => focusCard(idx)}
                  aria-label={`Focus ${menu.title}`}
                  style={{
                    backgroundColor: isActive
                      ? menu.accentColor || '#D4AF37'
                      : 'rgba(255,255,255,0.2)',
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isActive ? 'w-8' : 'w-2 hover:bg-white/40'
                  }`}
                />
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
