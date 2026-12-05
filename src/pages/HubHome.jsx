import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import registry from '../data/registry.json';

export default function HubHome() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hub-hero-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out'
      });

      gsap.from('.hub-card', {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        delay: 0.25,
        ease: 'power3.out'
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen bg-obsidian text-ivory">
      {/* Subtle Ambient Top Glow */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 h-96 opacity-35"
        style={{
          background:
            'radial-gradient(ellipse 65% 50% at 50% 0%, rgba(212,175,55,0.18), transparent)'
        }}
      />

      {/* Top Agency Bar */}
      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between border-b gold-hairline px-6 py-6">
        <div className="flex items-center gap-3">
          <span className="inline-block h-2 w-2 rounded-full bg-champagne" />
          <span className="font-serif text-lg tracking-[0.22em] text-ivory uppercase">
            Atelier Carte
          </span>
        </div>
        <span className="text-xs tracking-[0.2em] text-ivory/50 uppercase">
          Hospitality Digital Lookbook
        </span>
      </header>

      {/* Minimalist Hero Header */}
      <main className="relative z-10 mx-auto max-w-6xl px-6 pt-16 pb-28">
        <div className="max-w-3xl">
          <div className="hub-hero-reveal mb-5 inline-flex items-center gap-2 rounded-full border border-champagne/30 bg-charcoal/80 px-3.5 py-1.5 text-xs tracking-widest text-champagne uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Curated Interactive Menu Systems</span>
          </div>

          <h1 className="hub-hero-reveal font-serif text-4xl leading-tight font-semibold tracking-tight text-ivory sm:text-6xl">
            Menus crafted to be{' '}
            <span className="italic text-champagne font-normal">felt, explored,</span> and
            remembered.
          </h1>

          <p className="hub-hero-reveal mt-6 max-w-2xl text-base leading-relaxed text-ivory/70 sm:text-lg">
            A bespoke collection of tactile, high-converting digital menus engineered for fine
            dining rooms, cocktail lounges, and modern culinary concepts. Select a concept below to
            experience it live.
          </p>
        </div>

        {/* Registry-Driven Lookbook Grid */}
        <section className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
          {registry.map((menu, idx) => (
            <Link
              key={menu.id}
              to={menu.route}
              className="hub-card group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-charcoal/90 p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-champagne/50 gold-glow"
            >
              {/* Atmospheric Visual Header */}
              <div
                className={`relative mb-7 flex h-56 w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br ${menu.previewGradient} p-6`}
              >
                {/* Decorative Gold Frame Inside Card Preview */}
                <div className="flex h-full w-full flex-col items-center justify-center rounded-lg border border-champagne/35 px-4 text-center transition-transform duration-500 group-hover:scale-[1.03]">
                  <span className="text-[10px] tracking-[0.3em] text-champagne/80 uppercase">
                    Concept 0{idx + 1}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl tracking-wide text-ivory">
                    {menu.title}
                  </h3>
                  <div className="mt-3 h-px w-12 bg-champagne/60" />
                </div>
              </div>

              {/* Card Body */}
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium tracking-[0.18em] text-champagne uppercase">
                      {menu.subtitle}
                    </p>
                    <h2 className="mt-1.5 font-serif text-2xl font-semibold text-ivory transition-colors group-hover:text-champagne">
                      {menu.title}
                    </h2>
                  </div>

                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-obsidian text-ivory transition-all duration-300 group-hover:border-champagne group-hover:bg-champagne group-hover:text-obsidian">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                <p className="mt-3.5 text-sm leading-relaxed text-ivory/65">{menu.description}</p>

                {/* Interactive Feature Badges */}
                <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                  {menu.badges.map((badge) => (
                    <span
                      key={badge}
                      className="rounded-full border border-champagne/25 bg-obsidian/75 px-3 py-1 text-xs font-medium text-ivory/85"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </section>
      </main>
    </div>
  );
}
