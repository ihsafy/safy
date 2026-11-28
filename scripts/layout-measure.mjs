import { chromium } from 'playwright-core'
import fs from 'node:fs'
import path from 'node:path'

const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const url = process.env.SITE_URL || 'http://127.0.0.1:4173/'
const outDir = process.argv[2]
const sizes = [
  [360, 800], [375, 812], [390, 844], [414, 896], [430, 932], [480, 900],
  [540, 900], [600, 900], [640, 900], [720, 900], [768, 1024], [800, 900],
  [900, 900], [1024, 768], [1100, 800], [1200, 800], [1280, 800],
  [1366, 768], [1440, 900], [1920, 1080],
]

fs.mkdirSync(outDir, { recursive: true })
const browser = await chromium.launch({ executablePath: chrome, headless: true })

for (const [width, height] of sizes) {
  const context = await browser.newContext({ viewport: { width, height }, isMobile: width <= 768 })
  const page = await context.newPage()
  await page.goto(url, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(250)

  const before = await page.evaluate(() => {
    const rect = (selector) => {
      const el = document.querySelector(selector)
      if (!el) return null
      const r = el.getBoundingClientRect()
      return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height), right: Math.round(r.right), bottom: Math.round(r.bottom) }
    }
    const style = (selector, prop) => {
      const el = document.querySelector(selector)
      return el ? getComputedStyle(el)[prop] : null
    }
    const containers = [...document.querySelectorAll('.container')].map((el) => {
      const r = el.getBoundingClientRect()
      return { parent: el.parentElement.className || el.parentElement.tagName, x: Math.round(r.x), right: Math.round(r.right), w: Math.round(r.width) }
    })
    return {
      viewport: window.innerWidth,
      docWidth: document.documentElement.scrollWidth,
      containers,
      navPill: rect('.nav-pill'),
      navRow: rect('.nav-links'),
      menuToggle: rect('.menu-toggle'),
      hero: rect('.hero'),
      heroGrid: rect('.hero__grid'),
      heroCopy: rect('.hero__copy'),
      heroName: rect('.hero-name'),
      heroNameStyle: {
        fontSize: style('.hero-name', 'fontSize'),
        lineHeight: style('.hero-name', 'lineHeight'),
        letterSpacing: style('.hero-name', 'letterSpacing'),
      },
      heroIntro: rect('.hero-intro'),
      heroImage: rect('.hero-photo'),
      heroFrame: rect('.hero-photo-frame'),
      heroActions: rect('.hero-actions'),
      contactHeading: rect('.contact-heading'),
      contactEmail: rect('.contact-email'),
      copyButton: rect('.copy-button'),
      contactLinks: rect('.contact-links'),
      footer: rect('.site-footer__inner'),
      sectionPadding: style('.section', 'paddingTop'),
      overflowEls: [...document.querySelectorAll('body *')].filter((el) => {
        const r = el.getBoundingClientRect()
        const s = getComputedStyle(el)
        const overflowHidden = (node) => {
          let p = node.parentElement
          while (p && p !== document.body) {
            if (['hidden', 'clip', 'auto', 'scroll'].includes(getComputedStyle(p).overflowX)) return true
            p = p.parentElement
          }
          return false
        }
        return s.display !== 'none' && s.position !== 'fixed' && !overflowHidden(el) && (r.right > innerWidth + 1 || r.left < -1)
      }).map((el) => `${el.tagName}.${String(el.className).split(' ')[0]}`).slice(0, 6),
    }
  })

  await page.evaluate(() => { window.location.hash = '#contact' })
  await page.waitForTimeout(450)
  const anchored = await page.evaluate(() => {
    const r = (selector) => {
      const el = document.querySelector(selector)
      if (!el) return null
      const rect = el.getBoundingClientRect()
      return { top: Math.round(rect.top), bottom: Math.round(rect.bottom), left: Math.round(rect.left), right: Math.round(rect.right) }
    }
    const nav = r('.nav-pill')
    const heading = r('.contact-heading')
    return {
      nav,
      heading,
      headingHiddenBehindNav: !!(nav && heading && heading.top < nav.bottom && heading.bottom > nav.top),
      scrollY: Math.round(window.scrollY),
    }
  })

  await page.screenshot({ path: path.join(outDir, `${width}x${height}.png`), fullPage: true })
  console.log(JSON.stringify({ width, height, before, anchored }))
  await context.close()
}

await browser.close()
