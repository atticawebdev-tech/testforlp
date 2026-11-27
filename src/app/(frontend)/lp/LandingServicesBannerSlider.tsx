'use client'

import Image from 'next/image'
import {
  type CSSProperties,
  type MouseEvent,
  type PointerEvent,
  type TransitionEvent,
  useEffect,
  useRef,
  useState,
} from 'react'

const serviceBanners = [
  {
    alt: 'Sell Gold for Cash - Attica Gold Company',
    src: '/images/lp/banner-sell-gold.webp',
    title: 'Sell Gold for Cash',
  },
  {
    alt: 'Release Pledged Gold - Attica Gold Company',
    src: '/images/lp/banner-release-gold.webp',
    title: 'Release Pledged Gold',
  },
  {
    alt: 'Trusted Gold Buying - Attica Gold Company',
    src: '/images/lp/banner-gold-buying.webp',
    title: 'Gold Buying',
  },
  {
    alt: 'Exchange Gold for Cash - Attica Gold Company',
    src: '/images/lp/banner-exchange-gold.webp',
    title: 'Exchange Gold for Cash',
  },
] as const

const total = serviceBanners.length
const loopedBanners = [...serviceBanners, ...serviceBanners, ...serviceBanners]

const SWIPE_THRESHOLD_PX = 50
const DRAG_ACTIVATION_PX = 8

export function LandingServicesBannerSlider() {
  const [virtualIndex, setVirtualIndex] = useState<number>(total)
  const [isTransitioning, setIsTransitioning] = useState(true)
  const [isPaused, setIsPaused] = useState(false)
  const [dragOffsetPx, setDragOffsetPx] = useState(0)

  const pointerStateRef = useRef({
    active: false,
    didDrag: false,
    isHorizontal: false,
    pointerId: null as number | null,
    startX: 0,
    startY: 0,
  })

  const activeIndex = ((virtualIndex % total) + total) % total

  useEffect(() => {
    if (isPaused) return

    const timer = window.setInterval(() => {
      if (virtualIndex >= total * 2) {
        setIsTransitioning(false)
        setVirtualIndex((prev) => prev - total)
        return
      }
      setIsTransitioning(true)
      setVirtualIndex((prev) => prev + 1)
    }, 4000)

    return () => window.clearInterval(timer)
  }, [isPaused, virtualIndex])

  const handleTransitionEnd = (e: TransitionEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return

    if (virtualIndex >= total * 2) {
      setIsTransitioning(false)
      setVirtualIndex((prev) => prev - total)
    } else if (virtualIndex < total) {
      setIsTransitioning(false)
      setVirtualIndex((prev) => prev + total)
    }
  }

  const goPrev = () => {
    setIsTransitioning(true)
    setVirtualIndex((prev) => (prev <= 1 ? total + (((prev % total) + total) % total) - 1 : prev - 1))
  }

  const goNext = () => {
    setIsTransitioning(true)
    setVirtualIndex((prev) =>
      prev >= loopedBanners.length - 2 ? total + (((prev % total) + total) % total) + 1 : prev + 1,
    )
  }

  const goToSlide = (index: number) => {
    setIsTransitioning(true)
    setVirtualIndex(total + index)
  }

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return

    pointerStateRef.current = {
      active: true,
      didDrag: false,
      isHorizontal: false,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
    }
    setIsPaused(true)
  }

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const state = pointerStateRef.current
    if (!state.active || state.pointerId !== e.pointerId) return

    const dx = e.clientX - state.startX
    const dy = e.clientY - state.startY

    if (!state.isHorizontal) {
      if (Math.abs(dx) < DRAG_ACTIVATION_PX && Math.abs(dy) < DRAG_ACTIVATION_PX) return
      if (Math.abs(dy) > Math.abs(dx)) {
        state.active = false
        return
      }
      state.isHorizontal = true
      state.didDrag = true
      try {
        e.currentTarget.setPointerCapture(e.pointerId)
      } catch {
        // Ignore if pointer capture is unavailable.
      }
    }

    setIsTransitioning(false)
    setDragOffsetPx(dx)
  }

  const finishSwipe = (e: PointerEvent<HTMLDivElement>, cancelled = false) => {
    const state = pointerStateRef.current
    if (!state.active || state.pointerId !== e.pointerId) return

    const dx = e.clientX - state.startX
    const wasHorizontal = state.isHorizontal

    if (wasHorizontal) {
      try {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId)
        }
      } catch {
        // Ignore if pointer capture was already released.
      }
    }

    state.active = false
    state.pointerId = null
    state.isHorizontal = false

    window.setTimeout(() => {
      pointerStateRef.current.didDrag = false
    }, 0)

    setIsTransitioning(true)
    setDragOffsetPx(0)

    if (!cancelled && wasHorizontal && Math.abs(dx) >= SWIPE_THRESHOLD_PX) {
      if (dx < 0) goNext()
      else goPrev()
    }

    if (e.pointerType !== 'mouse' || !e.currentTarget.matches(':hover')) {
      setIsPaused(false)
    }
  }

  const handleBannerClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!pointerStateRef.current.didDrag) return
    e.preventDefault()
  }

  return (
    <div
      className="mt-8 w-full [--slide-w:84%] sm:[--slide-w:68%] md:[--slide-w:54%] lg:[--slide-w:48%] xl:[--slide-w:44%]"
      onBlur={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        aria-roledescription="carousel"
        className="relative w-full cursor-grab touch-pan-y select-none overflow-hidden py-2 active:cursor-grabbing"
        onPointerCancel={(e) => finishSwipe(e, true)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={(e) => finishSwipe(e)}
      >
        <div
          className={`flex ${
            isTransitioning
              ? 'transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]'
              : 'transition-none'
          }`}
          onTransitionEnd={handleTransitionEnd}
          style={
            {
              transform: `translate3d(calc(50% - ${virtualIndex + 0.5} * var(--slide-w) + ${dragOffsetPx}px), 0, 0)`,
            } as CSSProperties
          }
        >
          {loopedBanners.map((banner, idx) => {
            const isCenter = idx === virtualIndex
            return (
              <div
                className="w-[var(--slide-w)] shrink-0 px-2 sm:px-3"
                key={`${banner.src}-${idx}`}
              >
                <a
                  className={`block overflow-hidden rounded-2xl border border-neutral-200 bg-[#2b0200] shadow-lg transition-all duration-500 ${
                    isCenter ? 'scale-100 opacity-100' : 'scale-[0.97] opacity-80'
                  }`}
                  draggable={false}
                  href="#valuation-form"
                  onClick={handleBannerClick}
                >
                  <Image
                    alt={banner.alt}
                    className="aspect-[16/9] h-auto w-full object-cover"
                    decoding="async"
                    draggable={false}
                    height={768}
                    loading="lazy"
                    sizes="(min-width: 1280px) 44vw, (min-width: 1024px) 48vw, (min-width: 768px) 54vw, (min-width: 640px) 68vw, 84vw"
                    src={banner.src}
                    width={1376}
                  />
                </a>
              </div>
            )
          })}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-1">
        {serviceBanners.map((banner, index) => (
          <button
            aria-label={`Show ${banner.title}`}
            className="flex min-h-6 min-w-6 items-center justify-center rounded-full"
            key={banner.title}
            onClick={() => goToSlide(index)}
            type="button"
          >
            <span
              className={`block h-2 rounded-full transition-all duration-300 ${
                index === activeIndex
                  ? 'w-5 bg-[#cf0000]'
                  : 'w-2 bg-neutral-300 hover:bg-neutral-400'
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  )
}
