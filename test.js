const {chromium}=require('playwright-core'), assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
 const page=await browser.newPage({viewport:{width:1360,height:940}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.goto(process.env.LAB_URL || require('node:url').pathToFileURL(__dirname+'/index.html').href)
 await page.screenshot({path:'/tmp/aal-check.jpg'})
 assert.deepEqual(errors,[])
 await page.click('.note',{timeout:2000})
 await page.fill('textarea','Test note')
 await page.click('.close')
 await page.evaluate(()=>{
 if(cases.length!==60||cases.some(c=>c.length!==9))throw Error('case format')
 for(let i=0;i<60;i++){
 go(i)
 if(i%5===0){
 let solutions=[[6400,900,800],[5,4,1],[0,1,0],[80,2,0],[1,3,1],[1,1,1],[4,6,1],[1,1,1],[1,1,0],[8,200,0],[7,5,0],[1,1,1]]
 solutions[week()].forEach((v,j)=>{let el=$('#s'+j);if(el){if(el.type==='checkbox')el.checked=!!v;else el.value=v}})
 compute()
 if(!state.labs.includes(week()))throw Error('Lab '+week())
 }
 $('.primary').click()
 $('#answers button[onclick*=",3"]').click()
 $('#answers button[onclick*=",2"]').click()
 $('.primary').click()
 $('#answers button[onclick*=",6"]').click()
 if(!state.done.includes(i))throw Error('day '+i)
 }
 })
 await page.evaluate(()=>{
 startExam()
 for(let i=0;i<12;i++)$('#modal button[onclick*="push(6)"]').click()
 if(state.lastScore!==12)throw Error('score')
 investigate();investigate(1);investigate(2);assess(1)
 if(state.handoff)throw Error('premature success')
 investigate(4);assess(1)
 if(!state.handoff)throw Error('handoff failed')
 })
 await page.reload()
 assert.deepEqual(await page.evaluate(()=>[day,state.done.length,state.missed.length,state.notes[0]]),[59,60,60,'Test note'])
 await page.setViewportSize({width:375,height:790})
 await page.evaluate(()=>{for(let i=0;i<60;i++){go(i);if(document.documentElement.scrollWidth>innerWidth)throw Error('overflow '+i)}})
 assert.deepEqual(errors,[])
 console.log('60 lessons, 12 labs, progress, notes and mobile layout passed')
 }finally{await browser.close()}
})()
