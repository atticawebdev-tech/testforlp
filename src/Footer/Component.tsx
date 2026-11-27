'use client'

import { Logo } from '@/components/Logo/Logo'
import { AISENSY_WHATSAPP_URL } from '@/lib/whatsapp'
import { Mail, Phone } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'

const columns = [
  {
    title: 'Information',
    links: [
      ['Who We Are', '/about-us'],
      ['Founder’s Message', '/founders-message'],
      ['Blogs', '/blogs'],
      ['FAQs', '/faq'],
      ['Contact Us', '/contact-us'],
      ['Privacy Policy', '/privacy-policy'],
      ['Terms & Conditions', '/terms-and-conditions'],
    ],
  },
  {
    title: 'Our Services',
    links: [
      ['Sell Gold For Cash', '/services/sell-gold-for-cash'],
      ['Release Pledged Gold', '/services/release-pledged-gold'],
      ['Gold Buying', '/services/gold-buying'],
      ['Exchange Gold for Cash', '/services/exchange-gold-for-cash'],
    ],
  },
  {
    title: 'Gold & Resources',
    links: [
      ['Live Gold Rate Today', '/online-gold-rate'],
      ['Gold Investment & Returns', '/benefits-of-investing-in-gold'],
      ['Gold Loan & Interest', '/types-of-gold-in-india'],
      ['Gold Rate Prediction', '/gold-rate-prediction-for-the-next-5-years-in-india'],
    ],
  },
  {
    title: 'All Branches',
    links: [
      ['Andhra Pradesh', '/branches/andhra-pradesh'],
      ['Karnataka', '/branches/karnataka'],
      ['Pondicherry', '/branches/pondicherry'],
      ['Tamil Nadu', '/branches/tamilnadu'],
      ['Telangana', '/branches/telangana'],
    ],
  },
]

export function Footer() {
  const pathname = usePathname()

  if (
    pathname === '/lp' ||
    pathname.startsWith('/lp/') ||
    pathname === '/ads' ||
    pathname.startsWith('/ads/')
  ) {
    return (
      <footer className="border-t-2 border-[#f3bf00] bg-[#b71920] py-5 text-center text-white sm:py-6">
        <div className="container">
          <Link aria-label="Attica Gold Company home" className="inline-block" href="/">
            <Logo
              className="mx-auto w-[104px] sm:w-[118px]"
              loading="lazy"
              sizes="(min-width: 640px) 118px, 104px"
            />
          </Link>
          <nav
            aria-label="Footer links"
            className="mt-2.5 flex flex-wrap justify-center gap-x-4 gap-y-1 sm:gap-x-6"
          >
            <Link
              className="inline-flex items-center whitespace-nowrap px-1 py-1 text-[11px] font-medium text-white hover:text-[#ffd748] sm:text-xs"
              href="/privacy-policy"
            >
              Privacy Policy
            </Link>
            <Link
              className="inline-flex items-center whitespace-nowrap px-1 py-1 text-[11px] font-medium text-white hover:text-[#ffd748] sm:text-xs"
              href="/terms-and-conditions"
            >
              Terms of Service
            </Link>
            <Link
              className="inline-flex items-center whitespace-nowrap px-1 py-1 text-[11px] font-medium text-white hover:text-[#ffd748] sm:text-xs"
              href="/contact-us"
            >
              Contact Support
            </Link>
          </nav>
          <div className="mt-3 flex justify-center gap-2.5">
            <SocialIconLink href="https://www.facebook.com/AtticaGoldCompany/" label="Facebook">
              <FacebookIcon />
            </SocialIconLink>
            <SocialIconLink href="https://www.instagram.com/atticagoldcompany.india" label="Instagram">
              <InstagramIcon />
            </SocialIconLink>
            <SocialIconLink href="https://www.youtube.com/@attica.goldcompany" label="YouTube">
              <YouTubeIcon />
            </SocialIconLink>
            <SocialIconLink href={AISENSY_WHATSAPP_URL} label="WhatsApp">
              <WhatsAppIcon />
            </SocialIconLink>
          </div>
          <a
            className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] text-white/90 transition hover:text-[#ffd748] sm:text-xs"
            href="mailto:enquiry@atticagoldcompany.com"
          >
            <Mail className="h-3.5 w-3.5 shrink-0" />
            enquiry@atticagoldcompany.com
          </a>
          <div className="mx-auto mt-3 h-px w-full max-w-md bg-white/20" />
          <p className="mt-2.5 text-[11px] leading-4 text-white/90">
            © 2026 Attica Gold Company · ISO 9001:2015 Certified · All Rights Reserved.
          </p>
        </div>
      </footer>
    )
  }

  return (
    <footer className="bg-[#b71920] text-white">
      <div className="container grid gap-9 py-11 sm:grid-cols-2 lg:grid-cols-[1.55fr_repeat(4,minmax(0,1fr))] lg:gap-12 lg:py-14">
        <div>
          <Link aria-label="Attica Gold Company home" className="inline-block" href="/">
            <Logo className="w-[121px] md:w-[181px]" sizes="(min-width: 768px) 181px, 121px" />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-6 text-red-100/80">
            Get the best price when you sell gold with Attica Gold Company, India&apos;s trusted
            gold buyer with 200+ branches. Enjoy instant cash, accurate valuation, transparent
            pricing, secure transactions, and customer-first service designed for complete
            confidence.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <SocialIconLink href="https://www.facebook.com/AtticaGoldCompany/" label="Facebook">
              <FacebookIcon />
            </SocialIconLink>
            <SocialIconLink
              href="https://www.instagram.com/atticagoldcompany.india"
              label="Instagram"
            >
              <InstagramIcon />
            </SocialIconLink>
            <SocialIconLink href="https://www.youtube.com/@attica.goldcompany" label="YouTube">
              <YouTubeIcon />
            </SocialIconLink>
            <SocialIconLink
              href={AISENSY_WHATSAPP_URL}
              label="WhatsApp"
            >
              <WhatsAppIcon />
            </SocialIconLink>
          </div>
          <div className="mt-6 space-y-4 text-sm text-red-100/80">
            <a
              className="flex items-center gap-3 hover:text-white"
              href="mailto:enquiry@atticagoldcompany.com"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#ffd17b]" />
              enquiry@atticagoldcompany.com
            </a>
            <a className="flex items-center gap-3 text-[#ffd17b]" href="tel:+918880300300">
              <Phone className="h-4 w-4 shrink-0" />
              +91 8880 300 300
            </a>
          </div>
        </div>

        {columns.map((column) => (
          <div key={column.title}>
            <h3 className="text-sm font-bold">{column.title}</h3>
            <div className="mt-3 flex flex-col gap-2.5 sm:mt-4 sm:gap-3">
              {column.links.map(([label, href]) => (
                <Link
                  className="text-[13px] leading-5 text-red-100/80 hover:text-white sm:text-sm"
                  href={href}
                  key={label}
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="container flex flex-col justify-between gap-3 border-t border-white/20 py-5 text-xs text-red-100/70 sm:flex-row">
        <span>© 2026 Attica Gold Company. All rights reserved.</span>
        <span>Made with care for our customers.</span>
      </div>
    </footer>
  )
}

function SocialIconLink({
  children,
  href,
  label,
}: {
  children: ReactNode
  href: string
  label: string
}) {
  return (
    <a
      aria-label={label}
      className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ffc400] text-[#111827] shadow-sm transition hover:bg-white"
      href={href}
      rel="noreferrer"
      target="_blank"
      title={label}
    >
      {children}
    </a>
  )
}

function FacebookIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24">
      <path
        d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.3-1.5 1.6-1.5h1.7V4.6c-.3 0-1.4-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V14h2.8v8z"
        fill="currentColor"
      />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24">
      <path
        d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4zm9.7 1.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4M12 7.3a4.7 4.7 0 1 1 0 9.4 4.7 4.7 0 0 1 0-9.4m0 2a2.7 2.7 0 1 0 0 5.4 2.7 2.7 0 0 0 0-5.4"
        fill="currentColor"
      />
    </svg>
  )
}

function YouTubeIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24">
      <path
        d="M21.6 7.2s-.2-1.5-.8-2.1c-.8-.8-1.7-.8-2.1-.9C15.8 4 12 4 12 4s-3.8 0-6.7.2c-.4.1-1.3.1-2.1.9-.6.6-.8 2.1-.8 2.1S2 9 2 10.8v1.7c0 1.8.4 3.6.4 3.6s.2 1.5.8 2.1c.8.8 1.9.8 2.4.9 1.7.2 6.4.2 6.4.2s3.8 0 6.7-.3c.4 0 1.3-.1 2.1-.9.6-.6.8-2.1.8-2.1s.4-1.8.4-3.6v-1.7c0-1.8-.4-3.6-.4-3.6M10 14.8V8.6l5.8 3.1z"
        fill="currentColor"
      />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24">
      <path
        d="M12 2a9.8 9.8 0 0 0-8.5 14.7L2.3 22l5.4-1.2A9.8 9.8 0 1 0 12 2m0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3.2.7.7-3.1-.2-.3A8 8 0 1 1 12 20m4.4-6c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1-.6.8-.8 1-.3.2-.5.1a6.4 6.4 0 0 1-1.9-1.2 7.1 7.1 0 0 1-1.3-1.6c-.1-.2 0-.4.1-.5l.4-.5.2-.4a.5.5 0 0 0 0-.5c-.1-.1-.5-1.3-.7-1.8s-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.6 2.6 0 0 0-.8 1.9 4.5 4.5 0 0 0 .9 2.4 10.1 10.1 0 0 0 3.9 3.5 13 13 0 0 0 1.3.5 3.1 3.1 0 0 0 1.4.1 2.3 2.3 0 0 0 1.5-1.1 1.9 1.9 0 0 0 .1-1.1c-.1-.1-.2-.1-.4-.2"
        fill="currentColor"
      />
    </svg>
  )
}
