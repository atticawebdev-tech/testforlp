import type { GoogleReview } from '@/components/GoogleReviews'

const DEFAULT_PUBLIC_REVIEWS_API_URL =
  'https://seo.atticagoldcompany.com/api/public/reviews/attica-website'

type PublicReview = {
  branch?: string
  id: number
  name: string
  text: string
  rating: number
  date: string
}

type PublicReviewsResponse = {
  site: string
  count: number
  reviews: PublicReview[]
}

export async function getPublicReviews(limit = 20): Promise<GoogleReview[]> {
  const apiURL = process.env.PUBLIC_REVIEWS_API_URL || DEFAULT_PUBLIC_REVIEWS_API_URL
  const url = new URL(apiURL)
  url.searchParams.set('limit', String(limit))

  try {
    const response = await fetch(url, {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(3000),
      ...(process.env.NODE_ENV === 'development'
        ? { cache: 'no-store' as const }
        : { next: { revalidate: 300 } }),
    })

    if (!response.ok) {
      console.error(`Public reviews API returned ${response.status}.`)
      return []
    }

    const payload = (await response.json()) as PublicReviewsResponse
    if (!Array.isArray(payload.reviews)) return []

    return payload.reviews
      .filter(
        (review) =>
          review &&
          typeof review.id === 'number' &&
          typeof review.name === 'string' &&
          typeof review.text === 'string' &&
          review.rating === 5 &&
          typeof review.date === 'string',
      )
      .map((review) => ({
        id: review.id,
        author: review.name,
        branch: getReviewBranchName(review.branch),
        text: review.text,
        rating: review.rating,
        date: review.date,
      }))
  } catch (error) {
    console.error('Could not load public reviews.', error)
    return []
  }
}

function getReviewBranchName(branch: unknown) {
  if (typeof branch !== 'string') return ''

  const value = branch.trim()
  const location = value.replace(/^attica gold company\s*[-–—]\s*gold buyers?\s+in\s+/i, '').trim()

  return location || value
}
