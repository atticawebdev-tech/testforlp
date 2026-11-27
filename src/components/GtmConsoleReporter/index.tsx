'use client'

import { useEffect } from 'react'

type GtmWindow = Window & {
  dataLayer?: Array<{ event?: unknown } | unknown>
  google_tag_manager?: Record<string, unknown>
}

export function GtmConsoleReporter({ page }: { page: string }) {
  useEffect(() => {
    let idleId = 0
    const runReport = () => {
      const gtmWindow = window as GtmWindow
      const scriptSources = Array.from(document.scripts)
        .map((script) => script.src)
        .filter((source) => source.includes('googletagmanager.com/gtm.js'))
      const resourceSources = performance
        .getEntriesByType('resource')
        .map((entry) => entry.name)
        .filter((source) => source.includes('googletagmanager.com/gtm.js'))
      const srcIds = [...scriptSources, ...resourceSources]
        .flatMap((source) => source.match(/GTM-[A-Z0-9]+/gi) || [])
      const runtimeIds = Object.keys(gtmWindow.google_tag_manager || {}).filter((key) =>
        /^GTM-[A-Z0-9]+$/i.test(key),
      )
      const containerIds = Array.from(new Set([...srcIds, ...runtimeIds])).sort()
      const dataLayerEvents = Array.from(
        new Set(
          (gtmWindow.dataLayer || [])
            .map((entry) =>
              typeof entry === 'object' && entry && 'event' in entry ? entry.event : undefined,
            )
            .filter((event): event is string => typeof event === 'string'),
        ),
      )

      console.info(`[GTM][${page}] Connected containers`, {
        containerIds,
        dataLayerEvents,
        scriptSources: Array.from(new Set([...scriptSources, ...resourceSources])),
      })
    }

    const report = window.setTimeout(() => {
      if (typeof window.requestIdleCallback === 'function') {
        idleId = window.requestIdleCallback(runReport, { timeout: 2000 })
      } else {
        runReport()
      }
    }, 2500)

    return () => {
      window.clearTimeout(report)
      if (idleId && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId)
      }
    }
  }, [page])

  return null
}
