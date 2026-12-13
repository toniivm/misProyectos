import { chromium } from 'playwright'
import path from 'path'
const [file, out, w, h] = process.argv.slice(2)
const url = 'file:///' + path.resolve(file).split(path.sep).join('/')
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: Number(w), height: Number(h) } })
await page.goto(url, { waitUntil: 'load' })
await page.waitForTimeout(600)
await page.screenshot({ path: out, fullPage: true })
await browser.close()
console.log('shot', out)
