import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { EditorialImage } from './EditorialImage';

export interface AccordionGalleryItem {
  id: string;
  title: string;
  image: string;
  alt: string;
}

export interface AccordionGalleryProps {
  items: AccordionGalleryItem[];
  defaultIndex?: number;
  expandRatio?: number;
  trigger?: 'hover' | 'click';
  parallax?: number;
  tilt?: number;
  showLabels?: boolean;
  orientation?: 'horizontal' | 'vertical' | 'responsive';
  desktopHeight?: number;
  gap?: number;
  onItemClick?: (item: AccordionGalleryItem, index: number) => void;
}

interface PointerOffset {
  nx: number;
  ny: number;
}

export const AccordionGallery: React.FC<AccordionGalleryProps> = ({
  items,
  defaultIndex = 2,
  expandRatio = 0.52,
  trigger = 'hover',
  parallax = 0.5,
  tilt = 8,
  showLabels = true,
  orientation = 'responsive',
  desktopHeight = 460,
  gap = 10,
  onItemClick,
}) => {
  const safeDefault = Math.min(Math.max(0, defaultIndex), Math.max(0, items.length - 1));
  const [activeIndex, setActiveIndex] = useState<number>(safeDefault);
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [pointerOffset, setPointerOffset] = useState<PointerOffset>({ nx: 0, ny: 0 });
  const [hoveredCardIndex, setHoveredCardIndex] = useState<number | null>(null);
  const prefersReducedMotionRef = useRef(false);

  useEffect(() => {
    const mqMobile = window.matchMedia('(max-width: 767px)');
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateMobile = () => setIsMobile(mqMobile.matches);
    const updateReduced = () => {
      prefersReducedMotionRef.current = mqReduced.matches;
    };

    updateMobile();
    updateReduced();

    mqMobile.addEventListener('change', updateMobile);
    mqReduced.addEventListener('change', updateReduced);
    return () => {
      mqMobile.removeEventListener('change', updateMobile);
      mqReduced.removeEventListener('change', updateReduced);
    };
  }, []);

  const effectiveOrientation =
    orientation === 'responsive' ? (isMobile ? 'vertical' : 'horizontal') : orientation;

  const isVertical = effectiveOrientation === 'vertical';
  const inactiveCount = Math.max(1, items.length - 1);
  const inactiveRatio = (1 - expandRatio) / inactiveCount;
  const totalGapPx = gap * Math.max(0, items.length - 1);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>, idx: number) => {
      if (isVertical || prefersReducedMotionRef.current || idx !== activeIndex) return;
      if (e.pointerType === 'touch') return;
      const rect = e.currentTarget.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      setPointerOffset({
        nx: Math.max(-1, Math.min(1, nx)),
        ny: Math.max(-1, Math.min(1, ny)),
      });
    },
    [activeIndex, isVertical]
  );

  const handlePointerLeave = useCallback(() => {
    setHoveredCardIndex(null);
    setPointerOffset({ nx: 0, ny: 0 });
  }, []);

  const handleCardEnter = useCallback(
    (idx: number) => {
      setHoveredCardIndex(idx);
      if (trigger === 'hover' && !isVertical) {
        if (idx !== activeIndex) {
          setPointerOffset({ nx: 0, ny: 0 });
        }
        setActiveIndex(idx);
      }
    },
    [trigger, isVertical, activeIndex]
  );

  const handleCardClick = useCallback(
    (item: AccordionGalleryItem, idx: number) => {
      if (isVertical || trigger === 'click') {
        if (activeIndex !== idx) {
          setActiveIndex(idx);
          return;
        }
      }
      onItemClick?.(item, idx);
    },
    [isVertical, trigger, activeIndex, onItemClick]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>, item: AccordionGalleryItem, idx: number) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (activeIndex !== idx) {
          setActiveIndex(idx);
        } else {
          onItemClick?.(item, idx);
        }
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((idx + 1) % items.length);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((idx - 1 + items.length) % items.length);
      }
    },
    [activeIndex, items.length, onItemClick]
  );

  return (
    <div
      role="region"
      aria-label="Pathways Accordion Gallery"
      style={{
        gap: `${gap}px`,
        height: isVertical ? 'auto' : `${desktopHeight}px`,
      }}
      className={`w-full flex ${isVertical ? 'flex-col' : 'flex-row items-stretch'}`}
    >
      {items.map((item, idx) => {
        const isActive = idx === activeIndex;
        const isPointerOverActive = isActive && hoveredCardIndex === idx && !isVertical;

        const basisValue = isActive
          ? `calc((100% - ${totalGapPx}px) * ${expandRatio})`
          : `calc((100% - ${totalGapPx}px) * ${inactiveRatio})`;

        const tiltX = isPointerOverActive ? -pointerOffset.ny * tilt : 0;
        const tiltY = isPointerOverActive ? pointerOffset.nx * tilt : 0;
        const parallaxX = isPointerOverActive ? -pointerOffset.nx * 16 * parallax : 0;
        const parallaxY = isPointerOverActive ? -pointerOffset.ny * 16 * parallax : 0;

        const distanceFromActive = Math.abs(idx - activeIndex);
        const staggerDelay = isActive ? '0.06s' : `${distanceFromActive * 0.015}s`;

        return (
          <div
            key={item.id}
            role="button"
            tabIndex={0}
            aria-expanded={isActive}
            aria-label={`${item.title}${isActive ? ' — Open pathway' : ''}`}
            onMouseEnter={() => handleCardEnter(idx)}
            onPointerMove={(e) => handlePointerMove(e, idx)}
            onMouseLeave={handlePointerLeave}
            onFocus={() => setActiveIndex(idx)}
            onClick={() => handleCardClick(item, idx)}
            onKeyDown={(e) => handleKeyDown(e, item, idx)}
            style={{
              flex: isVertical ? '0 0 auto' : `0 0 ${basisValue}`,
              height: isVertical ? (isActive ? '320px' : '84px') : '100%',
              transform: isPointerOverActive
                ? `perspective(1000px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`
                : 'perspective(1000px) rotateX(0deg) rotateY(0deg)',
              transitionProperty: isVertical
                ? 'height, transform'
                : 'flex-basis, transform',
              transitionDuration: isPointerOverActive ? '600ms, 120ms' : '600ms, 450ms',
              transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className="group relative rounded-2xl overflow-hidden bg-[#0b0b0c] cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-purple will-change-[flex-basis,transform]"
          >
            {/* Image layer with grayscale + pointer parallax */}
            <div
              style={{
                transform: isActive
                  ? `scale(1.07) translate3d(${parallaxX.toFixed(2)}px, ${parallaxY.toFixed(2)}px, 0)`
                  : 'scale(1.02) translate3d(0px, 0px, 0)',
                filter: isActive ? 'grayscale(0%)' : 'grayscale(100%)',
                transitionProperty: 'transform, filter',
                transitionDuration: isPointerOverActive ? '120ms, 600ms' : '600ms, 600ms',
                transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="absolute inset-0 w-full h-full will-change-[transform,filter]"
            >
              <EditorialImage
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className="w-full h-full object-cover object-top"
                fallbackLabel={item.title}
              />
            </div>

            {/* Scrim & Editorial Gradient Overlay */}
            <div
              style={{
                opacity: isActive ? 0 : 1,
                transition: 'opacity 600ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="absolute inset-0 bg-[#0b0b0c]/45 pointer-events-none"
            />
            <div
              style={{
                opacity: isActive ? 1 : 0,
                transition: 'opacity 600ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="absolute inset-0 bg-gradient-to-t from-[#0b0b0c]/85 via-[#0b0b0c]/20 to-transparent pointer-events-none"
            />

            {/* Bottom-left Editorial Label with Crisp Vertical White Accent Bar */}
            {showLabels && (
              <div
                style={{
                  opacity: isActive ? 1 : 0,
                  transform: isActive ? 'translateY(0)' : 'translateY(8px)',
                  transitionProperty: 'opacity, transform',
                  transitionDuration: '450ms',
                  transitionDelay: staggerDelay,
                  transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className="absolute inset-x-0 bottom-0 z-10 p-6 flex items-center justify-between gap-4 pointer-events-none"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    aria-hidden="true"
                    className="w-[3px] h-5 bg-white rounded-full shrink-0"
                  />
                  <h3 className="font-title text-title-md text-white font-bold tracking-tight truncate">
                    {item.title}
                  </h3>
                </div>
                {isVertical && (
                  <ArrowRight
                    className="w-4 h-4 text-white/80 shrink-0"
                    aria-hidden="true"
                  />
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
