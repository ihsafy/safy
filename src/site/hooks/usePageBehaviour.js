import { useEffect, useState } from 'react'

export function useRevealOnScroll() {
  useEffect(() => {
    const root = document.documentElement
    const items = [...document.querySelectorAll('[data-reveal]')]
    const revealAll = () => items.forEach((item) => item.classList.add('is-revealed'))

    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduced || !('IntersectionObserver' in window)) {
      revealAll()
      return undefined
    }

    const nearViewport = (item) => {
      const rect = item.getBoundingClientRect()
      return rect.top < window.innerHeight + 100 && rect.bottom > -100
    }

    const pending = []
    items.forEach((item) => {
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
      { rootMargin: '0px 0px -4% 0px', threshold: 0.05 },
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
      { rootMargin: '-30% 0px -60% 0px', threshold: [0, 0.2, 0.5] },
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
    const update = () => setScrolled(window.scrollY > offset)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [offset])

  return scrolled
}
