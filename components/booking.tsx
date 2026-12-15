'use client'

import Image from 'next/image'
import Script from 'next/script'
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
        <Image
          src="/icons/calendar.svg"
          className="w-8 h-8"
          alt=""
          width={32}
          height={32}
        />
        &nbsp;
        <span className="font-mono text-lg font-semibold">Let&apos;s talk</span>
      </a>
    </>
  )
}
