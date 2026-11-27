'use client'

import { useState } from 'react'

type Props = {
  faqs: Array<[string, string]>
}

export function FaqAccordion({ faqs }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="mt-10 w-full space-y-3">
      {faqs.map(([question, answer], index) => {
        const isOpen = openIndex === index
        const panelId = `lp-faq-panel-${index}`

        return (
          <div className="rounded-lg border border-neutral-200 bg-white" key={question}>
            <button
              aria-controls={panelId}
              aria-expanded={isOpen}
              className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left font-[family-name:var(--font-poppins)] text-sm font-bold"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              type="button"
            >
              <span>{question}</span>
              <span className={`text-[#d6a300] transition-transform ${isOpen ? 'rotate-45' : ''}`}>
                +
              </span>
            </button>
            {isOpen ? (
              <p className="px-5 pb-5 text-sm font-medium leading-6 text-neutral-600" id={panelId}>
                {answer}
              </p>
            ) : null}
          </div>
        )
      })}
    </div>
  )
}
