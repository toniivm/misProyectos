import { chromium } from 'playwright'

const url = process.argv[2]
const out = process.argv[3]
const w = Number(process.argv[4] || 1440)
const h = Number(process.argv[5] || 1000)
const full = process.argv[6] === 'full'
const selector = process.argv[7]

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, locale: 'es-ES' })
await page.goto(url, { waitUntil: 'networkidle', timeout: 90000 }).catch(() => {})
await page.waitForTimeout(2000)
if (selector) {
  const el = await page.$(selector)
  if (el) {
    await el.scrollIntoViewIfNeeded()
    await page.waitForTimeout(1600)
    await el.screenshot({ path: out })
    console.log('shot element', out)
    await browser.close()
    process.exit(0)
  }
}
await page.screenshot({ path: out, fullPage: full })
await browser.close()
console.log('shot', out)
