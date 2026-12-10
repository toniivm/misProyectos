import { chromium } from 'playwright'
const pages=['/es','/en','/es/products/vision','/es/checkout','/es/contact/','/es/about/','/es/tracking/','/es/legal/privacy/','/es/legal/returns/']
const vps=[{w:390,h:844,n:'m'},{w:1440,h:900,n:'d'}]
const browser=await chromium.launch()
for(const vp of vps){
  const ctx=await browser.newContext({viewport:{width:vp.w,height:vp.h}})
  for(const p of pages){
    const page=await ctx.newPage()
    const errs=[],failed=[],bad=[]
    page.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,160))})
    page.on('pageerror',e=>errs.push('PAGEERROR '+e.message.slice(0,160)))
    page.on('requestfailed',r=>failed.push(r.url().slice(0,120)))
    page.on('response',r=>{if(r.status()>=400)bad.push(r.status()+' '+r.url().slice(0,120))})
    let title='',h1='',overflow=false,height=0
    try{
      await page.goto('https://noctip.com'+p,{waitUntil:'domcontentloaded',timeout:30000})
      await page.waitForTimeout(2200)
      title=await page.title(); h1=(await page.locator('h1').first().innerText().catch(()=>''))||''
      const m=await page.evaluate(()=>({sw:document.documentElement.scrollWidth,iw:window.innerWidth,sh:document.body.scrollHeight}))
      overflow=m.sw>m.iw+2; height=m.sh
    }catch(e){errs.push('NAV '+e.message.slice(0,120))}
    const uniq=[...new Set(errs)].slice(0,4)
    if(uniq.length||failed.length||bad.length||overflow) console.log(`[${vp.n}] ${p} ovf=${overflow} sh=${height} title="${title.slice(0,60)}" h1="${h1.slice(0,40)}"`)
    uniq.forEach(e=>console.log('   err:',e))
    ;[...new Set(failed)].slice(0,3).forEach(e=>console.log('   failed:',e))
    ;[...new Set(bad)].slice(0,4).forEach(e=>console.log('   http:',e))
    await page.close()
  }
  await ctx.close()
}
await browser.close()
