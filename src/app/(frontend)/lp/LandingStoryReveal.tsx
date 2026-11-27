'use client'

import { type ReactNode, useEffect, useRef, useState } from 'react'

type LandingStoryRevealProps = {
  children: ReactNode
  className?: string
  delay?: number
}

export function LandingStoryReveal({
  children,
  className = '',
  delay = 0,
}: LandingStoryRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setIsVisible(true)
        observer.unobserve(entry.target)
      },
      {
        rootMargin: '0px 0px -6% 0px',
        threshold: 0.12,
      },
    )

    observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return (
    <div
      className={`${className} transform-gpu transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:transition-none ${
        isVisible ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-6 scale-[0.97] opacity-0'
      }`}
      ref={ref}
      style={{
        transitionDelay: isVisible ? `${Math.min(Math.max(delay, 0), 600)}ms` : '0ms',
      }}
    >
      {children}
    </div>
  )
}

