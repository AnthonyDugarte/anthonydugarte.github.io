import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import Booking from './booking'

afterEach(() => {
  cleanup()
  delete window.Calendly
  delete window.dataLayer
})

// Stands in for Calendly's script having arrived.
function calendlyScriptPresent() {
  const initPopupWidget = vi.fn()
  window.Calendly = { initPopupWidget }

  return initPopupWidget
}

// Stands in for the Tag Manager snippet having run. The returned function
// lists the commands Google's script would act on: it reads a command only
// when it was pushed as an `arguments` object, and ignores an array.
function dataLayerPresent() {
  const dataLayer: unknown[] = []
  window.dataLayer = dataLayer

  return () =>
    dataLayer
      .filter(
        (entry) =>
          Object.prototype.toString.call(entry) === '[object Arguments]',
      )
      .map((entry) => Array.from(entry as ArrayLike<unknown>))
}

// The command that makes Google's script send an event to Analytics, with no
// parameters of its own.
function analyticsEvent(name: string) {
  return ['event', name, { send_to: 'G-GMDSNYHR5E' }]
}

function renderBooking() {
  render(<Booking bookingAddress="https://calendly.com/someone" />)

  return screen.getByRole('link', { name: "Let's talk" })
}

// Clicks the link the way a visitor would and reports whether the booking
// module intercepted the click. Anything the click handler throws fails the
// test. The browser's own navigation is stopped after the fact, because the
// test environment cannot follow links.
function click(link: HTMLElement, init?: MouseEventInit) {
  let intercepted = false
  const errors: unknown[] = []

  const onClick = (event: MouseEvent) => {
    intercepted = event.defaultPrevented
    event.preventDefault()
  }
  const onError = (event: ErrorEvent) => {
    errors.push(event.error)
    event.preventDefault()
  }

  document.addEventListener('click', onClick)
  window.addEventListener('error', onError)
  fireEvent.click(link, init)
  document.removeEventListener('click', onClick)
  window.removeEventListener('error', onError)

  if (errors.length > 0) throw errors[0]

  return { intercepted }
}

// Delivers a message to the page the way the browser does when another window
// posts one. Anything a listener throws fails the test.
function receiveMessage(origin: string, data: unknown) {
  const errors: unknown[] = []

  const onError = (event: ErrorEvent) => {
    errors.push(event.error)
    event.preventDefault()
  }

  window.addEventListener('error', onError)
  window.dispatchEvent(new MessageEvent('message', { origin, data }))
  window.removeEventListener('error', onError)

  if (errors.length > 0) throw errors[0]
}

test('"Let\'s talk" links to the booking address it was given, in a new tab', () => {
  const link = renderBooking()

  expect(link.getAttribute('href')).toBe('https://calendly.com/someone')
  expect(link.getAttribute('target')).toBe('_blank')
})

test("a click follows the link, and nothing throws, when Calendly's script is absent", () => {
  const link = renderBooking()

  const outcome = click(link)

  expect(outcome.intercepted).toBe(false)
})

test("a click opens Calendly's popup instead of following the link when the script is present", () => {
  const initPopupWidget = calendlyScriptPresent()
  const link = renderBooking()

  const outcome = click(link)

  expect(initPopupWidget).toHaveBeenCalledExactlyOnceWith({
    url: 'https://calendly.com/someone?hide_landing_page_details=1',
  })
  expect(outcome.intercepted).toBe(true)
})

test.for(['metaKey', 'ctrlKey', 'shiftKey', 'altKey'] as const)(
  'a click with %s held follows the link even when the script is present',
  (modifier) => {
    const initPopupWidget = calendlyScriptPresent()
    const link = renderBooking()

    const outcome = click(link, { [modifier]: true })

    expect(initPopupWidget).not.toHaveBeenCalled()
    expect(outcome.intercepted).toBe(false)
  },
)

test('a click that opens the popup records booking_opened once', () => {
  const commands = dataLayerPresent()
  calendlyScriptPresent()
  const link = renderBooking()

  click(link)

  expect(commands()).toEqual([analyticsEvent('booking_opened')])
})

test("a click that follows the link records booking_opened once when Calendly's script is absent", () => {
  const commands = dataLayerPresent()
  const link = renderBooking()

  const outcome = click(link)

  expect(commands()).toEqual([analyticsEvent('booking_opened')])
  expect(outcome.intercepted).toBe(false)
})

test("Calendly's event_scheduled message from the origin of the booking address records booking_scheduled once", () => {
  const commands = dataLayerPresent()
  renderBooking()

  receiveMessage('https://calendly.com', {
    event: 'calendly.event_scheduled',
    payload: {
      event: { uri: 'https://api.calendly.com/scheduled_events/abc' },
      invitee: {
        uri: 'https://api.calendly.com/scheduled_events/abc/invitees/def',
      },
    },
  })

  expect(commands()).toEqual([analyticsEvent('booking_scheduled')])
})

test('the same message from another origin records nothing', () => {
  const commands = dataLayerPresent()
  renderBooking()

  receiveMessage('https://calendly.com.example', {
    event: 'calendly.event_scheduled',
    payload: {},
  })

  expect(commands()).toEqual([])
})

test('another Calendly message from the origin of the booking address records nothing', () => {
  const commands = dataLayerPresent()
  renderBooking()

  receiveMessage('https://calendly.com', {
    event: 'calendly.profile_page_viewed',
    payload: {},
  })

  expect(commands()).toEqual([])
})

test('a click and an event_scheduled message throw nothing when the page has no dataLayer', () => {
  calendlyScriptPresent()
  const link = renderBooking()

  click(link)
  receiveMessage('https://calendly.com', {
    event: 'calendly.event_scheduled',
    payload: {},
  })
})

test('an event_scheduled message records nothing once the booking module has left the page', () => {
  const commands = dataLayerPresent()
  renderBooking()
  cleanup()

  receiveMessage('https://calendly.com', {
    event: 'calendly.event_scheduled',
    payload: {},
  })

  expect(commands()).toEqual([])
})
