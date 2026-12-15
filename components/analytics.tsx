import Script from 'next/script'

declare global {
  interface Window {
    dataLayer?: unknown[]
  }
}

const measurementId = 'G-GMDSNYHR5E'

// Queues a command for Google's script, which reads a command only when it is
// an `arguments` object and ignores an array.
function gtag(..._command: unknown[]) {
  // biome-ignore lint/complexity/noArguments: Google's script ignores a command pushed as an array
  window.dataLayer?.push(arguments)
}

// The Tag Manager container has no tag for custom events, so an event reaches
// Analytics only when it is addressed to the measurement ID.
export function recordEvent(name: string) {
  gtag('event', name, { send_to: measurementId })
}

export default function Analytics() {
  return (
    <Script id="g-tag_manager">
      {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-5QS7WKQ');`}
    </Script>
  )
}
