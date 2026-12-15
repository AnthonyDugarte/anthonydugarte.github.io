import type { Metadata } from 'next'
import Link from 'next/link'
import type { PropsWithChildren } from 'react'
import Analytics from '@/components/analytics'
import Icon from '@/components/icon'
import { profile } from '@/profile'
import '@/assets/css/index.css'

export const metadata: Metadata = {
  title: profile.name,
  description: profile.tagline,
  openGraph: {
    images: profile.avatar,
  },
  twitter: {
    card: 'summary',
  },
}

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html lang="en" className="min-h-full flex flex-col">
      <body className="flex-1 flex flex-col">
        <Analytics />

        <div className="flex-1 flex flex-col from-gray-50 via-blue-50 to-amber-50 bg-linear-to-br">
          <main className="flex-1 flex flex-col">{children}</main>

          <footer className="inset-shadow-sm bg-gray-50 pt-3 pb-4 flex flex-row justify-between px-8 sticky bottom-0">
            <div className="hidden md:block">
              <span>{new Date().getFullYear()}</span>
            </div>

            <div className="mx-auto md:mx-0 flex space-x-8">
              {profile.contactLinks.map(({ label, href, icon }) => (
                <Link
                  href={href}
                  key={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                >
                  <Icon
                    icon={icon}
                    className="w-6 h-6 transition-transform ease-out duration-300 hover:scale-110"
                  />
                </Link>
              ))}
            </div>
          </footer>
        </div>
      </body>
    </html>
  )
}
