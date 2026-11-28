import { chromium } from 'playwright-core'

const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const url = process.env.SITE_URL || 'http://127.0.0.1:4173/'
const browser = await chromium.launch({ executablePath: chrome, headless: true })

const luminance = (hex) => {
  const channels = hex.replace('#', '').match(/../g).map((value) => {
    const channel = parseInt(value, 16) / 255
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  })
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722
}
const contrast = (foreground, background) => {
  const a = luminance(foreground)
  const b = luminance(background)
  return Number(((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)).toFixed(2))
}
console.log(
  JSON.stringify({
    contrast: {
      textOnBg: contrast('#111111', '#FAFAF8'),
      secondaryOnBg: contrast('#6B6B6B', '#FAFAF8'),
      accentOnBg: contrast('#2540C8', '#FAFAF8'),
    },
  }),
)

for (const width of [360, 768, 1440]) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, isMobile: width <= 768 })
  const page = await context.newPage()
  await page.goto(url, { waitUntil: 'domcontentloaded' })
  await page.evaluate(() => document.fonts.ready)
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
    const accessibleName = (el) => el.textContent.trim() || el.getAttribute('aria-label') || el.getAttribute('title')

    return {
      interLoaded: document.fonts.check('600 64px Inter'),
      imagesWithoutAlt: [...document.images].filter((img) => img.alt === null || img.alt === undefined).length,
      linksWithoutName: [...document.querySelectorAll('a')].filter((el) => !accessibleName(el)).length,
      buttonsWithoutName: [...document.querySelectorAll('button')].filter((el) => !accessibleName(el)).length,
      ariaLabelledByMissing: [...document.querySelectorAll('[aria-labelledby]')]
        .map((el) => el.getAttribute('aria-labelledby'))
        .filter((id) => !document.getElementById(id)),
      headings: [...document.querySelectorAll('h1,h2,h3')].map((el) => el.tagName),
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
