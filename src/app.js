(() => {
'use strict';
const $=(s,n=document)=>n.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeLink=v=>{try{const u=new URL(String(v));return /^https?:$/.test(u.protocol)?u.href:''}catch{return ''}};
const I={
 board:'<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="3" y="14" width="8" height="7" rx="1.5"/><rect x="14" y="11" width="7" height="10" rx="1.5"/>',
 bed:'<path d="M3 18v3m18-3v3M3 17h18v-4a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v4Zm2-6V5h14v6"/><path d="M7.5 11V8.5h3V11m3 0V8.5h3V11"/>',
 pin:'<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
 map:'<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2V5Zm6-2v16m6-14v16"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7.5 3v4M16.5 3v4M3 10h18M7 14h2m4 0h2"/>',
 plus:'<path d="M12 5v14M5 12h14"/>', check:'<path d="m4 12 5 5L20 6"/>',
 cloud:'<path d="M7 18H6a4.5 4.5 0 0 1-.5-9A7 7 0 0 1 19 8a5 5 0 0 1 0 10h-2"/><path d="m9 16 2 2 4-5"/>',
 archive:'<path d="M4 7h16v13H4z"/><rect x="3" y="3.5" width="18" height="4" rx="1"/><path d="M9 11h6"/>',
 users:'<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a5.5 5.5 0 0 1 11 0v2m1-14a3 3 0 0 1 0 6m1 2a5 5 0 0 1 5 5v1"/>',
 wallet:'<path d="M4 7c0-1 1-2 2-2l11-2v4M4 7h16v13H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2"/><path d="M20 12h-5v4h5"/><circle cx="17" cy="14" r=".5"/>',
 bookmark:'<path d="M6 3.5h12v17l-6-4-6 4v-17Z"/>',
 search:'<circle cx="10.5" cy="10.5" r="6.8"/><path d="m16 16 4.5 4.5"/>',
 table:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M3 14h18M10 9v11"/>',
 cards:'<rect x="3" y="4" width="8" height="16" rx="1.5"/><rect x="14" y="4" width="7" height="16" rx="1.5"/>',
 edit:'<path d="m14 5 5 5m-13 9 4-1 10-10-4-4L6 14l-1 5Z"/>',
 close:'<path d="m6 6 12 12M18 6 6 18"/>',
 external:'<path d="M14 3h7v7m0-7-10 10"/><path d="M10 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/>',
 download:'<path d="M12 3v13m-5-5 5 5 5-5M4 17v3h16v-3"/>',
 upload:'<path d="M12 17V4m-5 5 5-5 5 5M4 17v3h16v-3"/>',
 file:'<path d="M5 3h9l5 5v13H5zM14 3v6h5m-9 3-2 2 2 2m4 0 2-2-2-2"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.6"/>',
 flag:'<path d="M5 21V4m0 1c5-4 9 4 14 0v10c-5 4-9-4-14 0"/>',
 sort:'<path d="M4 6h16M4 12h12M4 18h7"/>',
 forward:'<path d="m9 5 7 7-7 7"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
 delete:'<path d="M3 6h18M8 6V3h8v3M6 6l1 14h10l1-14M10 10v6m4-6v6"/>',
 suitcase:'<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3m-8 4v6m8-6v6"/>',
 locate:'<path d="M3 12h4m10 0h4M12 3v4m0 10v4"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'
};
const ico=n=>'<span class="ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+(I[n]||I.pin)+'</svg></span>';
const tabs=[['home','여행 보드','board'],['hotels','숙소 후보','bed'],['places','장소 후보','pin'],['map','여행 지도','map'],['days','날짜별 일정','calendar']];
const dates=['2026-12-28','2026-12-29','2026-12-30','2026-12-31','2027-01-01'];
const weekdays=['월','화','수','목','금'];
const cleanStr=(v,n=4000)=>typeof v==='string'?v.trim().slice(0,n):'';
const nVal=v=>v===null||v===undefined||v===''?null:(Number.isFinite(Number(v))?Number(v):null);
const priceNum=v=>{const n=nVal(v);return n!==null&&n>=0&&n<=1e12?n:null};
const coord=(v,max)=>{if(typeof v!=='number'&&(typeof v!=='string'||!v.trim()||!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(v.trim())))return null;const n=Number(v);return Number.isFinite(n)&&Math.abs(n)<=max?n:null};
const currencies=['CNY','KRW','USD'];
const allowedStatus=['candidate','saved','selected','hold'];
const allowedArt=['bund','garden','museum','disney','tower','park','river','urban','hotel','show','vintage'];
const uid=()=>globalThis.crypto&&typeof globalThis.crypto.randomUUID==='function'?globalThis.crypto.randomUUID():'id-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,11);
const dateShort=d=>{const a=String(d).slice(5).split('-');return Number(a[0])+'.'+Number(a[1])};
const dateLong=d=>{const i=dates.indexOf(d);return Number(d.slice(5,7))+'월 '+Number(d.slice(8))+'일 '+(weekdays[i]||'')+'요일'};
const checkedTime=v=>/^(?:[01][0-9]|2[0-3]):[0-5][0-9]$/.test(v)?v:'';
const money=(v,c='CNY')=>{const n=Number(v).toLocaleString('ko-KR',{maximumFractionDigits:2});return c==='KRW'?n+'원':c==='USD'?'US$'+n:n+'위안'};
const modelStatus=(s,kind)=>({candidate:'검토 중',saved:'찜',selected:kind==='hotel'?'숙소 선택':'방문 결정',hold:'보류'})[s]||'검토 중';
const badge=p=>'<span class="badge '+esc(p.status)+'">'+esc(modelStatus(p.status,p.kind))+'</span>';
const art=p=>{try{return window.TripArt&&typeof TripArt.html==='function'?TripArt.html(allowedArt.includes(p.art)?p.art:p.kind==='hotel'?'hotel':'urban'):''}catch{return ''}};
const button=(action,label,attrs='',cl='outline-btn',icon='')=>'<button type="button" class="'+cl+'" data-action="'+action+'" '+attrs+'>'+(icon?ico(icon):'')+esc(label)+'</button>';
const idAttr=p=>'data-id="'+esc(typeof p==='string'?p:p.id)+'"';
const point=p=>p.lat!==null&&p.lng!==null&&Number.isFinite(p.lat)&&Number.isFinite(p.lng);
function normLinks(list){return (Array.isArray(list)?list:[]).slice(0,25).map(x=>({label:cleanStr(x?.label,150),url:safeLink(x?.url)})).filter(x=>x.url)}
function normCashQuote(q){
 const value=priceNum(q?.value),sourceUrl=safeLink(q?.sourceUrl),asOf=cleanStr(q?.asOf,24);
 if(!q||typeof q.value==='boolean'||value===null||!currencies.includes(q.currency)||!sourceUrl||!/^\d{4}-\d{2}-\d{2}$/.test(asOf))return null;
 return {value,currency:q.currency,unit:cleanStr(q.unit,250),note:cleanStr(q.note,4000),sourceUrl,sourceLabel:cleanStr(q.sourceLabel,250),asOf};
}
function normStay(raw){
 if(!raw||typeof raw!=='object')return null;
 const segments=(Array.isArray(raw.segments)?raw.segments:[]).slice(0,8).map(s=>({
   label:cleanStr(s?.label,160),cash:cleanStr(s?.cash,600),points:cleanStr(s?.points,600),note:cleanStr(s?.note,1800),sourceUrl:safeLink(s?.sourceUrl),sourceLabel:cleanStr(s?.sourceLabel,160)
 })).filter(s=>s.label);
 const report={segments,reviewSources:normLinks(raw.reviewSources),sourceUrl:safeLink(raw.sourceUrl)};
 for(const k of ['checkedAt','priceSummary','reviewSummary','sourceLabel','notes'])report[k]=cleanStr(raw[k],3000);
 const quote=normCashQuote(raw.cashQuote);if(quote)report.cashQuote=quote;
 return segments.length||report.reviewSummary||report.priceSummary||quote?report:null;
}
function normMR(raw){
 if(!raw||typeof raw!=='object'||!cleanStr(raw.program,250))return null;
 const m={links:normLinks(raw.links)};for(const key of ['program','basis','hotelPoints','cardPoints','availability','occupancy','cash','note','checkedAt','previous'])m[key]=cleanStr(raw[key],3000);
 const quote=normCashQuote(raw.cashQuote);if(quote)m.cashQuote=quote;
 const stay=normStay(raw.stayResearch);if(stay)m.stayResearch=stay;
 const rating=raw.stars,url=safeLink(rating?.sourceUrl),label=cleanStr(rating?.sourceLabel,250);
 if(rating?.level===5&&url&&label)m.stars={level:5,sourceUrl:url,sourceLabel:label,note:cleanStr(rating.note,1600)};
 return m;
}
function normPlace(p){
 if(!p||typeof p!=='object')p={};
 const r={id:cleanStr(p.id,140)||uid(),kind:p.kind==='hotel'?'hotel':'place',status:allowedStatus.includes(p.status)?p.status:'candidate',lat:coord(p.lat,90),lng:coord(p.lng,180),priceValue:priceNum(p.priceValue),priceHigh:priceNum(p.priceHigh),currency:currencies.includes(p.currency)?p.currency:'CNY',art:allowedArt.includes(p.art)?p.art:(p.kind==='hotel'?'hotel':'urban'),quoteAmount:priceNum(p.quoteAmount),quoteCurrency:currencies.includes(p.quoteCurrency)?p.quoteCurrency:'KRW',quoteUnit:p.quoteUnit==='total'?'total':'night'};
 for(const k of ['name','localName','area','category','description','familyNote','notes','sourceLabel','priceUnit','priceNote','priceSourceLabel','quoteNotes'])r[k]=cleanStr(p[k],['name','localName','area','category','sourceLabel','priceSourceLabel','priceUnit'].includes(k)?250:8000);
 for(const k of ['sourceUrl','priceSourceUrl'])r[k]=safeLink(p[k]);
 r.address=cleanStr(p.address,500);r.mr=r.kind==='hotel'?normMR(p.mr):null;
 r.mrCatalogId=r.mr?cleanStr(p.mrCatalogId,140):'';
 if(r.kind==='hotel'){const stay=normStay(p.stayResearch);if(stay)r.stayResearch=stay;const link=cleanStr(p.treasureCatalogId,140);if(link)r.treasureCatalogId=link}
 r.myPointsBasis=p.myPointsBasis==='family'?'family':'two';r.myCardPoints=priceNum(p.myCardPoints);r.myHotelPoints=priceNum(p.myHotelPoints);r.myPointsNote=cleanStr(p.myPointsNote,1000);
 if(!point(r)){r.lat=null;r.lng=null}
 return r;
}
function normEntry(e){return{id:cleanStr(e?.id,140)||uid(),placeId:cleanStr(e?.placeId,140)||null,time:checkedTime(e?.time),title:cleanStr(e?.title,250),notes:cleanStr(e?.notes,8000)}}
function normalize(record){
 const places=(record?.places||[]).map(normPlace),valid=new Set(places.map(p=>p.id));
 const days=dates.map((date,i)=>{const d=(record?.days||[]).find(x=>x.date===date);return{date,title:cleanStr(d?.title,180)||['상하이 도착','상하이 둘러보기','가족 나들이','올해의 마지막 하루','귀국 준비'][i],entries:(d?.entries||[]).map(normEntry).map(e=>({...e,placeId:valid.has(e.placeId)?e.placeId:null}))}});
 const hiddenMR=Array.isArray(record?.hiddenMR)?[...new Set(record.hiddenMR.map(x=>cleanStr(x,140)).filter(Boolean))].slice(0,1000):[];
 const mrSeen=Array.isArray(record?.mrSeen)?[...new Set(record.mrSeen.map(x=>cleanStr(x,140)).filter(Boolean))].slice(0,3000):[];
 return{version:1,places,days,hiddenMR,mrSeen,mrRelease:cleanStr(record?.mrRelease,120),mrAutoAdd:record?.mrAutoAdd!==false,treasureRelease:cleanStr(record?.treasureRelease,120),treasureHidden:record?.treasureHidden===true};
}
function validRecord(o){
 if(!o||typeof o!=='object'||o.version!==1||!Array.isArray(o.places)||o.places.length>3000||!Array.isArray(o.days)||o.days.length!==5)return false;
 const ids=new Set(),entryIds=new Set(),daySet=new Set();
 for(const p of o.places){if(!p||!['hotel','place'].includes(p.kind)||typeof p.name!=='string'||!p.name.trim()||typeof p.id!=='string'||!p.id.trim()||ids.has(p.id)||p.id.length>140)return false;ids.add(p.id)}
 for(const d of o.days){if(!d||!dates.includes(d.date)||daySet.has(d.date)||!Array.isArray(d.entries)||d.entries.length>2000)return false;daySet.add(d.date);for(const e of d.entries){if(!e||typeof e.title!=='string'||!e.title.trim()||typeof e.id!=='string'||!e.id.trim()||entryIds.has(e.id)||e.id.length>140)return false;entryIds.add(e.id)}}
 return true;
}
let pristineHTML='',data,storageKey,saveOK=true,active='home',dayIdx=0,selectedMap=null,mapView=null,mapKind='all',mapQ='',pendingImport=null,returnFocus=null;
let filters={hotels:{q:'',status:'all',category:'all',mode:'cards',mrOnly:false,fiveOnly:false,pointsBasis:'two'},places:{q:'',status:'all',category:'all',mode:'cards'}};
const placeBy=id=>data.places.find(p=>p.id===id);
const mrCatalog=()=>Array.isArray(window.TRIP_MR?.places)?window.TRIP_MR.places.map(normPlace).filter(p=>p.kind==='hotel'&&p.mr):[];
const matchName=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/[\s·・.,()]/g,'');
function catalogMatch(p,state=data){
 const same=state.places.find(x=>x.id===p.id);if(same)return same;
 const linked=state.places.find(x=>x.kind==='hotel'&&x.mr&&x.mrCatalogId===p.id);if(linked)return linked;
 return state.places.find(x=>x.kind==='hotel'&&((p.localName&&x.localName&&matchName(x.localName)===matchName(p.localName))||(p.name&&x.name&&matchName(x.name)===matchName(p.name))));
}
function missingMR(state=data){return mrCatalog().filter(p=>{const existing=catalogMatch(p,state);return !existing||(existing.kind==='hotel'&&!existing.mr)})}
function addMRCandidates(ids,state=data,explicit=true){
 const chosen=new Set(ids);let n=0;
 for(const p of missingMR(state)){
   if(!chosen.has(p.id))continue;const existing=catalogMatch(p,state);if(existing?.mr||(existing&&existing.kind!=='hotel'))continue;
   // A name by itself is not enough to attach researched stars to a personal hotel automatically.
   if(existing&&!explicit&&existing.id!==p.id&&(!existing.localName||!p.localName||matchName(existing.localName)!==matchName(p.localName))&&(!existing.sourceUrl||existing.sourceUrl!==p.sourceUrl))continue;
   if(existing){existing.mr=p.mr;existing.mrCatalogId=p.id}else{p.mrCatalogId=p.id;state.places.push(p)}
   state.hiddenMR=state.hiddenMR.filter(id=>id!==p.id);n++;
 }
 return n;
}
// The previously shipped browser format stored deletion tombstones, but no release ID.
// Keep its already-offered mr2 records optional, even when they were omitted from an older list.
const mr2Ids=['mr-holiday-inn-changfeng','mr-crowne-panyu','mr-intercontinental-jingan-apartment','mr-grand-mercure','mr-novotel-suites-hongqiao'];
function syncMRCatalog(state,mode,previous){
 const catalog=mrCatalog(),release=cleanStr(window.TRIP_MR?.release,120);if(!catalog.length||!release)return false;
 let changed=false;
 for(const item of catalog){
   const current=catalogMatch(item,state);
   if(!current?.mr||current.kind!=='hotel')continue;
   if(current.id!==item.id&&current.mrCatalogId!==item.id&&current.mr.program!==item.mr.program)continue;
   if(current.mrCatalogId!==item.id||JSON.stringify(current.mr)!==JSON.stringify(item.mr)){current.mr=item.mr;current.mrCatalogId=item.id;changed=true}
 }
 const newer=state.mrRelease!==release;
 if(mode==='snapshot'){if(state.mrAutoAdd)changed=true;state.mrAutoAdd=false}
 if(newer||mode==='fresh'){
   const seen=new Set(state.mrSeen);
   if(mode==='browser'&&!state.mrRelease&&previous&&Object.prototype.hasOwnProperty.call(previous,'hiddenMR'))mr2Ids.forEach(id=>seen.add(id));
   if(mode==='fresh'||(mode==='browser'&&state.mrAutoAdd))addMRCandidates(catalog.filter(p=>!seen.has(p.id)&&!state.hiddenMR.includes(p.id)).map(p=>p.id),state,false);
   state.mrRelease=release;state.mrSeen=[...new Set([...seen,...catalog.map(p=>p.id)])].slice(-3000);changed=true;
 }
 return changed;
}
function treasureCatalog(){
 const raw=window.TRIP_TREASURE?.place;if(!raw||raw.kind!=='hotel'||!raw.id)return null;
 const p=normPlace(raw);if(!p.stayResearch)return null;
 if(!p.stayResearch.cashQuote){
   const quote=normCashQuote({value:p.priceValue,currency:p.currency,unit:p.priceUnit,note:p.priceNote,sourceUrl:p.priceSourceUrl,sourceLabel:p.priceSourceLabel,asOf:window.TRIP_TREASURE.release});
   if(quote)p.stayResearch.cashQuote=quote;
 }
 return p;
}
function treasureMatch(p,state){
 const names=hotel=>[hotel.name,(hotel.localName||'').split(/[·・]/)[0]].map(matchName).filter(Boolean);
 const known=names(p),address=matchName(p.address),sameAddress=address.length>8&&/\d/.test(address)?state.places.filter(x=>x.kind==='hotel'&&matchName(x.address)===address):[];
 return state.places.find(x=>x.kind==='hotel'&&(x.id===p.id||x.treasureCatalogId===p.id))||
   state.places.find(x=>x.kind==='hotel'&&((x.sourceUrl&&x.sourceUrl===p.sourceUrl)||names(x).some(n=>known.includes(n))))||
   (sameAddress.length===1?sameAddress[0]:null);
}
function syncTreasure(state,mode){
 const p=treasureCatalog(),release=cleanStr(window.TRIP_TREASURE?.release,120);if(!p||!release)return false;
 const existing=treasureMatch(p,state);let changed=false;
 if(existing){
   if(existing.treasureCatalogId!==p.id){
     for(const k of ['localName','address','sourceUrl','sourceLabel'])if(!existing[k]&&p[k])existing[k]=p[k];
     if(!point(existing)&&point(p)){existing.lat=p.lat;existing.lng=p.lng}
   }
   if(existing.treasureCatalogId!==p.id||JSON.stringify(existing.stayResearch)!==JSON.stringify(p.stayResearch)){
     existing.treasureCatalogId=p.id;existing.stayResearch=p.stayResearch;changed=true;
   }
 }else if((mode==='manual'||(mode!=='snapshot'&&!state.treasureRelease&&!state.treasureHidden))&&!state.places.some(x=>x.id===p.id)){
   p.treasureCatalogId=p.id;state.places.push(p);state.treasureHidden=false;changed=true;
 }
 if(state.treasureRelease!==release){state.treasureRelease=release;changed=true}
 return changed;
}
function syncCatalogs(state,mode,previous){
 // Compare with the previous research before replacing it, preserving edited references.
 let changed=false;
 const seedHotels=window.TRIP_SEED.places.filter(p=>p.kind==='hotel');
 for(const item of [...seedHotels,...mrCatalog(),treasureCatalog()].filter(Boolean)){
   const current=state.places.find(p=>p.kind==='hotel'&&p.id===item.id);
   if(!current)continue;
   const old=current.mr?.cashQuote||current.stayResearch?.cashQuote;
   const supplied=old&&old.asOf!=='2026-12-22'&&current.priceValue===old.value&&current.priceNote===old.note;
   if(supplied||current.priceNote.startsWith('12월 16일 공식')||
      ['2박 프로모션 · 1박 환산부터','타 날짜 트윈 2실 · 1박 예시','가든뷰 1실 · 타 날짜 1박'].includes(current.priceUnit)){
     for(const key of ['priceValue','priceHigh','currency','priceUnit','priceNote','priceSourceUrl','priceSourceLabel']){
       if(current[key]!==item[key]){current[key]=item[key];changed=true}
     }
   }
   for(const key of ['description','familyNote','category']){
     if(/12월 15일 조회|12월 15일 4박|12\/15 급락|IHG 효율 1위|3\.9만 MR|39,000 MR의|15원 이상의 고효율|902,287원|입지 1위 · 힐튼|디럭스 트윈룸에 더블|더블침대 2개 · 디즈니|킹 1개와 싱글 1개를/.test(current[key])&&current[key]!==item[key]){
       current[key]=item[key];changed=true;
     }
   }
 }
 const mrChanged=syncMRCatalog(state,mode,previous),treasureChanged=syncTreasure(state,mode);
 return changed||mrChanged||treasureChanged;
}
const dayAt=()=>data.days[dayIdx]||data.days[0];
const findEntry=(date,id)=>data.days.find(d=>d.date===date)?.entries.find(e=>e.id===id);
const escapeJSON=o=>JSON.stringify(o).replace(/</g,'\\u003c').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029');
function readJSON(s){try{return JSON.parse(s)}catch{return null}}
function loadData(){
 const embedded=readJSON($('#trip-embedded')?.textContent||'');
 const instance=typeof embedded?.instance==='string'&&/^[a-z\d-]{1,100}$/i.test(embedded.instance)?embedded.instance:'original';
 storageKey='travelnote.shanghai.2026.v1.'+instance;
 let stored=null;try{stored=readJSON(localStorage.getItem(storageKey))}catch{saveOK=false}
 const seed=window.TRIP_SEED||{version:1,places:[],days:[]};
 const previous=validRecord(stored)?stored:validRecord(embedded?.data)?embedded.data:null;
 data=normalize(previous||seed);
 const changed=syncCatalogs(data,!previous?'fresh':previous===stored?'browser':'snapshot',previous);
 if(changed&&previous&&previous===stored){
   try{localStorage.setItem(storageKey,JSON.stringify(data))}catch{saveOK=false}
 }
}
function save(){
 try{localStorage.setItem(storageKey,JSON.stringify(data));saveOK=true}catch{saveOK=false}
 setSaved();
 if(!saveOK)toast('이 브라우저에 저장할 수 없어요. 백업에서 HTML이나 JSON을 보관해 주세요.');
}
function setSaved(){const e=$('#save-status');e.classList.toggle('error',!saveOK);e.innerHTML=ico(saveOK?'cloud':'info')+'<span class="saved-word">'+(saveOK?'이 기기에 저장':'백업 필요')+'</span>';e.title=saveOK?'이 브라우저에 변경 사항을 자동 저장합니다.':'이 브라우저에서는 자동 저장을 사용할 수 없습니다.'}
let toastHandle;
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('show');clearTimeout(toastHandle);toastHandle=setTimeout(()=>e.classList.remove('show'),3100)}
function newTab(next,scroll=true,fromHistory=false){
 if(!tabs.some(t=>t[0]===next))return;
 active=next;if(!fromHistory&&location.hash.slice(1)!==next)try{history.pushState(null,'','#'+next)}catch{}render();
 if(scroll)window.scrollTo({top:0,behavior:'instant'});
}
function options(pairs,current){return pairs.map(([key,label])=>'<option value="'+esc(key)+'"'+(String(key)===String(current)?' selected':'')+'>'+esc(label)+'</option>').join('')}
function renderNav(){$('#nav').innerHTML=tabs.map(([key,label,icon])=>'<button type="button" class="nav-btn'+(active===key?' active':'')+'" data-action="tab" data-tab="'+key+'"'+(active===key?' aria-current="page"':'')+'>'+ico(icon)+'<span>'+label+'</span></button>').join('')}
function render(){
 if(mapView){mapView.destroy?.();mapView=null}
 $('#hero').hidden=active!=='home';renderNav();
 const v=$('#view');
 v.innerHTML=active==='home'?home():active==='hotels'||active==='places'?listing():active==='days'?daysView():mapShell();
 if(active==='map')mountMap();
 document.title=(tabs.find(t=>t[0]===active)?.[1]||'여행 보드')+' · 상하이 여행수첩';
}
function sourceLink(url,label){const u=safeLink(url);return u?'<a class="detail-source" href="'+esc(u)+'" target="_blank" rel="noopener noreferrer">'+esc(label||'출처 보기')+ico('external')+'</a>':''}
// Google Maps stays external. Search official place names for catalog entries, or use
// the precise location for a hand-dropped pin (including a moved catalog pin).
const GoogleMapsLink=(()=>{
 const locations={
   'mr-novotel-suites-hongqiao':'Novotel Suites Shanghai Hongqiao, 1583 Huqingping Road',
   'mr-crowne-xiayang-lake':'Crowne Plaza Shanghai Xiayang Lake',
   'h-qingsu':'Zhongjin Riverside Building, 1969 Pudong South Road',
   'h-green':'Green Court Serviced Apartment, 55 Beijing West Road, Huangpu',
   'p-wukang':'武康大楼, 淮海中路1850号','p-era':'上海马戏城',
   'p-bund':'外滩 陈毅广场','p-yuyuan':'Yuyuan Public Market',
   'p-max':'54 Xinle Road, Xuhui','p-duo':'300 Anfu Road, Xuhui',
   'p-frozen':'冰雪奇缘 欢唱盛会, 上海迪士尼乐园, 上海市'
 };
 const clean=(v,n=110)=>typeof v==='string'?Array.from(v.normalize('NFKC').replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\ufeff]/g,' ').replace(/\s*[·・]\s*/g,' ').replace(/\s+/g,' ').trim()).slice(0,n).join(''):'';
 const make=q=>{if(!q)return '';const u=new URL('https://www.google.com/maps/search/');u.searchParams.set('api','1');u.searchParams.set('query',q);return u.href};
 const xy=p=>{const a=coord(p?.lat,90),b=coord(p?.lng,180);return a===null||b===null?null:[a,b]};
 const same=(a,b)=>!!clean(a)&&!!clean(b)&&matchName(clean(a))===matchName(clean(b));
 const originals=()=>[...(window.TRIP_SEED?.places||[]),...(window.TRIP_MR?.places||[]),...(window.TRIP_TREASURE?.place?[window.TRIP_TREASURE.place]:[])];
 const searchText=(name,address)=>{const n=clean(name,91),a=clean(address,60),s=[n,...(a&&(!n||!n.includes(a))?[a]:[])].filter(Boolean).join(', ');return s?make(s+', Shanghai, China'):''};
 const usePin=pair=>make(pair.map(n=>String(Number(n.toFixed(7)))).join(','));
 function forPlace(p){
   if(!p||typeof p!=='object')return '';
   const catalog=originals(),coords=xy(p),exact=catalog.find(c=>typeof p.id==='string'&&p.id&&c.id===p.id&&c.kind===p.kind);
   const old=exact?xy(exact):null;
   if(coords&&(!exact||!old||coords.some((n,i)=>Math.abs(n-old[i])>1e-7)))return usePin(coords);
   const known=exact||catalog.find(c=>c.kind===p.kind&&((same(p.name,c.name)&&same(p.localName,c.localName))||(same(p.name,c.name)&&safeLink(p.sourceUrl)&&safeLink(p.sourceUrl)===safeLink(c.sourceUrl))));
   const unchanged=known&&(!clean(p.localName)||same(p.localName,known.localName));
   if(unchanged&&known.id==='h-treasure-nanjing'&&(!clean(p.address)||same(p.address,known.address)))return make('上海市黄浦区河南中路505号');
   if(unchanged&&known.id==='mr-intercontinental-jingan-apartment'&&same(p.name,known.name)&&(!clean(p.address)||same(p.address,known.address))){
     const u=new URL(make('InterContinental Shanghai Jing An Ser Apt by IHG, Shanghai'));
     u.searchParams.set('query_place_id','ChIJ39FMTiRwsjURs_ZbuISnz58');return u.href;
   }
   const name=(unchanged&&locations[known.id])||clean(p.localName)||clean(known?.localName)||clean(p.name)||clean(known?.name);
   return searchText(name,clean(p.address)||clean(known?.address))||(coords?usePin(coords):'');
 }
 return Object.freeze({forPlace,forCity:()=>make('Shanghai, China')});
})();
window.GoogleMapsLink=GoogleMapsLink;
function googleMapAnchor(p,cl='card-footer-link gmap-link',label='Google 지도에서 열기'){
 const u=p?GoogleMapsLink.forPlace(p):GoogleMapsLink.forCity();if(!u)return '';
 return '<a class="'+cl+'" href="'+esc(u)+'" target="_blank" rel="noopener noreferrer" aria-label="'+esc((p?.name?p.name+' · ':'')+label+' (새 창)')+'">'+ico('external')+'<span>'+esc(label)+'</span></a>';
}
function savedReference(p){
 const dated=p.mr&&/^(\d{1,2})\/(\d{1,2}) (?:공식 (?:조회|검색)|독립 (?:조회|사이트))/.exec(p.priceNote);
 return {value:p.priceValue,high:p.priceHigh,currency:p.currency,unit:p.priceUnit,note:p.priceNote,sourceUrl:p.priceSourceUrl,sourceLabel:p.priceSourceLabel,dateLabel:dated?dated[1]+'.'+dated[2]:''};
}
function cashReference(p){
 if(p.treasureCatalogId&&p.stayResearch&&!p.stayResearch.cashQuote){
   return {value:null,unit:'',note:p.stayResearch.priceSummary,sourceUrl:p.stayResearch.sourceUrl,sourceLabel:p.stayResearch.sourceLabel};
 }
 return p.mr?.cashQuote||p.stayResearch?.cashQuote||savedReference(p)}
function refLabel(ref){return ref.asOf?dateShort(ref.asOf)+' 조사 요금':ref.dateLabel?ref.dateLabel+' 참고 요금':'참고 요금'}
function refText(ref){
 if(ref.value===null)return '요금 확인 필요';
 const s=money(ref.value,ref.currency);return ref.high>ref.value?s+'–'+money(ref.high,ref.currency):s;
}
function planKrw(value,upper,currency){
 if(currency!=='CNY'||value===null||value===undefined)return '';
 const format=v=>Math.round(v*200).toLocaleString('ko-KR')+'원';
 return '약 '+format(value)+(upper!==null&&upper>value?'–'+format(upper):'');
}
function quoteText(p){return p.quoteAmount===null?'':money(p.quoteAmount,p.quoteCurrency)}
function quoteUnit(p){return p.quoteUnit==='total'?'가족 4인 · 4박 총액':'가족 4인 · 1박'}
function mainPrice(p){
 const ref=cashReference(p);
 if(!ref.asOf&&p.quoteAmount!==null)return {v:quoteText(p),u:quoteUnit(p),label:'내 견적',fx:planKrw(p.quoteAmount,null,p.quoteCurrency)};
 return {v:refText(ref),u:ref.value===null?'':ref.unit||'단위 확인',label:refLabel(ref),fx:planKrw(ref.value,ref.high,ref.currency)};
}
const pts=n=>Number(n).toLocaleString('ko-KR',{maximumFractionDigits:0});
function pointsBasisName(v){return v==='family'?'가족 4인':'성인 2명 · 1실'}
function userPoints(p){return p.myCardPoints!==null||p.myHotelPoints!==null}
function isFive(p){return p.kind==='hotel'&&p.mr?.stars?.level===5&&!!p.mr.stars.sourceLabel&&!!safeLink(p.mr.stars.sourceUrl)}
function starBadge(p){return isFive(p)?'<span class="star-badge"><span aria-hidden="true">★</span> 5성급</span>':''}
function pointLine(label,text){return '<div><dt>'+esc(label)+'</dt><dd>'+esc(text||'미확인')+'</dd></div>'}
function stayBox(p,full=false){
 const study=p.mr?.stayResearch||p.stayResearch;if(!study)return '';
 const segments=full?study.segments:study.segments.slice(0,2);
 const amounts=segments.map(s=>'<div class="stay-period"><dt>'+esc(s.label)+'</dt><dd><strong>'+esc(s.cash||s.points||'금액 미확인')+'</strong>'+
   (s.cash&&s.points?'<span>'+esc(s.points)+'</span>':'')+(full&&s.note?'<small>'+esc(s.note)+'</small>':'')+
   (full&&s.sourceUrl?sourceLink(s.sourceUrl,s.sourceLabel||s.label+' 조회'):'')+'</dd></div>').join('');
 const periods=amounts?'<dl class="stay-periods">'+amounts+'</dl>':'';
 const summary=full&&study.priceSummary?'<p>'+esc(study.priceSummary)+'</p>':'';
 const reviews=full&&study.reviewSummary?'<div class="stay-reviews"><h4>투숙객 평가</h4><p>'+esc(study.reviewSummary)+'</p>'+study.reviewSources.map(l=>sourceLink(l.url,l.label)).join('')+'</div>':'';
 return '<section class="stay-research'+(full?' full-stay':'')+'" aria-label="기간별 숙박 요금"><h3>기간별 숙박 요금</h3>'+
   (full&&study.checkedAt?'<small class="stay-date">조회 '+esc(study.checkedAt)+'</small>':'')+periods+summary+
   (full&&study.notes?'<p>'+esc(study.notes)+'</p>':'')+(full?sourceLink(study.sourceUrl,study.sourceLabel||'조회 출처'):'')+reviews+'</section>';
}
function awardBox(p,full=false){
 const m=p.mr;if(!m&&!userPoints(p)&&!(full&&p.myPointsNote))return '';
 const title=m?m.program:'직접 확인한 포인트 숙박';
 const researched=m?(m.basis?pointLine('조회 기준',m.basis):'')+pointLine('현대카드 MR',m.cardPoints)+pointLine('호텔 포인트',m.hotelPoints)+pointLine('여행일 4박 재고',m.availability)+pointLine('가족 현금 총액',m.cash):'';
 const more=full&&m?pointLine('아이 동반 조건',m.occupancy)+(m.checkedAt?pointLine('자료 확인',m.checkedAt):'')+(m.previous?pointLine('이전 조회와 비교',m.previous):''):'';
 const tagged=(userPoints(p)||(full&&p.myPointsNote))?'<div class="mr-personal"><b>직접 입력 · '+esc(pointsBasisName(p.myPointsBasis))+' · 4박</b><span>'+esc([p.myCardPoints!==null?pts(p.myCardPoints)+' MR':'',p.myHotelPoints!==null?pts(p.myHotelPoints)+' 호텔 포인트':''].filter(Boolean).join(' · '))+'</span>'+(full&&p.myPointsNote?'<span>'+esc(p.myPointsNote)+'</span>':'')+'</div>':'';
 const sources=full&&m?'<div class="mr-sources">'+m.links.map(l=>sourceLink(l.url,l.label)).join('')+'</div>':'';
 const starSource=full&&isFive(p)?'<div class="star-proof"><strong>5성급 등급 근거</strong>'+sourceLink(m.stars.sourceUrl,m.stars.sourceLabel)+(m.stars.note?'<p>'+esc(m.stars.note)+'</p>':'')+'</div>':'';
 return '<section class="award-box'+(full?' full-award':'')+'" aria-label="포인트 숙박 조건"><div class="award-heading"><span class="mr-mark" lang="en">MR</span><strong>'+esc(title)+'</strong>'+starBadge(p)+'</div>'+(researched||more?'<dl class="award-facts">'+researched+more+'</dl>':'')+tagged+(full&&m?.note?'<p class="award-note">'+esc(m.note)+'</p>':'')+starSource+sources+'</section>';
}
function mrBanner(){
 const missing=missingMR(),have=data.places.filter(p=>p.kind==='hotel'&&(p.mr||userPoints(p))).length;
 if(!have&&!mrCatalog().length)return '';
 const newer=missing.filter(p=>!data.hiddenMR.includes(p.id)).length,five=data.places.filter(isFive).length;
 return '<div class="mr-banner"><div class="mr-banner-title"><span class="mr-mark" lang="en">MR</span><div><strong>현대카드 MR로 숙박</strong><small>12/22 조회 · 현금은 가족 4인, IHG 포인트는 성인 2명 1실입니다. 객실 수를 확인하세요.</small></div></div><div class="mr-toolbar">'+
 (have?button('mr-filter',filters.hotels.mrOnly?'전체 숙소 보기':'MR 후보만 보기 ('+have+')','aria-pressed="'+filters.hotels.mrOnly+'"','minor-btn'+(filters.hotels.mrOnly?' chosen':'')):'')+
 (five?button('mr-five','5성급 MR ('+five+')','aria-pressed="'+!!filters.hotels.fiveOnly+'"','minor-btn'+(filters.hotels.fiveOnly?' chosen':'')):'')+
 (missing.length?button('mr-add',newer?'MR 추천 가져오기 ('+newer+')':'삭제한 MR 후보 보기','','minor-btn','plus'):'')+
 ((window.TRIP_MR?.policies||[]).length?button('mr-policies','전환 기준','','quiet-btn','info'):'')+'</div></div>';
}
function showMRPolicies(){
 const r=window.TRIP_MR||{};
 const sections=(Array.isArray(r.policies)?r.policies:[]).map(p=>'<section class="policy-section"><h3>'+esc(p.program)+'</h3><b>'+esc(p.rate)+'</b><p>'+esc(p.terms)+'</p><div>'+normLinks(p.sources).map(x=>sourceLink(x.url,x.label)).join('')+'</div></section>').join('');
 dialog('현대카드 MR 전환 기준','<p>'+esc(r.intro||'보유 카드의 전환 비율과 해당 날짜의 포인트 객실을 함께 확인하세요.')+'</p>'+sections,'MEMBERSHIP REWARDS');
}
function showMRImport(){
 const places=missingMR();if(!places.length){toast('모든 MR 추천이 이미 보관함에 있어요.');return}
 const rows=places.map(p=>{const hidden=data.hiddenMR.includes(p.id),existing=catalogMatch(p);return '<label class="mr-check"><input type="checkbox" name="hotel" value="'+esc(p.id)+'"'+(!hidden?' checked':'')+'><span><strong>'+esc(p.name)+'</strong>'+starBadge(p)+'<small>'+esc(p.mr.program+' · '+(hidden?'직접 삭제한 후보':existing?'기존 후보에 MR 정보만 추가':p.area))+'</small></span></label>'}).join('');
 dialog('가져올 MR 후보 선택','<p>체크한 후보만 숙소에 추가합니다. 이미 작성한 메모·견적·선택 상태와 일정은 유지됩니다.</p><form id="mr-import-form"><div class="mr-checks">'+rows+'</div><div class="form-footer">'+button('close','취소','','outline-btn')+'<button type="submit" class="primary-btn">'+ico('plus')+'선택한 후보 가져오기</button></div></form>','MEMBERSHIP REWARDS');
}
function noItems(title,desc,action='add',label='후보 추가',attrs=''){return '<div class="empty">'+ico('bookmark')+'<strong>'+esc(title)+'</strong><p>'+esc(desc)+'</p>'+(action?button(action,label,attrs,'minor-btn',action==='add'?'plus':''):'')+'</div>'}
function dayButtons(){return '<div class="day-strip" aria-label="미리 볼 날짜">'+data.days.map((d,i)=>'<button type="button" data-action="home-day" data-index="'+i+'" class="day-pill'+(i===dayIdx?' active':'')+'" aria-pressed="'+(i===dayIdx)+'" aria-label="'+esc(dateLong(d.date))+'"><strong>'+dateShort(d.date)+'</strong><span>'+weekdays[i]+'요일</span></button>').join('')+'</div>'}
function hotelMini(p){
 const ref=cashReference(p),price=mainPrice(p),reward=p.mr&&p.quoteAmount===null&&ref.value===null;
 const personal=ref.asOf&&p.quoteAmount!==null?'<small class="cash-personal">내 견적 '+esc(quoteText(p))+' · '+esc(quoteUnit(p))+'</small>':'';
 return '<button class="home-hotel" type="button" data-action="detail" '+idAttr(p)+'><span class="art-thumb">'+art(p)+'</span><span><strong class="home-hotel-name">'+esc(p.name)+'</strong><span class="meta-line">'+esc(p.area||'지역 미입력')+'</span></span><span class="home-price"><strong>'+esc(reward?'현대카드 MR':price.v)+'</strong><small>'+esc(reward?p.mr.program:price.u?[price.label,price.u].join(' · '):'별도 문의')+'</small>'+personal+'</span></button>';
}
function home(){
 const d=dayAt(),entries=d.entries;
 const hotels=data.places.filter(p=>p.kind==='hotel').sort((a,b)=>Number(b.status==='selected')-Number(a.status==='selected')||Number(b.status==='saved')-Number(a.status==='saved')||Number(!!b.mr)-Number(!!a.mr));
 const places=data.places.filter(p=>p.kind==='place').sort((a,b)=>Number(['saved','selected'].includes(b.status))-Number(['saved','selected'].includes(a.status)));
 const preferred=places.filter(p=>/디즈니|공연|서커스|빈티지|편집숍|산책|산책길/i.test([p.name,p.category].join(' ')));
 const featured=[];for(const p of [...preferred,...places]){if(featured.length===3)break;if(!featured.some(x=>x.id===p.id)&&(!featured.length||!featured.some(x=>x.category===p.category)||preferred.length<3))featured.push(p)}for(const p of places)if(featured.length<3&&!featured.some(x=>x.id===p.id))featured.push(p);
 return '<div class="section-head home-head"><div class="heading-stack"><p class="kicker" lang="en">TRIP DESK</p><h2>나의 여행 보드</h2></div>'+button('add','후보 추가','','primary-btn','plus')+'</div>'+
 '<div class="home-grid"><section class="panel"><div class="panel-header"><h3><span class="head-icon">'+ico('calendar')+'</span>날짜별 일정</h3>'+button('tab','일정 전체','data-tab="days"','quiet-btn')+'</div>'+dayButtons()+
 '<div class="home-day-summary"><span class="day-number" lang="en">DAY '+(dayIdx+1)+'</span>'+esc(d.title)+'</div>'+
 (entries.length?'<ul class="home-rows">'+entries.slice(0,3).map(e=>'<li><i class="small-dot"></i><span class="time-badge">'+esc(e.time||'미정')+'</span><span class="preview-line">'+esc(e.title)+'</span></li>').join('')+'</ul>':'<p class="soft-note">이 날에 넣고 싶은 일정을 추가해 보세요.</p>')+
 '</section><section class="panel"><div class="panel-header"><h3><span class="head-icon amber">'+ico('bed')+'</span>숙소 후보 <span class="count-chip">'+hotels.length+'</span></h3>'+button('tab','모두 보기','data-tab="hotels"','quiet-btn')+'</div><p class="budget-line">'+ico('wallet')+'가족 4인 예산 <strong>1박 20만–35만 원</strong></p>'+
 (hotels.length?hotels.slice(0,2).map(hotelMini).join(''):'<p class="soft-note">숙소 후보를 저장하면 이곳에 보여요.</p>')+'</section></div>'+
 '<section class="home-place-section"><div class="section-head"><div><p class="kicker" lang="en">PLACES TO GO</p><h2>가족과 가볼 곳</h2></div>'+button('tab','장소 모두 보기','data-tab="places"','quiet-btn')+'</div>'+
 (featured.length?'<div class="card-grid">'+featured.map(p=>card(p,true)).join('')+'</div>':noItems('가볼 곳을 모아 보세요','디즈니랜드, 공연, 빈티지숍, 산책할 동네를 후보로 담아두세요.','add','장소 추가','data-kind="place"'))+'</section>';
}
function card(p,small=false){
 const price=mainPrice(p),isFav=p.status==='saved'||p.status==='selected';
 return '<article class="place-card"><button type="button" class="tile-open" data-action="detail" '+idAttr(p)+' aria-label="'+esc(p.name)+' 상세 보기"><span class="tile-art" aria-hidden="true">'+art(p)+'</span></button>'+
 '<button type="button" class="card-bookmark'+(isFav?' is-on':'')+'" data-action="favorite" '+idAttr(p)+' aria-pressed="'+isFav+'" aria-label="'+esc(p.name)+(isFav?' 찜 상태 변경':' 찜하기')+'">'+ico('bookmark')+'</button>'+
 '<div class="card-body"><div class="category-line"><span>'+esc(p.category||(p.kind==='hotel'?'숙소':'장소'))+'</span>'+(p.area?'<i class="sep"></i><span>'+esc(p.area)+'</span>':'')+'</div><div class="card-title-row">'+button('detail',p.name,idAttr(p),'text-link')+(p.status!=='candidate'?badge(p):'')+'</div>'+
 (p.description?'<p class="tile-summary">'+esc(p.description)+'</p>':'')+
 (p.kind==='hotel'?awardBox(p)+stayBox(p):'')+
 (p.kind==='hotel'&&(!p.mr||cashReference(p).value!==null||p.quoteAmount!==null)?'<div class="tile-price"><span class="price-label">'+esc(price.label)+'</span><div><strong class="price-amount">'+esc(price.v)+'</strong> <span class="price-unit">'+esc(price.u)+'</span></div>'+(price.fx?'<small class="fx-note">'+esc(price.fx)+' · 계획용 환산</small>':'')+(cashReference(p).asOf&&p.quoteAmount!==null?'<small class="cash-personal">내 견적 '+esc(quoteText(p))+' · '+esc(quoteUnit(p))+'</small>':'')+'</div>':'')+
 '<div class="card-actions has-google">'+(!small?button('add-entry','일정에 넣기',idAttr(p),'card-footer-link','plus')+(point(p)?button('show-map','수첩 지도',idAttr(p),'card-footer-link','map'):''):'')+googleMapAnchor(p)+'</div></div></article>';
}
function pageHead(en,title,desc,actions=''){return '<div class="page-head"><div class="heading-stack"><p class="kicker" lang="en">'+en+'</p><h1>'+esc(title)+'</h1><p class="page-desc">'+esc(desc)+'</p></div>'+actions+'</div>'}
function listOf(){const kind=active==='hotels'?'hotel':'place';return data.places.filter(p=>p.kind===kind)}
function matchText(p,v){const q=v.trim().toLocaleLowerCase('ko');return !q||[p.name,p.localName,p.area,p.category,p.description,p.notes,p.address,p.mr?.program,p.mr?'현대카드 MR 호텔 포인트':'',isFive(p)?'5성급':''].some(t=>String(t||'').toLocaleLowerCase('ko').includes(q))}
function listing(){
 const isHotel=active==='hotels',f=filters[active],all=listOf(),cats=[...new Set(all.map(p=>p.category).filter(Boolean))];
 const treasure=isHotel&&treasureCatalog();
 const savedTreasure=treasure&&treasureMatch(treasure,data);
 const treasureButton=savedTreasure?button('detail','트래저 호텔 요금·후기',idAttr(savedTreasure),'minor-btn','bed'):treasure&&!data.places.some(p=>p.id===treasure.id)?button('treasure-add','트래저 호텔 조사 담기','','minor-btn','plus'):'';
 if(f.category!=='all'&&!cats.includes(f.category))f.category='all';
 return pageHead(isHotel?'STAY COLLECTION':'PLACE COLLECTION',isHotel?'숙소 후보':'장소 후보',isHotel?'가족 4인 현금 요금과 현대카드 MR 숙박 조건을 각각 비교하세요.':'디즈니랜드, 공연, 빈티지숍과 걷기 좋은 동네를 모아 두세요.',button('add',isHotel?'숙소 추가':'장소 추가','data-kind="'+(isHotel?'hotel':'place')+'"','primary-btn','plus'))+
 (isHotel?mrBanner()+'<div class="stats-banner"><span class="head-icon">'+ico('wallet')+'</span><div><strong>가족 4인 · 1박 20만–35만 원</strong><span>　4박 숙소 예산 80만–140만 원</span><small class="fx-caption">위안은 1위안 = 200원의 계획용 가정 환율로 환산합니다.</small></div>'+treasureButton+'</div>':'')+
 '<div class="toolbar"><label class="searchbox">'+ico('search')+'<input id="list-search" aria-label="후보 검색" placeholder="이름, 지역, 메모 검색" value="'+esc(f.q)+'"></label><select id="status-filter" aria-label="후보 상태 필터">'+options([['all','모든 상태'],...allowedStatus.map(s=>[s,modelStatus(s,isHotel?'hotel':'place')])],f.status)+'</select>'+
 (isHotel&&f.mrOnly&&all.some(p=>p.myCardPoints!==null)?'<select id="points-basis-filter" aria-label="직접 입력한 MR 정렬 기준">'+options([['two','성인 2명 1실 MR 순'],['family','가족 4인 MR 순']],f.pointsBasis||'two')+'</select>':'')+
 (!isHotel&&cats.length?'<select id="category-filter" aria-label="장소 종류 필터">'+options([['all','모든 종류'],...cats.map(s=>[s,s])],f.category)+'</select>':'')+
 (isHotel?'<div class="view-switch" aria-label="숙소 보기 방식">'+[['cards','카드','cards'],['table','비교표','table']].map(([k,t,i])=>'<button type="button" class="'+(f.mode===k?'on':'')+'" data-action="list-mode" data-mode="'+k+'" aria-pressed="'+(f.mode===k)+'">'+ico(i)+t+'</button>').join('')+'</div>':'')+'</div><div id="list-results">'+listResults()+'</div>';
}
function listResults(){
 const group=listOf(),f=filters[active],rows=group.filter(p=>matchText(p,f.q)&&(f.status==='all'||p.status===f.status)&&(f.category==='all'||p.category===f.category)&&(!f.mrOnly||p.mr||userPoints(p))&&(!f.fiveOnly||isFive(p)));
 if(active==='hotels')rows.sort((a,b)=>{const v=p=>p.myPointsBasis===(f.pointsBasis||'two')?(p.myCardPoints??Infinity):Infinity;const x=v(a),y=v(b);return f.mrOnly&&x!==y?(x<y?-1:1):Number(!!b.mr)-Number(!!a.mr)});
 const kind=active==='hotels'?'hotel':'place';
 const count='<p class="list-count" aria-live="polite">전체 '+group.length+'곳 중 <strong>'+(f.fiveOnly?'5성급 MR ':'')+rows.length+'곳</strong>'+(f.mrOnly&&rows.some(p=>p.myCardPoints!==null&&p.myPointsBasis===(f.pointsBasis||'two'))?' · 직접 입력한 '+esc(pointsBasisName(f.pointsBasis))+' 4박 MR이 적은 순':'')+'</p>';
 if(!rows.length)return count+(group.length?noItems('조건에 맞는 후보가 없어요','검색어나 필터를 바꿔 보세요.','clear-filters','필터 초기화'):noItems('첫 후보를 추가해 보세요','저장한 후보를 비교하고 원하는 날짜에 넣을 수 있어요.','add','후보 추가','data-kind="'+kind+'"'));
 if(kind==='hotel'&&f.mode==='table'){
   const awardCol=rows.some(p=>p.mr||userPoints(p));
   const cells=rows.map(p=>{
     const ref=cashReference(p),fx=planKrw(ref.value,ref.high,ref.currency);
     const currencyCell=(ref.asOf||ref.dateLabel?'<small>'+esc(refLabel(ref))+'</small>':'')+'<strong>'+esc(ref.value===null?'현금 요금 미확인':refText(ref))+'</strong> <span class="price-unit">'+esc(ref.unit)+'</span>'+(fx?'<small>'+esc(fx)+' · 계획용 환산</small>':'')+(p.quoteAmount!==null?'<small>내 현금 견적 '+esc(quoteText(p))+' · '+esc(quoteUnit(p))+'</small>':'<small>4인 현금 견적 미입력</small>');
     return '<tr><td>'+button('detail',p.name,idAttr(p),'text-link')+'<small>'+esc(p.area)+'</small>'+googleMapAnchor(p,'detail-source gmap-link')+'</td>'+(awardCol?'<td>'+(awardBox(p)||'<small>이번 MR 조사에 미포함</small>')+'</td>':'')+'<td>'+currencyCell+stayBox(p)+'</td><td>'+esc(p.mr?.occupancy||p.familyNote||'정원·침대·조식 조건을 확인하세요.')+'</td><td>'+badge(p)+'</td></tr>';
   }).join('');
   return count+'<div class="table-shell" tabindex="0" role="region" aria-label="숙소 비교표, 좁은 화면에서는 옆으로 스크롤"><table class="compare-table'+(awardCol?' with-points':'')+'"><thead><tr><th scope="col">숙소 · 지역</th>'+(awardCol?'<th scope="col">현대카드 MR · 호텔 포인트</th>':'')+'<th scope="col">현금 요금 / 내 견적</th><th scope="col">가족 숙박 확인 사항</th><th scope="col">검토 상태</th></tr></thead><tbody>'+cells+'</tbody></table></div>';
 }
 return count+'<div class="card-grid'+(kind==='hotel'?' hotel-grid':'')+'">'+rows.map(p=>card(p)).join('')+'</div>';
}
function daysView(){
 const d=dayAt();
 return pageHead('DAILY ITINERARY','날짜별 일정','기본 일정은 항공·숙소 확정 전의 초안입니다. 시간은 상하이 현지 기준입니다.',button('add-entry','일정 추가','','primary-btn','plus'))+
 '<div class="itinerary-layout"><nav class="panel route-rail" aria-label="일정 날짜">'+data.days.map((x,i)=>'<button type="button" class="route-date'+(i===dayIdx?' active':'')+'" data-action="route-day" data-index="'+i+'" aria-pressed="'+(i===dayIdx)+'" aria-label="'+esc(dateLong(x.date))+'"><span class="date-box"><b>'+dateShort(x.date)+'</b><small>'+weekdays[i]+'요일</small></span><span class="route-date-label"><strong>DAY '+(i+1)+'</strong><small>일정 '+x.entries.length+'개</small></span></button>').join('')+'</nav>'+
 '<section class="panel route-main"><div class="route-intro"><div><span class="day-number">DAY '+(dayIdx+1)+'</span><h2>'+esc(d.title)+'</h2><p>'+esc(dateLong(d.date))+' · 일정 '+d.entries.length+'개</p></div>'+button('rename-day','날짜 제목 수정','aria-label="날짜 제목 수정"','quiet-btn','edit')+'</div>'+
 (d.entries.length?'<ol class="route-list">'+d.entries.map(e=>{const p=placeBy(e.placeId);return '<li class="route-entry"><span class="entry-time">'+esc(e.time||'미정')+'</span><div class="entry-text"><h3>'+esc(e.title)+'</h3>'+(e.notes?'<p>'+esc(e.notes)+'</p>':'')+(p?'<div class="meta-line">'+button('detail',p.name,idAttr(p),'card-footer-link',p.kind==='hotel'?'bed':'pin')+(point(p)?button('show-map','수첩 지도',idAttr(p),'card-footer-link','map'):'')+googleMapAnchor(p)+'</div>':'')+'</div><button type="button" class="icon-btn" data-action="edit-entry" data-entry="'+esc(e.id)+'" data-date="'+esc(d.date)+'" aria-label="'+esc(e.title)+' 수정">'+ico('edit')+'</button></li>'}).join('')+'</ol>':noItems('아직 일정이 없어요','후보를 선택하거나 자유롭게 일정을 작성하세요.','add-entry','일정 추가'))+
 '</section></div>';
}
function mapShell(){return pageHead('PLACES ON THE MAP','여행 지도','후보를 눌러 위치를 비교하고, 지도에서 원하는 날에 바로 담으세요.',button('add','후보 추가','','primary-btn','plus'))+
 '<div class="map-google-guide"><p class="map-hint">수첩 지도는 오프라인에서도 볼 수 있어요. Google 지도 링크는 인터넷 연결 후 새 창에서 열립니다.</p>'+googleMapAnchor(null,'gmap-link map-city-link','상하이 전체 Google 지도')+'</div><div class="map-layout"><aside class="panel map-side" aria-label="지도 후보"><label class="searchbox">'+ico('search')+'<input id="map-search" aria-label="지도 후보 검색" placeholder="지도에서 후보 찾기" value="'+esc(mapQ)+'"></label><div class="map-filter" aria-label="지도 장소 종류">'+[['all','전체'],['hotel','숙소'],['place','장소']].map(([k,n])=>'<button type="button" data-action="map-filter" data-kind="'+k+'" aria-pressed="'+(mapKind===k)+'" class="'+(mapKind===k?'on':'')+'">'+n+'</button>').join('')+'</div><div id="map-list" class="map-list">'+mapRows()+'</div></aside><div id="map-canvas" class="map-canvas" aria-label="상하이 후보 지도"></div></div><p class="map-hint">핀은 후보의 대략적인 위치입니다. 이동 전에는 상세 위치와 입구를 현지 지도에서 확인하세요.</p>'}
function mapPlaces(){return data.places.filter(p=>(mapKind==='all'||p.kind===mapKind)&&matchText(p,mapQ))}
function mapRows(){const a=mapPlaces();return a.length?a.map(p=>'<button type="button" class="map-row'+(selectedMap===p.id?' active':'')+'" data-action="'+(point(p)?'map-pick':'edit-place')+'" '+idAttr(p)+' aria-pressed="'+(selectedMap===p.id)+'"><span class="head-icon '+(p.kind==='hotel'?'amber':'')+'">'+ico(p.kind==='hotel'?'bed':'pin')+'</span><span><strong>'+esc(p.name)+'</strong><small>'+esc(point(p)?p.area||p.category:'위치 미입력 · 좌표 입력')+'</small></span></button>').join(''):'<p class="map-hint">조건에 맞는 후보가 없어요.</p>'}
function mountMap(){
 if(mapView){mapView.destroy?.();mapView=null}
 const shown=mapPlaces().filter(point);if(selectedMap&&!shown.some(p=>p.id===selectedMap))selectedMap=null;
 const c=$('#map-canvas');if(!c)return;
 if(typeof window.ShanghaiMap?.mount==='function'){
   mapView=window.ShanghaiMap.mount(c,{places:shown,selectedId:selectedMap,googleMapsUrl:GoogleMapsLink.forPlace,onSelect:id=>{selectedMap=id;$('#map-list').innerHTML=mapRows()},onAddToDay:id=>entryForm(null,null,id),onEdit:id=>{const p=placeBy(id);if(p)openDetail(p)},onAddPlaceAt:loc=>placeForm(null,'place',loc)});
 }else{c.innerHTML='<div class="empty">'+ico('map')+'<strong>지도를 불러올 수 없어요</strong><p>후보 상세에서 위치와 좌표를 확인할 수 있어요.</p></div>'}
}
function updateMap(){if($('#map-list'))$('#map-list').innerHTML=mapRows();mountMap()}
function mapFor(id){const p=placeBy(id);if(!p||!point(p)){toast('먼저 위치 좌표를 입력해 주세요.');return}closeModal();selectedMap=id;mapQ='';mapKind='all';newTab('map')}
function applyStatus(p,status){if(!allowedStatus.includes(status))return;if(p.kind==='hotel'&&status==='selected')data.places.filter(x=>x.id!==p.id&&x.kind==='hotel'&&x.status==='selected').forEach(x=>x.status='saved');p.status=status}
function emptyFormRow(label,input,full=false,hint=''){return '<label class="field'+(full?' full':'')+'"><span>'+esc(label)+'</span>'+input+(hint?'<small>'+esc(hint)+'</small>':'')+'</label>'}
const inp=(name,value='',type='text',extra='')=>'<input type="'+type+'" name="'+name+'" value="'+esc(value??'')+'" '+extra+'>';
const txt=(name,value='',rows=2,extra='')=>'<textarea name="'+name+'" rows="'+rows+'" maxlength="8000" '+extra+'>'+esc(value)+'</textarea>';
const select=(name,pairs,current,extra='')=>'<select name="'+name+'" '+extra+'>'+options(pairs,current)+'</select>';
function dialog(title,body,kicker='TRAVEL NOTE'){
 const e=$('#sheet');if(!e.open)returnFocus=document.activeElement;
 e.innerHTML='<div class="modal-top"><div><p class="kicker" lang="en">'+esc(kicker)+'</p><h2 id="sheet-title">'+esc(title)+'</h2></div><button type="button" data-action="close" class="icon-btn" aria-label="닫기">'+ico('close')+'</button></div><div class="modal-body">'+body+'</div>';
 if(!e.open){e.showModal();document.body.classList.add('modal-open')}
 e.scrollTop=0;
 const first=$('input:not([type=hidden]),select,textarea',e);if(first&&e.querySelector('form'))requestAnimationFrame(()=>first.focus({preventScroll:true}));else if(!e.querySelector('form'))requestAnimationFrame(()=>$('[data-action="close"]',e)?.focus({preventScroll:true}));
}
function closeModal(){const e=$('#sheet');if(e.open)e.close();document.body.classList.remove('modal-open')}
function referenceContents(ref,label,hotel){
 const fx=hotel&&planKrw(ref.value,ref.high,ref.currency);
 return '<strong>'+esc(label)+'　'+esc(refText(ref))+(ref.value!==null&&ref.unit?' / '+esc(ref.unit):'')+'</strong>'+
   (fx?'<span>'+esc(fx)+' · 계획용 가정 환율 (1위안 = 200원)</span>':'')+
   (ref.note?'<span>'+esc(ref.note)+'</span>':'')+sourceLink(ref.sourceUrl,ref.sourceLabel||'요금 출처');
}
function priceDetail(p){
 const ref=cashReference(p),hotel=p.kind==='hotel';if(!hotel&&ref.value===null&&!ref.note&&!ref.sourceUrl)return '';
 const saved=savedReference(p),hasSaved=saved.value!==null||saved.note||saved.sourceUrl;
 const differs=ref.asOf&&hasSaved&&['value','high','currency','unit','note','sourceUrl','sourceLabel'].some(key=>(saved[key]??null)!==(ref[key]??null));
 const archive=differs?'<details class="cash-archive"><summary>보관한 참고 요금과 메모</summary><div>'+referenceContents(saved,'저장된 참고 요금',hotel)+'</div></details>':'';
 return '<div class="detail-notice">'+referenceContents(ref,hotel?refLabel(ref):'입장·이용 요금',hotel)+
   (p.quoteAmount!==null?'<strong>내 견적　'+esc(quoteText(p))+' / '+esc(quoteUnit(p))+'</strong>':'')+
   (p.quoteNotes?'<span>'+esc(p.quoteNotes)+'</span>':'')+archive+'</div>';
}
function openDetail(p){
 const coords=point(p)?p.lat.toFixed(5)+', '+p.lng.toFixed(5):'';
 return dialog(p.name,'<div class="meta-line">'+(p.localName?'<b>'+esc(p.localName)+'</b>':'')+'<span>'+esc([p.category,p.area].filter(Boolean).join(' · '))+'</span></div>'+
 (p.description?'<div class="detail-col"><p>'+esc(p.description)+'</p></div>':'')+awardBox(p,true)+stayBox(p,true)+priceDetail(p)+
 (p.familyNote?'<div class="detail-col"><h3>가족과 함께라면</h3><p>'+esc(p.familyNote)+'</p></div>':'')+
 (p.notes?'<div class="detail-col"><h3>나의 메모</h3><p>'+esc(p.notes)+'</p></div>':'')+
 ((p.sourceUrl||coords||p.address)?'<div class="detail-col">'+(p.address?'<h3>주소</h3>'+(point(p)?button('show-map',p.address,idAttr(p),'address-map','map'):'<p>'+esc(p.address)+'</p>'):'')+sourceLink(p.sourceUrl,p.sourceLabel||'공식 안내')+(coords?'<div class="meta-line">'+ico('locate')+esc(coords)+'</div>':'')+'</div>':'')+
 '<div class="detail-status"><label for="detail-status">검토 상태</label>'+select('status',allowedStatus.map(s=>[s,modelStatus(s,p.kind)]),p.status,'id="detail-status" '+idAttr(p))+'</div>'+
 '<div class="detail-actions">'+button('add-entry','일정에 넣기',idAttr(p),'primary-btn','plus')+(point(p)?button('show-map','수첩 지도',idAttr(p),'outline-btn','map'):'')+googleMapAnchor(p,'outline-btn gmap-link')+button('edit-place','후보 수정',idAttr(p),'outline-btn','edit')+'</div>',p.kind==='hotel'?'STAY DETAILS':'PLACE DETAILS');
}
function placeForm(original,initialKind,loc){
 const p=original||normPlace({id:'new',kind:initialKind||'place',lat:loc?.lat,lng:loc?.lng});
 const hotel=p.kind==='hotel';
 const currencyOpts=[['CNY','위안 (CNY)'],['KRW','원 (KRW)'],['USD','달러 (USD)']];
 dialog(original?'후보 수정':'새 후보 추가','<form id="place-form" '+(original?idAttr(original):'')+'><div class="form-grid">'+
 emptyFormRow('후보 이름',inp('name',p.name,'text','required maxlength="250" placeholder="예: 징안의 빈티지숍"'),true)+
 emptyFormRow('후보 종류',select('kind',[['hotel','숙소'],['place','장소']],p.kind,'id="place-kind"'))+
 emptyFormRow('검토 상태',select('status',allowedStatus.map(s=>[s,modelStatus(s,p.kind)]),p.status,'id="place-status"'))+
 emptyFormRow('지역',inp('area',p.area,'text','maxlength="250" placeholder="예: 징안"'))+
 emptyFormRow('분류',inp('category',p.category,'text','maxlength="250" placeholder="호텔, 공연, 산책 등"'))+
 emptyFormRow('나의 메모',txt('notes',p.notes,2,'placeholder="비교할 점, 가족이 좋아할 이유, 예약 관련 메모"'),true)+'</div>'+
 '<details class="fieldset-more" id="hotel-quote" '+(hotel?'open':'hidden')+'><summary>내가 받은 가족 4인 견적</summary><p class="help">4명 전체 금액을 입력하고 세금·조식·객실 수 포함 여부를 적어두세요.</p><div class="form-grid">'+
 emptyFormRow('견적 금액',inp('quoteAmount',p.quoteAmount,'number','min="0" max="1000000000000" step="any" placeholder="금액 입력"'))+
 emptyFormRow('통화',select('quoteCurrency',currencyOpts,p.quoteCurrency))+
 emptyFormRow('금액 기준',select('quoteUnit',[['night','4인 1박 합계'],['total','4인 4박 총액']],p.quoteUnit))+
 emptyFormRow('견적 조건',inp('quoteNotes',p.quoteNotes,'text','maxlength="500" placeholder="예: 트윈 2실, 조식 포함"'))+'</div></details>'+
 '<details class="fieldset-more" id="points-quote" '+(hotel?'':'hidden')+'><summary>직접 확인한 포인트 견적</summary><p class="help">12/28~1/1 전체 4박 견적을 입력하세요. 기본값은 성인 2명 1실이며 가족 견적은 별도 표시됩니다.</p><div class="form-grid">'+
 emptyFormRow('포인트 견적 인원',select('myPointsBasis',[['two','성인 2명 · 객실 1개'],['family','가족 4인 · 객실 수는 메모에 입력']],p.myPointsBasis),true)+
 emptyFormRow('4박 총 현대카드 MR',inp('myCardPoints',p.myCardPoints,'number','step="1" min="0" max="1000000000000" placeholder="미확인"'))+
 emptyFormRow('4박 총 호텔 포인트',inp('myHotelPoints',p.myHotelPoints,'number','step="1" min="0" max="1000000000000" placeholder="미확인"'))+
 emptyFormRow('확인한 조건',inp('myPointsNote',p.myPointsNote,'text','maxlength="1000" placeholder="예: 프로그램, 객실 수, 확인일, 현금 추가금"'),true)+'</div></details>'+
 '<details class="fieldset-more" '+(loc?'open':'')+'><summary>위치와 후보 정보</summary><p class="help">지도에 표시하려면 위도와 경도를 함께 입력하세요. 지도에서 핀 위치를 선택해 새 후보를 추가할 수도 있어요.</p><div class="form-grid">'+
 emptyFormRow('위도',inp('lat',p.lat,'number','step="any" min="-90" max="90" placeholder="31.2304"'))+
 emptyFormRow('경도',inp('lng',p.lng,'number','step="any" min="-180" max="180" placeholder="121.4737"'))+
 emptyFormRow('주소',inp('address',p.address,'text','maxlength="500"'),true)+emptyFormRow('현지 이름',inp('localName',p.localName,'text','maxlength="250"'),true)+
 emptyFormRow('후보 설명',txt('description',p.description),true)+emptyFormRow('가족 이용 정보',txt('familyNote',p.familyNote),true)+
 emptyFormRow('안내 링크',inp('sourceUrl',p.sourceUrl,'url','placeholder="https://…"'),true)+emptyFormRow('안내 링크 이름',inp('sourceLabel',p.sourceLabel,'text','maxlength="250"'),true)+'</div></details>'+
 '<details class="fieldset-more"><summary>참고 요금과 출처</summary>'+(cashReference(p).asOf?'<p class="help">여기에 저장한 참고 요금은 후보 상세의 조사 요금과 함께 보관됩니다.</p>':'')+'<div class="form-grid">'+
 emptyFormRow('참고 금액',inp('priceValue',p.priceValue,'number','step="any" min="0" max="1000000000000"'))+
 emptyFormRow('상한 금액 (범위일 때)',inp('priceHigh',p.priceHigh,'number','step="any" min="0" max="1000000000000"'))+
 emptyFormRow('통화',select('currency',currencyOpts,p.currency))+
 emptyFormRow('금액 기준',inp('priceUnit',p.priceUnit,'text','maxlength="250" placeholder="예: 1객실 1박"'))+
 emptyFormRow('요금 조건',txt('priceNote',p.priceNote),true)+
 emptyFormRow('요금 출처 링크',inp('priceSourceUrl',p.priceSourceUrl,'url','placeholder="https://…"'),true)+
 emptyFormRow('출처 이름',inp('priceSourceLabel',p.priceSourceLabel,'text','maxlength="250"'),true)+'</div></details>'+
 '<div class="form-footer">'+(original?button('confirm-delete-place','삭제',idAttr(p),'quiet-btn danger-link left','delete'):'')+button('close','취소','','outline-btn')+'<button class="primary-btn" type="submit">'+ico('check')+'후보 저장</button></div></form>','CANDIDATE NOTE');
}
function entryForm(oldDate,entry,placeId){
 const p=placeBy(placeId||entry?.placeId);const date=oldDate||dayAt().date;
 dialog(entry?'일정 수정':'일정에 추가','<form id="entry-form" '+(entry?'data-entry="'+esc(entry.id)+'" data-date="'+esc(oldDate)+'"':'')+'><div class="form-grid">'+
 emptyFormRow('날짜',select('date',data.days.map((d,i)=>[d.date,dateLong(d.date)+' · DAY '+(i+1)]),date))+
 emptyFormRow('현지 시각 (선택)',inp('time',entry?.time||'','time'))+
 emptyFormRow('연결할 후보',select('placeId',[['','직접 입력 · 후보 연결 안 함'],...data.places.map(x=>[x.id,(x.kind==='hotel'?'숙소 · ':'')+x.name])],p?.id||'','id="entry-place"'),true)+
 emptyFormRow('일정 이름',inp('title',entry?.title||p?.name||'','text','required maxlength="250" placeholder="예: 점심 후 동네 산책" id="entry-title"'),true)+
 emptyFormRow('일정 메모',txt('notes',entry?.notes||'',3,'placeholder="예약 시간, 이동 방법, 쉬어갈 곳 등"'),true)+
 emptyFormRow('일정 순서',select('position',[['auto','기존 순서 또는 입력한 시간에 맞춤'],['first','이 날의 맨 처음'],['last','이 날의 맨 마지막']],'auto'),true)+'</div>'+
 '<div class="form-footer">'+(entry?button('confirm-delete-entry','삭제','data-entry="'+esc(entry.id)+'" data-date="'+esc(oldDate)+'"','quiet-btn danger-link left','delete'):'')+button('close','취소','','outline-btn')+'<button type="submit" class="primary-btn">'+ico('check')+'일정 저장</button></div></form>','ITINERARY NOTE');
}
function renameDay(){const d=dayAt();dialog('날짜 제목 수정','<form id="day-form"><div class="form-grid">'+emptyFormRow('날짜 제목',inp('title',d.title,'text','maxlength="180" required'),true)+'</div><div class="form-footer">'+button('close','취소','','outline-btn')+'<button type="submit" class="primary-btn">제목 저장</button></div></form>','DAILY ITINERARY')}
function deletePlaceDialog(p){
 const n=data.days.reduce((a,d)=>a+d.entries.filter(e=>e.placeId===p.id).length,0);
 dialog('후보를 삭제할까요?','<p><strong>'+esc(p.name)+'</strong>의 메모와 저장한 견적도 삭제됩니다.'+(n?' 이 후보를 넣은 일정 '+n+'개는 이름과 메모가 그대로 남습니다.':'')+'</p><div class="form-footer">'+button('edit-place','돌아가기',idAttr(p),'outline-btn')+button('delete-place','후보 삭제',idAttr(p),'danger-btn','delete')+'</div>','REMOVE CANDIDATE');
}
function deleteEntryDialog(date,id){
 const e=findEntry(date,id);if(!e)return;
 dialog('이 일정을 삭제할까요?','<p>'+esc(dateLong(date))+'의 <strong>'+esc(e.title)+'</strong> 일정을 지웁니다. 연결된 후보는 보관함에 그대로 남습니다.</p><div class="form-footer">'+button('edit-entry','돌아가기','data-entry="'+esc(id)+'" data-date="'+date+'"','outline-btn')+button('delete-entry','일정 삭제','data-entry="'+esc(id)+'" data-date="'+date+'"','danger-btn','delete')+'</div>','REMOVE ENTRY');
}
function backup(){
 const row=(a,i,t,s)=>'<button type="button" class="backup-row" data-action="'+a+'"><span class="head-icon">'+ico(i)+'</span><span><strong>'+esc(t)+'</strong><small>'+esc(s)+'</small></span></button>';
 dialog('여행수첩 백업과 복원','<p>변경 사항은 이 브라우저에 저장됩니다. 웹 주소, 다른 브라우저, 내려받은 HTML 사이에는 자동으로 동기화되지 않아요.</p>'+
 row('export-html','file','현재 여행수첩을 HTML로 저장','후보·견적·일정을 담은 파일이에요. 다른 기기에서 열어 이어 쓸 수 있습니다.')+
 row('export-json','download','기록을 JSON으로 내보내기','현재 후보와 일정을 복원용 파일로 보관합니다.')+
 row('import-json','upload','JSON 백업 가져오기','이전 HTML에서 내보낸 JSON을 복원한 뒤, 숙소 탭에서 새 MR 추천을 추가할 수 있어요.'),'MY ARCHIVE');
}
function download(text,type,name){
 const url=URL.createObjectURL(new Blob([text],{type}));const a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),15000)
}
function datedFile(ext){const now=new Date(),local=new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().slice(0,10);return '상하이-여행수첩-'+local+'.'+ext}
function exportHTML(){
 const doc=new DOMParser().parseFromString(pristineHTML,'text/html'),node=doc.getElementById('trip-embedded');if(!node){toast('HTML 백업을 만들 수 없어요. JSON 백업을 이용하세요.');return}
 doc.querySelectorAll('script:not([data-trip-runtime]):not(#trip-embedded),script[src],style:not([data-trip-runtime]),link[rel~="stylesheet"],iframe[src]').forEach(el=>el.remove());
 doc.querySelectorAll('link[href]').forEach(el=>{if(!/^data:/i.test(el.getAttribute('href')||''))el.remove()});
 node.textContent=escapeJSON({instance:uid(),data});download('<!doctype html>\n'+doc.documentElement.outerHTML,'text/html;charset=utf-8',datedFile('html'));toast('현재 기록을 담은 HTML을 내려받습니다.')
}
async function importFile(file){
 if(!file)return;
 if(file.size>5e6){toast('5MB 이하의 여행수첩 JSON 파일을 선택하세요.');return}
 try{const record=readJSON(await file.text());const raw=record?.format==='shanghai-travel-note'?record.data:record;if(!validRecord(raw)){toast('이 상하이 여행수첩의 백업 형식이 아니에요.');return}
 pendingImport=normalize(raw);syncCatalogs(pendingImport,'snapshot',raw);const count=pendingImport.days.reduce((n,d)=>n+d.entries.length,0);
 dialog('이 백업으로 복원할까요?','<p>현재 기록이 백업의 <strong>후보 '+pendingImport.places.length+'곳, 일정 '+count+'개</strong>로 교체됩니다. 필요하면 먼저 현재 기록을 내보내세요.</p><div class="form-footer">'+button('backup','취소','','outline-btn')+button('restore','백업 복원','','primary-btn','upload')+'</div>','RESTORE ARCHIVE');
 }catch{toast('파일을 읽지 못했어요. JSON 백업 파일을 다시 확인하세요.')}
}
function invalidField(form,field,message){
 const input=form.elements.namedItem(field);if(!input)return;
 input.closest('details')?.setAttribute('open','');input.setCustomValidity(message);input.reportValidity();input.setCustomValidity('');
}
function savePlace(form){
 const o=Object.fromEntries(new FormData(form));const original=placeBy(form.dataset.id);
 if(!String(o.name||'').trim()){invalidField(form,'name','후보 이름을 입력하세요.');return}
 if((o.lat==='')!==(o.lng==='')){invalidField(form,o.lat===''?'lat':'lng','위도와 경도를 함께 입력하세요.');return}
 if(o.priceHigh!==''&&(o.priceValue===''||Number(o.priceHigh)<Number(o.priceValue))){invalidField(form,'priceHigh','금액 범위의 하한을 먼저 입력하고 그 이상의 상한을 설정하세요.');return}
 for(const k of ['sourceUrl','priceSourceUrl'])if(o[k]&&!safeLink(o[k])){invalidField(form,k,'http 또는 https 주소를 입력하세요.');return}
 const chosen=o.status;
 const item=normPlace({...original,...o,id:original?.id||uid(),art:original?.kind===o.kind?original.art:(o.kind==='hotel'?'hotel':'urban')});
 if(item.kind!=='hotel'){item.quoteAmount=null;item.quoteNotes='';item.myCardPoints=null;item.myHotelPoints=null;item.myPointsNote=''}
 if(original){const idx=data.places.indexOf(original);data.places[idx]=item}else data.places.push(item);
 applyStatus(item,chosen);save();closeModal();render();toast(original?'후보를 수정했어요.':'후보 보관함에 저장했어요.');
}
function saveEntry(form){
 const o=Object.fromEntries(new FormData(form));if(!String(o.title||'').trim()){invalidField(form,'title','일정 이름을 입력하세요.');return}
 const dest=data.days.find(d=>d.date===o.date);if(!dest)return;
 const originalDay=data.days.find(d=>d.date===form.dataset.date),oldPlace=originalDay?.entries.findIndex(e=>e.id===form.dataset.entry)??-1,old=oldPlace>=0?originalDay.entries[oldPlace]:null;
 const item=normEntry({id:old?.id||uid(),placeId:o.placeId,title:o.title,time:o.time,notes:o.notes});
 if(old)originalDay.entries.splice(oldPlace,1);
 let index=dest.entries.length;
 if(o.position==='first')index=0;else if(o.position!=='last'){
   if(old&&originalDay===dest&&old.time===item.time)index=Math.min(oldPlace,dest.entries.length);
   else if(item.time){const later=dest.entries.findIndex(x=>x.time&&x.time>item.time);if(later>=0)index=later}
 }
 dest.entries.splice(index,0,item);dayIdx=data.days.indexOf(dest);save();closeModal();render();toast(dateShort(dest.date)+' '+weekdays[dayIdx]+'요일에 일정을 저장했어요.');
}
function onClick(e){
 const b=e.target.closest('[data-action]');if(!b)return;
 const a=b.dataset.action,p=placeBy(b.dataset.id);
 if(a==='tab'){closeModal();newTab(b.dataset.tab);return}
 if(a==='backup'){backup();return}
 if(a==='mr-policies'){showMRPolicies();return}
 if(a==='mr-add'){showMRImport();return}
 if(a==='mr-filter'){filters.hotels.mrOnly=!filters.hotels.mrOnly;filters.hotels.fiveOnly=false;render();return}
 if(a==='mr-five'){const f=filters.hotels;f.fiveOnly=!f.fiveOnly;f.mrOnly=true;render();return}
 if(a==='add'){placeForm(null,b.dataset.kind||(active==='hotels'?'hotel':'place'));return}
 if(a==='home-day'||a==='route-day'){dayIdx=Number(b.dataset.index);render();requestAnimationFrame(()=>$('[data-action="'+a+'"][data-index="'+dayIdx+'"]')?.focus({preventScroll:true}));return}
 if(a==='detail'&&p){openDetail(p);return}
 if(a==='favorite'&&p){
   if(p.status==='selected'){openDetail(p);return}
   applyStatus(p,p.status==='saved'?'candidate':'saved');save();render();toast(p.status==='saved'?'찜 목록에 담았어요.':'찜을 해제했어요.');return
 }
 if(a==='list-mode'){filters[active].mode=b.dataset.mode;render();return}
 if(a==='clear-filters'){Object.assign(filters[active],{q:'',status:'all',category:'all',mrOnly:false,fiveOnly:false});render();return}
 if(a==='map-filter'){mapKind=b.dataset.kind;render();return}
 if(a==='map-pick'&&p){selectedMap=p.id;$('#map-list').innerHTML=mapRows();mapView?.select(p.id);if(innerWidth<=680)$('#map-canvas')?.scrollIntoView({block:'start',behavior:'instant'});return}
 if(a==='show-map'&&p){mapFor(p.id);return}
 if(a==='edit-place'&&p){placeForm(p);return}
 if(a==='add-entry'){entryForm(null,null,p?.id);return}
 if(a==='edit-entry'){const x=findEntry(b.dataset.date,b.dataset.entry);if(x)entryForm(b.dataset.date,x);return}
 if(a==='rename-day'){renameDay();return}
 if(a==='close'){closeModal();return}
 if(a==='confirm-delete-place'&&p){deletePlaceDialog(p);return}
 if(a==='delete-place'&&p){
   for(const c of mrCatalog())if(catalogMatch(c)?.id===p.id&&!data.hiddenMR.includes(c.id))data.hiddenMR.push(c.id);
   const cash=treasureCatalog();if(cash&&treasureMatch(cash,data)?.id===p.id)data.treasureHidden=true;
   data.places=data.places.filter(x=>x.id!==p.id);data.days.forEach(d=>d.entries.forEach(en=>{if(en.placeId===p.id)en.placeId=null}));
   if(selectedMap===p.id)selectedMap=null;save();closeModal();render();toast('후보를 삭제했어요.');return
 }
 if(a==='confirm-delete-entry'){deleteEntryDialog(b.dataset.date,b.dataset.entry);return}
 if(a==='delete-entry'){const d=data.days.find(x=>x.date===b.dataset.date);if(d)d.entries=d.entries.filter(x=>x.id!==b.dataset.entry);save();closeModal();render();toast('일정을 삭제했어요.');return}
 if(a==='export-html'){exportHTML();return}
 if(a==='treasure-add'){if(syncTreasure(data,'manual')){save();render();toast('트래저 호텔 조사를 담았어요.')}return}
 if(a==='export-json'){download(JSON.stringify({format:'shanghai-travel-note',version:1,exportedAt:new Date().toISOString(),data},null,2),'application/json;charset=utf-8',datedFile('json'));toast('JSON 백업을 내려받습니다.');return}
 if(a==='import-json'){$('#import-file').value='';$('#import-file').click();return}
 if(a==='restore'&&pendingImport){data=pendingImport;pendingImport=null;dayIdx=0;selectedMap=null;mapQ='';mapKind='all';for(const f of Object.values(filters))Object.assign(f,{q:'',status:'all',category:'all',mrOnly:false,fiveOnly:false});save();closeModal();render();toast('백업에서 여행수첩을 복원했어요.')}
}
function boot(){
 pristineHTML='<!doctype html>\n'+document.documentElement.outerHTML;loadData();
 const tag=location.hash.slice(1);if(tabs.some(t=>t[0]===tag))active=tag;
 document.querySelectorAll('[data-icon]').forEach(el=>el.outerHTML=ico(el.dataset.icon));
 document.addEventListener('click',onClick);
 document.addEventListener('submit',e=>{
   const f=e.target;if(!['place-form','entry-form','day-form','mr-import-form'].includes(f.id))return;e.preventDefault();
   if(f.id==='mr-import-form'){
     const n=addMRCandidates(new FormData(f).getAll('hotel'));if(!n){toast('가져올 후보를 하나 이상 선택해 주세요.');return}
     Object.assign(filters.hotels,{q:'',status:'all',category:'all',mrOnly:true,fiveOnly:false});save();closeModal();render();toast('MR 숙소 후보 '+n+'곳을 추가했어요.');return
   }
   if(f.id==='place-form')savePlace(f);else if(f.id==='entry-form')saveEntry(f);else{const t=String(new FormData(f).get('title')||'').trim();if(!t){invalidField(f,'title','날짜 제목을 입력하세요.');return}dayAt().title=t;save();closeModal();render();toast('날짜 제목을 수정했어요.')}
 });
 document.addEventListener('invalid',e=>{const det=e.target.closest('details');if(det)det.open=true},true);
 document.addEventListener('input',e=>{
   if(e.target.id==='list-search'){filters[active].q=e.target.value;$('#list-results').innerHTML=listResults()}
   if(e.target.id==='map-search'){mapQ=e.target.value;updateMap()}
 });
 document.addEventListener('change',e=>{
   const t=e.target;
   if(t.id==='status-filter'||t.id==='category-filter'){filters[active][t.id==='status-filter'?'status':'category']=t.value;$('#list-results').innerHTML=listResults()}
   if(t.id==='points-basis-filter'){filters.hotels.pointsBasis=t.value==='family'?'family':'two';$('#list-results').innerHTML=listResults()}
   if(t.id==='detail-status'){const p=placeBy(t.dataset.id);if(p){applyStatus(p,t.value);save();render();toast('검토 상태를 저장했어요.')}}
   if(t.id==='place-kind'){$('#points-quote').hidden=t.value!=='hotel';$('#hotel-quote').hidden=t.value!=='hotel';if(t.value==='hotel')$('#hotel-quote').open=true;const s=$('#place-status');s.innerHTML=options(allowedStatus.map(k=>[k,modelStatus(k,t.value)]),s.value)}
   if(t.id==='entry-place'){const p=placeBy(t.value);if(p)$('#entry-title').value=p.name}
   if(t.id==='import-file')importFile(t.files?.[0]);
 });
 const dlg=$('#sheet');
 dlg.addEventListener('close',()=>{document.body.classList.remove('modal-open');if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});returnFocus=null});
 dlg.addEventListener('click',e=>{if(e.target!==dlg)return;const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeModal()});
 window.addEventListener('hashchange',()=>{const t=location.hash.slice(1)||'home';if(t!==active&&tabs.some(x=>x[0]===t))newTab(t,true,true)});
 setSaved();render();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
