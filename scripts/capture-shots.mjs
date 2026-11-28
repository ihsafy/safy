import { chromium } from 'playwright-core'
import fs from 'node:fs'
import path from 'node:path'

const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const url = process.env.SITE_URL || 'http://127.0.0.1:4173/'
const outDir = process.argv[2]
const prefix = process.argv[3] || 'shot'
const widths = [360, 375, 390, 414, 430, 768, 1024, 1366, 1440, 1920]

if (!outDir) throw new Error('Usage: node scripts/capture-shots.mjs <out-dir> <prefix>')
fs.mkdirSync(outDir, { recursive: true })

const browser = await chromium.launch({ executablePath: chrome, headless: true })

for (const width of widths) {
  const height = width <= 430 ? 800 : 900
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 1,
    isMobile: width <= 768,
  })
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
  await page.waitForTimeout(500)
  await page.evaluate(async () => {
    const root = document.documentElement
    const previous = root.style.scrollBehavior
    root.style.scrollBehavior = 'auto'
    const step = Math.max(320, Math.round(window.innerHeight * 0.75))
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y)
      await new Promise((resolve) => setTimeout(resolve, 80))
    }
    window.scrollTo(0, 0)
    await new Promise((resolve) => setTimeout(resolve, 200))
    root.style.scrollBehavior = previous
  })
  await page.waitForTimeout(400)

  const metrics = await page.evaluate(() => {
    const vw = window.innerWidth
    const overflow = [...document.querySelectorAll('body *')]
      .filter((el) => {
        const rect = el.getBoundingClientRect()
        const style = getComputedStyle(el)
        return (
          rect.width > 0 &&
          style.position !== 'fixed' &&
          (rect.right > vw + 1 || rect.left < -1)
        )
      })
      .slice(0, 8)
      .map((el) => `${el.tagName}.${String(el.className).split(' ')[0]}`)
    const clipped = [...document.querySelectorAll('h1,h2,h3,p,li,dt,dd,a,button')]
      .filter((el) => {
        const style = getComputedStyle(el)
        return (
          !el.classList.contains('visually-hidden') &&
          el.clientWidth > 0 &&
          (style.overflowX === 'hidden' || style.textOverflow === 'ellipsis') &&
          el.scrollWidth > el.clientWidth + 2
        )
      })
      .slice(0, 8)
      .map((el) => `${el.tagName}.${String(el.className).split(' ')[0]}`)
    return {
      width: vw,
      scrollWidth: document.documentElement.scrollWidth,
      overflowPx: document.documentElement.scrollWidth - vw,
      overflow,
      clipped,
      brokenImages: [...document.images]
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.currentSrc || img.src),
      images: document.images.length,
      h1: document.querySelectorAll('h1').length,
      experienceRows: document.querySelectorAll('[data-experience-row]').length,
    }
  })

  const shot = path.join(outDir, `${prefix}-${width}.png`)
  await page.screenshot({ path: shot, fullPage: true })
  console.log(JSON.stringify({ ...metrics, errors, shot }))
  await context.close()
}

await browser.close()
