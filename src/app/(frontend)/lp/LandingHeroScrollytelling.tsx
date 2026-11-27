import Image from 'next/image'
import type { ReactNode } from 'react'

type LandingHeroScrollytellingProps = {
  formContent: ReactNode
  leftContent: ReactNode
}

export function LandingHeroScrollytelling({
  formContent,
  leftContent,
}: LandingHeroScrollytellingProps) {
  return (
    <section className="relative z-10 overflow-hidden bg-[#240100] pb-14 pt-8 text-white sm:pb-16 sm:pt-12 lg:py-14">
      <Image
        alt=""
        aria-hidden="true"
        className="pointer-events-none object-cover opacity-100"
        fill
        preload
        sizes="100vw"
        src="/images/lp/attica-background.webp"
      />

      <div className="pointer-events-none absolute inset-0 bg-[#1f0100]/45 lg:bg-gradient-to-r lg:from-[#1f0100]/55 lg:via-[#1f0100]/25 lg:to-transparent" />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-7 bg-[#d49c16] [clip-path:ellipse(72%_58%_at_50%_100%)] lg:h-9" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-4 bg-[#f7f7f7] [clip-path:ellipse(72%_58%_at_50%_100%)] lg:h-6" />

      <div className="container relative z-10 grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_440px] lg:gap-10">
        <div>{leftContent}</div>
        <div>{formContent}</div>
      </div>
    </section>
  )
}
