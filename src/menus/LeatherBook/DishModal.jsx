import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { X, Sparkles, Utensils, CheckCircle2 } from 'lucide-react';

const isVideoFile = (url = '') => /\.(mp4|webm|ogg)(\?.*)?$/i.test(url);

const FALLBACK_DISH_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://w3.org" width="800" height="500" viewBox="0 0 800 500">
      <rect width="800" height="500" fill="#181512"/>
      <circle cx="400" cy="250" r="140" fill="none" stroke="#D4AF37" stroke-width="2" stroke-dasharray="6 6"/>
      <circle cx="400" cy="250" r="115" fill="#231E19" stroke="#D4AF37" stroke-width="1"/>
      <text x="400" y="245" text-anchor="middle" fill="#D4AF37" font-family="Georgia, serif" font-size="20" letter-spacing="4">CHEF'S SELECTION</text>
      <text x="400" y="275" text-anchor="middle" fill="#F5F2EB" opacity="0.65" font-family="sans-serif" font-size="13">Prepared Fresh to Order</text>
    </svg>`
  );

export default function DishModal({ dish, defaultTransition = 'editorial-unveil', onClose }) {
  const overlayRef = useRef(null);
  const cardRef = useRef(null);
  const mediaWrapperRef = useRef(null);
  const mediaAssetRef = useRef(null);
  const [imgSrc, setImgSrc] = useState('');

  useEffect(() => {
    if (dish) {
      setImgSrc(dish.media || dish.image || FALLBACK_DISH_SVG);
    }
  }, [dish]);

  useEffect(() => {
    if (!dish) return;

    const mode = dish.transitionStyle || defaultTransition;

    const ctx = gsap.context(() => {
      gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power2.out' });

      if (mode === 'platter-levitate') {
        gsap.fromTo(
          cardRef.current,
          { y: 48, opacity: 0, rotateX: 10, scale: 0.94 },
          { y: 0, opacity: 1, rotateX: 0, scale: 1, duration: 0.65, ease: 'power3.out' }
        );
        gsap.fromTo(
          mediaWrapperRef.current,
          { y: 22, scale: 0.92, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.7, delay: 0.12, ease: 'back.out(1.4)' }
        );
      } else if (mode === 'polaroid-drop') {
        gsap.fromTo(
          cardRef.current,
          { y: -35, opacity: 0, rotate: -2.5, scale: 1.03 },
          { y: 0, opacity: 1, rotate: 0, scale: 1, duration: 0.6, ease: 'back.out(1.6)' }
        );
        gsap.fromTo(
          mediaAssetRef.current,
          { scale: 1.12 },
          { scale: 1, duration: 0.85, ease: 'power2.out' }
        );
      } else {
        gsap.fromTo(
          cardRef.current,
          { y: 22, opacity: 0, scale: 0.97 },
          { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: 'power3.out' }
        );
        gsap.fromTo(
          mediaWrapperRef.current,
          { clipPath: 'inset(0% 100% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.75,
            delay: 0.1,
            ease: 'power3.inOut'
          }
        );
        gsap.fromTo(
          mediaAssetRef.current,
          { scale: 1.14 },
          { scale: 1, duration: 1.05, delay: 0.1, ease: 'power2.out' }
        );
      }

      gsap.fromTo(
        '.modal-stagger-item',
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, stagger: 0.07, delay: 0.22, ease: 'power2.out' }
      );
    }, overlayRef);

    return () => ctx.revert();
  }, [dish, defaultTransition]);

  if (!dish) return null;

  const rawMedia = dish.media || dish.image;
  const isVideo = isVideoFile(rawMedia);

  return (
    <div
      ref={overlayRef}
      onClick={onClose}
      style={{ perspective: '1400px' }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
    >
      <div
        ref={cardRef}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-champagne/40 bg-[#121110] p-5 text-ivory shadow-[0_25px_70px_rgba(0,0,0,0.9)] sm:p-7"
      >
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-obsidian/90 text-ivory/80 backdrop-blur transition hover:border-champagne hover:text-champagne"
        >
          <X className="h-4 w-4" />
        </button>

        {rawMedia && (
          <div
            ref={mediaWrapperRef}
            className="relative overflow-hidden rounded-xl border border-champagne/30 bg-obsidian shadow-xl"
          >
            {isVideo ? (
              <video
                ref={mediaAssetRef}
                src={rawMedia}
                autoPlay
                loop
                muted
                playsInline
                className="h-60 w-full object-cover sm:h-72"
              />
            ) : (
              <img
                ref={mediaAssetRef}
                src={imgSrc || rawMedia}
                onError={() => setImgSrc(FALLBACK_DISH_SVG)}
                alt={dish.name}
                className="h-60 w-full object-cover sm:h-72"
              />
            )}

            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="absolute bottom-3 left-4 flex items-center gap-2">
              {dish.dietary && (
                <span className="rounded-full border border-champagne/40 bg-obsidian/85 px-3 py-1 text-[10px] font-semibold tracking-widest text-champagne uppercase backdrop-blur-sm">
                  {dish.dietary}
                </span>
              )}
            </div>
            <span className="absolute right-4 bottom-3 rounded-full bg-champagne px-3.5 py-1 font-serif text-sm font-bold text-obsidian shadow-md">
              {dish.price}
            </span>
          </div>
        )}

        <div className="mt-5">
          <div className="modal-stagger-item flex items-center gap-1.5 text-[11px] font-medium tracking-[0.2em] text-champagne uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{dish.isFeatured ? 'Signature Showcase' : 'Culinary Preview'}</span>
          </div>

          <h3 className="modal-stagger-item mt-1 font-serif text-2xl font-semibold text-ivory sm:text-3xl">
            {dish.name}
          </h3>

          <p className="modal-stagger-item mt-2 text-sm leading-relaxed text-ivory/75">
            {dish.description}
          </p>

          {dish.highlights && dish.highlights.length > 0 && (
            <div className="modal-stagger-item mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {dish.highlights.map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-ivory/85"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-champagne" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          )}

          {dish.chefNote && (
            <div className="modal-stagger-item mt-4 flex items-start gap-2.5 rounded-lg border border-champagne/25 bg-champagne/10 px-4 py-2.5 text-xs leading-relaxed text-ivory/90">
              <Utensils className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
              <p>{dish.chefNote}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
