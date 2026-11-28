import { chromium } from 'playwright-core'
import fs from 'node:fs'
import path from 'node:path'

const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const url = process.env.SITE_URL || 'http://127.0.0.1:4173/'
const outDir = process.argv[2]
const widths = [360, 375, 390, 414, 430, 768, 1024, 1366, 1440, 1920]
const themes = ['light', 'dark']

if (!outDir) throw new Error('Usage: node scripts/v3-shots.mjs <out-dir>')
fs.mkdirSync(outDir, { recursive: true })
fs.mkdirSync(path.join(outDir, 'frames'), { recursive: true })

const browser = await chromium.launch({ executablePath: chrome, headless: true })

async function collect(page, theme, width) {
  return page.evaluate(
    ({ theme, width }) => {
      const vw = window.innerWidth
      const visible = (el) => {
        const style = getComputedStyle(el)
        return style.display !== 'none' && style.visibility !== 'hidden' && el.getBoundingClientRect().width > 0
      }
      const clippedByAncestor = (el) => {
        let parent = el.parentElement
        while (parent && parent !== document.body) {
          const style = getComputedStyle(parent)
          if (['hidden', 'clip', 'auto', 'scroll'].includes(style.overflowX)) return true
          parent = parent.parentElement
        }
        return false
      }
      const overflow = [...document.querySelectorAll('body *')]
        .filter((el) => {
          const rect = el.getBoundingClientRect()
          const style = getComputedStyle(el)
          return (
            visible(el) &&
            style.position !== 'fixed' &&
            !clippedByAncestor(el) &&
            (rect.right > vw + 1 || rect.left < -1)
          )
        })
        .slice(0, 8)
        .map((el) => `${el.tagName}.${String(el.className).split(' ')[0]}`)
      const clipped = [...document.querySelectorAll('h1,h2,h3,h4,p,li,dt,dd,a,button,span')]
        .filter((el) => {
          const style = getComputedStyle(el)
          return (
            visible(el) &&
            (style.overflowX === 'hidden' || style.textOverflow === 'ellipsis') &&
            el.scrollWidth > el.clientWidth + 2
          )
        })
        .slice(0, 8)
        .map((el) => `${el.tagName}.${String(el.className).split(' ')[0]}`)
      const smallTargets = [...document.querySelectorAll('a[href],button')]
        .filter((el) => {
          if (!visible(el)) return false
          const rect = el.getBoundingClientRect()
          if (rect.bottom < 0 || rect.top > window.innerHeight) return false
          return rect.height < 44 || rect.width < 44
        })
        .slice(0, 8)
        .map((el) => `${el.tagName}.${String(el.className).split(' ')[0]}:${Math.round(el.getBoundingClientRect().height)}`)
      const email = document.querySelector('.contact-email')
      const emailRect = email?.getBoundingClientRect()
      const hrefs = [...document.querySelectorAll('a[href]')]
        .map((el) => el.getAttribute('href'))
        .filter((href) => /^https?:/.test(href))
      const duplicateLinks = [...new Set(hrefs.filter((href, index) => hrefs.indexOf(href) !== index))]

      return {
        theme,
        width,
        resolvedTheme: document.documentElement.dataset.theme,
        scrollWidth: document.documentElement.scrollWidth,
        overflowPx: document.documentElement.scrollWidth - vw,
        overflow,
        clipped,
        smallTargets,
        brokenImages: [...document.images].filter((img) => !img.complete || img.naturalWidth === 0).length,
        images: document.images.length,
        h1: document.querySelectorAll('h1').length,
        experienceRows: document.querySelectorAll('[data-experience-row]').length,
        emailFont: email ? getComputedStyle(email).fontSize : null,
        emailWidth: emailRect ? Math.round(emailRect.width) : null,
        emailScrollW: email?.scrollWidth ?? null,
        emailClientW: email?.clientWidth ?? null,
        duplicateLinks,
      }
    },
    { theme, width },
  )
}

for (const theme of themes) {
  for (const width of widths) {
    const height = width <= 430 ? 844 : 900
    const context = await browser.newContext({ viewport: { width, height }, isMobile: width <= 768 })
    await context.addInitScript((value) => localStorage.setItem('safy-theme', value), theme)
    const page = await context.newPage()
    const errors = []
    page.on('pageerror', (error) => errors.push(`page: ${error.message}`))
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(`console: ${msg.text()}`)
    })
    page.on('requestfailed', (request) => {
      errors.push(`network: ${request.url()} ${request.failure()?.errorText || ''}`)
    })

    await page.goto(url, { waitUntil: 'domcontentloaded' })
    await page.evaluate(() => document.fonts.ready)
    await page.evaluate(async () => {
      const root = document.documentElement
      const previous = root.style.scrollBehavior
      root.style.scrollBehavior = 'auto'
      const step = Math.max(320, Math.round(window.innerHeight * 0.7))
      for (let y = 0; y < document.body.scrollHeight; y += step) {
        window.scrollTo(0, y)
        await new Promise((resolve) => setTimeout(resolve, 70))
      }
      window.scrollTo(0, 0)
      await new Promise((resolve) => setTimeout(resolve, 250))
      root.style.scrollBehavior = previous
    })
    await page.waitForTimeout(250)

    const metrics = await collect(page, theme, width)
    const shot = path.join(outDir, `${theme}-${width}.png`)
    await page.screenshot({ path: shot, fullPage: true })
    console.log(JSON.stringify({ ...metrics, errors, shot }))
    await context.close()
  }
}

const frameProfiles = [
  { name: 'desktop-light', width: 1440, height: 900, theme: 'light' },
  { name: 'desktop-dark', width: 1440, height: 900, theme: 'dark' },
  { name: 'mobile-light', width: 390, height: 844, theme: 'light' },
  { name: 'mobile-dark', width: 390, height: 844, theme: 'dark' },
]

for (const profile of frameProfiles) {
  const frameDir = path.join(outDir, 'frames', profile.name)
  fs.mkdirSync(frameDir, { recursive: true })
  const frameContext = await browser.newContext({
    viewport: { width: profile.width, height: profile.height },
    isMobile: profile.width <= 768,
  })
  await frameContext.addInitScript((theme) => localStorage.setItem('safy-theme', theme), profile.theme)
  const framePage = await frameContext.newPage()
  await framePage.goto(url, { waitUntil: 'domcontentloaded' })
  await framePage.evaluate(() => document.fonts.ready)
  const maxScroll = await framePage.evaluate(() => document.documentElement.scrollHeight - window.innerHeight)
  for (let index = 0; index < 6; index += 1) {
    const y = Math.round((maxScroll * index) / 5)
    await framePage.evaluate((value) => window.scrollTo({ top: value, behavior: 'instant' }), y)
    await framePage.waitForTimeout(420)
    await framePage.screenshot({ path: path.join(frameDir, `${String(index + 1).padStart(2, '0')}.png`) })
  }
  console.log(JSON.stringify({ frames: profile.name, count: 6, dir: frameDir }))
  await frameContext.close()
}
await browser.close()
