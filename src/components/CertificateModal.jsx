import { useCallback, useEffect, useRef } from 'react'
import { certificate } from '../data/content.js'

export default function CertificateModal({ open, onClose }) {
  const frameRef = useRef(null)
  const closeRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const previous =
      document.activeElement instanceof HTMLElement && document.activeElement !== document.body
        ? document.activeElement
        : document.querySelector('.award__zoom')
    const raf = window.requestAnimationFrame(() => closeRef.current?.focus())

    return () => {
      window.cancelAnimationFrame(raf)
      if (previous instanceof HTMLElement) previous.focus()
    }
  }, [open])

  useEffect(() => {
    if (!open) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== 'Tab' || !frameRef.current) return
      const focusables = frameRef.current.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      )
      if (!focusables.length) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [open, onClose])

  const onBackdrop = useCallback(
    (event) => {
      if (event.target === event.currentTarget) onClose()
    },
    [onClose],
  )

  if (!open) return null

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${certificate.label} — ${certificate.conference}`}
      onClick={onBackdrop}
    >
      <div className="lightbox__frame" ref={frameRef}>
        <div className="lightbox__bar">
          <span>
            {certificate.label} · {certificate.dates}
          </span>
          <button type="button" className="lightbox__close" onClick={onClose} ref={closeRef}>
            Close
            <span aria-hidden="true">✕</span>
          </button>
        </div>
        <img
          className="lightbox__img"
          src={certificate.image}
          alt={certificate.imageAlt}
          width="1080"
          height="883"
        />
      </div>
    </div>
  )
}
