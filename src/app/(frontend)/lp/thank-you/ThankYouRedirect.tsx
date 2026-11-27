'use client'

import { useEffect, useState } from 'react'

const destination = '/lp/'
const redirectDelay = 6000
const formResetKey = 'attica:lp:reset-form'

export function ThankYouRedirect() {
  const [secondsRemaining, setSecondsRemaining] = useState(redirectDelay / 1000)

  useEffect(() => {
    const countdown = window.setInterval(() => {
      setSecondsRemaining((current) => Math.max(0, current - 1))
    }, 1000)
    const redirect = window.setTimeout(() => {
      window.sessionStorage.setItem(formResetKey, 'true')
      window.location.replace(destination)
    }, redirectDelay)

    return () => {
      window.clearInterval(countdown)
      window.clearTimeout(redirect)
    }
  }, [])

  return (
    <p className="mt-5 text-sm leading-6 text-neutral-500" aria-live="polite">
      Redirecting back to the landing page in {secondsRemaining}{' '}
      {secondsRemaining === 1 ? 'second' : 'seconds'}.
    </p>
  )
}
