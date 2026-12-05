import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { BookOpen, ChevronLeft, ChevronRight, Eye, Sparkles } from 'lucide-react';
import BackToHubButton from '../../components/BackToHubButton.jsx';
import menuData from '../../data/leather-book.json';
import DishModal from './DishModal.jsx';
import './leather-book.css';

const INLINE_CREST_FALLBACK =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://w3.org" viewBox="0 0 120 120" fill="none">
      <circle cx="60" cy="60" r="54" stroke="#D4AF37" stroke-width="1.5" stroke-dasharray="3 3"/>
      <circle cx="60" cy="60" r="47" stroke="#D4AF37" stroke-width="1"/>
      <path d="M60 22 L66 44 L88 44 L70 57 L76 79 L60 66 L44 79 L50 57 L32 44 L54 44 Z" stroke="#D4AF37" stroke-width="1.4" fill="none"/>
      <text x="60" y="96" text-anchor="middle" fill="#D4AF37" font-family="Georgia, serif" font-size="9" letter-spacing="3">EST. 2024</text>
    </svg>`
  );

function MenuPageSheet({ page, restaurantName, side, onSelectDish }) {
  if (!page) {
    return (
      <div className="flex h-full flex-col items-center justify-center text-center opacity-40">
        <span className="font-serif text-sm italic text-[#1E1B18]">~ Fin ~</span>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="border-b border-[#1E1B18]/15 pb-2.5">
          <span className="text-[9px] font-semibold tracking-[0.26em] text-[#8C6D23] uppercase">
            {restaurantName} • {side === 'left' ? 'Left Folio' : 'Right Folio'}
          </span>
          <h2 className="mt-0.5 font-serif text-xl font-bold text-[#1A1715] lg:text-2xl">
            {page.sectionTitle}
          </h2>
          {page.sectionNote && (
            <p className="mt-1 font-serif text-[11px] italic text-[#1E1B18]/65">
              {page.sectionNote}
            </p>
          )}
        </div>

        <div className="mt-3.5 divide-y divide-[#1E1B18]/10">
          {page.items.map((item) => {
            const mediaUrl = item.media || item.image;
            const hasMedia = Boolean(mediaUrl);

            return (
              <div key={item.id} className="py-2.5 first:pt-0 last:pb-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="pr-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <h3 className="font-serif text-sm font-bold text-[#1A1715] lg:text-base">
                        {item.name}
                      </h3>
                      {item.dietary && (
                        <span className="rounded bg-[#1E1B18]/[0.06] px-1.5 py-0.5 text-[9px] font-semibold tracking-wider text-[#6E561C] uppercase">
                          {item.dietary}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    {hasMedia && item.isFeatured && (
                      <button
                        onClick={() => onSelectDish(item)}
                        className="inline-flex items-center gap-1 rounded-full bg-[#1C1917] px-2.5 py-0.5 text-[10px] font-medium text-[#E5C158] shadow-sm transition hover:scale-105 hover:bg-black"
                      >
                        <Sparkles className="h-2.5 w-2.5" />
                        <span>Interactive</span>
                      </button>
                    )}

                    {hasMedia && !item.isFeatured && (
                      <button
                        onClick={() => onSelectDish(item)}
                        className="inline-flex items-center gap-1 rounded-full border border-[#1E1B18]/25 px-2 py-0.5 text-[10px] font-medium text-[#1E1B18]/80 transition hover:border-[#1E1B18] hover:text-[#1E1B18]"
                      >
                        <Eye className="h-2.5 w-2.5" />
                        <span>View</span>
                      </button>
                    )}

                    <span className="font-serif text-sm font-bold text-[#1A1715] lg:text-base">
                      {item.price}
                    </span>
                  </div>
                </div>

                <p className="mt-1 line-clamp-2 text-xs leading-snug text-[#1E1B18]/75">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="pt-2 text-center font-serif text-[11px] italic text-[#1E1B18]/50">
        — {page.pageNumber} —
      </div>
    </div>
  );
}

export default function LeatherBookMenu() {
  const { config, pages } = menuData;
  const { bookTheme } = config;

  // Spread index: 0 = pages, 1 = pages, etc.
  const [isOpen, setIsOpen] = useState(false);
  const [spreadIndex, setSpreadIndex] = useState(0);
  const [isTurning, setIsTurning] = useState(false);
  const [flipPages, setFlipPages] = useState({ front: null, back: null });
  const [selectedDish, setSelectedDish] = useState(null);

  const resolvedLogo = config.logoUrl
    ? config.logoUrl.startsWith('http') || config.logoUrl.startsWith('data:')
      ? config.logoUrl
      : `${import.meta.env.BASE_URL}${config.logoUrl.replace(/^\/+/, '')}`
    : INLINE_CREST_FALLBACK;

  const [logoSrc, setLogoSrc] = useState(resolvedLogo);

  const bookWrapperRef = useRef(null);
  const flipSheetRef = useRef(null);

  const totalSpreads = Math.ceil(pages.length / 2);
  const leftPage = pages[spreadIndex * 2] || null;
  const rightPage = pages[spreadIndex * 2 + 1] || null;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        bookWrapperRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, ease: 'power3.out' }
      );
    });
    return () => ctx.revert();
  }, []);

  const handleOpenBook = () => {
    gsap.to(bookWrapperRef.current, {
      rotateY: -10,
      scale: 0.98,
      duration: 0.25,
      ease: 'power2.in',
      onComplete: () => {
        setIsOpen(true);
        gsap.fromTo(
          bookWrapperRef.current,
          { rotateY: 14, opacity: 0.7, scale: 0.97 },
          { rotateY: 0, opacity: 1, scale: 1, duration: 0.65, ease: 'power3.out' }
        );
      }
    });
  };

  const turnSpread = (nextSpread) => {
    if (isTurning || nextSpread < 0 || nextSpread >= totalSpreads) return;
    setIsTurning(true);

    const goingForward = nextSpread > spreadIndex;
    const sheet = flipSheetRef.current;

    if (goingForward) {
      // Front of flipping sheet = current right page; Back of flipping sheet = next left page
      const currentRight = pages[spreadIndex * 2 + 1] || null;
      const nextLeft = pages[nextSpread * 2] || null;
      setFlipPages({ front: currentRight, back: nextLeft });

      // Immediately render the next right page underneath the lifting right sheet
      setSpreadIndex(nextSpread);

      requestAnimationFrame(() => {
        gsap.fromTo(
          sheet,
          { display: 'block', rotateY: 0 },
          {
            rotateY: -180,
            duration: 0.85,
            ease: 'power2.inOut',
            onComplete: () => {
              gsap.set(sheet, { display: 'none', rotateY: 0 });
              setIsTurning(false);
            }
          }
        );
      });
    } else {
      // Going backward: sheet starts folded on the left (-180deg) and flips back to the right (0deg)
      const prevRight = pages[nextSpread * 2 + 1] || null;
      const currentLeft = pages[spreadIndex * 2] || null;
      setFlipPages({ front: prevRight, back: currentLeft });

      // Immediately reveal previous left page underneath
      setSpreadIndex(nextSpread);

      requestAnimationFrame(() => {
        gsap.fromTo(
          sheet,
          { display: 'block', rotateY: -180 },
          {
            rotateY: 0,
            duration: 0.85,
            ease: 'power2.inOut',
            onComplete: () => {
              gsap.set(sheet, { display: 'none' });
              setIsTurning(false);
            }
          }
        );
      });
    }
  };

  return (
    <div className="relative flex h-screen w-screen flex-col items-center justify-center overflow-hidden bg-[#09090B] px-4 py-4 text-ivory">
      <BackToHubButton />

      {/* Ambient Spotlight */}
      <div
        className="pointer-events-none fixed inset-0 opacity-30"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(212,175,55,0.16), transparent 65%)'
        }}
      />

      <div
        ref={bookWrapperRef}
        className="leather-scene relative z-10 flex h-full max-h-[88vh] w-full max-w-6xl items-center justify-center"
      >
        {!isOpen ? (
          /* ================= CLOSED EMBOSSED LEATHER COVER ================= */
          <div
            onClick={handleOpenBook}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && handleOpenBook()}
            style={{
              background: `linear-gradient(145deg, ${bookTheme.leatherColor} 0%, ${bookTheme.leatherSecondary} 100%)`
            }}
            className="leather-cover-texture group relative mx-auto flex h-full max-h-[600px] w-full max-w-md cursor-pointer flex-col justify-between rounded-r-2xl rounded-l-md border border-white/15 p-5 shadow-[0_30px_70px_rgba(0,0,0,0.85)] transition-transform duration-500 hover:-translate-y-1"
          >
            <div className="pointer-events-none absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-black/55 via-white/5 to-black/35" />

            <div
              className="leather-stitching flex flex-1 flex-col items-center justify-between rounded-xl px-6 py-8 text-center"
              style={{ borderColor: `${bookTheme.foilAccentColor}66` }}
            >
                            <span
                className="text-[10px] tracking-[0.35em] uppercase"
                style={{ color: bookTheme.foilAccentColor }}
              >
                Tasting & À La Carte
              </span>

              <div className="flex flex-col items-center">
                <img
                  src={logoSrc}
                  onError={() => setLogoSrc(INLINE_CREST_FALLBACK)}
                  alt={`${config.restaurantName} Crest`}
                  className="mb-4 h-24 w-24 object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)] transition-transform duration-500 group-hover:scale-105"
                />
                <h1
                  className="font-serif text-3xl font-bold tracking-[0.2em] uppercase sm:text-4xl"
                  style={{ color: bookTheme.foilAccentColor }}
                >
                  {config.restaurantName}
                </h1>
                <div
                  className="my-3.5 h-px w-16 opacity-60"
                  style={{ backgroundColor: bookTheme.foilAccentColor }}
                />
                <p className="max-w-xs font-serif text-sm italic text-ivory/75">
                  {config.tagline}
                </p>
              </div>

              <div
                className="inline-flex items-center gap-2 rounded-full border px-5 py-2 text-xs font-medium tracking-[0.2em] uppercase transition-all duration-300 group-hover:bg-white/10"
                style={{
                  borderColor: `${bookTheme.foilAccentColor}80`,
                  color: bookTheme.foilAccentColor
                }}
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>Open Menu Book</span>
              </div>
            </div>
          </div>
        ) : (
          /* ================= OPEN TWO-PAGE HARDCOVER SPREAD ================= */
          <div className="flex h-full w-full flex-col justify-between">
            {/* Top Slim Book Controls */}
            <div className="mb-2.5 flex items-center justify-end gap-3 px-1">
              <span className="font-serif text-xs italic text-ivory/60">
                Spread {spreadIndex + 1} of {totalSpreads}
              </span>
              <button
                onClick={() => setIsOpen(false)}
                className="rounded-full border border-champagne/35 bg-obsidian/80 px-3.5 py-1 text-xs font-medium text-champagne transition hover:border-champagne hover:bg-champagne hover:text-obsidian"
              >
                Close Cover
              </button>
            </div>

            {/* Leather Cover Backing + Two-Page Parchment Spread */}
            <div
              style={{ backgroundColor: bookTheme.leatherColor }}
              className="leather-cover-texture relative flex-1 rounded-2xl border border-white/15 p-2.5 shadow-[0_30px_80px_rgba(0,0,0,0.9)] sm:p-3.5"
            >
              <div className="relative grid h-full w-full grid-cols-1 overflow-hidden rounded-xl md:grid-cols-2">
                {/* LEFT FOLIO PAGE */}
                <div
                  style={{ backgroundColor: bookTheme.paperColor }}
                  className="parchment-left h-full overflow-y-auto px-6 py-6 text-[#1E1B18] md:border-r md:border-[#1E1B18]/20 lg:px-10 lg:py-7"
                >
                  <MenuPageSheet
                    page={leftPage}
                    restaurantName={config.restaurantName}
                    side="left"
                    onSelectDish={setSelectedDish}
                  />
                </div>

                {/* RIGHT FOLIO PAGE */}
                <div
                  style={{ backgroundColor: bookTheme.paperColor }}
                  className="parchment-right hidden h-full overflow-y-auto px-6 py-6 text-[#1E1B18] md:block lg:px-10 lg:py-7"
                >
                  <MenuPageSheet
                    page={rightPage}
                    restaurantName={config.restaurantName}
                    side="right"
                    onSelectDish={setSelectedDish}
                  />
                </div>

                {/* CENTER BOOK SPINE CREASE (Desktop) */}
                <div className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-8 -translate-x-1/2 bg-gradient-to-r from-black/15 via-black/25 to-black/15 md:block" />

                {/* 3D TWO-SIDED TURNING PAGE LEAF (Desktop) */}
                <div
                  ref={flipSheetRef}
                  style={{ display: 'none' }}
                  className="flip-sheet hidden md:block"
                >
                  {/* Front Side of Turning Sheet (Right Page) */}
                  <div
                    style={{ backgroundColor: bookTheme.paperColor }}
                    className="flip-face parchment-right border-l border-[#1E1B18]/20 px-6 py-6 text-[#1E1B18] shadow-2xl lg:px-10 lg:py-7"
                  >
                    <MenuPageSheet
                      page={flipPages.front}
                      restaurantName={config.restaurantName}
                      side="right"
                      onSelectDish={() => {}}
                    />
                  </div>

                  {/* Back Side of Turning Sheet (Next Left Page) */}
                  <div
                    style={{ backgroundColor: bookTheme.paperColor }}
                    className="flip-face flip-face-back parchment-left border-r border-[#1E1B18]/20 px-6 py-6 text-[#1E1B18] shadow-2xl lg:px-10 lg:py-7"
                  >
                    <MenuPageSheet
                      page={flipPages.back}
                      restaurantName={config.restaurantName}
                      side="left"
                      onSelectDish={() => {}}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Page Turn Controls */}
            <div className="mt-3 flex items-center justify-center gap-6">
              <button
                onClick={() => turnSpread(spreadIndex - 1)}
                disabled={spreadIndex === 0 || isTurning}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-charcoal/90 px-4 py-1.5 text-xs font-medium tracking-wider text-ivory uppercase transition hover:border-champagne hover:text-champagne disabled:opacity-30"
              >
                <ChevronLeft className="h-4 w-4 text-champagne" />
                <span>Turn Back</span>
              </button>

              <button
                onClick={() => turnSpread(spreadIndex + 1)}
                disabled={spreadIndex >= totalSpreads - 1 || isTurning}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-charcoal/90 px-4 py-1.5 text-xs font-medium tracking-wider text-ivory uppercase transition hover:border-champagne hover:text-champagne disabled:opacity-30"
              >
                <span>Turn Page</span>
                <ChevronRight className="h-4 w-4 text-champagne" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Universal Media Dish Modal */}
      <DishModal
        dish={selectedDish}
        defaultTransition={config.defaultModalTransition}
        onClose={() => setSelectedDish(null)}
      />
    </div>
  );
}
