import { chromium } from 'playwright'

const out = 'D:/OpenCode/temp'
const base = 'http://localhost:4180'
const jobs = [
  { name: 'vision-home-1440', path: '/es', w: 1440, h: 1000 },
  { name: 'vision-home-390', path: '/es', w: 390, h: 844 },
  { name: 'vision-campo-1440', path: '/es', w: 1440, h: 1000, scroll: '#campo' },
  { name: 'vision-product-1440', path: '/es/products/vision', w: 1440, h: 1000 },
  { name: 'vision-product-390', path: '/es/products/vision', w: 390, h: 844 },
  { name: 'vision-home-full', path: '/es', w: 1440, h: 1000, fullPage: true },
  { name: 'vision-checkout', path: '/es/checkout', w: 1440, h: 1000 },
]

const browser = await chromium.launch()
for (const job of jobs) {
  const page = await browser.newPage({ viewport: { width: job.w, height: job.h } })
  const errors = []
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()) })
  await page.goto(base + job.path, { waitUntil: 'load', timeout: 45000 })
  await page.waitForTimeout(2300)
  if (job.scroll) {
    await page.locator(job.scroll).scrollIntoViewIfNeeded()
    await page.waitForTimeout(700)
  }
  await page.screenshot({ path: `${out}/${job.name}.png`, fullPage: Boolean(job.fullPage) })
  console.log(job.name, 'errors:', errors.length, errors.slice(0, 2).join(' | '))
  await page.close()
}
await browser.close()
