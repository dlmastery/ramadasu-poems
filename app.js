'use strict';
const main=document.getElementById('main'),$=(s,r=document)=>r.querySelector(s),still=matchMedia('(prefers-reduced-motion: reduce)');
const words=()=>SEARCHING||(SEARCHING=fetch('search.json',{cache:'no-cache'}).then(r=>r.json()).then(x=>SEARCH=x));
const has=(p,q)=>!q||`${p.n} ${p.title} ${p.title_en} ${SEARCH?.[p.id]||''}`.toLowerCase().includes(q);
const load=p=>p.text?Promise.resolve(p):fetch(`d/${p.id}.json`,{cache:'no-cache'}).then(r=>r.json()).then(x=>Object.assign(p,x));
// every piece of data goes in as text, never as markup
function h(tag,a,...kids){const e=document.createElement(tag);for(const k in a||{}){if(a[k]==null)continue;if(k==='class')e.className=a[k];else if(k.startsWith('on'))e[k]=a[k];else e.setAttribute(k,a[k])}e.append(...kids.flat(Infinity).filter(x=>x!=null&&x!==false));return e}
const svg=(m,c)=>{const t=document.createElement('template');t.innerHTML=`<svg class="${c}" ${m}</svg>`;return t.content.firstChild};
const bi=(t,e)=>[h('span',{class:'tl',lang:'te'},t),h('span',{class:'el'},e)];
const ORN=()=>svg('viewBox="0 0 220 26" aria-hidden="true"><path d="M4 13H82M138 13H216" stroke="currentColor" stroke-width="1.6"/><path d="M110 2c7 6 7 16 0 22c-7-6-7-16 0-22zM96 7c8 0 12 5 13 14c-8 0-13-5-13-14zM124 7c0 9-5 14-13 14c1-9 5-14 13-14z" fill="currentColor"/>','orn');
const COR=()=>svg('viewBox="0 0 90 90" aria-hidden="true"><path d="M4 86V22C4 11 11 4 22 4H86" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M12 86V30C12 18 18 12 30 12H86" fill="none" stroke="currentColor"/><path d="M20 20c16 0 26 9 28 27c-17-1-28-11-28-27zM22 52c9 2 13 8 12 18c-9-2-13-9-12-18zM52 22c10-1 16 3 18 12c-9 1-16-3-18-12z" fill="currentColor" opacity=".8"/>','cor');
const corners=()=>[COR(),COR(),COR(),COR()];
const DEITY={'శ్రీ వేంకటేశ్వరుడు':['venkateswara','#7a1d2b'],'వేంకట కృష్ణుడు':['krishna','#14505a'],'వేంకట రాముడు':['rama','#1f5d45'],'నరసింహుడు':['narasimha','#8a3a0c'],'రాధాకృష్ణులు':['radha','#5a2a70'],'విశ్వేశ్వరుడు':['shiva','#27406e'],'శ్రీకూర్ముడు':['kurma','#135462'],'సీతారాములు':['rama','#6b3f12'],'గోవిందుడు':['balakrishna','#1d4f7a'],'వేంకట విష్ణువు':['vishnu','#233a78'],'వేంకట నారాయణుడు':['vishnu','#7a2450'],'వేంకట హరి':['vishnu','#27505f'],'వేంగమాంబ':['t_devotion','#3d5a24'],'తిరు వేంకట మోహనుడు':['venkateswara','#6b1626'],'శ్రీ అరుణాచలేశ్వరుడు':['shiva','#8a3a0c'],'శ్రీ గోదా రంగనాథుడు':['vishnu','#3d5a24'],'శ్రీ గోదా కృష్ణులు':['krishna','#5a2a70']};
const look=d=>DEITY[d]||['venkateswara','#6b1626'];
const FEST={'Ratha Saptami':['రథ సప్తమి','#8a3a0c'],'Narasimha Jayanti':['నరసింహ జయంతి','#8a1c12'],'Vaikuntha Ekadashi':['వైకుంఠ ఏకాదశి','#233a78'],'Vaikuntha Uttara Dwara Darshanam':['ఉత్తర ద్వార దర్శనం','#1a5763'],Ekadashi:['ఏకాదశి','#3d5a24'],'Pushpa Vahana':['పుష్ప వాహనం','#7a2450'],'Pushpa Yagam':['పుష్పయాగం','#5a2a70'],'Hamsa Vahanam':['హంస వాహనం','#135462'],'Ashwa Vahanam':['అశ్వ వాహనం','#6b3f12'],Rathotsavam:['రథోత్సవం','#7a1d2b'],Brahmotsavam:['బ్రహ్మోత్సవం','#8a1c12'],'Chakra Snanam':['చక్ర స్నానం','#233a78'],'Karthika Masam':['కార్తీక మాసం','#8a3a0c'],Panchami:['పంచమి','#7a2450'],Dhanurmasam:['ధనుర్మాసం','#27505f']};
const MON=['జనవరి','ఫిబ్రవరి','మార్చి','ఏప్రిల్','మే','జూన్','జూలై','ఆగస్టు','సెప్టెంబర్','అక్టోబర్','నవంబర్','డిసెంబర్'],MEN=['January','February','March','April','May','June','July','August','September','October','November','December'];
const monthName=k=>k==='undated'?'తేదీ లేనివి':k.length===4?`${k} సంవత్సరం`:`${MON[+k.slice(5)-1]} ${k.slice(0,4)}`,monthEn=k=>k==='undated'?'Date not given':k.length===4?k:`${MEN[+k.slice(5)-1]} ${k.slice(0,4)}`;
// pics/painted.json lists the songs that have their own painting so far
let PAINTED=[];const THEME={surrender:'శరణాగతి',plea:'విన్నపం',praise:'స్తుతి','self-reproach':'ఆత్మనింద',darshan:'దర్శనం',festival:'ఉత్సవం',liberation:'ముక్తి','the-mind':'మనసు',devotion:'భక్తి','names-and-forms':'నామరూపాలు','the-mother':'అమ్మ',lila:'లీల'};
let SEARCH=null,SEARCHING=null,QUERY='',SUB={},D=[],by=new Map(),stop=()=>{},INT={},VB=[],HOME={},CTX=null;
const VENK='శ్రీ వేంకటేశ్వరుడు';
try{CTX=JSON.parse(sessionStorage.getItem('ramadasu-book'))}catch{}
const setCtx=c=>{CTX=c;try{sessionStorage.setItem('ramadasu-book',JSON.stringify(c))}catch{}};
const numOf=p=>p.part?`${p.n} · ${p.part}`:String(p.n),idOf=s=>/-/.test(s)?s:+s;
const pic=n=>`pics/s_${n}.jpg`,thumb=n=>`pics/thumb/s_${n}.jpg`,own=p=>PAINTED.includes(p.id);
// until a song has its own painting it shows the existing picture chosen for it (pics/interim.json)
const ip=x=>x==='hero'||x.startsWith('t_')?`pics/${x}.jpg`:`pics/i/${x}.jpg`;
const art=p=>own(p)?pic(p.n):ip(INT[p.id]||'venkateswara'),small=p=>own(p)?thumb(p.n):`pics/thumb/i_${INT[p.id]||'venkateswara'}.jpg`;
const img=(src,c,alt='')=>h('img',{loading:'lazy',src,class:c,alt,decoding:'async'});
const inBook=k=>VB.find(b=>b.key===k);
const collect=(kind,key)=>kind==='v'?(inBook(key)?.home||[]).map(n=>by.get(n)):D.filter(p=>kind==='deity'?p.deity===key:kind==='occasion'?p.occasion===key:kind==='theme'?p.themes.includes(key):key==='undated'?!p.date:p.date.startsWith(key));
const TONE=['#7a1d2b','#8a3a0c','#6b3f12','#7a2450','#233a78','#8a1c12','#5a2a70','#1f5d45','#135462','#6b1626','#27505f','#3d5a24','#27406e'];
const VCOVER={'beauty-and-darshan':'venkateswara','seven-hills':'hero','vahanas-and-festivals':'t_festival','sevas-and-love':'lakshmi','avataras-and-glory':'kurma','power-of-the-name':'t_devotion','friendly-quarrel':'t_plea',surrender:'t_surrender','inner-lord':'t_darshan','faults-and-pleas':'t_self-reproach','maya-and-mind':'t_the-mind','samsara-and-detachment':'t_self-reproach','birth-death-moksha':'t_liberation',others:'t_names-and-forms',new:'hero'};
function colInfo(kind,key){const L=collect(kind,key);
 if(kind==='v'){const b=inBook(key);return{te:b?.te,en:b?.en,line:b?.line,line_te:b?.line_te,c:TONE[VB.indexOf(b)%TONE.length],L,also:b?b.also.map(n=>by.get(n)):[]}}
 if(kind==='all')return{te:'అన్ని సంకీర్తనలు',en:'All songs',c:'#4a1220',L:D};
 if(kind==='deity')return{te:key,en:L[0]?.deity_en||'',c:look(key)[1],L};
 if(kind==='occasion'){const f=FEST[key]||[key,'#6b1626'];return{te:f[0],en:key,c:f[1],L}}
 if(kind==='theme')return{te:THEME[key]||key,en:key,c:'#5a2a30',L};
 return{te:monthName(key),en:monthEn(key),c:['#7a1d2b','#14505a','#1f5d45','#8a3a0c','#5a2a70','#27406e'][+key.slice(5)%6],L}}
const keys=kind=>{const k=[...new Set(D.map(p=>kind==='deity'?p.deity:kind==='occasion'?p.occasion:p.date.slice(0,7)).filter(Boolean))];if(kind==='theme')return Object.keys(THEME).filter(t=>collect('theme',t).length);return kind==='month'?k.sort():k.sort((a,b)=>collect(kind,b).length-collect(kind,a).length)};
const cHref=(kind,key)=>kind==='all'?'#/all':kind==='v'?`#/v/${key}`:kind==='deity'&&key===VENK?'#/v':`#/c/${kind}/${encodeURIComponent(key)}`;
const count=n=>`${n} సంకీర్తన${n>1?'లు':''}`;
// ---------- shelves: one book stands for one sankeertana
const VIDEO=new Map();   // song number -> its videos on the poet's channel, the full song first
let YT={videos:[],playlists:[],channel:''},COMING=[];
const CROPS=[['50% 20%',1.07],['50% 0%',1.45],['20% 40%',1.3],['80% 40%',1.3],['50% 70%',1.35]];
const seen=[];
const bookOf=(p,kind,key)=>{const src=small(p),same=own(p)?0:seen.filter(x=>x===src).length;seen.push(src);if(seen.length>7)seen.shift();
 const [pos,z]=own(p)?['50% 15%',1]:CROPS[same%CROPS.length];
 return h('a',{class:'bk f'+((p.n+same)%4),href:'#/p/'+p.id,'data-n':p.id,style:`--d:${look(p.deity)[1]}`,onclick:()=>setCtx({kind,key}),'aria-label':`${numOf(p)} ${p.title}`},h('div',{class:'cv'},h('img',{src,alt:'',loading:'lazy',style:`object-position:${pos};transform:scale(${z});transform-origin:${pos}`}),h('span',{class:'seal'},numOf(p)),VIDEO.has(p.id)?h('span',{class:'play','aria-label':'Video'},'▶'):null,h('span',{class:'ttl'},h('b',{lang:'te'},p.title),h('small',{},p.title_en))))};
// the painted banner and the painted door of a shelf
const DOOR={'beauty-and-darshan':3970,'seven-hills':'hero','vahanas-and-festivals':4055,'sevas-and-love':'lakshmi','avataras-and-glory':4172,'power-of-the-name':'t_devotion','friendly-quarrel':'t_plea',surrender:'t_surrender','inner-lord':'t_darshan','faults-and-pleas':'t_self-reproach','maya-and-mind':'t_the-mind','samsara-and-detachment':3968,'birth-death-moksha':'t_liberation'};
function face(kind,key){const x=kind==='v'?DOOR[key]:kind==='theme'?`t_${key}`:null;
 if(typeof x==='number'&&PAINTED.includes(x))return pic(x);if(typeof x==='string')return ip(x);
 if(kind==='all')return'pics/hero.jpg';const L=collect(kind,key),p=L.find(own);if(p)return pic(p.n);
 if(kind==='deity')return`pics/${look(key)[0]}.jpg`;return L[0]?art(L[0]):'pics/hero.jpg'}
const door=b=>{const x=colInfo('v',b.key);return h('a',{class:'door',href:cHref('v',b.key),style:`--d:${x.c}`},h('span',{class:'gate'},h('img',{src:face('v',b.key),alt:'',loading:'lazy'})),h('span',{class:'plaque'},h('b',{lang:'te'},x.te),h('small',{},x.en),h('i',{},count(x.L.length))))};
// 25 books at a time, the next 25 as the reader reaches the end
let watchers=[];
function stock(L,kind,key,make=p=>bookOf(p,kind,key)){const box=h('div',{class:'shelf'}),more=h('button',{class:'more'},'ఇంకా చూపు · Show more'),wrap=h('div',{},box,more);let k=0;
 const add=()=>{box.append(...L.slice(k,k+25).map(make));k+=25;if(k>=L.length){more.remove();o.disconnect()}};
 const o=new IntersectionObserver(e=>{if(e[0].isIntersecting){o.unobserve(more);add();if(k<L.length)setTimeout(()=>o.observe(more),60)}},{rootMargin:'400px'});watchers.push(o);more.onclick=add;add();if(k<L.length)o.observe(more);return wrap}
// a number typed here opens that book
function finder(onText){const i=h('input',{type:'search',inputmode:'search',placeholder:'సంఖ్య / పదం · Search','aria-label':'Search songs by number, Telugu word or English word'});
 const go=()=>{const q=i.value.trim();if(!/^\d{4}$/.test(q))return false;if(by.has(+q)||by.has(q+'-1')){setCtx({kind:'all',key:''});location.hash='#/p/'+q;return true}if(COMING.includes(+q)){location.hash='#/y/'+q;return true}return false};
 i.oninput=()=>{if(go()||!onText)return;const q=i.value.trim().toLowerCase();words().then(()=>{if(i.value.trim().toLowerCase()===q)onText(q)})};
 i.onkeydown=e=>{if(e.key==='Enter'&&!go()&&!onText&&i.value.trim()){QUERY=i.value.trim();location.hash='#/all'}};
 if(onText)i.fill=q=>{i.value=q;i.oninput()};return i}
const banner=(src,c,te,en,line,line_te,back)=>h('header',{class:'banner',style:`--d:${c}`},h('img',{src,alt:''}),h('div',{},back,h('h2',{lang:'te'},te),h('p',{},en),line?h('p',{class:'sl'},h('span',{lang:'te'},line_te),h('span',{},line)):null));
function shelfPage(kind,key){const x=colInfo(kind,key);if(!x.L.length)return library();setCtx({kind,key});document.body.style.setProperty('--c',x.c);
 const body=h('div',{}),match=q=>x.L.filter(p=>has(p,q)),box=finder(q=>draw(q));
 const draw=q=>{watchers.forEach(o=>o.disconnect());watchers=[];const L=match(q);body.replaceChildren(L.length?stock(L,kind,key):h('p',{},'ఏమీ దొరకలేదు · Nothing found'),x.also?.length&&!q?h('div',{class:'also'},h('h3',{},'ఇవి కూడా చూడండి · See also'),stock(x.also,kind,key)):'')};
 const back=h('a',{class:'btn',href:kind==='v'?'#/v':'#/'},kind==='v'?'‹ అన్ని ద్వారాలు · All shelves':'‹ గ్రంథాలయం · Library');
 main.replaceChildren(banner(face(kind,key),x.c,x.te,`${x.en} · ${count(x.L.length)}`,x.line,x.line_te,back),h('section',{class:'band wall'},box,body));seen.length=0;draw('');scrollTo(0,0);if(kind==='all'&&QUERY){box.fill(QUERY);QUERY=''}}
// ---------- the poet's videos. The player is made only when somebody asks for it; nothing is loaded from YouTube's player before that
const thumbOf=v=>`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`,watch=v=>v.s?`https://www.youtube.com/shorts/${v.id}`:`https://www.youtube.com/watch?v=${v.id}`;
const secs=v=>String(v.len||'').split(':').reduce((a,x)=>a*60+ +x,0),fullFirst=L=>[...L].sort((a,b)=>a.s-b.s||secs(b)-secs(a));
const out=(href,cls,...kids)=>h('a',{class:cls,href,target:'_blank',rel:'noopener'},...kids);
const subscribe=()=>out(YT.channel+'?sub_confirmation=1','btn gold','▶ సబ్‌స్క్రైబ్ · Subscribe');
function play(list,title){const box=h('div',{class:'frame'}),link=h('p',{}),items=h('div',{class:'plist'});
 const show=(v,b)=>{box.className='frame'+(v.s?' tall':'');box.replaceChildren(h('iframe',{src:`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`,title:v.t,allow:'autoplay; encrypted-media; picture-in-picture; fullscreen',allowfullscreen:'',referrerpolicy:'strict-origin-when-cross-origin'}));link.replaceChildren(out(watch(v),'btn','YouTubeలో చూడండి · Watch on YouTube'));items.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b))};
 const buttons=list.map(v=>{const b=h('button',{onclick:()=>show(v,b)},`${v.s?'Short':'పూర్తి పాట · Full'} · ${v.len||''} · ${v.t}`);return b});items.append(...(list.length>1?buttons:[]));
 const d=h('dialog',{class:'player','aria-label':title},h('div',{class:'phead'},h('b',{lang:'te'},title),h('button',{onclick:()=>d.close(),'aria-label':'Close'},'✕')),box,items,link);
 d.onclose=()=>d.remove();document.body.append(d);d.showModal();show(list[0],buttons[0])}
const listen=(n,title)=>{const L=VIDEO.get(n)||[],full=L.filter(v=>!v.s),short=L.filter(v=>v.s);return L.length?h('div',{class:'tb'},full.length?h('button',{class:'gold',onclick:()=>play(fullFirst(L),title)},'▶ వినండి · Listen'):null,short.length?h('button',{onclick:()=>play(short,title)},`Shorts (${short.length})`):null,out(watch(fullFirst(L)[0]),'btn','Watch on YouTube')):null};
// a song that has a video but whose words we do not have yet: its own book, on its own shelf
const comingTitle=n=>(VIDEO.get(n)||[])[0]?.t||'';
const comingBook=n=>h('a',{class:'bk f'+(n%4),href:'#/y/'+n,style:'--d:#4a2a55'},h('div',{class:'cv'},h('img',{src:thumbOf(VIDEO.get(n)[0]),alt:'',loading:'lazy'}),h('span',{class:'seal'},String(n)),h('span',{class:'play'},'▶'),h('span',{class:'ttl'},h('b',{lang:'te'},comingTitle(n)),h('small',{lang:'te'},'సాహిత్యం త్వరలో'))));
function comingPage(){document.body.style.setProperty('--c','#4a2a55');const rest=COMING.filter(n=>!inBook(HOME[n]));
 main.replaceChildren(banner('pics/t_devotion.jpg','#4a2a55','సాహిత్యం త్వరలో',`Lyrics coming · ${COMING.length} songs you can already hear`,null,null,h('a',{class:'btn',href:'#/'},'‹ గ్రంథాలయం · Library')),h('section',{class:'band wall'},finder(),h('h2',{lang:'te'},'శ్రీ వేంకటేశ్వరుడు'),vdoors('coming'),rest.length?[h('h2',{lang:'te',class:'more-h'},'ఇతర దైవాలు · Other deities'),stock(rest,'coming','',comingBook)]:null));scrollTo(0,0)}
function comingSong(n){const L=VIDEO.get(n),k=COMING.indexOf(n),prev=COMING[(k+COMING.length-1)%COMING.length],next=COMING[(k+1)%COMING.length],t=comingTitle(n);
 openBook({color:'#4a2a55',src:thumbOf(L[0]),te:t,en:String(n),tabs:[['cover','ముఖచిత్రం','Cover']],spreads:[spread('cover',page('l plate',painting(thumbOf(L[0]),'')),page('r',h('div',{class:'tpage'},h('p',{class:'num'},String(n)),h('h1',{lang:'te'},t),ORN(),h('p',{class:'soon-tag',lang:'te'},'సాహిత్యం త్వరలో'),h('small',{},'Lyrics coming'),listen(n,t),h('div',{class:'pn'},h('a',{class:'btn',href:'#/y/'+prev},`‹ ${prev}`),h('a',{class:'btn',href:'#/y/'+next},`${next} ›`)),h('a',{class:'btn',href:inBook(HOME[n])?'#/v/'+HOME[n]:'#/coming'},'అరకు తిరిగి · Back to shelf'))))]});main.firstChild.append(clipStrip(n))}
const vid=v=>v.part?`${v.n}-${v.part}`:v.n;
// ---------- a theme holds its books, its videos and its shorts together, all found by the song's number
const comingIn=key=>COMING.filter(n=>HOME[n]===key);
const numbersIn=key=>[...(inBook(key)?.home||[]),...comingIn(key)].sort((a,b)=>parseFloat(a)-parseFloat(b));
const clips=(nums,short)=>nums.map(n=>(VIDEO.get(n)||[]).filter(v=>!!v.s===short)).filter(g=>g.length).sort((a,b)=>YT.order.get(a[0].id)-YT.order.get(b[0].id));
const titleOf=n=>by.get(n)?.title||comingTitle(n);
const vdoors=what=>h('div',{class:'doors'},VB.map(b=>{const x=colInfo('v',b.key),n=what==='coming'?comingIn(b.key).length:clips(numbersIn(b.key),what==='shorts').length;return h('a',{class:'door',href:cHref('v',b.key)+(what==='coming'?'':'/'+what),style:`--d:${x.c}`},h('span',{class:'gate'},h('img',{src:face('v',b.key),alt:'',loading:'lazy'})),h('span',{class:'plaque'},h('b',{lang:'te'},x.te),h('small',{},x.en),h('i',{},what==='coming'?`${n} సంకీర్తనలు`:`${n} ${what==='shorts'?'shorts':'videos'}`)))}));
function themePage(key,tab){const x=colInfo('v',key);if(!inBook(key))return venkShelf();
 const subs=inBook(key).subs||[],want=/^s-/.test(tab||'')?tab.slice(2):'';if(want||!tab)tab='books';const sub=subs.length?(subs.some(z=>z.key===want)?want:subs[0].key):'';setCtx({kind:'v',key,sub});document.body.style.setProperty('--c',x.c);seen.length=0;
 const nums=numbersIn(key),text=x.L,coming=comingIn(key),V=clips(nums,false),S=clips(nums,true),body=h('div',{});
 const match=(n,q)=>!q||(by.has(n)?has(by.get(n),q):`${n} ${titleOf(n)}`.toLowerCase().includes(q));
 const draw=q=>{watchers.forEach(o=>o.disconnect());watchers=[];seen.length=0;
  if(tab==='books'){const L=(q?text:bySub(key,text,sub)).filter(p=>match(p.id,q)),C=coming.filter(n=>match(n,q)),also=q?[]:x.also;
   body.replaceChildren(...[L.length?stock(L,'v',key):null,C.length?h('div',{class:'also'},h('h3',{lang:'te'},`సాహిత్యం త్వరలో · Lyrics coming (${C.length})`),stock(C,'coming','',comingBook)):null,also.length?h('div',{class:'also'},h('h3',{},'ఇవి కూడా చూడండి · See also'),stock(also,'v',key)):null].filter(Boolean))}
  else{const G=(tab==='shorts'?S:V).filter(g=>match(vid(g[0]),q));body.replaceChildren(G.length?stock(G,'v','',g=>vcard(g,tab==='shorts')):h('p',{},'ఏమీ లేదు · None yet'));const box=body.querySelector('.shelf');if(box)box.className='vgrid'+(tab==='shorts'?' tall':'')}};
 const tabs=h('div',{class:'chips tabs'},[['books','పుస్తకాలు · Books',coming.length?`${text.length} + ${coming.length} సాహిత్యం త్వరలో`:text.length],['videos','వీడియోలు · Videos',V.length],['shorts','Shorts',S.length]].map(([k,l,n])=>h('a',{class:'btn',href:`#/v/${key}`+(k==='books'?'':'/'+k),'aria-current':k===tab?'page':null},`${l} (${n})`)));
 main.replaceChildren(banner(face('v',key),x.c,x.te,x.en,x.line,x.line_te,h('a',{class:'btn',href:'#/v'},'‹ అన్ని ద్వారాలు · All shelves')),h('section',{class:'band wall'},tabs,tab==='books'&&subs.length?h('div',{class:'subs'},subs.map(z=>h('a',{href:`#/v/${key}/s-${z.key}`,'aria-current':z.key===sub?'page':null},h('b',{lang:'te'},z.te),h('small',{},`${z.en} · ${bySub(key,text,z.key).length}`)))):null,finder(draw),body));draw('');scrollTo(0,0)}
// the clips of one number, shown under its book
function clipStrip(n){const L=VIDEO.get(n);if(!L)return null;const full=L.filter(v=>!v.s),short=L.filter(v=>v.s);
 return h('section',{class:'clips'},full.length?[h('h3',{lang:'te'},`${n} · వీడియోలు · Videos (${full.length})`),h('div',{class:'vgrid'},full.map(v=>vcard([v],false,true)))]:null,short.length?[h('h3',{},`${n} · Shorts (${short.length})`),h('div',{class:'vgrid tall'},short.map(v=>vcard([v],true,true)))]:null)}
// ---------- the Videos and Shorts pages, and the poet's two playlists
function vcard(g,short,inside){const v=g[0],n=v.x?undefined:vid(v),title=n&&by.has(n)?by.get(n).title:v.t,go=()=>play(fullFirst(g),`${n?n+' · ':''}${title}`);
 return h('div',{class:'vc'+(short?' tall':'')},h('button',{class:'vt',onclick:go,'aria-label':`Play ${n||''} ${title}`},h('img',{src:thumbOf(v),alt:'',loading:'lazy'}),n?h('span',{class:'seal'},String(n)):null,h('span',{class:'play'},'▶'),g.length>1?h('span',{class:'n'},`${g.length}`):null),h('b',{lang:'te'},inside?v.t:title),n&&!inside?h('a',{class:'btn',href:'#/p/'+n},`పుస్తకం · Book ${n}`):null)}
function videoPage(short,plKey){const pl=YT.playlists.find(x=>x.key===plKey),all=pl?pl.ids.map(i=>YT.videos.find(v=>v.id===i)).filter(Boolean):YT.videos.filter(v=>!!v.s===short),base=pl?all:all.filter(v=>!(v.n&&!v.x&&inBook(HOME[vid(v)])));
 document.body.style.setProperty('--c',pl?'#6b3f12':short?'#7a2450':'#1a5763');
 const SEC={festivals:'పండుగలు · Festivals',talks:'ప్రసంగాలు · Talks',other:'ఇతర · Other'};let pick='';const body=h('div',{});
 const groups=L=>{if(pl)return L.map(v=>[v]);const m=new Map();for(const v of L){const k=v.n&&!v.x?vid(v):v.id;(m.get(k)||m.set(k,[]).get(k)).push(v)}return[...m.values()]};
 const chips=pl?[]:[['','అన్నీ · All'],...[...new Set(base.map(v=>v.d).filter(Boolean))].map(d=>[d,d]),...Object.entries(SEC).filter(([k])=>base.some(v=>v.sec===k))];
 let q='';const draw=()=>{watchers.forEach(o=>o.disconnect());watchers=[];const L=base.filter(v=>(!pick||v.d===pick||v.sec===pick)&&(!q||`${v.n||''} ${v.t} ${by.get(vid(v))?.title||''}`.toLowerCase().includes(q))),G=groups(L);
  body.replaceChildren(h('p',{},`${L.length} videos`),stock(G,'v','',g=>vcard(g,short)));body.querySelector('.shelf').className='vgrid'+(short?' tall':'')};
 const bar=h('div',{class:'chips'},chips.map(([k,l])=>h('button',{'aria-pressed':k===''?'true':'false',onclick:e=>{pick=k;bar.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===e.currentTarget));draw()}},l)));
 const search=h('input',{type:'search',placeholder:'సంఖ్య లేదా పదం · number or word','aria-label':'Search videos',oninput:e=>{q=e.target.value.trim().toLowerCase();draw()}});
 main.replaceChildren(banner(pl?`pics/${plKey==='sitarama'?'i/rama':'i/venkateswara'}.jpg`:'pics/t_devotion.jpg',pl?'#6b3f12':short?'#7a2450':'#1a5763',pl?pl.te:short?'షార్ట్స్':'వీడియోలు',pl?`${pl.en} · ${base.length} videos`:short?'Shorts, newest first':'Videos, newest first',null,null,h('div',{class:'row'},subscribe(),out(YT.channel,'btn','YouTube ఛానల్ · Channel'))),
  h('section',{class:'band wall'},h('div',{class:'row plinks'},h('a',{class:'btn',href:'#/videos'},'వీడియోలు · Videos'),h('a',{class:'btn',href:'#/shorts'},'Shorts'),YT.playlists.map(x=>h('a',{class:'btn',href:'#/pl/'+x.key},x.te))),pl?null:[h('h2',{lang:'te'},'శ్రీ వేంకటేశ్వరుడు'),vdoors(short?'shorts':'videos'),h('h2',{lang:'te',class:'more-h'},'ఇతర వీడియోలు · Other deities, festivals, talks')],search,bar,body));draw();scrollTo(0,0)}
// a row of one shelf, with the way to the whole of it
function row(kind,key,n=6){const x=colInfo(kind,key);return h('div',{class:'rowshelf'},h('a',{class:'rowhead',href:cHref(kind,key)},h('h3',{lang:'te'},x.te),h('span',{},`${x.en} · ${count(x.L.length)} ›`)),h('div',{class:'shelf strip'},x.L.slice(0,n).map(p=>bookOf(p,kind,key))))}
const signs=(kind,list)=>h('div',{class:'signs'},list.map(k=>{const x=colInfo(kind,k);return h('a',{href:cHref(kind,k),style:`--d:${x.c}`},h('b',{lang:'te'},x.te),h('span',{},`${x.en} · ${x.L.length}`))}));
const yearShelves=()=>{const m=keys('month');return[...[...new Set(m.map(k=>k.slice(0,4)))].map(y=>h('div',{class:'year'},h('a',{class:'rowhead',href:cHref('month',y)},h('h3',{},y),h('span',{},count(collect('month',y).length)+' ›')),signs('month',m.filter(k=>k.startsWith(y))))),h('div',{class:'year'},signs('month',['undated']))]};
const band=(id,te,en,...body)=>h('section',{class:'band',id},h('h2',{lang:'te'},te),h('p',{},en),body);
function venkShelf(){seen.length=0;document.body.style.setProperty('--c','#6b1626');
 main.replaceChildren(banner(ip('venkateswara'),'#6b1626','శ్రీ వేంకటేశ్వరుని ద్వారాలు',`${VB.length} shelves · ${collect('deity',VENK).length} books`,null,null,h('a',{class:'btn',href:'#/'},'‹ గ్రంథాలయం · Library')),h('section',{class:'band wall'},finder(),h('div',{class:'doors'},VB.map(door))));scrollTo(0,0)}
function poet(){const out2=(u,t)=>out(u,'btn',t);
 return h('section',{class:'band poet',id:'poet'},h('h2',{lang:'te'},'కవి పరిచయం'),h('p',{},'About the poet'),
  h('h3',{lang:'te'},'పి. వేంకట రామిరెడ్డి (వేంకట రామ దాసు)'),h('p',{},'P. Venkata Ramireddy (Venkata Rama Dasu), of Giddalur; B.Pharmacy.'),
  h('p',{lang:'te'},'ఆయన చెప్పిన ప్రకారం, 2014 అక్టోబర్ 3న గుంటూరులో ఆయనకు శ్రీ వేంకటేశ్వరుని ప్రత్యక్ష దర్శనం కలిగింది; స్వామి ఆజ్ఞతో ఆ రోజే మొదటి సంకీర్తన రాశానని ఆయన చెబుతారు.'),
  h('p',{},'In his own account, he had a direct darshan of Sri Venkateswara in Guntur on 3 October 2014, and wrote his first sankeertana that day at the Lord\'s command.'),
  h('div',{class:'row'},out2(YT.channel,'YouTube ఛానల్ · His channel'),out2('https://svrctrust.org','శ్రీ వేంకట రామదాసు ట్రస్ట్ · svrctrust.org'),out2('https://pattabhirama.com','బోయమడుగుల పట్టాభి సీతారామ · pattabhirama.com')),
  h('h3',{lang:'te'},'ఆయన రాసిన 7 పుస్తకాలు'),h('p',{},'His seven books. Tap a cover to read it here.'),
  h('div',{class:'his'},HIS.map(x=>h('button',{onclick:()=>preview(x),'aria-label':`${x.te} · ${x.en}`},h('img',{src:`pics/books/${x.k}.webp`,alt:x.en,width:x.w,height:x.h,loading:'lazy'}),h('span',{lang:'te'},x.te),h('small',{},x.en)))))}
// the poet's books, read on this page from his Drive; nothing is loaded from Drive until a cover is tapped
const HIS=[{"k":"pichireddy","id":"1OjCcoI-FiHtpVhy3nG_D2NazNfzH_Xiv","te":"నిష్కామ కర్మయోగి శ్రీ పిచ్చిరెడ్డి గారి నవ్య చరితము","en":"Nishkama Karmayogi Sri Pichireddy Gari Navya Charitamu","w":417,"h":620},{"k":"annamayya","id":"1p9-olcQx76rdzBmyAy2UkfeBAycZdMPo","te":"శ్రీ తాళ్ళపాక అన్నమాచార్యుల చరితామృతము","en":"Sri Tallapaka Annamacharyula Charitamrutamu","w":401,"h":620},{"k":"tirumalanambi","id":"1Ild9tUtRa7qsUHMiOdNm1yo65oETRY58","te":"శ్రీ తిరుమలనంబి దివ్య చరితామృతము","en":"Sri Tirumala Nambi Divya Charitamrutamu","w":417,"h":620},{"k":"ananthalwan-te","id":"1kj0zcCwn1LfCwCDgQ87PIfJCrDQkIJaT","te":"శ్రీమాన్ అనంతాళ్వాన్ దివ్య చరితము","en":"Sriman Ananthalwan Divya Charitamu","w":409,"h":620},{"k":"ananthalwan-en","id":"1bOl2s5flY294v3noGnl7tHcrg-5PM_9y","te":"శ్రీమాన్ అనంతాళ్వాన్ దివ్య చరితము (ఆంగ్లం)","en":"The Divine Biography of Sriman Ananthalwan","w":409,"h":620},{"k":"sannidhi-golla","id":"1BPKp-7ZRvV8EwEvMCQrGmTDh-CibABVK","te":"శ్రీ సన్నిధి గొల్ల భాగ్య చరితము","en":"Sri Sannidhi Golla Bhagya Charitamu","w":416,"h":620},{"k":"kuruvarathi-nambi","id":"1qHrkGjhwRyNVDkSPUrjZkVIfNlwc6DAG","te":"శ్రీ కురువరతి నంబి మోక్ష చరితము","en":"Sri Kuruvarathi Nambi Moksha Charitamu","w":420,"h":613}];
function preview(x){const d=h('dialog',{class:'doc','aria-label':x.en},h('div',{class:'phead'},h('b',{lang:'te'},x.te),h('button',{onclick:()=>d.close(),'aria-label':'Close'},'✕')),
  h('iframe',{src:`https://drive.google.com/file/d/${x.id}/preview`,title:x.en,allow:'autoplay'}),
  h('div',{class:'row'},out(`https://drive.google.com/uc?export=download&id=${x.id}`,'btn gold','⬇ డౌన్‌లోడ్ · Download'),out(`https://drive.google.com/file/d/${x.id}/view`,'btn','Driveలో చూడండి · View in Drive')));
 d.onclose=()=>d.remove();document.body.append(d);d.showModal()}
function library(go){seen.length=0;document.body.style.setProperty('--c','#4a1220');
 const S=PAINTED.map(n=>by.get(n)).filter(Boolean).reverse();let i=0;const stage=h('div',{});
 const draw=()=>{const p=S[i];stage.replaceChildren(h('a',{class:'ob',href:'#/p/'+p.id,'aria-label':p.title},h('div',{},img(pic(p.n),''),h('section',{},h('b',{lang:'te'},p.title),ORN(),h('span',{},p.title_en)))),h('div',{class:'row',style:'justify-content:center;margin-top:18px'},h('button',{onclick:()=>{i=(i+S.length-1)%S.length;draw()},'aria-label':'Previous'},'‹'),h('button',{onclick:()=>{i=(i+1)%S.length;draw()},'aria-label':'Next'},'›')))};draw();
 main.replaceChildren(h('section',{class:'hero'},h('div',{},h('h1',{lang:'te'},'గ్రంథాలయం',h('small',{},'The library of sankeertanas')),h('p',{},`ప్రతి సంకీర్తన ఒక బొమ్మల పుస్తకం. ${D.length} books, one for each sankeertana.`),finder(),h('div',{class:'row'},h('a',{class:'btn gold',href:'#/p/'+S[0].id+'/song'},'పుస్తకం తెరవండి · Open a book'),h('a',{class:'btn',href:'#/all'},'అన్ని పుస్తకాలు · All books'),h('button',{class:'btn',onclick:()=>document.getElementById('poet').scrollIntoView({behavior:'smooth'})},'కవి పరిచయం · The poet'))),stage),
  band('venk','శ్రీ వేంకటేశ్వరుని ద్వారాలు','The doors of Sri Venkateswara',h('div',{class:'doors'},VB.map(door))),
  band('venkrows','శ్రీ వేంకటేశ్వరుని పుస్తకాలు','His books, shelf by shelf',VB.map(b=>row('v',b.key))),
  band('deity','ఇతర దైవాలు','Other deities',keys('deity').filter(k=>k!==VENK).map(k=>row('deity',k))),
  band('occasion','పండుగలు, వాహనాలు','Shelves by festival and vahana',signs('occasion',keys('occasion'))),
  band('theme','భావాలు','Shelves by mood',signs('theme',keys('theme'))),
  band('month','నెలలు','Shelves by month',yearShelves()),
  band('yt','వినండి, చూడండి','Hear and watch: the poet\'s YouTube channel',h('div',{class:'signs'},[['#/videos','వీడియోలు','Videos'],['#/shorts','షార్ట్స్','Shorts'],...YT.playlists.map(x=>['#/pl/'+x.key,x.te,x.en]),['#/coming','సాహిత్యం త్వరలో',`Lyrics coming · ${COMING.length}`]].map(([u,t,e])=>h('a',{href:u,style:'--d:#1a5763'},h('b',{lang:'te'},t),h('span',{},e)))),h('div',{class:'row',style:'margin-top:16px'},subscribe())),
  poet());
 if(go)document.getElementById(go)?.scrollIntoView();else scrollTo(0,0)}
// ---------- the poem's own lines, character for character
function verse(text,cls){const box=h('div',{class:'verse '+cls,lang:'te'});for(const line of text.split(/(?<=\n)/)){const nl=line.endsWith('\n'),body=nl?line.slice(0,-1):line,lead=body.match(/^\s*/)[0];const row=h('span',{class:'pl'+(body.includes('//')?' rf':'')},lead?h('span',{class:'sp'},lead):null,body.slice(lead.length),nl?h('span',{class:'nl'},'\n'):null);box.append(row)}return box}
function parts(text){const blocks=[];let cur='';for(const l of text.split(/(?<=\n)/)){cur+=l;if(l.includes('//')){blocks.push(cur);cur=''}}if(!blocks.length)return{blocks:[text],colo:''};return{blocks,colo:cur}}
// ---------- the open book, built the Sloka Library's way
const page=(side,...kids)=>h('div',{class:'pg2 '+side},h('i',{class:'fr'},corners()),h('div',{class:'pin'},kids));
const spread=(tab,L,R)=>h('section',{class:'spread','data-tab':tab},L,R);
const painting=(src,alt)=>img(src,'fullp',alt);
const head=(t,e)=>[h('h2',{},bi(t,e)),ORN()];
function openBook({color,src,te,en,tabs,spreads,start=0}){
 document.body.style.setProperty('--c',color);
 const nav=h('nav',{'aria-label':'Parts of this book'}),now=h('p',{id:'now','aria-live':'polite'}),pno=h('span',{class:'pno'});
 const seg=h('div',{class:'seg',role:'group','aria-label':'Language'},[['both','Both'],['te','తెలుగు'],['en','English']].map(([k,l])=>h('button',{'data-l':k,onclick:()=>lang(k)},l)));
 const arrow=(c,d,l,p)=>{const b=h('button',{class:'side '+c,'aria-label':l,onclick:()=>show(at+d)},svg(`viewBox="0 0 24 24"><path d="${p}"/>`,''));return b};
 const pv=arrow('pv',-1,'Previous page','M15 4l-8 8 8 8'),nx=arrow('nx',1,'Next page','M9 4l8 8-8 8');
 const back=h('button',{onclick:()=>show(at-1)},bi('వెనుకకు','Back')),fwd=h('button',{class:'gold',onclick:()=>show(at+1)},bi('తరువాతి పేజీ','Next page'));
 const leaf=h('div',{class:'turnleaf','aria-hidden':'true'},h('div',{class:'f'}),h('div',{class:'k'})),sheets=h('div',{class:'sheets'},spreads,leaf);
 const lid=h('div',{class:'lid2','aria-hidden':'true'},corners(),h('div',{class:'arch',style:'width:min(270px,60%);aspect-ratio:3/4'},img(src,'')),h('b',{lang:'te'},te),h('span',{},en));
 const board=h('div',{class:'board'},h('i',{class:'rib'}),sheets,lid);
 const root=h('article',{class:'bx desk',style:`--c:${color}`},h('div',{class:'bbar'},nav,seg),h('div',{class:'tome'},pv,board,nx),h('div',{class:'pbar'},back,now,pno,fwd));
 let at=start,busy=false;
 tabs.forEach(([tab,t,e])=>nav.append(h('button',{'data-go':tab,onclick:()=>show(spreads.findIndex(s=>s.dataset.tab===tab))},bi(t,e))));
 function lang(k){document.documentElement.dataset.lang=k;try{localStorage.setItem('ramadasu-lang',k)}catch{}seg.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===k))}
 function mark(){pno.textContent=`${at+1} / ${spreads.length}`;nav.querySelectorAll('button').forEach(b=>{const on=b.dataset.go===spreads[at].dataset.tab;b.toggleAttribute('aria-current',on);if(on)nav.scrollLeft=b.offsetLeft-nav.offsetLeft-nav.clientWidth/2+b.clientWidth/2});pv.disabled=back.disabled=at===0;nx.disabled=fwd.disabled=at===spreads.length-1}
 const bare=e=>e.cloneNode(true);
 async function show(n){n=Math.max(0,Math.min(spreads.length-1,n));if(n===at||busy)return;const d=n>at?1:-1,a=spreads[at],b=spreads[n],two=innerWidth>1000;at=n;mark();
  if(still.matches||document.hidden){a.classList.remove('cur');b.classList.add('cur')}else{busy=true;
   if(two){const [f,k]=leaf.children;sheets.style.minHeight=a.offsetHeight+'px';b.classList.add('cur','under');f.replaceChildren(bare(d>0?a.children[1]:b.children[1]));k.replaceChildren(bare(d>0?b.children[0]:a.children[0]));leaf.style.display='block';a.classList.add('over',d>0?'keepl':'keepr');await leaf.animate([{transform:`rotateY(${d>0?0:-180}deg)`},{transform:`rotateY(${d>0?-180:0}deg)`}],{duration:820,easing:'cubic-bezier(.42,.02,.2,1)'}).finished.catch(()=>{});leaf.style.display='none';a.classList.remove('cur','over','keepl','keepr');b.classList.remove('under');sheets.style.minHeight=''}
   else{a.classList.remove('cur');b.classList.add('cur');await b.animate([{opacity:0,transform:`translateX(${d*60}px)`},{opacity:1,transform:'none'}],{duration:380,easing:'cubic-bezier(.16,1,.3,1)'}).finished.catch(()=>{})}busy=false}
  if(root.getBoundingClientRect().top<0||innerWidth<=1000)scrollTo({top:0,behavior:still.matches?'auto':'smooth'})}
 const key=e=>{if(e.key==='ArrowRight')show(at+1);if(e.key==='ArrowLeft')show(at-1)};addEventListener('keydown',key);
 let sx=null;sheets.onpointerdown=e=>{sx=e.pointerType!=='mouse'&&!e.target.closest('a,button')?[e.clientX,e.clientY]:null};sheets.onpointerup=e=>{if(!sx)return;const x=e.clientX-sx[0],y=e.clientY-sx[1];sx=null;if(Math.abs(x)>60&&Math.abs(x)>2*Math.abs(y))show(at+(x<0?1:-1))};
 spreads[start].classList.add('cur');main.replaceChildren(root);let l='both';try{l=localStorage.getItem('ramadasu-lang')||'both'}catch{}lang(l);mark();scrollTo(0,0);
 let t;if(still.matches||start)lid.remove();else{setTimeout(()=>lid.classList.add('open'),500);t=setTimeout(()=>lid.remove(),2800)}
 stop=()=>{removeEventListener('keydown',key);clearTimeout(t)};return{next:()=>show(at+1)}}
const bySub=(key,L,sub)=>sub?L.filter(p=>SUB[p.id]===sub):L;
function context(p){if(CTX){const x=colInfo(CTX.kind,CTX.key),L=[...bySub(CTX.key,x.L,CTX.sub),...(x.also||[])];if(L.includes(p))return{...CTX,L}}
 const c=HOME[p.id]?{kind:'v',key:HOME[p.id],sub:SUB[p.id]}:{kind:'deity',key:p.deity};return{...c,L:bySub(c.key,collect(c.kind,c.key),c.sub)}}
function song(p){const{blocks,colo}=parts(p.text),en=p.en.split(/\n\s*\n/).filter(x=>x.trim()),match=en.length===blocks.length,src=art(p);let book;
 const x=context(p),L=x.L,k=L.indexOf(p),info=colInfo(x.kind,x.key),prev=L[(k+L.length-1)%L.length],next=L[(k+1)%L.length],back=cHref(x.kind,x.key)+(x.sub?'/s-'+x.sub:'');
 const spreads=[spread('cover',page('l plate',painting(src,'')),page('r',h('div',{class:'tpage'},h('p',{class:'num'},numOf(p)),h('h1',{lang:'te'},p.title),p.title_en?h('span',{class:'en2'},p.title_en):null,ORN(),h('small',{},`${p.deity} · ${p.deity_en}`),p.date?h('small',{},p.date):null,h('div',{class:'tb'},h('button',{class:'gold',onclick:()=>book.next()},bi('పుస్తకం తెరవండి','Turn the page')),h('button',{onclick:()=>print()},bi('ముద్రించండి','Print'))),listen(p.id,p.title))))];
 const pieces=colo?[...blocks,colo]:blocks,size=a=>a.join('').length;let cut=1;for(let j=2;j<pieces.length;j++)if(Math.max(size(pieces.slice(0,j)),size(pieces.slice(j)))<Math.max(size(pieces.slice(0,cut)),size(pieces.slice(cut))))cut=j;
 const tone='whole'+(p.text.length>800?' long':'');
 spreads.push(spread('whole',page('l',h('h2',{lang:'te'},p.title),ORN(),verse(pieces.slice(0,cut).join(''),tone)),page('r',pieces.length>cut?verse(pieces.slice(cut).join(''),tone):null,listen(p.id,p.title))));
 blocks.forEach((b,i)=>{const mean=h('div',{class:'mean'});
  if(!p.te){const m=img(src,'medal');m.style.objectPosition=['50% 12%','50% 50%','50% 80%','30% 30%','70% 60%'][i%5];mean.append(...(i?[m,h('h3',{},bi(`${i}వ చరణం`,`Stanza ${i}`))]:[painting(src,'')]))}
  else if(i===0)mean.append(...head('భావం','Meaning'),h('p',{class:'tl',lang:'te'},p.ts?p.ts[0]:p.te),h('p',{class:'el'},match?en[0]:p.en));
  else{const m=img(src,'medal');m.style.objectPosition=['50% 12%','50% 50%','50% 80%','30% 30%','70% 60%'][i%5];mean.append(m,h('h3',{},bi(`${i}వ చరణం`,`Stanza ${i}`)),p.ts?h('p',{class:'tl',lang:'te'},p.ts[i]):h('p',{class:'tl note',lang:'te'},'తెలుగు భావం మొత్తం పాటకు, భావం పుటలో ఉంది.'),h('p',{class:'el'},match?en[i]:''))}
  spreads.push(spread(i?'song':'pallavi',page('l',...(i?[]:head('పల్లవి','Pallavi')),verse(b,i?'':'pal')),page('r',mean)))});
 if(p.te)spreads.push(spread('meaning',page('l',...head('భావం','Meaning'),h('p',{class:'tl',lang:'te'},p.te),h('p',{class:'note tl only-en'},'')),page('r',h('div',{class:'mean'},en.map(t=>h('p',{class:'el'},t))))));
 spreads.push(spread('end',page('l',...head('ముగింపు','Signature'),verse(colo,'colo')),page('r',h('div',{class:'tpage'},img(src,'medal'),h('p',{class:'end'},'శుభం'),listen(p.id,p.title),h('div',{class:'pn'},h('a',{class:'btn',href:'#/p/'+prev.id,onclick:()=>setCtx({kind:x.kind,key:x.key,sub:x.sub})},`‹ ${numOf(prev)} ${prev.title.split(' ').slice(0,2).join(' ')}`),h('a',{class:'btn gold',href:'#/p/'+next.id,onclick:()=>setCtx({kind:x.kind,key:x.key,sub:x.sub})},`${numOf(next)} ${next.title.split(' ').slice(0,2).join(' ')} ›`)),h('a',{class:'btn',href:back},bi('అరకు తిరిగి','Back to shelf'))))));
 book=openBook({color:look(p.deity)[1],src,te:p.title,en:p.title_en,tabs:[['cover','ముఖచిత్రం','Cover'],['whole','మొత్తం పాట','Whole song'],['pallavi','పల్లవి','Pallavi'],['song','చరణాలు','Charanams'],...(p.te?[['meaning','భావం','Meaning']]:[]),['end','ముగింపు','End']],spreads,start:location.hash.endsWith('/song')?1:0});const strip=clipStrip(p.id);if(strip)main.firstChild.append(strip);
 main.firstChild.querySelector('.bbar').before(h('div',{class:'songnav'},h('a',{class:'btn',href:'#/p/'+prev.id,'aria-label':'Previous book'},'‹ ',h('span',{},'ముందరిది')),h('a',{class:'where',href:back},h('b',{lang:'te'},`‹ ${info.te}`),h('small',{},`${k+1} / ${L.length} · అరకు తిరిగి Back to shelf`)),h('a',{class:'btn',href:'#/p/'+next.id,'aria-label':'Next book'},h('span',{},'తరువాతిది'),' ›')))}
// a number the poet used for more than one song: each keeps its own book
function pairPage(n){const L=D.filter(p=>p.n===n);document.body.style.setProperty('--c','#6b1626');seen.length=0;
 main.replaceChildren(h('section',{class:'band wall'},h('a',{class:'btn',href:'#/'},'‹ గ్రంథాలయం · Library'),h('h2',{},`${n}`),h('p',{},`${L.length} సంకీర్తనలు · one number, ${L.length} songs`),h('div',{class:'shelf'},L.map(p=>bookOf(p,'all','')))));scrollTo(0,0)}
// ---------- frame and routes
const LINKS=[['#/','గ్రంథాలయం','Library'],['#/all','అన్నీ','All'],['#/v','ద్వారాలు','Doors'],['#/videos','వీడియోలు','Videos'],['#/shorts','షార్ట్స్','Shorts']];
function chrome(){for(const id of['topnav','tabbar'])document.getElementById(id).replaceChildren(...LINKS.map(([u,t,e])=>h('a',{href:u,'aria-current':location.hash===u||(!location.hash&&u==='#/')?'page':null},t)));
 const link=(u,label,n)=>h('a',{href:u,'aria-current':decodeURIComponent(location.hash)===decodeURIComponent(u)?'page':null},h('span',{},label),n?h('i',{},String(n)):null);
 document.getElementById('rail').replaceChildren(link('#/','గ్రంథాలయం · Library'),link('#/all','అన్ని పుస్తకాలు · All books',D.length),link('#/videos','వీడియోలు · Videos'),link('#/shorts','షార్ట్స్ · Shorts'),...YT.playlists.map(x=>link('#/pl/'+x.key,x.te,x.ids.length)),link('#/coming','సాహిత్యం త్వరలో',COMING.length),out(YT.channel,'','YouTube ఛానల్ · Channel ↗'),out(YT.channel+'?sub_confirmation=1','','▶ సబ్‌స్క్రైబ్ · Subscribe'),h('h3',{},'దైవాల అరలు'),...keys('deity').map(k=>{const n=collect('deity',k).length;if(k!==VENK)return link(cHref('deity',k),k,n);
  return h('details',{open:innerWidth>1000?'':null},h('summary',{},h('span',{},k),h('i',{},String(n))),link('#/v','అన్ని అరలు · All shelves'),...VB.map(b=>link(cHref('v',b.key),b.te,b.home.length)))}));
 document.body.classList.remove('menu')}
function route(){stop();stop=()=>{};watchers.forEach(o=>o.disconnect());watchers=[];const[,a,b,c]=location.hash.split('/');chrome();
 const key=decodeURIComponent((a==='c'?c:b)||''),kind=a==='c'?b:a,shelves={deities:'deity',themes:'theme',months:'month'};
 document.querySelectorAll('dialog.player,dialog.doc').forEach(d=>d.close());
 if(a==='p'&&b&&by.has(idOf(b))){const at=location.hash;return load(by.get(idOf(b))).then(p=>{if(location.hash===at)song(p)})}
 if(a==='p'&&by.has(b+'-1'))return pairPage(+b);
 if((a==='p'||a==='y')&&COMING.includes(+b))return comingSong(+b);
 if(a==='coming')return comingPage();
 if(a==='videos'||a==='shorts')return videoPage(a==='shorts');
 if(a==='pl')return videoPage(false,b);
 if(a==='v')return b?themePage(b,c):venkShelf();
 if(['deity','theme','month','occasion'].includes(kind))return kind==='deity'&&key===VENK?venkShelf():shelfPage(kind,key);
 if(a==='all'||a==='book')return shelfPage('all','');
 library(a==='s'?b:shelves[a])}
document.getElementById('menu').onclick=()=>document.body.classList.toggle('menu');
Promise.all(['idx.json','pics/painted.json','pics/interim.json','books.json','videos.json'].map(u=>fetch(u,{cache:'no-cache'}).then(r=>r.json()))).then(([d,painted,interim,books,yt])=>{D=d;d.forEach(p=>p.id=p.part?`${p.n}-${p.part}`:p.n);by=new Map(d.map(p=>[p.id,p]));INT=interim;YT=yt;YT.order=new Map(yt.videos.map((v,i)=>[v.id,i]));
 for(const v of yt.videos)if(v.n&&!v.x){const k=vid(v);if(!VIDEO.has(k))VIDEO.set(k,[]);VIDEO.get(k).push(v)}
 for(const[n,L]of VIDEO)VIDEO.set(n,fullFirst(L));
 // the number is the key: one theme for a song's book, videos and shorts
 for(const[n,t]of Object.entries(books.coming))HOME[+n]=t;COMING=[...VIDEO.keys()].filter(n=>!by.has(n)).sort((a,b)=>b-a);
 document.getElementById('foot').append(out(yt.channel,'','YouTube: @Balaji_Ramana_2498 ↗'));
 for(const s of books.songs){HOME[s.n]=s.home;if(s.sub)SUB[s.n]=s.sub}VB=books.books.map(b=>({...b,home:books.songs.filter(s=>s.home===b.key).map(s=>s.n),also:books.songs.filter(s=>s.also.includes(b.key)).map(s=>s.n)}));
 if(books.songs.some(s=>s.home==='new'))VB.push({key:'new',te:'కొత్తగా చేరినవి',en:'Newly added',line:'Songs whose theme shelf is being chosen',line_te:'వీటి విభాగం ఎంపిక జరుగుతోంది',home:books.songs.filter(s=>s.home==='new').map(s=>s.n),also:[]});
 VB.push({key:'others',te:'ఇతర సంకీర్తనలు',en:'Others',line:'Songs whose theme is not yet known',line_te:'పదాలు వచ్చాక వీటి విభాగం తెలుస్తుంది',home:[],also:[]});PAINTED=painted.filter(n=>by.has(n));addEventListener('hashchange',route);route()});
