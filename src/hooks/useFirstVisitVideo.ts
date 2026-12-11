import { useCallback, useEffect, useState } from 'react'

const SEEN_KEY = 'hydrgel_video_seen'

/** The home hero is a 5-second reveal that plays once. Opening sooner would cover it. */
const FIRST_OPEN_DELAY_MS = 5500

/** A short pause after the cookie card closes, so the two do not read as one event. */
const AFTER_COOKIE_CARD_MS = 600

/** Class of the cookie card that public/ga-consent.js adds to <body>. */
const COOKIE_CARD = '.gbc'

/** Set once the video has opened in this page load, by the timer or by a click. */
let openedThisLoad = false

/** true or false from storage; null when storage is blocked. */
function readSeen(): boolean | null {
  try {
    return window.localStorage.getItem(SEEN_KEY) === '1'
  } catch {
    return null
  }
}

function markSeen() {
  openedThisLoad = true
  try {
    window.localStorage.setItem(SEEN_KEY, '1')
  } catch {
    /* storage blocked: openedThisLoad still stops a second popup in this page load */
  }
}

/**
 * Open state for the home page video.
 *
 * A new visitor gets the video once, as a popup, after the hero reveal ends.
 * If the cookie card is on screen then, the popup waits until the visitor has
 * answered it: the dialog traps focus, so a keyboard user could not reach the
 * card behind it. "New" means no record on this device. When storage is
 * blocked there is no record to keep, so the popup does not open at all
 * rather than on every visit.
 *
 * `play` opens it from the thumbnail and starts playback, because the click
 * is a user gesture that permits autoplay with sound.
 */
export function useFirstVisitVideo() {
  const [state, setState] = useState({ open: false, autoplay: false })

  useEffect(() => {
    if (openedThisLoad || readSeen() !== false) return

    let observer: MutationObserver | undefined
    const show = () => {
      if (openedThisLoad) return
      markSeen()
      setState({ open: true, autoplay: false })
    }

    const showOrWaitForCookieCard = () => {
      if (!document.querySelector(COOKIE_CARD)) {
        show()
        return
      }
      observer = new MutationObserver(() => {
        if (document.querySelector(COOKIE_CARD)) return
        observer?.disconnect()
        observer = undefined
        timer = window.setTimeout(show, AFTER_COOKIE_CARD_MS)
      })
      observer.observe(document.body, { childList: true })
    }

    let timer = window.setTimeout(() => {
      // ga-consent.js is a deferred script, and deferred scripts all run
      // before DOMContentLoaded. While the document is still loading, the
      // cookie card may not exist yet, so its absence proves nothing.
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', showOrWaitForCookieCard, { once: true })
        return
      }
      showOrWaitForCookieCard()
    }, FIRST_OPEN_DELAY_MS)

    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('DOMContentLoaded', showOrWaitForCookieCard)
      observer?.disconnect()
    }
  }, [])

  const play = useCallback(() => {
    markSeen()
    setState({ open: true, autoplay: true })
  }, [])

  const close = useCallback(() => setState({ open: false, autoplay: false }), [])

  return { ...state, play, close }
}
