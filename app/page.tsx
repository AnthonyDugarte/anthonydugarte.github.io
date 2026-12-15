import Image from 'next/image'
import Link from 'next/link'
import Booking from '@/components/booking'
import { profile } from '@/profile'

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
        <Booking bookingAddress={profile.bookingAddress} />
      </div>
    </main>
  )
}
