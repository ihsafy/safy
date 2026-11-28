import { useEffect, useState } from 'react'

const prefersReducedMotion = () =>
  typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function useRevealOnScroll() {
  useEffect(() => {
    const root = document.documentElement
    const items = [...document.querySelectorAll('[data-reveal]')]
    const revealAll = () => items.forEach((item) => item.classList.add('is-revealed'))

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      root.classList.add('reveal-ready')
      revealAll()
      return undefined
    }

    const nearViewport = (item) => {
      const rect = item.getBoundingClientRect()
      return rect.top < window.innerHeight + 120 && rect.bottom > -120
    }

    const pending = []
    items.forEach((item, index) => {
      if (item.hasAttribute('data-stagger') && !item.style.getPropertyValue('--reveal-delay')) {
        item.style.setProperty('--reveal-delay', `${(index % 6) * 70}ms`)
      }
      if (nearViewport(item)) item.classList.add('is-revealed')
      else pending.push(item)
    })

    if (pending.length) root.classList.add('reveal-ready')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-revealed')
          observer.unobserve(entry.target)
        })
      },
      { rootMargin: '0px 0px -5% 0px', threshold: 0.08 },
    )

    pending.forEach((item) => observer.observe(item))
    const failsafe = window.setTimeout(revealAll, 2500)

    return () => {
      observer.disconnect()
      window.clearTimeout(failsafe)
      root.classList.remove('reveal-ready')
    }
  }, [])
}

export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible.length) setActive(visible[0].target.id)
      },
      { rootMargin: '-28% 0px -58% 0px', threshold: [0, 0.2, 0.5] },
    )
    ids.forEach((id) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [ids.join('|')])

  return active
}

export function useScrolled(offset = 8) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    let frame = 0
    const update = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > offset)
        frame = 0
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => {
      window.removeEventListener('scroll', update)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [offset])

  return scrolled
}

export function useScrollProgress() {
  useEffect(() => {
    let frame = 0
    const update = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight
        const value = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
        document.documentElement.style.setProperty('--scroll-progress', value.toFixed(4))
        frame = 0
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])
}

export function usePointerEffects() {
  useEffect(() => {
    if (prefersReducedMotion()) return undefined
    const finePointer = typeof window.matchMedia === 'function' && window.matchMedia('(pointer: fine)').matches
    const dot = document.querySelector('.cursor-dot')
    const ring = document.querySelector('.cursor-ring')
    let pointerX = -100
    let pointerY = -100
    let ringX = -100
    let ringY = -100
    let frame = 0

    const renderCursor = () => {
      ringX += (pointerX - ringX) * 0.18
      ringY += (pointerY - ringY) * 0.18
      if (dot) dot.style.transform = `translate3d(${pointerX - 3}px, ${pointerY - 3}px, 0)`
      if (ring) ring.style.transform = `translate3d(${ringX - 17}px, ${ringY - 17}px, 0)`
      frame = window.requestAnimationFrame(renderCursor)
    }

    if (finePointer && dot && ring) {
      document.body.classList.add('cursor-enabled')
      frame = window.requestAnimationFrame(renderCursor)
    }

    const onPointerMove = (event) => {
      if (!finePointer) return
      pointerX = event.clientX
      pointerY = event.clientY
      const interactive = event.target.closest?.('a, button, [data-magnetic], [data-tilt]')
      document.body.classList.toggle('cursor-hover', Boolean(interactive))
    }

    const magneticTargets = finePointer ? [...document.querySelectorAll('[data-magnetic]')] : []
    const tiltTargets = finePointer ? [...document.querySelectorAll('[data-tilt]')] : []

    const onMagneticMove = (event) => {
      const el = event.currentTarget
      const rect = el.getBoundingClientRect()
      const x = (event.clientX - rect.left - rect.width / 2) * 0.12
      const y = (event.clientY - rect.top - rect.height / 2) * 0.12
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`
    }
    const onMagneticLeave = (event) => {
      event.currentTarget.style.transform = ''
    }

    const onTiltMove = (event) => {
      const el = event.currentTarget
      const rect = el.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width - 0.5
      const y = (event.clientY - rect.top) / rect.height - 0.5
      el.style.setProperty('--tilt-x', `${(x * -6).toFixed(2)}deg`)
      el.style.setProperty('--tilt-y', `${(y * 6).toFixed(2)}deg`)
    }
    const onTiltLeave = (event) => {
      event.currentTarget.style.setProperty('--tilt-x', '0deg')
      event.currentTarget.style.setProperty('--tilt-y', '0deg')
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    magneticTargets.forEach((el) => {
      el.addEventListener('pointermove', onMagneticMove)
      el.addEventListener('pointerleave', onMagneticLeave)
    })
    tiltTargets.forEach((el) => {
      el.addEventListener('pointermove', onTiltMove)
      el.addEventListener('pointerleave', onTiltLeave)
    })

    return () => {
      document.body.classList.remove('cursor-enabled', 'cursor-hover')
      window.removeEventListener('pointermove', onPointerMove)
      magneticTargets.forEach((el) => {
        el.removeEventListener('pointermove', onMagneticMove)
        el.removeEventListener('pointerleave', onMagneticLeave)
      })
      tiltTargets.forEach((el) => {
        el.removeEventListener('pointermove', onTiltMove)
        el.removeEventListener('pointerleave', onTiltLeave)
      })
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])
}
