import { chromium } from 'playwright'
const b=await chromium.launch(); const p=await b.newPage()
p.on('requestfailed',r=>{ if(r.url().includes('/health')) console.log('FAILED:',r.failure()?.errorText) })
p.on('response',r=>{ if(r.url().includes('/health')) console.log('RESPONSE:',r.status(),JSON.stringify(r.headers()).slice(0,300)) })
await p.goto('https://noctip.com/es',{waitUntil:'networkidle',timeout:45000}).catch(e=>console.log('nav',e.message))
const out=await p.evaluate(async()=>{
  const r=await fetch('https://misproyectos-neyj.onrender.com/health',{mode:'no-cors'}).then(x=>({ok:true,type:x.type,status:x.status})).catch(e=>({ok:false,err:String(e)}))
  return r
})
console.log('EVAL:',JSON.stringify(out))
await b.close()
