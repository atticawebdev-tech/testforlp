'use client'

import { useEffect, useRef, useState } from 'react'

type StepItem = {
  number: string
  text: string
  title: string
  videoSrc: string
}

const stepItems: StepItem[] = [
  {
    number: '1',
    text: 'Locate the nearest Attica branch using our branch finder. Walk in anytime or book an appointment.',
    title: 'Visit Nearest Branch',
    videoSrc: '/videos/hero-handover-clean.mp4',
  },
  {
    number: '2',
    text: 'Your gold purity is verified using advanced XRF machines in front of you, fully transparent and non-destructive.',
    title: 'Gold Verification',
    videoSrc: '/videos/hero-karatmeter-clean.mp4',
  },
  {
    number: '3',
    text: 'Based on live gold rates, we present a competitive price reflecting the true worth of your gold. No hidden fees.',
    title: 'Get a Fair Offer',
    videoSrc: '/videos/trust-liquid-gold.mp4',
  },
  {
    number: '4',
    text: 'Accept the offer and receive payment immediately through cash, NEFT, RTGS, or IMPS with a proper GST receipt.',
    title: 'Instant Payment',
    videoSrc: '/videos/hero-settlement-clean.mp4',
  },
]

export function LandingHowItWorks() {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const el = containerRef.current
    if (!el || !('IntersectionObserver' in window)) {
      setIsInView(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsInView(true)
          observer.disconnect()
        }
      },
      { rootMargin: '250px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isInView || isPaused) return

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % stepItems.length)
    }, 5000)

    return () => window.clearInterval(timer)
  }, [isInView, isPaused])

  const activeStep = stepItems[activeIndex]!

  return (
    <div
      className="mt-12 grid items-center gap-8 lg:grid-cols-[1.05fr_1fr]"
      onBlur={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      ref={containerRef}
    >
      <div className="relative overflow-hidden rounded-2xl border border-[#ffd400]/40 bg-[#240100] shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
        {isInView ? (
          <video
            aria-label={`Step ${activeStep.number}: ${activeStep.title}`}
            autoPlay
            className="aspect-video w-full scale-[1.15] object-cover brightness-110 contrast-105 saturate-115"
            key={activeStep.videoSrc}
            loop
            muted
            playsInline
            preload="metadata"
            src={activeStep.videoSrc}
          />
        ) : (
          <div className="aspect-video w-full bg-[#240100]" />
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#ffd400]/50 bg-[#240100]/85 px-3 py-1 text-xs font-bold text-[#ffd748] backdrop-blur-sm">
            Step 0{activeStep.number} · {activeStep.title}
          </span>
          <div className="flex items-center gap-1.5">
            {stepItems.map((step, index) => (
              <button
                aria-label={`Play step ${step.number}: ${step.title}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === activeIndex ? 'w-5 bg-[#ffd400]' : 'w-2 bg-white/45 hover:bg-white/75'
                }`}
                key={step.number}
                onClick={() => setActiveIndex(index)}
                type="button"
              />
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {stepItems.map(({ number, text, title }, index) => {
          const isActive = index === activeIndex
          return (
            <button
              className={`rounded-xl border p-5 text-left transition-all duration-300 ${
                isActive
                  ? 'border-[#ffd400] bg-[#5e0c06] shadow-[0_0_24px_rgba(255,212,0,0.2)]'
                  : 'border-[#ffd400]/20 bg-[#4d0904]/85 hover:border-[#ffd400]/55 hover:bg-[#560b05]'
              }`}
              key={number}
              onClick={() => setActiveIndex(index)}
              type="button"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-extrabold transition-colors ${
                    isActive
                      ? 'bg-[#ffd400] text-[#3b0300] shadow-[0_0_0_4px_rgba(255,212,0,0.2)]'
                      : 'bg-[#ffd400]/85 text-[#3b0300]'
                  }`}
                >
                  {number}
                </div>
                <h3 className="font-[family-name:var(--font-poppins)] text-sm font-bold text-white">
                  {title}
                </h3>
              </div>
              <p className="mt-3 text-sm font-medium leading-6 text-red-100">{text}</p>
            </button>
          )
        })}
      </div>
    </div>
  )
}

