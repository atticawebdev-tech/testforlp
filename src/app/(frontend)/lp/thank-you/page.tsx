import type { Metadata } from 'next'
import { ArrowRight, CircleCheck } from 'lucide-react'

import { GtmConsoleReporter } from '@/components/GtmConsoleReporter'

import { LandingGtm } from '../LandingGtm'
import { ThankYouRedirect } from './ThankYouRedirect'

export const metadata: Metadata = {
  robots: { follow: false, index: false },
  title: 'Thank You | Attica Gold Company',
}

export default function LandingThankYouPage() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-[#430500] px-4 py-16 text-[#25201e]">
      <LandingGtm />
      <GtmConsoleReporter page="LP Thank You" />
      <section className="w-full max-w-lg rounded-2xl bg-white px-6 py-10 text-center shadow-[0_24px_70px_rgba(0,0,0,0.35)] sm:px-10">
        <CircleCheck
          aria-hidden="true"
          className="mx-auto h-16 w-16 text-[#25a95b]"
          strokeWidth={1.8}
        />
        <h1 className="mt-5 font-[family-name:var(--font-merriweather)] text-3xl font-bold tracking-tight text-[#430500]">
          Thank You!
        </h1>
        <p className="mt-3 text-sm leading-6 text-neutral-600">
          Your valuation request has been submitted successfully. Our team will contact you shortly.
        </p>
        <ThankYouRedirect />
        <a
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#b71920] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#941014]"
          href="/"
        >
          Continue now <ArrowRight className="h-4 w-4" />
        </a>
      </section>
    </main>
  )
}
