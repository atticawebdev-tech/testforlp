import { MessageCircle } from 'lucide-react'

import { AISENSY_WHATSAPP_URL } from '@/lib/whatsapp'

export function LandingWhatsAppPopup() {
  return (
    <a
      aria-label="Chat on WhatsApp with Attica Gold Company"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#18a957] text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#119347] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#45e78c]/45"
      href={AISENSY_WHATSAPP_URL}
      rel="noreferrer"
      target="_blank"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  )
}

