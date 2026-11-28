import { useEffect, useRef, useState } from 'react'
import Icon from './Icon.jsx'
import { contact, identity, navigation } from '../../data/siteContent.js'
import { useActiveSection, useScrolled } from '../hooks/usePageBehaviour.js'
import { useTheme } from '../hooks/useTheme.js'

const sectionIds = navigation.map((item) => item.id)

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleRef = useRef(null)
  const overlayRef = useRef(null)
  const navRef = useRef(null)
  const indicatorRef = useRef(null)
  const linkRefs = useRef({})
  const activeId = useActiveSection(sectionIds)
  const scrolled = useScrolled(12)
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
    return () => document.body.classList.remove('menu-open')
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return undefined
    const onResize = () => {
      if (window.innerWidth > 1023) setMenuOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [menuOpen])

  useEffect(() => {
    const nav = navRef.current
    const indicator = indicatorRef.current
    if (!nav || !indicator) return undefined
    const updateIndicator = () => {
      const activeLink = linkRefs.current[activeId]
      if (!activeLink || getComputedStyle(nav).display === 'none') return
      const navRect = nav.getBoundingClientRect()
      const linkRect = activeLink.getBoundingClientRect()
      indicator.style.setProperty('--nav-x', `${linkRect.left - navRect.left}px`)
      indicator.style.setProperty('--nav-w', `${linkRect.width}px`)
      indicator.classList.add('is-visible')
    }
    updateIndicator()
    window.addEventListener('resize', updateIndicator)
    return () => window.removeEventListener('resize', updateIndicator)
  }, [activeId])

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
      <div className="nav-pill">
        <a
          className="wordmark"
          href="#top"
          aria-label={`${identity.name}, back to top`}
          onClick={() => setMenuOpen(false)}
        >
          {identity.shortName}
        </a>

        <nav className="nav-links" aria-label="Primary" ref={navRef}>
          <span className="nav-indicator" ref={indicatorRef} aria-hidden="true" />
          {navigation.map((item) => (
            <a
              href={`#${item.id}`}
              key={item.id}
              ref={(node) => {
                linkRefs.current[item.id] = node
              }}
              className={activeId === item.id ? 'is-current' : undefined}
              aria-current={activeId === item.id ? 'true' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>
          {contact.cv && (
            <a className="btn btn-secondary" href={contact.cv} target="_blank" rel="noopener noreferrer">
              Download CV
            </a>
          )}
          <button
            type="button"
            className="icon-btn menu-toggle"
            ref={toggleRef}
            aria-expanded={menuOpen}
            aria-controls="menu-overlay"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size={20} />
          </button>
        </div>
      </div>

      <div
        className={`menu-overlay${menuOpen ? ' is-open' : ''}`}
        id="menu-overlay"
        ref={overlayRef}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Mobile">
          {navigation.map((item) => (
            <a
              href={`#${item.id}`}
              key={item.id}
              tabIndex={menuOpen ? 0 : -1}
              className={activeId === item.id ? 'is-current' : undefined}
              aria-current={activeId === item.id ? 'true' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
