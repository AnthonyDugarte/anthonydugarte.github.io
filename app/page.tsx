import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import CalendlyPopup from '@/components/calendly-popup'
import { profile } from '@/profile'

export const metadata: Metadata = {
  title: profile.name,
  description: profile.tagline,
  openGraph: {
    title: profile.name,
    description: profile.tagline,
  },
  twitter: {
    title: profile.name,
    card: 'summary_large_image',
    description: profile.tagline,
  },
}

export default function Home() {
  return (
    <main className="flex-1 flex flex-col space-y-12 pb-4 justify-center mb-32">
      <div className="mx-auto mt-12 rounded-full overflow-hidden shadow-md w-64 h-64 md:w-80 md:h-80 xl:w-96 xl:h-96">
        <Link href={`mailto:${profile.email}`} target="_blank" rel="noreferrer">
          <Image
            src={profile.avatar}
            alt="me"
            width={1024}
            height={1024}
            className="transition-transform ease-in-out duration-500 hover:scale-105"
          />
        </Link>
      </div>

      <div className="mx-auto">
        <CalendlyPopup bookingAddress={profile.bookingAddress} />
      </div>
    </main>
  )
}
