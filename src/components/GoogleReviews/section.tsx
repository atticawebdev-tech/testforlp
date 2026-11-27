import { getPublicReviews } from '@/lib/publicReviews'

import { GoogleReviews } from '.'

export async function GoogleReviewsSection({
  autoSlide = false,
  contentClassName,
  hideArrows = false,
  rows = 3,
}: {
  autoSlide?: boolean
  contentClassName?: string
  hideArrows?: boolean
  rows?: 2 | 3
} = {}) {
  const reviews = await getPublicReviews()

  if (!reviews.length) return null

  return (
    <GoogleReviews
      autoSlide={autoSlide}
      contentClassName={contentClassName}
      hideArrows={hideArrows}
      reviews={reviews}
      rows={rows}
    />
  )
}
