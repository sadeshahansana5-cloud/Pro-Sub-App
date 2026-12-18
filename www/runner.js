/* ProSub background runner. The Android service loads this page without any screen, so the queue keeps going after the app is closed. */
(async()=>{
const A=window.ProSubBg||{progress(){},cmd(){return''},finish(){}};
const qsv=q=>localStorage.setItem('ps_q',JSON.stringify(q)),end=(t,x)=>{try{A.finish(t||'',x||'')}catch{}};
let Q=J('ps_q',{ids:[],done:[],active:0,cur:0,until:0}),stopNow=false,paused=false,fatal='';
if(!Q.active||!PS.key){Q.active=0;qsv(Q);return end('ProSub could not continue','Open the app and press Play again.')}
const poll=()=>{let c='';try{c=A.cmd()}catch{}if(c=='stop')stopNow=true;else if(c=='pause')paused=!paused};
const nap=async ms=>{const t=Date.now()+ms;while(Date.now()<t&&!stopNow){await sleep(Math.min(1000,Math.max(50,t-Date.now())));poll()}};
let models=[PS.set.model],mi=0;try{const ms=J('ps_models',[]).length?J('ps_models',[]):await listModels();models.push(...ms.filter(x=>x!=models[0]&&/flash/.test(x)&&!/tts|image|live|audio|embed|thinking/.test(x)).sort((a,b)=>/lite/.test(b)-/lite/.test(a)))}catch{}
const longWait=async ms=>{Q.until=Date.now()+ms;qsv(Q);while(Date.now()<Q.until&&!stopNow){A.progress('Waiting for the API · '+fmtHM(Q.until-Date.now())+' left',0,0);await nap(60000)}Q.until=0;qsv(Q)};
const call=async(f,s)=>{let a=0;while(!stopNow){while(paused&&!stopNow){A.progress('Paused',0,0);await nap(1000)}
 try{return await f({...s,model:models[mi]})}catch(e){a++;const m=e.message||'',h=/retry in (?:(\d+)h)?(?:(\d+)m)?([\d.]+)s/i.exec(m),w=h?(+h[1]||0)*3600+(+h[2]||0)*60+ +h[3]:30;
  if(e.code==429){if(/per ?day/i.test(m)||w>120){if(mi<models.length-1){mi++;a=0;continue}await longWait(18e6);mi=0;a=0;continue}await nap(Math.min(w,60)*1000+500);continue}
  if([400,403,404].includes(e.code)){fatal=m;return null}
  if(a>=5){await longWait(18e6);a=0;mi=0;continue}await nap(1500*a)}}return null};
const run1=async p=>{const s={...PS.set,target:p.target||PS.set.target},C=p.cues,B=Math.min(40,Math.max(4,+s.batch||12));p.tr=p.tr||[];p.seg=p.seg||[];p.nat=p.nat||[];
 const save=()=>PS.saveProj({...p,updated:Date.now()}),cnt=()=>p.tr.filter(Boolean).length;
 while(!stopNow&&!fatal){const ids=[];for(let i=0;i<C.length&&ids.length<B;i++)if(!p.tr[i])ids.push(i);if(!ids.length)break;
  const ctx=[];for(let j=Math.max(0,ids[0]-4);j<ids[0];j++)if(p.tr[j])ctx.push({en:C[j].t,tr:p.tr[j]});
  const got={},sg={},nt={};let todo=ids.slice(),sz=ids.length,f1=0;
  while(todo.length&&!stopNow&&!fatal){const part=todo.slice(0,sz),r=await call(x=>translateBatch(part.map(i=>({id:i+1,t:C[i].t})),ctx,x),s);if(!r)break;let n=0;
   part.forEach(i=>{if(r[i+1]){got[i]=r[i+1];if(r.seg[i+1])sg[i]=r.seg[i+1];if(r.nat[i+1])nt[i]=r.nat[i+1];n++}});todo=todo.filter(i=>!got[i]);
   if(n)f1=0;else if(sz>1)sz=Math.max(1,sz>>1);else if(++f1>=3)fatal='Line '+(todo[0]+1)+' could not be translated'}
  for(const i of ids.filter(i=>got[i])){const en=C[i].t;if(sg[i]){sg[i]=sg[i].map(q=>({k:q.k,t:autofix(q.t,en,s,1)}));got[i]=autofix(sg[i].map(q=>q.t).join(''),en,s)}else got[i]=autofix(got[i],en,s);p.tr[i]=got[i];p.seg[i]=sg[i];if(nt[i])p.nat[i]=nt[i]}
  for(const i of ids.filter(i=>got[i]&&flags(p.tr[i],s,C[i].t).length).slice(0,8)){if(stopNow||fatal)break;
   const r=await call(x=>translateBatch([{id:i+1,t:C[i].t}],ctx,{...x,notes:`${s.notes} THE PREVIOUS ATTEMPT WAS REJECTED (${flags(p.tr[i],s,C[i].t).join(', ')}). Write only in ${s.target}, never put a Latin letter inside a word, keep acronyms like CEO in Latin capitals.`}),s),n=r&&r[i+1]&&autofix(r[i+1],C[i].t,s);
   if(n&&!QA(n,s.target,C[i].t)){p.tr[i]=n;if(r.seg[i+1])p.seg[i]=r.seg[i+1]}}
  save();A.progress(p.name+' · '+Math.round(cnt()/C.length*100)+'%',cnt(),C.length);poll()}
 return !fatal&&!stopNow&&cnt()==C.length};
try{while(Q.active&&!stopNow&&!fatal){
  if(Q.startAt&&Date.now()<Q.startAt){A.progress('Starts in '+fmtHM(Q.startAt-Date.now()),0,0);await nap(Math.min(60000,Q.startAt-Date.now()));continue}
  if(Q.until>Date.now()){A.progress('Next file in '+fmtHM(Q.until-Date.now()),0,0);await nap(Math.min(30000,Q.until-Date.now()));continue}
  const id=Q.only||Q.ids.find(x=>!Q.done.includes(x));if(!id)break;const p=PS.projects.find(x=>x.id==id);if(!p){Q.done.push(id);Q.only=0;qsv(Q);continue}
  Q.cur=id;Q.startAt=0;qsv(Q);const ok=await run1(p);if(stopNow||fatal||!ok)break;
  Q.done.push(id);Q.cur=0;if(Q.only){Q.active=0;Q.only=0;qsv(Q);break}if(Q.ids.some(x=>!Q.done.includes(x)))Q.until=Date.now()+3e5;qsv(Q)}}
catch(e){fatal=String(e&&e.message||e)}
if(stopNow){Q.active=0;Q.only=0;qsv(Q);end('ProSub stopped','The queue was stopped. Progress is saved.')}
else if(fatal){Q.active=0;qsv(Q);end('ProSub stopped on a problem',fatal.slice(0,120))}
else{Q.active=0;Q.cur=0;qsv(Q);end('Translation finished','All subtitle files are translated.')}
})();
