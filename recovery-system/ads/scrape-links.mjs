import { chromium } from 'playwright'

const url = process.argv[2]
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 1200 }, locale: 'es-ES' })
await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 })
await page.waitForTimeout(5000)
for (let i = 0; i < 4; i++) {
  await page.mouse.wheel(0, 600)
  await page.waitForTimeout(600)
}
const data = await page.evaluate(() => {
  const links = [...document.querySelectorAll('a[href*="/item/"]')]
    .map((a) => ({ href: a.href.split('?')[0], text: (a.innerText || '').replace(/\s+/g, ' ').trim() }))
    .filter((o) => o.text.length > 25)
  const seen = new Set()
  return links.filter((o) => (seen.has(o.href) ? false : seen.add(o.href))).slice(0, 30)
})
console.log(JSON.stringify(data, null, 1))
await browser.close()
