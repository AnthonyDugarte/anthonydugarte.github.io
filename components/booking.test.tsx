import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import Booking from './booking'

afterEach(() => {
  cleanup()
  delete window.Calendly
})

// Stands in for Calendly's script having arrived.
function calendlyScriptPresent() {
  const initPopupWidget = vi.fn()
  window.Calendly = { initPopupWidget }

  return initPopupWidget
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
