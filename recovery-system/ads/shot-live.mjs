import { chromium } from 'playwright'

const out = 'D:/OpenCode/temp'
const base = 'https://noctip.com'
const jobs = [
  { name: 'live-home-1440', path: '/es', w: 1440, h: 1000 },
  { name: 'live-home-390', path: '/es', w: 390, h: 844 },
  { name: 'live-product-1440', path: '/es/products/vision', w: 1440, h: 1000 },
]

const browser = await chromium.launch()
for (const job of jobs) {
  const page = await browser.newPage({ viewport: { width: job.w, height: job.h } })
  await page.goto(`${base}${job.path}?v=${Date.now()}`, { waitUntil: 'load', timeout: 60000 })
  await page.waitForTimeout(2600)
  await page.screenshot({ path: `${out}/${job.name}.png`, fullPage: false })
  console.log(job.name)
  await page.close()
}
await browser.close()
