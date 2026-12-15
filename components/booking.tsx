'use client'

import { faCalendarDays } from '@fortawesome/free-regular-svg-icons'
import Script from 'next/script'
import { useEffect } from 'react'
import { recordEvent } from './analytics'
import Icon from './icon'
import './booking.css'

declare global {
  interface Window {
    Calendly?: {
      initPopupWidget(options: { url: string }): void
    }
  }
}

export default function Booking({
  bookingAddress,
}: {
  bookingAddress: string
}) {
  useEffect(() => {
    const bookingOrigin = new URL(bookingAddress).origin

    const onMessage = (message: MessageEvent) => {
      if (message.origin !== bookingOrigin) return
      if (message.data?.event !== 'calendly.event_scheduled') return

      recordEvent('booking_scheduled')
    }

    window.addEventListener('message', onMessage)

    return () => window.removeEventListener('message', onMessage)
  }, [bookingAddress])

  return (
    <>
      <Script
        src="https://assets.calendly.com/assets/external/widget.js"
        strategy="lazyOnload"
      />

      <a
        href={bookingAddress}
        target="_blank"
        rel="noreferrer"
        onClick={(event) => {
          recordEvent('booking_opened')

          const isModifiedClick =
            event.metaKey || event.ctrlKey || event.shiftKey || event.altKey

          if (isModifiedClick || !window.Calendly) return

          event.preventDefault()
          window.Calendly.initPopupWidget({
            url: `${bookingAddress}?hide_landing_page_details=1`,
          })
        }}
        className="flex flex-row items-center cursor-pointer transition-transform ease-in-out duration-300 hover:scale-110"
      >
        <Icon icon={faCalendarDays} className="w-8 h-8" />
        &nbsp;
        <span className="font-mono text-lg font-semibold">Let&apos;s talk</span>
      </a>
    </>
  )
}
