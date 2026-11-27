'use client'

import { BadgeCheck, ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react'
import { type PointerEvent, useCallback, useEffect, useRef, useState } from 'react'

export type GoogleReview = {
  id: number
  author: string
  branch: string
  date: string
  rating: number
  text: string
}

const INITIAL_VISIBLE_REVIEWS = 6

export function GoogleReviews({
  autoSlide = false,
  contentClassName = 'container',
  hideArrows = false,
  reviews,
  rows = 3,
}: {
  autoSlide?: boolean
  contentClassName?: string
  hideArrows?: boolean
  reviews: GoogleReview[]
  rows?: 2 | 3
}) {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isInView, setIsInView] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [selectedReview, setSelectedReview] = useState<GoogleReview | null>(null)
  const [visibleCount, setVisibleCount] = useState(1)
  const closeReview = useCallback(() => setSelectedReview(null), [])
  const dragStateRef = useRef({
    active: false,
    didDrag: false,
    pointerId: null as number | null,
    startScrollLeft: 0,
    startX: 0,
  })

  const [renderedCount, setRenderedCount] = useState(() =>
    Math.min(INITIAL_VISIBLE_REVIEWS, reviews.length),
  )
  const revealAll = useCallback(() => {
    setRenderedCount((current) => (current === reviews.length ? current : reviews.length))
  }, [reviews.length])
  const renderedReviews = reviews.slice(0, renderedCount)

  const columnGeometryRef = useRef<{ positions: number[]; step: number }>({
    positions: [0],
    step: 1,
  })
  const activeIndexRef = useRef(0)
  const rafIdRef = useRef<number | null>(null)

  const excerptRefsRef = useRef(new Map<number, HTMLParagraphElement>())
  const [truncatedIds, setTruncatedIds] = useState<Set<number>>(() => new Set())
  const registerExcerptRef = useCallback((id: number, element: HTMLParagraphElement | null) => {
    if (element) excerptRefsRef.current.set(id, element)
    else excerptRefsRef.current.delete(id)
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        setIsInView(true)
        revealAll()
        observer.disconnect()
      },
      { rootMargin: '250px' },
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [revealAll])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const measureColumns = () => {
      const cards = Array.from(track.children) as HTMLElement[]
      if (!cards.length) return

      const positions = [...new Set(cards.map((card) => card.offsetLeft))]
      const step = positions[1] ? positions[1] - positions[0]! : track.clientWidth
      columnGeometryRef.current = { positions, step }

      const nextVisibleCount = Math.max(1, Math.round(track.clientWidth / step))
      setVisibleCount((current) => (current === nextVisibleCount ? current : nextVisibleCount))

      updateActiveIndexFromScroll()
    }

    const updateActiveIndexFromScroll = () => {
      const { positions } = columnGeometryRef.current
      const scrollLeft = track.scrollLeft
      const closestIndex = positions.reduce(
        (closest, position, index) =>
          Math.abs(position - scrollLeft) < Math.abs(positions[closest]! - scrollLeft)
            ? index
            : closest,
        0,
      )
      if (closestIndex !== activeIndexRef.current) {
        activeIndexRef.current = closestIndex
        setActiveIndex(closestIndex)
      }
    }

    const handleScroll = () => {
      if (rafIdRef.current !== null) return
      rafIdRef.current = requestAnimationFrame(() => {
        rafIdRef.current = null
        updateActiveIndexFromScroll()
      })
    }

    const resizeObserver = new ResizeObserver(measureColumns)
    resizeObserver.observe(track)
    measureColumns()
    track.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      resizeObserver.disconnect()
      track.removeEventListener('scroll', handleScroll)
      if (rafIdRef.current !== null) cancelAnimationFrame(rafIdRef.current)
    }
    // Re-measure when more cards mount: ResizeObserver only reports changes to the
    // track's own box, not its scrollWidth from added children.
  }, [renderedCount])

  useEffect(() => {
    const targetToId = new Map<Element, number>()
    for (const [id, element] of excerptRefsRef.current) targetToId.set(element, id)

    const resizeObserver = new ResizeObserver((entries) => {
      const updates: Array<[id: number, isTruncated: boolean]> = []

      for (const entry of entries) {
        const target = entry.target as HTMLParagraphElement
        if (target.clientWidth === 0 && target.clientHeight === 0) continue

        const id = targetToId.get(target)
        if (id === undefined) continue

        updates.push([id, target.scrollHeight > target.clientHeight + 1])
      }

      if (!updates.length) return

      setTruncatedIds((current) => {
        let changed = false
        const next = new Set(current)
        for (const [id, isTruncated] of updates) {
          if (isTruncated && !next.has(id)) {
            next.add(id)
            changed = true
          } else if (!isTruncated && next.has(id)) {
            next.delete(id)
            changed = true
          }
        }
        return changed ? next : current
      })
    })

    for (const element of excerptRefsRef.current.values()) resizeObserver.observe(element)

    return () => resizeObserver.disconnect()
    // Re-subscribe when more cards mount so newly rendered excerpts get observed too.
  }, [reviews, renderedCount])

  function slide(direction: -1 | 1) {
    revealAll()
    const track = trackRef.current
    if (!track) return
    const positions = [
      ...new Set(Array.from(track.children, (card) => (card as HTMLElement).offsetLeft)),
    ]
    const step = positions[1] ? positions[1] - positions[0]! : track.clientWidth
    track.scrollBy({ left: direction * step, behavior: 'smooth' })
  }

  function goToColumn(index: number) {
    revealAll()
    const track = trackRef.current
    if (!track) return
    const positions = [
      ...new Set(Array.from(track.children, (card) => (card as HTMLElement).offsetLeft)),
    ]
    const target = positions[index]
    if (typeof target === 'number') {
      track.scrollTo({ left: target, behavior: 'smooth' })
    }
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' || event.button !== 0) return
    const track = trackRef.current
    if (!track) return

    revealAll()
    dragStateRef.current = {
      active: true,
      didDrag: false,
      pointerId: event.pointerId,
      startScrollLeft: track.scrollLeft,
      startX: event.clientX,
    }
    setIsPaused(true)
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const state = dragStateRef.current
    const track = trackRef.current
    if (!state.active || state.pointerId !== event.pointerId || !track) return

    const dx = event.clientX - state.startX
    if (!state.didDrag) {
      if (Math.abs(dx) < 6) return
      state.didDrag = true
      setIsDragging(true)
      try {
        event.currentTarget.setPointerCapture(event.pointerId)
      } catch {
        // Ignore if pointer capture is unavailable.
      }
    }

    track.scrollLeft = state.startScrollLeft - dx
  }

  function finishDrag(event: PointerEvent<HTMLDivElement>) {
    const state = dragStateRef.current
    const track = trackRef.current
    if (!state.active || state.pointerId !== event.pointerId) return

    const wasDragged = state.didDrag
    if (wasDragged) {
      try {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          event.currentTarget.releasePointerCapture(event.pointerId)
        }
      } catch {
        // Ignore if pointer capture was already released.
      }
    }

    state.active = false
    state.pointerId = null
    setIsDragging(false)

    window.setTimeout(() => {
      dragStateRef.current.didDrag = false
    }, 0)

    if (wasDragged && track) {
      const positions = [
        ...new Set(Array.from(track.children, (card) => (card as HTMLElement).offsetLeft)),
      ]
      if (positions.length) {
        const nearest = positions.reduce((best, pos) =>
          Math.abs(pos - track.scrollLeft) < Math.abs(best - track.scrollLeft) ? pos : best,
        )
        track.scrollTo({ left: nearest, behavior: 'smooth' })
      }
    }

    if (event.pointerType !== 'mouse' || !event.currentTarget.matches(':hover')) {
      setIsPaused(false)
    }
  }

  const columnCount = Math.ceil(reviews.length / rows)
  const lastIndex = Math.max(0, columnCount - visibleCount)

  useEffect(() => {
    if (!autoSlide || !isInView || isPaused || isDragging || selectedReview || reviews.length <= 1) {
      return
    }

    const timer = window.setInterval(() => {
      revealAll()
      const track = trackRef.current
      if (!track) return

      const positions = [
        ...new Set(Array.from(track.children, (card) => (card as HTMLElement).offsetLeft)),
      ]
      const step = positions[1] ? positions[1] - positions[0]! : track.clientWidth
      const maxScrollLeft = track.scrollWidth - track.clientWidth

      if (maxScrollLeft <= 4) return

      if (track.scrollLeft >= maxScrollLeft - 8) {
        track.scrollTo({ left: 0, behavior: 'smooth' })
      } else {
        track.scrollBy({ left: step, behavior: 'smooth' })
      }
    }, 3500)

    return () => window.clearInterval(timer)
  }, [autoSlide, isDragging, isInView, isPaused, revealAll, reviews.length, selectedReview])

  return (
    <section
      className="bg-white py-14 md:py-16"
      aria-labelledby="google-reviews-heading"
      ref={sectionRef}
    >
      <GoogleReviewsIconDefs />
      <div className={contentClassName}>
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-4 text-sm font-bold uppercase tracking-[0.12em] text-[#8f0d13]">
            <span className="h-px w-12 bg-[#a90f16]" />
            Customer stories
            <span className="h-px w-12 bg-[#a90f16]" />
          </div>
          <h2
            id="google-reviews-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-neutral-950 md:text-4xl"
          >
            What Our <span className="text-[#b71920]">Customers</span> Say
          </h2>
          <p className="mt-3 text-sm leading-6 text-neutral-600 md:text-base">
            Real experiences shared by our customers on Google.
          </p>
          <span className="mx-auto mt-5 block h-0.5 w-12 bg-[#b71920]" />
        </div>

        <div
          className="mt-8 overflow-hidden rounded-xl bg-[#f2f2f0] p-4 sm:p-6 lg:p-8"
          onBlur={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onPointerEnter={(event) => {
            if (event.pointerType === 'mouse') setIsPaused(true)
          }}
          onPointerLeave={(event) => {
            if (event.pointerType === 'mouse') setIsPaused(false)
          }}
        >
          <div className="min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-5 pb-5">
              <div>
                <div className="flex items-center gap-2">
                  <GoogleLogo />
                  <span className="text-lg font-bold text-neutral-900">Google Reviews</span>
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <strong className="rounded-md bg-[#c82a30] px-2.5 py-1 text-sm text-white">
                    5.0
                  </strong>
                  <RatingStars rating={5} />
                  <span className="text-xs text-neutral-600">Recent reviews</span>
                </div>
              </div>

              {!hideArrows ? (
                <div className="flex gap-2">
                  <button
                    aria-label="Show previous review"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dedede] bg-white text-neutral-600 transition hover:border-[#b71920] hover:text-[#b71920] disabled:cursor-not-allowed disabled:opacity-30"
                    disabled={activeIndex === 0}
                    onClick={() => slide(-1)}
                    type="button"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    aria-label="Show next review"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#b71920] bg-[#b71920] text-white transition hover:bg-[#971017] disabled:cursor-not-allowed disabled:opacity-30"
                    disabled={activeIndex >= lastIndex}
                    onClick={() => slide(1)}
                    type="button"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              ) : null}
            </div>

            <div className="relative mt-2">
              <div
                ref={trackRef}
                className={`grid grid-flow-col ${
                  rows === 2 ? 'grid-rows-2' : 'grid-rows-3'
                } gap-4 overflow-x-auto pb-2 [grid-auto-columns:100%] [scrollbar-width:none] sm:[grid-auto-columns:calc(50%_-_8px)] xl:[grid-auto-columns:calc(25%_-_12px)] [&::-webkit-scrollbar]:hidden ${
                  isDragging
                    ? 'cursor-grabbing select-none snap-none'
                    : 'cursor-grab snap-x snap-mandatory'
                }`}
                onClickCapture={(event) => {
                  if (dragStateRef.current.didDrag) {
                    event.preventDefault()
                    event.stopPropagation()
                  }
                }}
                onFocus={revealAll}
                onPointerCancel={finishDrag}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={finishDrag}
                onScroll={revealAll}
              >
                {renderedReviews.map((review) => (
                  <article
                    className="flex h-full snap-start flex-col rounded-xl bg-white p-5 transition-shadow hover:shadow-sm [content-visibility:auto] [contain-intrinsic-size:auto_320px_auto_210px]"
                    key={review.id}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-neutral-200 text-xs font-bold text-neutral-600">
                          {getInitials(review.author)}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1">
                            <h3 className="truncate text-sm font-bold text-neutral-900">
                              {review.author}
                            </h3>
                            <BadgeCheck
                              className="h-4 w-4 shrink-0 text-[#4285f4]"
                              fill="#4285f4"
                              stroke="white"
                            />
                          </div>
                          {review.branch ? (
                            <span className="mt-1 flex items-start gap-1 text-[11px] leading-4 text-neutral-900">
                              <MapPin className="mt-0.5 h-3 w-3 shrink-0" />
                              <span>{review.branch}</span>
                            </span>
                          ) : null}
                        </div>
                      </div>
                      <GoogleLogo compact />
                    </div>

                    <div className="mt-4">
                      <RatingStars rating={review.rating} />
                    </div>
                    <ReviewExcerpt
                      isTruncated={truncatedIds.has(review.id)}
                      onOpen={() => setSelectedReview(review)}
                      registerRef={registerExcerptRef}
                      review={review}
                    />
                  </article>
                ))}
              </div>

              <div className="mt-4 flex justify-center gap-0.5">
                {Array.from({ length: lastIndex + 1 }).map((_, index) => (
                  <button
                    aria-label={`Show reviews page ${index + 1}`}
                    className="flex min-h-6 min-w-6 items-center justify-center rounded-full"
                    key={index}
                    onClick={() => goToColumn(index)}
                    type="button"
                  >
                    <span
                      className={`block h-2 rounded-full transition-[width,background-color] ${activeIndex === index ? 'w-6 bg-[#b71920]' : 'w-2 bg-[#dbcfc5] hover:bg-[#c5b5a8]'}`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      {selectedReview ? (
        <ReviewDialog review={selectedReview} onClose={closeReview} />
      ) : null}
    </section>
  )
}

function ReviewExcerpt({
  isTruncated,
  onOpen,
  registerRef,
  review,
}: {
  isTruncated: boolean
  onOpen: () => void
  registerRef: (id: number, element: HTMLParagraphElement | null) => void
  review: GoogleReview
}) {
  return (
    <div className="relative mt-3 h-20 shrink-0">
      <p
        className="line-clamp-4 break-words text-[13px] leading-5 text-neutral-700"
        ref={(element) => registerRef(review.id, element)}
      >
        {review.text}
      </p>
      {isTruncated ? (
        <button
          aria-label={`Read full review from ${review.author}`}
          className="absolute bottom-0 right-0 inline-flex items-baseline bg-white pl-1 text-[13px] leading-5 text-neutral-700 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b71920]"
          onClick={onOpen}
          type="button"
        >
          <span aria-hidden="true">…&nbsp;</span>
          <span className="font-bold text-[#a90f16] underline underline-offset-2 transition hover:text-[#7f0b10]">
            More
          </span>
        </button>
      ) : null}
    </div>
  )
}

function ReviewDialog({ review, onClose }: { review: GoogleReview; onClose: () => void }) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    const previouslyFocusedElement = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'Tab') {
        event.preventDefault()
        closeButtonRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
      previouslyFocusedElement?.focus()
    }
  }, [onClose])

  return (
    <div
      aria-labelledby={`review-dialog-title-${review.id}`}
      aria-modal="true"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.currentTarget === event.target) onClose()
      }}
      role="dialog"
    >
      <div className="relative max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
        <button
          aria-label="Close full review"
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-neutral-100 text-neutral-600 transition hover:bg-neutral-200 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b71920]"
          onClick={onClose}
          ref={closeButtonRef}
          type="button"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-start gap-3 pr-12">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-neutral-200 text-xs font-bold text-neutral-600">
            {getInitials(review.author)}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1">
              <h3 id={`review-dialog-title-${review.id}`} className="font-bold text-neutral-950">
                {review.author}
              </h3>
              <BadgeCheck
                className="h-4 w-4 shrink-0 text-[#4285f4]"
                fill="#4285f4"
                stroke="white"
              />
            </div>
            {review.branch ? (
              <span className="mt-1 flex items-start gap-1 text-xs leading-5 text-neutral-600">
                <MapPin className="mt-1 h-3 w-3 shrink-0" />
                <span>{review.branch}</span>
              </span>
            ) : null}
          </div>
        </div>

        <div className="mt-5">
          <RatingStars rating={review.rating} />
        </div>
        <p className="mt-4 whitespace-pre-line break-words text-sm leading-7 text-neutral-700">
          {review.text}
        </p>
      </div>
    </div>
  )
}

function RatingStars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5 text-[#fbbc04]" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, star) => (
        <svg
          className="h-4 w-4"
          fill={star < rating ? 'currentColor' : 'none'}
          key={star}
          stroke="currentColor"
          strokeWidth={1.8}
          viewBox="0 0 24 24"
        >
          <use href="#google-reviews-star-icon" />
        </svg>
      ))}
    </div>
  )
}

function getInitials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
}

function GoogleLogo({ compact = false }: { compact?: boolean }) {
  return (
    <svg
      aria-label="Google"
      className={compact ? 'h-5 w-5 shrink-0' : 'h-7 w-7 shrink-0'}
      role="img"
      viewBox="0 0 24 24"
    >
      <use href="#google-reviews-google-logo" />
    </svg>
  )
}

function GoogleReviewsIconDefs() {
  return (
    <svg aria-hidden="true" className="absolute h-0 w-0 overflow-hidden" focusable="false">
      <defs>
        <symbol id="google-reviews-google-logo" viewBox="0 0 24 24">
          <path
            d="M21.6 12.23c0-.71-.06-1.4-.18-2.07H12v3.92h5.38a4.6 4.6 0 0 1-2 3.02v2.54h3.24c1.9-1.75 2.98-4.33 2.98-7.41Z"
            fill="#4285F4"
          />
          <path
            d="M12 22c2.7 0 4.98-.9 6.64-2.43l-3.24-2.54c-.9.6-2.05.96-3.4.96-2.61 0-4.82-1.76-5.61-4.13H3.04v2.62A10 10 0 0 0 12 22Z"
            fill="#34A853"
          />
          <path
            d="M6.39 13.86A6.01 6.01 0 0 1 6.07 12c0-.65.11-1.28.32-1.86V7.52H3.04A10 10 0 0 0 2 12c0 1.61.38 3.14 1.04 4.48l3.35-2.62Z"
            fill="#FBBC05"
          />
          <path
            d="M12 6.01c1.47 0 2.79.5 3.82 1.5l2.87-2.87A9.65 9.65 0 0 0 12 2a10 10 0 0 0-8.96 5.52l3.35 2.62C7.18 7.77 9.39 6.01 12 6.01Z"
            fill="#EA4335"
          />
        </symbol>
        <symbol id="google-reviews-star-icon" viewBox="0 0 24 24">
          <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
        </symbol>
      </defs>
    </svg>
  )
}
