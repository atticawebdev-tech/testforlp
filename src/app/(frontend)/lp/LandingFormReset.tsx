'use client'

import { useEffect } from 'react'

const formResetKey = 'attica:lp:reset-form'

export function LandingFormReset() {
  useEffect(() => {
    if (window.sessionStorage.getItem(formResetKey) !== 'true') return

    window.sessionStorage.removeItem(formResetKey)

    const form = document.querySelector<HTMLFormElement>('#lp-valuation-form')
    if (!form) return

    form.reset()

    form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
      'input:not([type="hidden"]):not([type="submit"]):not([type="button"]), select, textarea',
    ).forEach((field) => {
      if (field instanceof HTMLInputElement && ['checkbox', 'radio'].includes(field.type)) {
        field.checked = false
      } else {
        field.value = ''
      }
    })
  }, [])

  return null
}
