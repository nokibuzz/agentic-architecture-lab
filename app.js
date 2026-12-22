const $=s=>document.querySelector(s), key='architecture-lab-v1',week=()=>Math.floor(day/5),pad=n=>String(n).padStart(2,'0')
let state={day:0,done:[],labs:[],missed:[],notes:{},solved:[]},day,tab=0
try{Object.assign(state,JSON.parse(localStorage.getItem(key))||{})}catch{}
day=state.day
function save(){state.day=day;try{localStorage.setItem(key,JSON.stringify(state))}catch{$('#crumb').textContent='Session only · storage unavailable'}}
function bar(p){return '<div class="bar"><i style="width:'+Math.min(100,p)+'%"></i></div>'}
function go(n,t=0){day=n;tab=t;save();$('#side').classList.remove('open');$('#modal').close();render();window.scrollTo(0,0)}
function art(){return `<svg aria-hidden="true" class="art" viewBox="0 0 340 210" fill="none">
<defs><pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".9" fill="#98e7d1" opacity=".42"/></pattern>
<linearGradient id="top" x2=".8" y2="1"><stop stop-color="#b8ffe3"/><stop offset="1" stop-color="#48d5b0"/></linearGradient></defs>
<rect width="340" height="210" fill="url(#dots)"/>
<g stroke="#73d5b4"><path d="M14 124l76-44 90 53 103-60V35M58 170l114-65 122 69v18M49 47l54 31M245 126l68-39" stroke-dasharray="4 4"/>
${[[15,124],[284,35],[58,170],[294,192],[49,47],[313,87]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="5" fill="#163e3c"/><circle cx="'+x+'" cy="'+y+'" r="2" fill="#affbd7"/>').join('')}
${[2,1,0].map(i=>`<g transform="translate(0 ${i*32})"><path d="M88 66v15l88 48 88-48V66" fill="#15504c"/><path d="M176 129v-16l88-47v15z" fill="#257663"/><path d="M88 66l88-48 88 48-88 48z" fill="${i?'#194945':'url(#top)'}"/><path d="M104 81l30 16" stroke-width="3"/><circle cx="248" cy="81" r="2" fill="#ffd283"/></g>`).join('')}</g>
<g stroke="#154943" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M155 54l-19 11 19 11m42-22 19 11-19 11m-15-28-12 34"/></g></svg>`}
function render(){
 const w=week(),m=modules[w],c=cases[day],done=state.done.includes(day)
 $('#side').innerHTML=`<div class="brand"><svg width="35" height="36" viewBox="0 0 36 36" fill="none" stroke="#04765f" stroke-width="2.7" stroke-linejoin="round"><path d="M2 10l16-8 16 8-16 8z" fill="#88edc3"/><path d="M2 17l16 8 16-8M2 24l16 8 16-8"/></svg>Agentic<br>Architecture Lab</div>
 <div class="progress"><b>Your progress</b><strong>${state.done.length} / 60</strong>${bar(state.done.length*100/60)}</div>
 <small>LEARNING PATH</small><nav>${modules.map((x,i)=>`<button class="${i===w?'active':''}" onclick="go(${cases.findIndex((_,j)=>Math.floor(j/5)==i&&!state.done.includes(j))<0?i*5:cases.findIndex((_,j)=>Math.floor(j/5)==i&&!state.done.includes(j))})"><span>${state.done.filter(j=>Math.floor(j/5)==i).length===5?'✓':pad(i+1)}</span>${x[0]}</button>`).join('')}</nav><button class="resources" onclick="startExam()">◷　Mixed quiz · 12</button><button onclick="investigate()">◎　Incident room</button><br><button class="resources" onclick="resources()">▤　Study resources</button>`
 $('#crumb').innerHTML='Module '+pad(w+1)+'　 /　 <b>'+m[0]+'</b>'
 $('#page').innerHTML=`<section class="hero">${art()}<div><small>MODULE ${pad(w+1)}　 /　 DAY ${pad(day+1)}</small><h1>${c[0]}</h1><p>${m[1]}</p></div></section>
 <div class="days">${cases.slice(w*5,w*5+5).map((x,i)=>{let n=w*5+i;return `<button class="${day===n?'current':''}" onclick="go(${n})"><small>${state.done.includes(n)?'✓ ':''}DAY ${pad(n+1)}</small>${x[0]}</button>`}).join('')}</div>
 <div class="tabs">${['Learn','Practice','Quiz'].map((x,i)=>`<button class="${i===tab?'selected':''}" onclick="go(day,${i})"><span>${i+1}</span>${x}</button>`).join('')}<button class="note" onclick="notes()">✎ Notes</button></div>
 ${tab===0?`<article><small>THE CONCEPT</small><h2>${c[0]}</h2><p>${c[4]}</p><div class="flow">${m[2].split('|').map((s,i)=>'<button onclick="inspect('+i+')">'+s+'</button>').join('<em>→</em>')}</div><p id="detail"></p></article>
 ${sandbox()}<details><summary>Build it yourself · Module ${pad(w+1)} project</summary><p>${m[3]}</p><p>Record the design, one test result and one remaining risk in Notes. Code runs in your own development environment.</p></details>
 <div class="end"><button class="primary" onclick="go(day,1)">Start practice →</button></div>`:`<div class="box"><small>${tab===1?'DECISION LAB · '+m[0].toUpperCase():'KNOWLEDGE CHECK · DAY '+pad(day+1)}</small>${tab===2?'<p>'+c[1]+'</p>':''}<h2>${tab===1?c[1]:c[5]}</h2><p>${tab===1?'Choose how your system should respond.':'Choose the best answer.'}</p><div id="answers"></div><div id="feedback" aria-live="polite"></div></div>`}
 <footer><button ${day?'':'disabled'} onclick="go(day-1)">← Previous day</button>Day ${day+1} of 60<button ${day<59?'':'disabled'} onclick="go(day+1)">Next day →</button></footer>`
 if(innerWidth<=670) $('.days').scrollLeft=(day%5)*123; if(!tab){inspect(0);compute()}else{
 const indices=tab===1?[2,3]:[6,7,8]
 for(let i=indices.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[indices[i],indices[j]]=[indices[j],indices[i]]}
 $('#answers').innerHTML=indices.map((n,i)=>`<button onclick="answer(this,${n})"><span>${'ABC'[i]}</span>${c[n]}</button>`).join('')
 }
}
function inspect(i){
 const stages=modules[week()][2].split('|')
 document.querySelectorAll('.flow button').forEach((b,j)=>b.classList.toggle('lit',i===j))
 $('#detail').innerHTML='<b>'+stages[i]+'</b> · '+steps[week()].split('|')[i]
}
function answer(btn,n){
 const correct=n===(tab===1?2:6),c=cases[day]
 btn.className=correct?'right':'wrong';btn.disabled=true
 if(!correct&&!state.missed.includes(day))state.missed.push(day)
 if(correct){
 document.querySelectorAll('#answers button').forEach(b=>b.disabled=true)
 if(tab===1&&!state.solved.includes(day))state.solved.push(day)
 if(tab===2&&state.solved.includes(day)&&!state.done.includes(day))state.done.push(day)
 }
 save()
 const next=state.solved.includes(day)?state.done.length===60?'review()':'go('+((day+1<60)?day+1:cases.findIndex((_,i)=>!state.done.includes(i)))+')':'go(day,1)'
 $('#feedback').innerHTML=`<div class="${correct?'right':'wrong'}"><b>${correct?(tab===1?'Decision accepted':state.done.includes(day)?'Day complete ✓':'Correct · complete practice to earn credit'):'Try another approach'}</b><p>${c[4]}</p></div>${correct?`<div class="end"><button class="primary" onclick="${tab===1?'go(day,2)':next}">${tab===1?'Take quiz':!state.solved.includes(day)?'Complete practice':state.done.length===60?'View results':'Continue'} →</button></div>`:''}`
 if(correct&&tab===2&&state.done.includes(day)){$('.progress').innerHTML='<b>Your progress</b><strong>'+state.done.length+' / 60</strong>'+bar(state.done.length*100/60);$('.current small').textContent='✓ DAY '+pad(day+1)}
}
function popup(title,body){$('#modal').innerHTML='<button class="close" onclick="this.parentElement.close()" aria-label="Close">×</button><h2>'+title+'</h2>'+body;$('#modal').showModal();$('#modal').scrollTop=0}
function notes(){popup('Day '+(day+1)+' · Notebook','<p>Record your design decision, evidence and open questions. Saved in this browser.</p><textarea aria-label="Notes" placeholder="I chose … because …" oninput="state.notes[day]=this.value;save()"></textarea><button class="primary" onclick="download()">Export all notes ↓</button>');$('textarea').value=state.notes[day]||''}
function download(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([Object.entries(state.notes).map(([i,v])=>'## Day '+(+i+1)+' · '+cases[i][0]+'\n\n'+v).join('\n\n')]));a.download='lab-notes.md';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
function review(){popup(state.done.length===60?'Path complete':'Review deck',`<p>${state.done.length}/60 days completed · ${state.labs.length}/12 sandbox targets reached. Progress stays in this browser.</p><button onclick="startExam()">Mixed quiz · ${state.lastScore==null?'12 questions':'Last score '+state.lastScore+'/12'}</button><button onclick="investigate()">Incident room · ${state.handoff?'Passed':'Start simulation'}</button><p></p><h3>Revisit missed questions</h3>${state.missed.map(i=>'<button onclick="go('+i+',2)">Day '+(i+1)+' · '+cases[i][0]+' ↗</button>').join('')||'<p>Missed decisions and quiz questions will appear here.</p>'}<h3>Saved notes</h3>${Object.keys(state.notes).filter(i=>state.notes[i]).map(i=>'<button onclick="go('+i+');notes()">Day '+(+i+1)+' · '+cases[i][0]+'</button>').join('')||'<p>Open Notes inside a lesson to start your notebook.</p>'}`)}
function resources(){popup('Study resources',`<p>Complete a practice decision and quiz to finish each day. Explore the simulator and build one project per module. Use synthetic data only. This independent course awards no professional certification.</p><h3>Architecture & evaluation</h3>
<a href="https://www.anthropic.com/research/building-effective-agents">Building effective agents ↗</a>
<a href="https://www.anthropic.com/research/demystifying-evals-for-ai-agents">Demystifying evals for AI agents ↗</a>
<a href="https://modelcontextprotocol.io/">Model Context Protocol ↗</a>
<a href="https://docs.langchain4j.dev/">LangChain4j ↗</a>
<h3>Certification study guides</h3>
<a href="https://training.linuxfoundation.org/certification/model-context-protocol-associate-mcpa/">MCPA · Module 3 & 9 ↗</a>
<a href="https://www.nvidia.com/en-us/learn/certification/agentic-ai-professional/">NVIDIA Agentic AI · Modules 6–10 ↗</a>
<a href="https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01.html">AWS AIP-C01 · Modules 4, 9–12 ↗</a>`);document.querySelectorAll('dialog a').forEach(a=>a.target='_blank')}
const steps=[
'Declare the task and response format.|Count instructions, tool schemas and evidence together.|Generate tokens conditioned on the supplied context.|Validate structure and check each claim against its source.',
'Define an observable success condition.|Select a permitted next step or stop.|Validate arguments and enforce deadlines.|Attach the result to its call ID and update state.',
'Own the user session and permission decisions.|Negotiate capabilities with one server.|Expose supported operations and validate requests.|Return a compact result with references.',
'Preserve identifiers and scope.|Search authorized passages for candidates.|Compare candidates against the actual question.|Bind claims to source revisions and sections.',
'Capture an observation with time and owner.|Exclude secrets and unsupported conclusions.|Write a scoped record with an expiry policy.|Check validity and access again before use.',
'Specify which uncertainty matters.|Order checks by dependencies and information value.|Collect one observation within the remaining budget.|Compare the observation with the proposed explanation.',
'Assign non-overlapping responsibilities.|Run scoped tasks with independent deadlines.|Align evidence by service, region and time.|Resolve conflicts or escalate remaining uncertainty.',
'Identify the intended operation with a stable key.|Execute through an idempotent boundary.|Commit results and remaining budget together.|Reconcile uncertain operations before continuing.',
'Mark external documents as data.|Match caller permissions to action and target.|Bind a human decision to the exact proposal.|Recheck authorization before the effect.',
'Group redacted spans by investigation.|Freeze independently reviewed expected outcomes.|Use identical inputs for competing designs.|Report quality, cost and failures together.',
'Authenticate and bound incoming requests.|Apply concurrency limits and deadlines.|Invoke an approved endpoint under a scoped role.|Persist only allowed evidence with retention limits.',
'Pin the affected service, region and time.|Collect user symptoms and independent telemetry.|Compare alternative explanations against observations.|Record unknowns, ownership and the next check.'
]
render()
document.addEventListener('click',e=>{if(!e.target.closest('aside,.mobile'))$('#side').classList.remove('open')})
