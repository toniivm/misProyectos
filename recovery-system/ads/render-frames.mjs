import { chromium } from 'playwright'
import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const [html, outDirArg, wArg, hArg, fpsArg, durArg, maxArg] = process.argv.slice(2)

const W = Number(wArg || 1080)
const H = Number(hArg || 1920)
const FPS = Number(fpsArg || 30)
const DUR = Number(durArg || 25)
const MAX = Number(maxArg || FPS * DUR)
const outDir = path.resolve(__dirname, '..', outDirArg || 'ads/frames-out')

fs.mkdirSync(outDir, { recursive: true })

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 })
await page.goto('file:///' + path.join(__dirname, html).replace(/\\/g, '/'), { waitUntil: 'load' })
await page.waitForFunction(() => window.__ready === true, null, { timeout: 180000 })
await page.addStyleTag({ content: '*{transition:none!important;animation:none!important}' })
await page.waitForTimeout(300)

const t0 = Date.now()
for (let i = 0; i < MAX; i++) {
  await page.evaluate((t) => window.__seek(t), i / FPS)
  await page.screenshot({
    path: path.join(outDir, `f${String(i).padStart(4, '0')}.jpg`),
    type: 'jpeg',
    quality: 92,
  })
  if (i > 0 && i % 75 === 0) {
    const per = (Date.now() - t0) / (i + 1)
    console.log(`frame ${i}/${MAX} · ${per.toFixed(0)} ms/frame`)
  }
}
console.log('done', MAX, 'frames in', ((Date.now() - t0) / 1000).toFixed(1), 's')
await browser.close()
