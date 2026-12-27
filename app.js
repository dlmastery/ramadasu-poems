const app=document.getElementById('app'),btn=document.getElementById('lang');
let P=[],lang='te',f={q:'',deity:'',month:''};
try{lang=localStorage.getItem('lang')||'te'}catch(e){}
const L={te:{search:'వెతకండి (పదం లేదా సంఖ్య)',allD:'అన్ని దైవములు',allM:'అన్ని నెలలు',today:'ఈ రోజు సంకీర్తన',meaning:'భావం',trans:'English translation',ai:'ఈ భావం కృత్రిమ మేధ (AI) రాసినది, కవి రాసినది కాదు.',back:'అన్ని సంకీర్తనలు',prev:'మునుపటిది',next:'తరువాతిది',count:'సంకీర్తనలు',photo:'కవి ఫోటో, కవి మాటలు ఇక్కడ వస్తాయి',none:'ఏమీ దొరకలేదు'},
en:{search:'Search (Telugu word, English, or number)',allD:'All deities',allM:'All months',today:'Poem of the day',meaning:'Meaning',trans:'English translation',ai:'This translation was made by AI, not by the poet.',back:'All poems',prev:'Previous',next:'Next',count:'poems',photo:"A photo of the poet and a few words from the poet will go here",none:'Nothing found'}};
const M={te:['జనవరి','ఫిబ్రవరి','మార్చి','ఏప్రిల్','మే','జూన్','జూలై','ఆగస్టు','సెప్టెంబర్','అక్టోబర్','నవంబర్','డిసెంబర్'],en:['January','February','March','April','May','June','July','August','September','October','November','December']};
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
const link=(href,cls,text)=>{const a=el('a',cls,text);a.href=href;return a};
const date=d=>d.split('-').reverse().join('/');
function poemText(t){const box=el('div','poem');box.lang='te';const lines=t.split('\n');lines.forEach((s,i)=>{const d=el('div','ln');const m=s.match(/^[ \t\u00a0]{4,}/);if(m){d.append(el('span','lead',m[0]));d.append(s.slice(m[0].length))}else d.textContent=s;if(/^\s*\/\/.*\/\/\s*$/.test(s))d.classList.add('ref');if(i<lines.length-1)d.dataset.nl='1';box.append(d)});return box}
function home(){const T=L[lang];app.replaceChildren();
 const day=P[Math.floor(Date.now()/864e5)%P.length];const p=el('p');p.append(T.today+': ',link('#/p/'+day.n,'back',day.n+' · '+(lang=='te'?day.title:day.title_en)));app.append(p);
 const bar=el('div','filters'),q=el('input');q.type='search';q.placeholder=T.search;q.setAttribute('aria-label',T.search);q.value=f.q;
 const sel=(key,all,opts)=>{const s=el('select');s.setAttribute('aria-label',all);s.append(new Option(all,''));opts.forEach(([v,n])=>s.append(new Option(n,v)));s.value=f[key];s.onchange=()=>{f[key]=s.value;list()};return s};
 const deities=[...new Set(P.map(x=>x.deity))].filter(Boolean);
 bar.append(q,sel('deity',T.allD,deities.map(d=>[d,lang=='te'?d:P.find(x=>x.deity==d).deity_en])),sel('month',T.allM,[...new Set(P.map(x=>x.date.slice(0,7)))].sort().map(m=>[m,M[lang][+m.slice(5)-1]+' '+m.slice(0,4)])));
 app.append(bar);const c=el('div','sub'),box=el('div');app.append(c,box,el('div','photo',T.photo));
 function list(){const s=f.q.trim().toLowerCase();const r=P.filter(x=>(!f.deity||x.deity==f.deity)&&(!f.month||x.date.startsWith(f.month))&&(!s||(x.n+' '+x.text+' '+x.title_en+' '+x.en).toLowerCase().includes(s)));
  c.textContent=r.length?r.length+' '+T.count:T.none;box.replaceChildren(...r.map(x=>{const a=link('#/p/'+x.n,'row');const d=el('div');d.append(el('div','t',lang=='te'?x.title:x.title_en),el('div','sub',[x.refrain&&'//'+x.refrain+'//',date(x.date),lang=='te'?x.deity:x.deity_en].filter(Boolean).join(' · ')));a.append(el('div','num',x.n),d);return a}))}
 q.oninput=()=>{f.q=q.value;list()};list()}
function one(i){const T=L[lang],x=P[i];app.replaceChildren(link('#/','back','← '+T.back),el('h1',null,lang=='te'?x.title:x.title_en),el('div','sub',[x.n,date(x.date),lang=='te'?x.deity:x.deity_en].filter(Boolean).join(' · ')),poemText(x.text));
 if(lang=='te')app.append(el('h2',null,T.meaning),el('p',null,x.te),el('p','ai',T.ai));else{app.append(el('h2',null,T.trans),el('div','en',x.en),el('p','ai',T.ai))}
 const n=el('nav','pn');n.append(i>0?link('#/p/'+P[i-1].n,'','← '+T.prev+' '+P[i-1].n):el('span'),i<P.length-1?link('#/p/'+P[i+1].n,'',T.next+' '+P[i+1].n+' →'):el('span'));app.append(n)}
function show(){document.documentElement.lang=lang;btn.textContent=lang=='te'?'English':'తెలుగు';const m=location.hash.match(/^#\/p\/(\d+)$/);const i=m?P.findIndex(x=>x.n==+m[1]):-1;if(i>=0)one(i);else home();document.title=(i>=0?P[i].title+' · ':'')+'వేంకట రామ సంకీర్తనలు (ముసాయిదా)'}
btn.onclick=()=>{lang=lang=='te'?'en':'te';try{localStorage.setItem('lang',lang)}catch(e){}show()};
window.onhashchange=()=>{show();scrollTo(0,0)};
fetch('data.json').then(r=>r.json()).then(d=>{P=d;show()}).catch(()=>{app.textContent='Could not load the poems.'});
