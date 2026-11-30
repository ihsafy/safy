import { useEffect, useRef, useState } from 'react'
import Icon from './Icon.jsx'
import { contact, identity, navigation } from '../../data/siteContent.js'
import { useActiveSection, useScrolled } from '../hooks/usePageBehaviour.js'
import { useTheme } from '../hooks/useTheme.js'
import { themeGroups } from '../themes.js'

const sectionIds = navigation.map((item) => item.id)

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [themeOpen, setThemeOpen] = useState(false)
  const toggleRef = useRef(null)
  const overlayRef = useRef(null)
  const navRef = useRef(null)
  const indicatorRef = useRef(null)
  const linkRefs = useRef({})
  const themePickerRef = useRef(null)
  const themeTriggerRef = useRef(null)
  const themeOptionRefs = useRef({})
  const activeId = useActiveSection(sectionIds)
  const scrolled = useScrolled(12)
  const { theme, themes, selectTheme } = useTheme()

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
    const focusTimer = window.setTimeout(() => {
      overlayRef.current?.querySelector('a')?.focus()
    }, 0)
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
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  useEffect(() => {
    if (!themeOpen) return undefined
    const onPointerDown = (event) => {
      if (!themePickerRef.current?.contains(event.target)) setThemeOpen(false)
    }
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      event.preventDefault()
      setThemeOpen(false)
      themeTriggerRef.current?.focus()
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [themeOpen])

  const closeThemePicker = () => {
    setThemeOpen(false)
    themeTriggerRef.current?.focus()
  }

  const openThemePicker = () => {
    setMenuOpen(false)
    setThemeOpen(true)
    requestAnimationFrame(() => themeOptionRefs.current[theme.id]?.focus())
  }

  const handleThemeTriggerClick = () => {
    if (themeOpen) closeThemePicker()
    else openThemePicker()
  }

  const handleThemeTriggerKeyDown = (event) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
    event.preventDefault()
    openThemePicker()
  }

  const handleThemeMenuKeyDown = (event) => {
    const ids = themes.map((item) => item.id)
    const currentId = event.target.dataset.themeId
    const currentIndex = ids.indexOf(currentId)
    let nextIndex = null

    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      nextIndex = currentIndex < 0 ? 0 : (currentIndex + 1) % ids.length
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextIndex = currentIndex <= 0 ? ids.length - 1 : currentIndex - 1
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = ids.length - 1
    }

    if (nextIndex === null) return
    event.preventDefault()
    themeOptionRefs.current[ids[nextIndex]]?.focus()
  }

  const handleThemeSelect = (id) => {
    selectTheme(id)
    closeThemePicker()
  }

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="nav-pill">
        <a
          className="wordmark"
          href="#top"
          aria-label={`${identity.name}, back to top`}
          onClick={() => {
            setMenuOpen(false)
            setThemeOpen(false)
          }}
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
              onClick={() => setThemeOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <div className="theme-picker" ref={themePickerRef}>
            <button
              type="button"
              className="icon-btn theme-trigger"
              ref={themeTriggerRef}
              onClick={handleThemeTriggerClick}
              onKeyDown={handleThemeTriggerKeyDown}
              aria-label={`Choose theme. Current theme: ${theme.name}`}
              aria-haspopup="menu"
              aria-expanded={themeOpen}
              aria-controls="theme-popover"
            >
              <Icon name={theme.mode === 'dark' ? 'moon' : 'sun'} />
            </button>
            <div
              className={`theme-popover${themeOpen ? ' is-open' : ''}`}
              id="theme-popover"
              role="menu"
              aria-label="Theme selection"
              aria-hidden={!themeOpen}
              onKeyDown={handleThemeMenuKeyDown}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setThemeOpen(false)
              }}
            >
              {themeGroups.map((group, groupIndex) => (
                <div className="theme-group" key={group.label} role="group" aria-labelledby={`theme-group-label-${groupIndex}`}>
                  <p className="theme-group__label" id={`theme-group-label-${groupIndex}`}>
                    {group.label}
                  </p>
                  <div className="theme-options">
                    {group.themes.map((option) => {
                      const selected = theme.id === option.id
                      return (
                        <button
                          type="button"
                          className="theme-option"
                          role="menuitemradio"
                          aria-checked={selected}
                          data-theme-id={option.id}
                          title={option.name}
                          tabIndex={themeOpen ? 0 : -1}
                          key={option.id}
                          ref={(node) => {
                            themeOptionRefs.current[option.id] = node
                          }}
                          onClick={() => handleThemeSelect(option.id)}
                        >
                          <span className="theme-swatch" data-theme={option.id} aria-hidden="true">
                            <span className="theme-swatch__bg" />
                            <span className="theme-swatch__surface" />
                            <span className="theme-swatch__accent" />
                          </span>
                          <span className="theme-option__name">{option.name}</span>
                          {selected && <Icon name="check" size={14} />}
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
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
            onClick={() => {
              setThemeOpen(false)
              setMenuOpen((open) => !open)
            }}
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
