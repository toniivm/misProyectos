import { chromium } from 'playwright'

const url = process.argv[2]
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 1200 }, locale: 'es-ES' })
await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 })
await page.waitForTimeout(5000)
for (let i = 0; i < 3; i++) {
  await page.mouse.wheel(0, 900)
  await page.waitForTimeout(900)
}
const data = await page.evaluate(() => {
  const vids = [...new Set([...document.querySelectorAll('video')]
    .flatMap((v) => [v.currentSrc, v.src, ...[...v.querySelectorAll('source')].map((s) => s.src)])
    .filter((s) => s && /\.mp4|video/i.test(s)))]
  const links = [...new Set([...document.querySelectorAll('a[href*="/video/"]')].map((a) => a.href))].slice(0, 20)
  return { vids: vids.slice(0, 20), links }
})
console.log(JSON.stringify(data, null, 1))
await browser.close()
