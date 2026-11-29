import { chromium } from 'playwright'

const url = process.argv[2]
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 1200 }, locale: 'es-ES' })
await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 })
await page.waitForTimeout(5000)
const data = await page.evaluate(() => {
  const out = []
  const seen = new Set()
  for (const a of document.querySelectorAll('a[href*="/item/"]')) {
    const href = a.href.split('?')[0]
    if (seen.has(href)) continue
    seen.add(href)
    const card = a.closest('div')
    const text = (a.innerText || card?.innerText || '').replace(/\s+/g, ' ').trim()
    if (text.length > 20) out.push({ href, text: text.slice(0, 240) })
  }
  return out.slice(0, 18)
})
console.log(JSON.stringify(data, null, 1))
await browser.close()
