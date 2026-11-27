import type { Metadata } from 'next'
import { Suspense } from 'react'
import { StaticSeoScripts } from '@/components/StaticSeoScripts'
import { SubmitOnceButton } from '@/components/SubmitOnceButton'
import { ToastMessageOnLoad } from '@/components/ToastMessageOnLoad'
import { buildStaticSeoMetadata } from '@/lib/staticSeo'
import { withNoIndex } from '@/lib/noIndexMetadata'
import {
  Award,
  BadgeCheck,
  Building2,
  Landmark,
  ShieldCheck,
  Star,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react'
import { FaqAccordion } from './FaqAccordion'
import {
  LandingLocationSelects,
  LandingNumberInput,
  LandingTextInput,
} from './LandingLocationSelects'
import { GoogleReviewsSection } from '@/components/GoogleReviews/section'
import { GtmConsoleReporter } from '@/components/GtmConsoleReporter'
import { getUserFormProfile } from '@/lib/userFormProfile'

import { LandingGtm } from './LandingGtm'
import { LandingFormReset } from './LandingFormReset'
import { LandingHeroScrollytelling } from './LandingHeroScrollytelling'
import { LandingHowItWorks } from './LandingHowItWorks'
import { LandingServicesBannerSlider } from './LandingServicesBannerSlider'
import { LandingWhatsAppPopup } from './LandingWhatsAppPopup'
import { RemoveGoogleVerificationText } from './RemoveGoogleVerificationText'
import { InvisibleTurnstile } from '@/components/InvisibleTurnstile'

type SearchParams = Promise<{
  adgroupid?: string
  contact?: string
  gclid?: string
  keyword?: string
  utm_campaign?: string
  utm_source?: string
  utm_term?: string
}>

const tickerItems = [
  'Gold Buyer',
  'Best Market Rate Guaranteed',
  'Instant Cash Payment',
  'BIS Certified Testing',
  '100% Transparent Process',
  '200+ Branches Pan India',
  '1 Crore+ Happy Customers',
  'GST Bill Provided',
  'India No.1 Gold Buyer',
]

const trustBadges = [
  { detail: 'Approved', icon: Landmark, title: 'RBI' },
  { detail: 'Certified', icon: ShieldCheck, title: 'BIS' },
  { detail: '9001:2015', icon: Award, title: 'ISO' },
  { detail: 'Years', icon: ShieldCheck, title: '12+' },
]

const features = [
  {
    icon: Building2,
    title: 'RBI-Certified Evaluators',
    text: 'Our appraisers follow strict RBI guidelines for fair and professional gold valuation, ensuring you always get the right price.',
  },
  {
    icon: ShieldCheck,
    title: 'BIS-Approved Testing',
    text: 'Advanced XRF karatmeter technology ensures 100% accuracy without damaging your jewellery. Watch the test live in front of you.',
  },
  {
    icon: TrendingUp,
    title: 'Market-Linked Pricing',
    text: 'We offer real-time live market rates to ensure you get the maximum value for your gold. No hidden charges ever.',
  },
  {
    icon: Zap,
    title: 'Instant Payment',
    text: 'Immediate cash, IMPS, NEFT, or RTGS bank transfers within minutes of valuation. Walk in and walk out with money.',
  },
  {
    icon: BadgeCheck,
    title: '200+ Branches',
    text: 'Conveniently located branches across South India to serve you better and faster. Always near you when you need us.',
  },
  {
    icon: Users,
    title: '1 Crore+ Customers',
    text: 'Join over 10 million satisfied customers who trust Attica for their financial needs. India’s most trusted gold buyer.',
  },
]

const faqs: Array<[string, string]> = [
  [
    'What is the safest way to convert gold into money quickly?',
    'Visit a trusted gold buyer with certified testing, transparent weighing, proper documentation, and instant payment options.',
  ],
  [
    'How quickly can I receive payment after gold evaluation?',
    'After you accept the valuation, payment can be completed within minutes through cash or bank transfer based on compliance limits.',
  ],
  [
    'Does purity testing damage my jewellery?',
    'No. Attica uses non-destructive XRF testing, so jewellery purity is checked without melting or damaging the ornament.',
  ],
  [
    'What documents are required for selling gold?',
    'Carry a valid government ID such as Aadhaar, PAN, voter ID, or driving licence for basic KYC verification.',
  ],
  [
    'Can I sell damaged or broken gold jewellery?',
    'Yes. Broken, damaged, old, or unused gold can be evaluated because value is based mainly on purity and net weight.',
  ],
  [
    'Are there any hidden charges during the transaction?',
    'Reliable gold buying includes clear testing, weighing, pricing, and deductions if any. Attica explains the offer before payment.',
  ],
  [
    'What is the process for releasing pledged gold?',
    'The outstanding loan is verified and settled, your jewellery is released, and then you can choose to keep or sell it after valuation.',
  ],
  [
    'Is selling gold legal and safe in India?',
    'Yes, when done with proper KYC, documentation, receipts, and compliant payment methods.',
  ],
]

const states = ['Karnataka', 'Tamilnadu', 'Telangana', 'Andhra Pradesh', 'Pondicherry']

export const dynamic = 'force-dynamic'

export default async function LandingPage({ searchParams }: { searchParams: SearchParams }) {
  const [resolvedSearchParams, userProfile] = await Promise.all([
    searchParams,
    getUserFormProfile(),
  ])
  const {
    adgroupid = '',
    contact = '',
    gclid = '',
    keyword = '',
    utm_campaign = '',
    utm_source = '',
    utm_term = '',
  } = resolvedSearchParams

  return (
    <main className="bg-[#f7f7f7] text-[#25201e]">
      <StaticSeoScripts path="/lp" />
      <LandingGtm />
      <RemoveGoogleVerificationText />
      <GtmConsoleReporter page="LP" />
      <LandingWhatsAppPopup />
      <section className="home-gold-marquee sticky top-16 z-30 overflow-hidden bg-[#f3bf00] text-[#2c1700] shadow-sm sm:top-[72px]">
        <div
          className="home-gold-marquee-track flex w-max items-center text-[10px] font-extrabold"
          style={{ animationDuration: '60s' }}
        >
          {[0, 1].map((halfIndex) => (
            <div
              aria-hidden={halfIndex === 1 || undefined}
              className="flex shrink-0 items-center"
              key={halfIndex}
            >
              {[0, 1].map((repeatIndex) =>
                tickerItems.map((item) => (
                  <span
                    className="flex min-h-7 shrink-0 items-center whitespace-nowrap border-r border-[#c79800] px-4"
                    key={`${halfIndex}-${repeatIndex}-${item}`}
                  >
                    {item}
                  </span>
                )),
              )}
            </div>
          ))}
        </div>
      </section>

      <LandingHeroScrollytelling
        leftContent={
          <div className="mx-auto w-full min-w-0 max-w-[560px] lg:mx-0 lg:pl-4">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#d49c16] bg-[#650706]/80 px-3 py-1.5 text-[10px] font-bold text-[#ffd748] sm:gap-2 sm:px-4 sm:py-2 sm:text-xs">
              <Star className="h-3.5 w-3.5 fill-current sm:h-4 sm:w-4" /> India&apos;s No.1 RBI-Certified Gold Buyer
            </div>
            <h1 className="mt-4 font-[family-name:var(--font-merriweather)] text-[1.65rem] font-bold leading-[1.18] tracking-[-0.03em] [text-shadow:0_2px_10px_rgba(0,0,0,0.65)] sm:mt-7 sm:text-5xl sm:leading-[1.15] sm:tracking-[-0.035em]">
              <span className="block">Sell Your Gold for</span>
              <span className="block whitespace-nowrap">
                <span className="text-[#ffd01a]">Instant Cash</span> -
              </span>
              <span className="block">Highest Rate Today</span>
            </h1>
            <div className="mt-3 h-0.5 w-12 bg-[#d9a91d] sm:mt-5 sm:w-16" />
            <p className="mt-2.5 max-w-[500px] text-xs font-medium leading-5 text-[#f3d6d2] sm:mt-4 sm:text-base sm:leading-7">
              BIS-Certified. RBI-Approved. Cash in 30 Minutes. Get transparent valuation and spot
              payment for your ornaments across 200+ branches.
            </p>
            <div className="mt-4 grid w-full max-w-[430px] grid-cols-2 gap-2 sm:mt-7 sm:grid-cols-[1fr_1fr_1.15fr_.9fr]">
              {trustBadges.map(({ detail, icon: Icon, title }) => (
                <div
                  className="flex min-h-11 items-center gap-1 rounded-md border border-[#a84a42] bg-[#781512]/70 px-1 py-1 text-white sm:min-h-14 sm:gap-1.5 sm:px-1.5"
                  key={title}
                >
                  <Icon
                    className="h-5 w-5 shrink-0 text-[#ffd01a] sm:h-7 sm:w-7"
                    strokeWidth={1.8}
                  />
                  <span className="min-w-0 text-[8px] font-semibold leading-[1.2] sm:text-[10px] sm:leading-[1.25]">
                    <span className="block">{title}</span>
                    <span className="block whitespace-nowrap">{detail}</span>
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4 grid w-full max-w-[470px] grid-cols-3 sm:mt-8">
              {[
                ['200+', 'Branches'],
                ['1.5 Cr+', 'Happy Customers'],
                ['12+', 'Years of Trust'],
              ].map(([value, label], index) => (
                <div
                  className={`px-2 text-center sm:px-3 ${index ? 'border-l border-[#bd8d1f]/65' : ''}`}
                  key={value}
                >
                  <strong className="block font-[family-name:var(--font-merriweather)] text-lg font-bold text-[#ffd01a] sm:text-3xl">
                    {value}
                  </strong>
                  <span className="mt-0.5 block text-[10px] font-medium leading-3.5 text-[#f0c9c5] sm:mt-1 sm:text-sm sm:leading-4">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        }
        formContent={
          <div className="mx-auto w-full min-w-0 max-w-[360px] sm:max-w-[440px]">
            <div className="relative z-10 min-w-0 rounded-lg bg-white p-3.5 text-[#25201e] shadow-[0_20px_60px_rgba(0,0,0,0.35)] sm:p-6">
                <div className="text-center">
                  <h2 className="font-[family-name:var(--font-merriweather)] text-lg font-bold tracking-[-0.02em] sm:text-2xl">
                    Get Instant Valuation
                  </h2>
                  <p className="mt-1 text-[10px] text-neutral-500 sm:text-[11px]">
                    Free evaluation - No obligation - Instant offer
                  </p>
                </div>
                <form
                  action="/api/contacts"
                  className="mt-3 grid min-w-0 gap-2 sm:mt-5 sm:gap-3"
                  id="lp-valuation-form"
                  method="post"
                >
                  <LandingFormReset />
                  <input name="form" type="hidden" value="Landing Page" />
                  <input name="branchId" type="hidden" value="" />
                  <input name="gclid" type="hidden" value={gclid} />
                  <input name="utm_source" type="hidden" value={utm_source} />
                  <input name="utm_campaign" type="hidden" value={utm_campaign} />
                  <input name="keyword" type="hidden" value={keyword || utm_term} />
                  <input name="adgroupid" type="hidden" value={adgroupid} />
                  <input name="redirectTo" type="hidden" value="/lp/#valuation-form" />
                  <input name="successRedirectTo" type="hidden" value="/lp/thank-you/" />
                  {contact === 'success' ? (
                    <ToastMessageOnLoad description="Thank you. Your request has been submitted successfully." />
                  ) : null}
                  {contact === 'captcha' ? (
                    <div className="rounded border border-yellow-200 bg-yellow-50 px-3 py-2 text-xs font-bold text-yellow-900">
                      We couldn&apos;t confirm you&apos;re not a bot. Please wait a moment and submit again.
                    </div>
                  ) : null}
                  {contact === 'invalid' ? (
                    <div className="rounded border border-yellow-200 bg-yellow-50 px-3 py-2 text-xs font-bold text-yellow-900">
                      Please fill all required details.
                    </div>
                  ) : null}
                  <div id="valuation-form" className="grid min-w-0 gap-3 scroll-mt-24">
                    <LandingTextInput
                      aria-label="Full Name"
                      autoComplete="name"
                      className={fieldClassName}
                      defaultValue={userProfile?.name}
                      maxLength={100}
                      minLength={2}
                      name="name"
                      placeholder="Full Name"
                      required
                    />
                    <input name="countryCode" type="hidden" value="+91" />
                    <label className="flex h-9 overflow-hidden rounded border border-yellow-400 bg-white transition focus-within:border-yellow-500 focus-within:ring-2 focus-within:ring-yellow-400/25 has-[input[aria-invalid=true]]:border-red-500 has-[input[aria-invalid=true]]:ring-red-500/20">
                      <span className="flex items-center border-r border-neutral-200 bg-neutral-50 px-3 text-xs font-semibold text-neutral-600">
                        +91
                      </span>
                      <LandingNumberInput
                        aria-label="10-digit phone number"
                        autoComplete="tel-national"
                        className="min-w-0 flex-1 bg-transparent px-3 text-xs text-neutral-700 outline-none placeholder:text-neutral-400"
                        defaultValue={normalizeIndianPhone(userProfile?.phone)}
                        maxLength={10}
                        name="contact"
                        pattern="[0-9]{10}"
                        placeholder="10-digit phone number"
                        required
                        title="Enter a 10-digit phone number"
                      />
                    </label>
                    <label className="grid gap-1.5" htmlFor="weight">
                      <span className="text-xs font-semibold text-neutral-700">
                        Approximate gold weight
                      </span>
                      <span className="relative">
                        <LandingNumberInput
                          allowDecimal
                          className={`${fieldClassName} w-full pr-11`}
                          id="weight"
                          maxLength={10}
                          name="weight"
                          pattern="[0-9]+([.][0-9]+)?"
                          placeholder="e.g. 10.6"
                          required
                          title="Enter the gold weight as a number, for example 10.6"
                        />
                        <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs font-semibold text-neutral-500">
                          gm
                        </span>
                      </span>
                    </label>
                    <select
                      aria-label="Gold type"
                      className={fieldClassName}
                      defaultValue=""
                      name="goldType"
                      required
                    >
                      <option disabled value="">
                        Select Type
                      </option>
                      <option value="Physical Gold">Physical Gold</option>
                      <option value="Release Gold">Release Gold</option>
                    </select>
                    <LandingLocationSelects states={states} />
                    <select
                      aria-label="Preferred time to call"
                      className={fieldClassName}
                      defaultValue=""
                      name="timing"
                      required
                    >
                      <option disabled value="">
                        Preferred Time to Call
                      </option>
                      <option value="Immediately">Immediately</option>
                      <option value="Within 30 Minutes">Within 30 Minutes</option>
                      <option value="Within 1 Hour">Within 1 Hour</option>
                      <option value="Today">Today</option>
                      <option value="Tomorrow">Tomorrow</option>
                    </select>
                    <select
                      aria-label="Preferred language"
                      className={fieldClassName}
                      defaultValue=""
                      name="language"
                      required
                    >
                      <option disabled value="">
                        Select Language
                      </option>
                      <option>English</option>
                      <option>Hindi</option>
                      <option>Kannada</option>
                      <option>Tamil</option>
                      <option>Telugu</option>
                    </select>
                  </div>
                  <SubmitOnceButton className="h-10 rounded-full bg-[#d10000] text-xs font-extrabold text-white transition hover:bg-[#a90000]">
                    Submit
                  </SubmitOnceButton>
                  <p className="text-center text-[10px] text-neutral-600">
                    Your information is 100% safe & secure
                  </p>
                  <InvisibleTurnstile />
                </form>
              </div>
          </div>
        }
      />

      <section className="py-18 [content-visibility:auto] [contain-intrinsic-size:auto_520px]">
        <div className="container">
          <SectionHeader
            eyebrow="WHY CHOOSE US"
            text="Selling gold should feel safe, simple, and rewarding. We focus on trusted evaluation, fair pricing, fast service, and reliable support throughout your journey."
            title={
              <>
                Why Attica is the <span>Best Gold Buyer</span> in India
              </>
            }
          />
        </div>
        <div className="home-gold-marquee mt-10 w-full overflow-hidden">
          <div className="home-gold-marquee-track-reverse flex w-max">
            {[0, 1].map((copyIndex) => (
              <div
                aria-hidden={copyIndex === 1 || undefined}
                className="flex shrink-0 gap-5 pr-5"
                key={copyIndex}
              >
                {features.map(({ icon: Icon, text, title }) => (
                  <article
                    className="w-[280px] shrink-0 rounded-lg border border-neutral-200 bg-white p-6 sm:w-[330px] lg:w-[360px]"
                    key={`${copyIndex}-${title}`}
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-md bg-[#ffe7e7] text-[#ce1717]">
                      <Icon className="h-5 w-5" strokeWidth={1.7} />
                    </div>
                    <h3 className="mt-4 font-[family-name:var(--font-poppins)] text-sm font-bold">
                      {title}
                    </h3>
                    <p className="mt-2 text-sm font-medium leading-6 text-neutral-600">{text}</p>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-18">
        <div className="container">
          <SectionHeader
            eyebrow="OUR SERVICES"
            text="Comprehensive gold services designed to give you maximum value, transparency, and peace of mind."
            title={
              <>
                Services <span>Offered</span> by Attica Gold
              </>
            }
          />
        </div>
        <LandingServicesBannerSlider />
      </section>

      <section className="bg-[#3b0300] py-20 text-white [content-visibility:auto] [contain-intrinsic-size:auto_580px]">
        <div className="container">
          <SectionHeader
            eyebrow="SIMPLE PROCESS"
            text="Selling your gold is easy and stress-free. Follow these four simple steps for a smooth and transparent experience."
            title="How It Works"
            inverse
          />
          <LandingHowItWorks />
        </div>
      </section>

      <Suspense fallback={<GoogleReviewsFallback />}>
        <GoogleReviewsSection autoSlide contentClassName="container" hideArrows rows={2} />
      </Suspense>

      <LandingSection
        eyebrow="FAQS"
        title={
          <>
            Frequently Asked <span>Questions</span>
          </>
        }
        text="Everything you need to know about selling gold with Attica Gold Company."
      >
        <FaqAccordion faqs={faqs} />
      </LandingSection>
    </main>
  )
}

function GoogleReviewsFallback() {
  return (
    <section aria-hidden="true" className="bg-white py-14 md:py-16">
      <div className="container">
        <div className="h-[460px] rounded-xl bg-[#f2f2f0]" />
      </div>
    </section>
  )
}

function LandingSection({
  children,
  eyebrow,
  text,
  title,
}: {
  children: React.ReactNode
  eyebrow: string
  text: string
  title: React.ReactNode
}) {
  return (
    <section className="py-18 [content-visibility:auto] [contain-intrinsic-size:auto_580px]">
      <div className="container">
        <SectionHeader eyebrow={eyebrow} text={text} title={title} />
        {children}
      </div>
    </section>
  )
}

function SectionHeader({
  eyebrow,
  inverse = false,
  text,
  title,
}: {
  eyebrow: string
  inverse?: boolean
  text: string
  title: React.ReactNode
}) {
  return (
    <div className="w-full text-center">
      <span className="rounded-full bg-[#fff0b8] px-3 py-1 text-[10px] font-extrabold tracking-[0.18em] text-[#7a4f00]">
        {eyebrow}
      </span>
      <h2
        className={`mt-4 font-[family-name:var(--font-poppins)] text-3xl font-extrabold leading-tight tracking-[-0.025em] md:text-4xl ${
          inverse ? 'text-white' : 'text-[#232323]'
        } [&_span]:text-[#c80000]`}
      >
        {title}
      </h2>
      <p
        className={`mx-auto mt-4 max-w-[620px] text-sm font-medium leading-6 ${inverse ? 'text-red-100' : 'text-neutral-600'}`}
      >
        {text}
      </p>
    </div>
  )
}

const fieldClassName =
  'h-8 w-full min-w-0 rounded border border-yellow-400 bg-white px-2.5 text-xs text-neutral-700 outline-none transition placeholder:text-neutral-400 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-400/25 sm:h-9 sm:px-3'

function normalizeIndianPhone(phone?: string) {
  const digits = (phone || '').replace(/\D/g, '')
  const nationalNumber = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits
  return /^\d{10}$/.test(nationalNumber) ? nationalNumber : ''
}

const fallbackMetadata: Metadata = {
  title: 'Sell Gold for Instant Cash | Attica Gold Company',
  description:
    'Get instant gold valuation, transparent purity testing, highest market-linked rates, and fast payment at Attica Gold Company.',
}

export async function generateMetadata(): Promise<Metadata> {
  return withNoIndex(await buildStaticSeoMetadata('/lp', fallbackMetadata))
}
