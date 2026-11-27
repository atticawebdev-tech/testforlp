'use client'

import dynamic from 'next/dynamic'
import Link from 'next/link'
import { Phone } from 'lucide-react'
import { usePathname } from 'next/navigation'
import React from 'react'

import type { Header } from '@/payload-types'
import type { AdminSession } from '@/lib/adminAuth'

import { Logo } from '@/components/Logo/Logo'

const HeaderNav = dynamic(() => import('./Nav').then((mod) => mod.HeaderNav))

interface HeaderClientProps {
  data: Header
  user: AdminSession | null
}

export const HeaderClient: React.FC<HeaderClientProps> = ({ data, user }) => {
  const pathname = usePathname()
  const isHomepage = pathname === '/'
  const isLpRoute = pathname === '/lp' || pathname.startsWith('/lp/')
  const isLandingPage =
    isLpRoute || pathname === '/ads' || pathname.startsWith('/ads/')

  if (isLandingPage) {
    return (
      <header
        className={
          isLpRoute
            ? 'sticky top-0 z-40 bg-[#b71920] text-white shadow-sm'
            : 'relative z-20 bg-white'
        }
      >
        <div className="flex min-h-16 w-full items-center justify-between gap-3 px-4 sm:min-h-[72px] sm:px-8 lg:px-12">
          <Link className="shrink-0" href="/" prefetch={false}>
            <Logo
              className="w-[112px] sm:w-[132px] lg:w-[144px]"
              loading="eager"
              priority="low"
              sizes="(min-width: 1024px) 144px, (min-width: 640px) 132px, 112px"
            />
          </Link>
          <a
            className={`inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full font-extrabold text-white transition-colors ${
              isLpRoute
                ? 'h-9 border border-white/25 bg-white/10 px-3.5 text-xs hover:bg-white/20 sm:h-10 sm:px-5 sm:text-sm'
                : 'h-8 bg-[#b90000] px-4 text-xs'
            }`}
            href="tel:+918880300300"
          >
            {isLpRoute ? (
              <>
                <Phone aria-hidden="true" className="mr-1.5 h-3.5 w-3.5 sm:h-4 sm:w-4" />
                8880 300 300
              </>
            ) : (
              'Call Now'
            )}
          </a>
        </div>
      </header>
    )
  }

  return (
    <header
      className={
        isHomepage
          ? 'absolute inset-x-0 top-0 z-30 bg-[#b71920] text-white'
          : 'relative z-20 bg-[#b71920] text-white'
      }
    >
      <div className="container flex min-h-24 items-center justify-between gap-6">
        <Link className="relative top-[5px] md:top-[10px]" href="/" prefetch={false}>
          <Logo className="w-[117px] lg:w-[166px]" loading="eager" priority="high" />
        </Link>
        <HeaderNav data={data} inverse user={user} />
      </div>
    </header>
  )
}
