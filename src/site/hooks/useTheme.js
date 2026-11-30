import { useCallback, useEffect, useState } from 'react'
import { defaultThemeId, findTheme, themes } from '../themes.js'

const storageKey = 'safy-theme'

function normalizeThemeId(value) {
  if (findTheme(value)) return value
  if (value === 'dark') return defaultThemeId
  if (value === 'light') return 'swiss-light'
  return defaultThemeId
}

function getInitialThemeId() {
  try {
    const saved = localStorage.getItem(storageKey)
    if (saved) return normalizeThemeId(saved)
  } catch {
    return normalizeThemeId(document.documentElement.dataset.theme)
  }
  return normalizeThemeId(document.documentElement.dataset.theme)
}

export function useTheme() {
  const [themeId, setThemeId] = useState(getInitialThemeId)
  const theme = findTheme(themeId) ?? themes[0]

  useEffect(() => {
    document.documentElement.dataset.theme = themeId
    document.documentElement.style.colorScheme = theme.mode
    try {
      localStorage.setItem(storageKey, themeId)
    } catch {
      return undefined
    }
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) {
      const bg = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim()
      if (bg) meta.setAttribute('content', bg)
    }
    return undefined
  }, [themeId, theme.mode])

  const selectTheme = useCallback((id) => {
    if (findTheme(id)) setThemeId(id)
  }, [])

  return { themeId, theme, themes, selectTheme }
}
