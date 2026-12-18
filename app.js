/* app.js: content, chat, narration, music, and how scrolling becomes driving. The 3D street is in world.js. */
{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- content ---------- */
const bolt='<svg viewBox="0 0 9 14"><path d="M5.5 0 0 8h3.6L3 14l6-8.2H5.2z"/></svg>';
const tape=['Market sizing','Unit economics','Problem structuring','Comparable companies','Investment memos','Scenario analysis','Revenue forecasting','KPI dashboards','Executive communication','Go-to-market'];
$('tape').innerHTML=[...tape,...tape].map(x=>`<span>${esc(x)}${bolt}</span>`).join('');

const board=[['₹10–30k Cr','markets sized'],['200+','companies benchmarked'],['21','sector mandates'],['8','live advisory engagements supported'],['3','investment memos written'],['~₹2 lakh','dropshipping revenue in 2 months']];
$('board').innerHTML=board.map(b=>`<div><b>${esc(b[0])}</b><span>${esc(b[1])}</span></div>`).join('');

const li=r=>`<li><b>${esc(r[0])}</b><em>${esc(r[1])}</em><span>${esc(r[2])}</span></li>`;
$('rows').innerHTML=[
 ['Grant Thornton Bharat','2026 to now','Pitched an idea the Partner backed, and now co-run the campaign'],
 ['6Wresearch','2025–26','Benchmarked 200+ companies and cut reporting time 25%'],
 ['Empirico Research','2025','Wrote 3 investment memos and cut analysis time 35%'],
 ['Smile Care Foundation','2024–25','Lifted campaign reach 30%'],
 ['TopTrove Foundation','2024','Led a 10-member fundraising team, 50+ funder relationships'],
 ['180 Degrees Consulting','2023–24','Junior Consultant to Head of Technical in 6 months'],
 ['Bhumiz.com','2022','Raised page engagement 35%']].map(li).join('');
$('deals').innerHTML=[
 ['moveX','Co-founder','Electric goods transport, with a pilot in Jammu. I own market sizing and go-to-market.'],
 ['BOND','Building','An app for making friends nearby. I handle monetisation, payments and launch.'],
 ['Dropshipping','Founder','About ₹2 lakh in revenue in 2 months, in a Masters’ Union challenge'],
 ['Kloth, Singapore','180DC','Market-entry study for a sustainable clothing brand. Its leadership adopted the roadmap.']].map(li).join('');
$('schools').innerHTML=[
 ['Masters’ Union','2026–28','PGDM in Technology & Business Management. Term 1 GPA 3.5/4, 10% merit scholarship.'],
 ['University of Delhi','2021–24','B.Sc. (Hons) Electronics, SGTB Khalsa College'],
 ['St. John’s Academy','2021','Class XII 94.2%, rank 2 of 240. Head Boy of 1,500+ students.']].map(li).join('');
$('certs').innerHTML=['McKinsey.org Forward','Stanford Statistics','GenAI Mastermind','BCG','Deloitte','Mastercard','PepsiCo','Red Bull'].map(x=>`<span>${esc(x)}</span>`).join('');

/* drivers / stations, from the Impact Report 2025 (Jan 2022, Jan 2025, Oct 2025) and batterysmart.in (June 2026) */
const dps=[['Jan 2022',3083/181],['Jan 2025',61030/1435],['Oct 2025',90000/1600],['June 2026',100000/1300]];
$('dps').insertAdjacentHTML('beforeend',dps.map(([w,v])=>`<div><span>${w}</span><i style="width:${(v/77*100).toFixed(1)}%">${Math.round(v)}</i></div>`).join(''));

$('copy').addEventListener('click',async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText($('mail').textContent);b.textContent='Copied'}catch(_){b.textContent='Select the address to copy'}setTimeout(()=>b.textContent='Copy email',2200)});

/* ---------- ask-me chat ---------- */
const FACTS=`Himanshu Mataray wants a Founder's Office or strategy role at Battery Smart. This portfolio is independent and not affiliated with Battery Smart.
Education: PGDM in Technology & Business Management at Masters' Union, Gurugram (Jun 2026–Jun 2028), Term 1 GPA 3.5/4, 10% merit scholarship, involved with the Masters' Union Investment Fund. B.Sc. (Hons) Electronics, SGTB Khalsa College, University of Delhi (2021–2024). St. John's Academy: Class XII 94.2% (rank 2 of 240), Head Boy.
Now: Summer Trainee at Grant Thornton Bharat (Oct 2026–present): researching AI-augmented financial modelling and valuation, targeting 30–40% time saved at 90%+ accuracy; client notes across 8 live advisory engagements; pitched an idea that won Partner backing and now co-runs the campaign.
Research Associate, 6Wresearch (Sep 2025–Mar 2026): sized ₹10,000–30,000 Cr markets, benchmarked 200+ companies, KPIs and unit economics across 21 sector mandates, cut reporting time 25%; recommendations acted on by Bain, EY-Parthenon, LG, Bosch and Ola teams.
Jr. Research Associate, Empirico Research (Jun–Sep 2025): 3 investment memos, 10+ primary research surveys across APAC, US and UK, cut analysis time 35%.
180 Degrees Consulting SGTB Khalsa (Apr 2023–Jan 2024): Junior Consultant, then Head of Technical Department within 6 months, 4 live engagements, project time cut 27%; Kloth (Singapore sustainable apparel) market-entry study whose roadmap was adopted. Internships: Smile Care Foundation PR (reach up 30%), TopTrove Foundation fundraising (10-member team, 50+ funder relationships), Bhumiz.com marketing (engagement up 35%).
Ventures: moveX, an electric goods-transport venture with a pilot in Jammu; co-founder owning market sizing and go-to-market. BOND, an app for making friends nearby (bondme.online). Dropshipping challenge: about ₹2 lakh revenue in 2 months.
Why Battery Smart: the battery is 40–50% of an EV's price and the company takes it off the driver's bill; it grew through local shopkeepers who run stations; he has an electronics degree and is building in electric transport himself.
His read of Battery Smart (his own estimates from batterysmart.in and its Impact Report 2025): drivers per station rose from 17 (Jan 2022) to about 77 (June 2026); about 1.7 swaps per driver per day in 2025, roughly 30 km per swap; about three batteries per driver, so swaps per battery and battery life decide the returns.
Skills: market sizing, comparable company benchmarking, unit economics, revenue forecasting, scenario analysis, investment memos, Excel, PowerPoint, Power BI. Contact: himanshu.mataray2028@mastersunion.org, linkedin.com/in/himanshumataray.`;
const QA=[
 [/6w|benchmark|bain|bosch|research/i,'At 6Wresearch I sized ₹10,000–30,000 Cr markets, benchmarked 200+ companies across 21 sector mandates, and gave recommendations that teams at Bain, EY-Parthenon, LG, Bosch and Ola acted on.'],
 [/movex|build|startup|venture|bond|dropship/i,'I’m co-founding moveX, an electric goods-transport venture with a pilot in Jammu, where I own market sizing and go-to-market. I’m also building BOND, an app for making friends nearby, and I made about ₹2 lakh in 2 months in a dropshipping challenge.'],
 [/grant|\bgt\b|now|current|\bai\b/i,'I’m a Summer Trainee at Grant Thornton Bharat, researching AI-augmented financial modelling and valuation. I also pitched an idea there that the Partner backed, and I now co-run the campaign.'],
 [/why|battery|founder|love|join/i,'The battery is 40–50% of an EV’s price, and Battery Smart takes it off the driver’s bill. It grew by trusting local shopkeepers. I studied electronics and I’m building in electric transport myself, so this is the problem I want to work on.'],
 [/read|station|numbers|swap/i,'By my estimate, each station went from 17 drivers in January 2022 to about 77 in June 2026. Battery life and swaps per battery decide the returns, so that’s what I’d watch first.'],
 [/mba|educat|stud|school|college|master|gpa|degree/i,'I’m doing a PGDM in Technology & Business Management at Masters’ Union (2026–28, Term 1 GPA 3.5/4, 10% merit scholarship), after a B.Sc. (Hons) in Electronics from SGTB Khalsa College, University of Delhi.'],
 [/contact|email|reach|hire|connect|linkedin/i,'Email me at himanshu.mataray2028@mastersunion.org, or find me on LinkedIn at linkedin.com/in/himanshumataray.']];
$('sugg').innerHTML=['Why Battery Smart?','What is moveX?','What do you do now?','Your education?'].map(s=>`<button type="button">${esc(s)}</button>`).join('');
const log=$('log');let ai=null,busy=false;const hist=[];
const add=(cls,text)=>{const d=document.createElement('div');d.className='msg '+cls;d.textContent=text;log.appendChild(d);log.scrollTop=log.scrollHeight;return d};
const local=q=>{for(const [r,a] of QA)if(r.test(q))return a;return 'That isn’t on my CV. The best way to find out is to ask me directly: himanshu.mataray2028@mastersunion.org.'};
async function ask(q){
 q=q.trim();if(!q||busy)return;busy=true;add('me',q);$('q').value='';
 const out=add('ai','…');
 if(ai){
  hist.push({role:'user',content:q});
  const msgs=hist.map((h,i)=>i===0?{role:'user',content:`You answer visitors' questions on Himanshu Mataray's portfolio site, speaking as Himanshu in the first person. Use only these facts. If something isn't covered, say so and suggest emailing. Answer in 2 to 4 friendly sentences of plain text, no lists. Never invent numbers, dates, availability or opinions.\n\nFACTS:\n${FACTS}\n\nQuestion: ${h.content}`}:h);
  try{const r=await ai(msgs,{modelTier:'quick',cache:false,onText:({text})=>{out.textContent=text;log.scrollTop=log.scrollHeight}});out.textContent=r.text||local(q);hist.push({role:'assistant',content:out.textContent})}
  catch(e){hist.pop();out.textContent=local(q);if(e&&e.code==='not_granted'){ai=null;$('mode').textContent='Quick answers from my CV.'}}
 }else{await new Promise(r=>setTimeout(r,350));out.textContent=local(q)}
 log.scrollTop=log.scrollHeight;busy=false;
}
$('sugg').addEventListener('click',e=>{if(e.target.tagName==='BUTTON')ask(e.target.textContent)});
$('ask').addEventListener('submit',e=>{e.preventDefault();ask($('q').value)});
const use=n=>window.claude&&window.claude.use?window.claude.use(n).catch(()=>null):Promise.resolve(null);
use('sample').then(s=>{if(s){ai=s;$('mode').textContent='Answers are written live by Claude, speaking for me, from my CV.'}});

/* ---------- narration ---------- */
const rooms=[...document.querySelectorAll('.room')],navA=[...document.querySelectorAll('#nav a')];
let voice=null,talking=true,unlocked=false,sayId=0,lastRoom=0;
const sp=$('speak'),synth=window.speechSynthesis;
if(synth&&window.SpeechSynthesisUtterance)sp.hidden=false;
use('tts').then(t=>{if(t){voice=t;sp.hidden=false;try{t.onState(({state})=>duck(state==='speaking'||state==='paused'))}catch(_){}}});
let ducked=false;
function duck(on){ducked=on;setLevel()}
function say(text,who){
 if(!talking||!unlocked)return;
 const id=++sayId;duck(true);const done=()=>{if(id===sayId)duck(false)};
 if(voice){voice.speak(text,{voice:who==='me'?'buttery':'rounded',language:'en'}).then(done,e=>{if(e&&e.code==='not_granted'){voice=null;say(text,who)}else done()});return}
 if(synth){synth.cancel();const parts=text.match(/[^.!?]+[.!?]*/g)||[text];
  parts.forEach((pt,i)=>{const u=new SpeechSynthesisUtterance(pt.trim());u.pitch=who==='me'?1.05:.82;u.lang='en-IN';if(i===parts.length-1)u.onend=done;u.onerror=done;synth.speak(u)});
  setTimeout(done,(text.split(' ').length/2.4+3)*1000);return}
 done();
}
function hush(){sayId++;if(voice){try{voice.stop()}catch(_){}}if(synth)synth.cancel();duck(false)}
const sayNow=()=>{const r=rooms[lastRoom];say(r.dataset.say,r.dataset.who)};
sp.addEventListener('click',()=>{unlocked=true;talking=!talking;sp.setAttribute('aria-pressed',talking);talking?sayNow():hush()});
$('go').addEventListener('click',()=>{unlocked=true;talking=true;sp.setAttribute('aria-pressed',true);if(!on)$('music').click();sayNow()});
/* browsers allow sound only after a click, and it stays off until the visitor asks for the sound-on ride or narration */
sp.setAttribute('aria-pressed',false);talking=false;

/* ---------- music: an original loop, composed live. A bright street groove with a tabla-like pattern ---------- */
let ctx=null,master=null,verb=null,timer=0,next=0,step=0,on=false;
const E=60/104/4,f=n=>440*Math.pow(2,(n-69)/12);
const CH=[{r:38,c:[62,66,69,73]},{r:43,c:[62,67,71,74]},{r:35,c:[62,66,71,73]},{r:33,c:[61,64,69,76]}];
const PL=[0,2,3,1,2,0,3,2,1,3,2,0,3,1,2,3];
const TUNE=[[78,0,3],[76,3,1],[74,4,4],[81,8,3],[78,11,1],[76,12,4],[79,16,3],[78,19,1],[74,20,4],[71,24,6],[74,30,2],[73,32,3],[74,35,1],[78,36,4],[76,40,3],[74,43,1],[73,44,4],[69,48,6],[71,54,2],[73,56,4],[76,60,4]];
const TAB='D.nT.kD.n.kT.nkD'; /* D: deep, T: ring, n/k: light taps */
function initAudio(){
 const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
 ctx=new AC();master=ctx.createGain();master.gain.value=0;
 const c=ctx.createDynamicsCompressor();c.threshold.value=-16;c.ratio.value=3;master.connect(c).connect(ctx.destination);
 verb=ctx.createConvolver();const n=ctx.sampleRate*2.2,ir=ctx.createBuffer(2,n,ctx.sampleRate);
 for(let k=0;k<2;k++){const d=ir.getChannelData(k);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.6)}
 verb.buffer=ir;const g=ctx.createGain();g.gain.value=.22;verb.connect(g).connect(master);return true;
}
function tone(type,f0,f1,t,d,v,wet,cut){const o=ctx.createOscillator(),g=ctx.createGain(),l=ctx.createBiquadFilter();o.type=type;o.frequency.setValueAtTime(f0,t);if(f1!==f0)o.frequency.exponentialRampToValueAtTime(f1,t+d*.5);
 l.type='lowpass';l.frequency.setValueAtTime(cut||6000,t);if(cut)l.frequency.exponentialRampToValueAtTime(cut*.3,t+d);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.005);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(l).connect(g);g.connect(master);if(wet)g.connect(verb);o.start(t);o.stop(t+d+.02)}
function pad(c,t,d){c.forEach(n=>[-8,8].forEach(x=>{const o=ctx.createOscillator(),g=ctx.createGain(),l=ctx.createBiquadFilter();o.type='sawtooth';o.frequency.value=f(n);o.detune.value=x;l.type='lowpass';l.frequency.value=900;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.006,t+.6);g.gain.setValueAtTime(.006,t+d-.2);g.gain.linearRampToValueAtTime(0,t+d+.4);o.connect(l).connect(g);g.connect(master);g.connect(verb);o.start(t);o.stop(t+d+.5)}))}
function play(st,t){
 const b=st%16,bar=(st>>4)%4,L=st>>6,ch=CH[bar];
 if(b===0)pad(ch.c,t,E*16);
 tone('triangle',f(ch.c[PL[b]]+12),f(ch.c[PL[b]]+12),t,.34,b%4?.028:.042,true,5200);
 if(L>0){const k=TAB[b];if(k==='D')tone('sine',150,62,t,.34,.3);if(k==='T')tone('sine',392,372,t,.2,.085,true);if(k==='n'||k==='k')tone('triangle',k==='n'?760:540,k==='n'?700:420,t,.05,.045);
  if(b%8===0)tone('sawtooth',f(ch.r),f(ch.r),t,E*5,.13,false,480);if(b===14)tone('sawtooth',f(ch.r+7),f(ch.r+7),t,E*2,.09,false,480)}
 if(L>1&&L%4!==3){const m=TUNE.find(x=>x[1]===st%64);if(m){tone('sawtooth',f(m[0]),f(m[0]),t,m[2]*E+.5,.026,true,2600);tone('triangle',f(m[0]+12),f(m[0]+12),t,m[2]*E+.3,.014,true)}}
}
const tick=()=>{while(next<ctx.currentTime+.25){play(step,next);next+=E;step++}};
function setLevel(){if(ctx&&on){master.gain.cancelScheduledValues(ctx.currentTime);master.gain.setTargetAtTime(ducked?.1:.85,ctx.currentTime,ducked?.2:.7)}}
$('music').addEventListener('click',async()=>{
 if(!ctx&&!initAudio()){$('music').hidden=true;return}
 on=!on;$('music').setAttribute('aria-pressed',on);
 if(on){await ctx.resume();next=ctx.currentTime+.08;if(!timer)timer=setInterval(tick,60);setLevel()}
 else{master.gain.setTargetAtTime(0,ctx.currentTime,.3);setTimeout(()=>{if(!on){clearInterval(timer);timer=0}},1200)}
});
document.addEventListener('visibilitychange',()=>{if(ctx&&on)document.hidden?ctx.suspend():ctx.resume()});
/* short sounds: the horn, and the chime when a fresh battery clicks in */
async function fx(kind){
 if(!ctx&&!initAudio())return;await ctx.resume();const t=ctx.currentTime+.02,g=ctx.createGain();g.gain.value=.5;g.connect(ctx.destination);
 const note=(ty,fr,a,d,v)=>{const o=ctx.createOscillator(),e=ctx.createGain(),l=ctx.createBiquadFilter();l.type='lowpass';l.frequency.value=2600;o.type=ty;o.frequency.value=fr;e.gain.setValueAtTime(0,t+a);e.gain.linearRampToValueAtTime(v,t+a+.01);e.gain.setValueAtTime(v,t+a+d-.03);e.gain.linearRampToValueAtTime(0,t+a+d);o.connect(l).connect(e).connect(g);o.start(t+a);o.stop(t+a+d+.02)};
 if(kind==='horn')[[0,.12],[.18,.3]].forEach(([a,d])=>{note('square',415,a,d,.11);note('square',523,a,d,.09)});
 else [[587,0],[740,.09],[880,.18],[1175,.27]].forEach(([fr,a])=>note('triangle',fr,a,.16,.16));
}
$('horn').addEventListener('click',()=>{fx('horn');world&&world.honk()});
$('clean').addEventListener('click',e=>{const c=document.body.classList.toggle('clean');e.currentTarget.setAttribute('aria-pressed',c)});

/* ---------- scrolling is driving: a room is a parked stop, the empty stretch after it is the road to the next ---------- */
const segs=[];
rooms.forEach((r,i)=>{segs.push({el:r,i,road:false});if(i<rooms.length-1){const w=document.createElement('div');w.className='drive';w.setAttribute('aria-hidden','true');r.after(w);segs.push({el:w,i,road:true})}});
function progress(){
 const y=scrollY,H=innerHeight,max=document.documentElement.scrollHeight-H;
 const st=segs.map((g,k)=>k===0?0:Math.min(max,Math.max(0,g.el.getBoundingClientRect().top+y-H*(g.road?.4:.72))));
 st.push(Math.max(st[st.length-1]+1,max));
 let k=0;for(let j=0;j<segs.length;j++)if(y>=st[j])k=j;
 const x=Math.min(1,Math.max(0,(y-st[k])/Math.max(1,st[k+1]-st[k]))),g=segs[k];
 return {i:g.i,k,f:x,road:g.road,pos:g.i+(g.road?x*x*(3-2*x):0)};
}
let lastSeg=-1;
function hud(p){
 if(p.k===lastSeg)return;lastSeg=p.k;
 $('where').textContent=p.road?'Next: '+rooms[p.i+1].dataset.name:rooms[p.i].dataset.name;
 if(!p.road&&p.i!==lastRoom){lastRoom=p.i;sayNow()}
 navA.forEach((a,j)=>a.classList.toggle('on',j===(p.road?p.i+1:p.i)));
 const a=navA[p.road?p.i+1:p.i],bx=$('nav');if(bx.scrollWidth>bx.clientWidth)bx.scrollTo({left:a.offsetLeft-bx.offsetLeft-bx.clientWidth/2+a.offsetWidth/2,behavior:still?'auto':'smooth'});
}
/* the battery gauge: the world reports the charge, and each finished swap */
let shown=-1,swaps=0;
function charge(v){const n=Math.round(v);if(n===shown)return;shown=n;$('soc').style.width=n+'%';$('soc').className=n<30?'low':'';$('socT').textContent=n+'%'}
function swapped(){swaps++;$('swaps').textContent=swaps+(swaps===1?' swap so far':' swaps so far');if(on)fx('swap')}
const bub=$('bubble');let bubKey='';
function bubble(o){
 if(!o){bub.classList.remove('on');return}
 if(o.name+o.text!==bubKey){bubKey=o.name+o.text;$('bWho').textContent=o.name;$('bText').textContent=o.text}
 bub.classList.add('on');const w=bub.offsetWidth,h=bub.offsetHeight,side=innerWidth>1000&&!document.body.classList.contains('clean')?innerWidth*.024+400:10,x=Math.min(innerWidth-w/2-10,Math.max(side+w/2,o.x));
 bub.style.transform=`translate(${Math.round(x-w/2)}px,${Math.round(Math.max(96,o.y-h-12))}px)`;
}

let world=null;
if(window.THREE&&window.buildWorld){try{world=window.buildWorld({canvas:$('world'),still,rooms,progress,hud,charge,swapped,bubble,board,dps,onHorn:()=>fx('horn')})}catch(e){console.error(e)}}
if(!world){addEventListener('scroll',()=>hud(progress()),{passive:true});hud(progress())}
window.__world=world;
}
