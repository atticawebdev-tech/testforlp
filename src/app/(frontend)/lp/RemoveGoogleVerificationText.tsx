'use client'

import { useEffect } from 'react'

const verificationText = 'google-site-verification: googleb4265f37e8f708f3.html'

function removeVerificationText() {
  for (const node of document.body.childNodes) {
    if (node.nodeType === Node.TEXT_NODE && node.textContent?.includes(verificationText)) {
      node.remove()
    }
  }
}

export function RemoveGoogleVerificationText() {
  useEffect(() => {
    removeVerificationText()

    const observer = new MutationObserver(removeVerificationText)
    observer.observe(document.body, { childList: true })
    const disconnectTimer = window.setTimeout(() => observer.disconnect(), 5000)

    return () => {
      window.clearTimeout(disconnectTimer)
      observer.disconnect()
    }
  }, [])

  return null
}
