import { chromium } from 'playwright'

const url = process.argv[2]
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 1200 }, locale: 'es-ES' })
await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 })
await page.waitForTimeout(5000)
for (let i = 0; i < 3; i++) {
  await page.mouse.wheel(0, 700)
  await page.waitForTimeout(700)
}
const data = await page.evaluate(() => {
  const text = document.body.innerText.replace(/\n{2,}/g, '\n')
  const imgs = [...new Set([...document.querySelectorAll('img')]
    .map((i) => i.currentSrc || i.src)
    .filter((s) => s && (s.includes('aliexpress-media') || s.includes('alicdn')))
    .map((s) => s.split('?')[0]))]
  const vids = [...new Set([...document.querySelectorAll('video')].map((v) => v.currentSrc || v.src).filter(Boolean))]
  return { title: document.title, text: text.slice(0, 3500), imgs: imgs.slice(0, 25), vids }})
console.log(JSON.stringify(data, null, 1))
await browser.close()
