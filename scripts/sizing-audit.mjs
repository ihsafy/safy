import { chromium } from 'playwright-core'

const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const url = process.env.SITE_URL || 'http://127.0.0.1:4173/'
const widths = [360, 375, 390, 414, 430, 768, 1024, 1366, 1440, 1920]
const selectors = {
  email: '.contact-section__email, .contact-email',
  projectLinks: '.work-item__links a, .project-actions a, .project-action',
  heroLinks: '.hero__links a, .hero-actions a',
  navLinks: '.header-nav a, .nav-links a',
  sectionTitles: '.section-title',
  labels: '.eyebrow, .about-notes dt, .skill-group h3, .label',
  footerLinks: '.site-footer a, .footer-links a',
}

const browser = await chromium.launch({ executablePath: chrome, headless: true })

for (const width of widths) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, isMobile: width <= 768 })
  const page = await context.newPage()
  await page.goto(url, { waitUntil: 'domcontentloaded' })
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(200)

  const metrics = await page.evaluate((map) => {
    const describe = (el) => {
      const style = getComputedStyle(el)
      const rect = el.getBoundingClientRect()
      return {
        text: el.textContent.trim().slice(0, 32),
        font: style.fontSize,
        line: style.lineHeight,
        weight: style.fontWeight,
        height: Math.round(rect.height),
        width: Math.round(rect.width),
        radius: style.borderTopLeftRadius,
      }
    }
    const group = (selector) => [...document.querySelectorAll(selector)].map(describe)
    const first = (selector) => {
      const el = document.querySelector(selector)
      return el ? describe(el) : null
    }
    return {
      width: window.innerWidth,
      email: first(map.email),
      projectLinks: group(map.projectLinks),
      heroLinks: group(map.heroLinks),
      navLinks: group(map.navLinks),
      sectionTitles: group(map.sectionTitles),
      labels: group(map.labels),
      footerLinks: group(map.footerLinks),
      sectionPadding: getComputedStyle(document.querySelector('.section') || document.body).paddingTop,
      horizontalOverflow: document.documentElement.scrollWidth - window.innerWidth,
    }
  }, selectors)

  console.log(JSON.stringify(metrics))
  await context.close()
}

await browser.close()
