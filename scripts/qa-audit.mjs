import { chromium } from 'playwright-core'

const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const url = process.env.SITE_URL || 'http://127.0.0.1:4173/'
const browser = await chromium.launch({ executablePath: chrome, headless: true })

for (const width of [360, 768, 1440]) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, isMobile: width <= 768 })
  const page = await context.newPage()
  await page.goto(url, { waitUntil: 'domcontentloaded' })
  await page.waitForTimeout(350)

  const data = await page.evaluate(() => {
    const style = (selector) => {
      const el = document.querySelector(selector)
      return el ? getComputedStyle(el) : null
    }
    const body = getComputedStyle(document.body)
    const title = style('.section-title')
    const heroName = style('.hero__name')
    const h1 = document.querySelector('.hero__name')?.getBoundingClientRect()
    const photo = document.querySelector('.hero-photo')?.getBoundingClientRect()
    const all = [...document.querySelectorAll('body *')]
    const gradients = all.filter((el) => getComputedStyle(el).backgroundImage.includes('gradient')).length
    const shadows = all.filter((el) => getComputedStyle(el).boxShadow !== 'none').length
    const radii = [...new Set(all.map((el) => getComputedStyle(el).borderTopLeftRadius))].filter((r) => r !== '0px')
    const hrefs = [...document.querySelectorAll('a[href]')]
      .map((a) => a.getAttribute('href'))
      .filter((h) => /^https?:/.test(h))
    const dupes = hrefs.filter((h, i) => hrefs.indexOf(h) !== i)

    return {
      width: window.innerWidth,
      font: body.fontFamily,
      bg: body.backgroundColor,
      color: body.color,
      bodySize: body.fontSize,
      bodyLineHeight: body.lineHeight,
      titleSize: title?.fontSize,
      titleWeight: title?.fontWeight,
      heroSize: heroName?.fontSize,
      heroSpacing: heroName?.letterSpacing,
      headerNav: getComputedStyle(document.querySelector('.header-nav')).display,
      menuToggle: getComputedStyle(document.querySelector('.menu-toggle')).display,
      photoAboveName: photo && h1 ? photo.top < h1.top : null,
      gradients,
      shadows,
      radii,
      duplicateExternalLinks: [...new Set(dupes)],
      sections: [...document.querySelectorAll('main > section')].map((s) => s.id || s.className),
    }
  })
  console.log(JSON.stringify(data))

  if (width === 360) {
    await page.click('.menu-toggle')
    await page.waitForTimeout(250)
    const open = await page.evaluate(() => ({
      expanded: document.querySelector('.menu-toggle').getAttribute('aria-expanded'),
      visibility: getComputedStyle(document.querySelector('.menu-overlay')).visibility,
      opacity: getComputedStyle(document.querySelector('.menu-overlay')).opacity,
      focusInOverlay: document.querySelector('.menu-overlay').contains(document.activeElement),
      active: document.activeElement?.outerHTML.slice(0, 160),
    }))
    await page.keyboard.press('Escape')
    await page.waitForTimeout(250)
    const closed = await page.evaluate(() => ({
      expanded: document.querySelector('.menu-toggle').getAttribute('aria-expanded'),
      visibility: getComputedStyle(document.querySelector('.menu-overlay')).visibility,
      opacity: getComputedStyle(document.querySelector('.menu-overlay')).opacity,
    }))
    console.log(JSON.stringify({ menuOpen: open, menuClosed: closed }))
  }

  await context.close()
}

await browser.close()
