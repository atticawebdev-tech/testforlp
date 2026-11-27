import { PhoneCall } from 'lucide-react'
import type { CSSProperties, ReactNode } from 'react'

import { AISENSY_WHATSAPP_URL } from '@/lib/whatsapp'

const phoneUrl = 'tel:+918880300300'

const shape = { size: 64, x: -25, y: 77 }
const icons = { size: 41, verticalGap: 23, x: -1, y: 208 }
const svgAspectRatio = 434 / 77

export function LandingContactRailTuner({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center">
      {children}
      <div className="relative h-[260px] w-[42px] shrink-0" aria-label="Quick contact options">
        {/* eslint-disable-next-line @next/next/no-img-element -- Decorative SVG supplied for this contact rail. */}
        <img
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute max-w-none"
          src="/Nesvgshapeforbuttons.svg"
          style={{
            height: shape.size * svgAspectRatio,
            left: shape.x,
            top: shape.y,
            width: shape.size,
          }}
        />
        <a
          aria-label="Check your gold value on WhatsApp"
          className="absolute inline-flex items-center justify-center rounded-full bg-[#18a957] text-white transition-colors hover:bg-[#119347] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#45e78c]/45"
          href={AISENSY_WHATSAPP_URL}
          id="lp-whatsapp-button"
          rel="noreferrer"
          style={buttonStyle(icons.size, icons.x, icons.y)}
          target="_blank"
          title="WhatsApp us for your gold value"
        >
          <WhatsAppIcon size={Math.max(17, Math.round(icons.size * 0.4))} />
        </a>
        <a
          aria-label="Call Attica Gold Company at +91 8880 300 300"
          className="absolute inline-flex items-center justify-center rounded-full bg-[#d4a600] text-white transition-colors hover:bg-[#ebc000] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffe36b]/50"
          href={phoneUrl}
          style={buttonStyle(icons.size, icons.x, icons.y + icons.size + icons.verticalGap)}
          title="Call +91 8880 300 300"
        >
          <PhoneCall
            className="fill-white"
            style={{
              height: Math.max(17, icons.size * 0.4),
              width: Math.max(17, icons.size * 0.4),
            }}
          />
        </a>
      </div>
    </div>
  )
}

function buttonStyle(size: number, x: number, y: number): CSSProperties {
  return { height: size, left: x, top: y, width: size }
}

function WhatsAppIcon({ size }: { size: number }) {
  return (
    <svg aria-hidden="true" height={size} viewBox="0 0 24 24" width={size}>
      <path d="M12 2a10 10 0 0 0-8.67 14.98L2 22l5.13-1.32A10 10 0 1 0 12 2Z" fill="currentColor" />
      <path
        d="M8.08 6.87c.18-.4.37-.41.68-.42h.58c.18 0 .37.07.47.35l.94 2.29c.1.26.07.48-.1.7l-.72.91c-.17.2-.13.42-.02.61.71 1.22 1.72 2.2 2.94 2.88.22.12.43.14.6-.07l.94-1.14c.2-.24.41-.3.68-.18l2.18 1.03c.27.13.45.24.48.45.03.2-.04 1.18-.55 1.82-.52.64-1.5 1.22-2.85 1.22-1.33 0-3.32-.68-5.37-2.5-1.62-1.43-2.72-3.2-3.05-4.43-.34-1.23-.08-2.2.4-2.78.28-.35.6-.6.77-.74Z"
        fill="#18a957"
      />
    </svg>
  )
}
