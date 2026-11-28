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
    audit: 'contrast',
    light: {
      textOnBg: contrast('#111111', '#FAFAF8'),
      secondaryOnBg: contrast('#6B6B6B', '#FAFAF8'),
      accentOnBg: contrast('#2540C8', '#FAFAF8'),
    },
    dark: {
      textOnBg: contrast('#F4F4F5', '#0B0B0F'),
      secondaryOnBg: contrast('#A1A1AA', '#0B0B0F'),
      accentOnBg: contrast('#6C8CFF', '#0B0B0F'),
    },
  }),
)

for (const width of [360, 768, 1440]) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, isMobile: width <= 768 })
  const page = await context.newPage()
  await page.goto(url, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(350)

  const data = await page.evaluate(() => {
    const style = (selector) => {
      const el = document.querySelector(selector)
      return el ? getComputedStyle(el) : null
    }
    const accessibleName = (el) =>
      el.getAttribute('aria-label') || el.getAttribute('title') || el.textContent.replace(/\s+/g, ' ').trim()
    const jsonLd = [...document.querySelectorAll('script[type="application/ld+json"]')].map((el) => {
      try {
        return JSON.parse(el.textContent)['@type'] || 'parsed'
      } catch {
        return 'invalid'
      }
    })
    const head = (selector) => document.querySelector(selector)?.getAttribute('content') || null
    const nav = document.querySelector('.nav-links')
    const title = style('.section-title')
    const heroName = style('.hero-name')
    const h1 = document.querySelector('.hero-name')?.getBoundingClientRect()
    const photo = document.querySelector('.hero-photo')?.getBoundingClientRect()
    const all = [...document.querySelectorAll('body *')]
    const gradients = all.filter((el) => getComputedStyle(el).backgroundImage.includes('gradient')).length
    const shadows = all.filter((el) => getComputedStyle(el).boxShadow !== 'none').length
    const radii = [...new Set(all.map((el) => getComputedStyle(el).borderTopLeftRadius))].filter((r) => r !== '0px')
    const hrefs = [...document.querySelectorAll('a[href]')]
      .map((el) => el.getAttribute('href'))
      .filter((href) => /^https?:/.test(href))
    const headingTags = [...document.querySelectorAll('h1,h2,h3,h4')].map((el) => el.tagName)
    const perf = performance.getEntriesByType('navigation')[0]
    const paints = Object.fromEntries(performance.getEntriesByType('paint').map((entry) => [entry.name, entry.startTime]))
    const resources = performance.getEntriesByType('resource')
    const transferSize = resources.reduce((sum, resource) => sum + (resource.transferSize || 0), 0)

    return {
      audit: 'page',
      width: window.innerWidth,
      seo: {
        lang: document.documentElement.lang,
        title: document.title,
        description: head('meta[name="description"]'),
        canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href') || null,
        ogTitle: head('meta[property="og:title"]'),
        ogImage: head('meta[property="og:image"]'),
        twitterCard: head('meta[name="twitter:card"]'),
        jsonLd,
      },
      a11y: {
        imagesWithoutAlt: [...document.images].filter((img) => img.alt === null || img.alt === undefined).length,
        linksWithoutName: [...document.querySelectorAll('a')].filter((el) => !accessibleName(el)).length,
        buttonsWithoutName: [...document.querySelectorAll('button')].filter((el) => !accessibleName(el)).length,
        ariaLabelledByMissing: [...document.querySelectorAll('[aria-labelledby]')]
          .map((el) => el.getAttribute('aria-labelledby'))
          .filter((id) => !document.getElementById(id)),
        headingTags,
        skipLink: !!document.querySelector('.skip-link'),
        themeToggleLabel:
          document.querySelector('.header-actions .icon-btn:not(.menu-toggle)')?.getAttribute('aria-label') || null,
        menuToggleExpanded: document.querySelector('.menu-toggle')?.getAttribute('aria-expanded') || null,
      },
      design: {
        interLoaded: document.fonts.check('600 64px Inter'),
        font: getComputedStyle(document.body).fontFamily,
        bodySize: getComputedStyle(document.body).fontSize,
        bodyLineHeight: getComputedStyle(document.body).lineHeight,
        bg: getComputedStyle(document.body).backgroundColor,
        color: getComputedStyle(document.body).color,
        titleSize: title?.fontSize || null,
        titleWeight: title?.fontWeight || null,
        heroSize: heroName?.fontSize || null,
        heroSpacing: heroName?.letterSpacing || null,
        navDisplay: nav ? getComputedStyle(nav).display : null,
        menuToggleDisplay: style('.menu-toggle')?.display || null,
        photoAboveName: photo && h1 ? photo.top < h1.top : null,
        gradients,
        shadows,
        radii,
      },
      performance: {
        domContentLoaded: perf ? Math.round(perf.domContentLoadedEventEnd) : null,
        load: perf ? Math.round(perf.loadEventEnd) : null,
        fcp: paints['first-contentful-paint'] ? Math.round(paints['first-contentful-paint']) : null,
        resources: resources.length,
        transferKb: Math.round(transferSize / 1024),
      },
      sections: [...document.querySelectorAll('main > section')].map((section) => section.id || section.className),
      externalLinks: [...new Set(hrefs)],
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
    }))
    await page.keyboard.press('Escape')
    await page.waitForTimeout(250)
    const closed = await page.evaluate(() => ({
      expanded: document.querySelector('.menu-toggle').getAttribute('aria-expanded'),
      visibility: getComputedStyle(document.querySelector('.menu-overlay')).visibility,
      opacity: getComputedStyle(document.querySelector('.menu-overlay')).opacity,
    }))
    console.log(JSON.stringify({ audit: 'menu', open, closed }))

    const before = await page.evaluate(() => document.documentElement.dataset.theme)
    await page.click('.header-actions .icon-btn:not(.menu-toggle)')
    const after = await page.evaluate(() => document.documentElement.dataset.theme)
    console.log(JSON.stringify({ audit: 'themeToggle', before, after, changed: before !== after }))
  }

  await context.close()
}

const reduced = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })
const reducedPage = await reduced.newPage()
await reducedPage.goto(url, { waitUntil: 'domcontentloaded' })
await reducedPage.waitForTimeout(200)
console.log(
  JSON.stringify({
    audit: 'reducedMotion',
    ...(await reducedPage.evaluate(() => ({
      htmlClass: document.documentElement.className,
      revealDuration: getComputedStyle(document.querySelector('.section-title')).transitionDuration,
      cursorDisplay: getComputedStyle(document.querySelector('.cursor-dot')).display,
      marqueeDuration: getComputedStyle(document.querySelector('.marquee-track')).animationDuration,
    }))),
  }),
)
await reduced.close()

const linkContext = await browser.newContext()
const linkPage = await linkContext.newPage()
await linkPage.goto(url, { waitUntil: 'domcontentloaded' })
const links = await linkPage.evaluate(() => [
  ...new Set(
    [...document.querySelectorAll('a[href]')]
      .map((el) => el.getAttribute('href'))
      .filter((href) => /^https?:/.test(href)),
  ),
])
await linkContext.close()

const linkChecks = []
for (const href of links) {
  try {
    const head = await fetch(href, {
      method: 'HEAD',
      redirect: 'follow',
      signal: AbortSignal.timeout(12000),
      headers: { 'user-agent': 'Mozilla/5.0' },
    })
    let status = head.status
    if (status === 405) {
      const get = await fetch(href, {
        method: 'GET',
        redirect: 'follow',
        signal: AbortSignal.timeout(12000),
        headers: { 'user-agent': 'Mozilla/5.0' },
      })
      status = get.status
    }
    linkChecks.push({ href, status })
  } catch (error) {
    linkChecks.push({ href, status: `error: ${error.message}` })
  }
}
console.log(JSON.stringify({ audit: 'links', linkChecks }))

await browser.close()
