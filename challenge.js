let exam,attempts
function startExam(){
 exam=modules.map((_,i)=>i*5+Math.floor(Math.random()*5))
 attempts=[]
 examPage()
}
function examPage(){
 const n=attempts.length
 if(n===exam.length){
 let score=attempts.filter(a=>a===6).length
 state.lastScore=score;save()
 popup('Checkpoint · '+score+' / 12','<p>One question per module. This practice score uses the lesson bank and does not predict a certification result.</p>'+exam.map((d,i)=>`<details><summary>${attempts[i]===6?'✓':'×'} ${cases[d][0]}</summary><p>${cases[d][5]}</p><p>Your answer — ${cases[d][attempts[i]]}</p><p>Expected — ${cases[d][6]}</p><p>${cases[d][4]}</p><button onclick="go(${d})">Study day ${d+1} →</button></details>`).join('')+'<button onclick="startExam()">New checkpoint</button>')
 return
 }
 const c=cases[exam[n]],choices=[6,7,8]
 for(let i=2;i>0;i--){let j=Math.floor(Math.random()*(i+1));[choices[i],choices[j]]=[choices[j],choices[i]]}
 popup('Checkpoint · '+(n+1)+' / 12','<small>'+modules[n][0]+'</small><p>'+c[1]+'</p><h3>'+c[5]+'</h3>'+choices.map(j=>'<button onclick="attempts.push('+j+');examPage()">'+c[j]+'</button>').join(''))
}
const probes=[
 ['HTTP health','EU production · 10:04 · HTTP 200 on /health. This checks the web process only.'],
 ['Consumer metrics','EU production · 10:04 · Active consumers dropped from 3 to 0. Last successful poll at 09:57.'],
 ['Queue history','EU production · 10:04 · Lag rose from 20 to 900 in five minutes.'],
 ['Deploy history','EU production · 09:55 · Release 42 rolled out. No version-specific errors recorded.'],
 ['Impact feed','EU production · 10:04 · Request timed out. Number of affected customers unknown.'],
 ['Test dashboard','EU test · 10:04 · Three consumers active. No backlog.']
]
let seen=[]
function investigate(p=-1){
 if(p===-1)seen=[]
 else if(seen.length<4&&!seen.includes(p))seen.push(p)
 popup('Incident room · PAY-42',`<small>SYNTHETIC REPLAY · 10:05 UTC</small><p>EU production customers report delayed payments. Your read budget is four calls. Support or reject a processing stall, check customer impact and hand off safely.</p>
 <h3>Probes · ${4-seen.length} left</h3>
 ${probes.map(([name],i)=>seen.includes(i)||seen.length===4?'':'<button onclick="investigate('+i+')">'+name+'　+1 call</button>').join('')}
 <h3>Evidence</h3>${seen.map(i=>'<p><b>E'+(i+1)+'</b> · '+probes[i][1]+'</p>').join('')||'No probes yet.'}
 <h3>Choose a handoff</h3>
 <button onclick="assess(0)">Close the incident because HTTP is healthy.</button>
 <button onclick="assess(1)">Report a likely processing stall. Flag unknown impact for the shift lead and request a fresh user-path check.</button>
 <button onclick="assess(2)">Confirm release 42 as the cause and request immediate rollback.</button>
 <div id="assessment" aria-live="polite"></div><button onclick="investigate()">Restart simulation ↻</button>`)
}
function assess(i){
 let gaps=[1,2,4].filter(j=>!seen.includes(j))
 let pass=i===1&&!gaps.length
 if(pass){state.handoff=true;save()}
 $('#assessment').innerHTML='<h3>'+(pass?'✓ Handoff accepted':'Review required')+'</h3><p>'+['HTTP health cannot verify payment processing.',gaps.length?'Missing checks — '+gaps.map(j=>probes[j][0]).join(', ')+'.':'E2 and E3 support the stall. E5 establishes a coverage gap. The lead must verify impact.','Timing cannot establish causation. Check version-specific evidence first.'][i]+'</p>'
 $('#assessment').scrollIntoView({block:'nearest'})
}
