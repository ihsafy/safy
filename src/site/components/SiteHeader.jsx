import { useEffect, useRef, useState } from 'react'
import { identity, navigation } from '../../data/siteContent.js'
import { useActiveSection, useScrolled } from '../hooks/usePageBehaviour.js'

const sectionIds = navigation.map((item) => item.id)

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleRef = useRef(null)
  const overlayRef = useRef(null)
  const activeId = useActiveSection(sectionIds)
  const scrolled = useScrolled()

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
    return () => document.body.classList.remove('menu-open')
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return undefined
    const focusFrame = requestAnimationFrame(() => {
      overlayRef.current?.querySelector('a')?.focus()
    })
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
        return
      }
      if (event.key !== 'Tab') return
      const focusables = overlayRef.current?.querySelectorAll('a[href], button')
      if (!focusables?.length) return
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
    return () => {
      cancelAnimationFrame(focusFrame)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container site-header__inner">
        <a className="wordmark" href="#top" aria-label={`${identity.name}, back to top`}>
          {identity.name}
        </a>

        <nav className="header-nav" aria-label="Primary">
          <ul>
            {navigation.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={activeId === item.id ? 'is-current' : undefined}
                  aria-current={activeId === item.id ? 'true' : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="menu-toggle"
          ref={toggleRef}
          aria-expanded={menuOpen}
          aria-controls="menu-overlay"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      <div
        className={`menu-overlay${menuOpen ? ' is-open' : ''}`}
        id="menu-overlay"
        ref={overlayRef}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Mobile">
          <ul>
            {navigation.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  tabIndex={menuOpen ? 0 : -1}
                  className={activeId === item.id ? 'is-current' : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
