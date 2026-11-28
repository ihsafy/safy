import { useCallback, useEffect, useRef, useState } from 'react'
import { nav, profile } from '../data/content.js'
import { useScrollSpy, useStuckHeader } from '../hooks.js'

const sectionIds = nav.map((item) => item.id)

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleRef = useRef(null)
  const menuRef = useRef(null)
  const activeId = useScrollSpy(sectionIds)
  const stuck = useStuckHeader(24)

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
    return () => document.body.classList.remove('menu-open')
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return undefined
    menuRef.current?.querySelector('a')?.focus()
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  return (
    <header className={`topbar${stuck ? ' is-stuck' : ''}`}>
      <div className="shell topbar__inner">
        <a className="brand" href="#top" aria-label={`${profile.name} — back to top`}>
          <span className="brand__mark" aria-hidden="true">
            IS
          </span>
          <span className="brand__text">
            <span className="brand__name">{profile.name}</span>
            <span className="brand__role">Software Engineer</span>
          </span>
        </a>

        <nav className="topnav" aria-label="Primary navigation">
          <ul>
            {nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={activeId === item.id ? 'is-active' : undefined}
                  aria-current={activeId === item.id ? 'true' : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a className="topbar__contact" href="#contact">
          Let&apos;s talk
          <span aria-hidden="true">↗</span>
        </a>

        <button
          type="button"
          className="menu-button"
          ref={toggleRef}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="menu-button__label">{menuOpen ? 'Close' : 'Menu'}</span>
          <span className="menu-button__lines" aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
      </div>

      <div
        className={`mobile-nav${menuOpen ? ' is-open' : ''}`}
        id="mobile-menu"
        ref={menuRef}
        aria-hidden={!menuOpen}
      >
        <nav className="mobile-nav__inner" aria-label="Mobile navigation">
          <ul>
            {nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  tabIndex={menuOpen ? 0 : -1}
                  className={activeId === item.id ? 'is-active' : undefined}
                  onClick={closeMenu}
                >
                  {item.label}
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mobile-nav__foot">{profile.location}</p>
        </nav>
      </div>
    </header>
  )
}
