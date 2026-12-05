/* Offline Web Mercator map. Actual OSM-derived geometry and street labels are embedded. */
(function(){
 'use strict';
 const D=window.ShanghaiGeo,W=D.size*2**D.z;
 function project(lng,lat){const phi=Math.max(-85.05,Math.min(85.05,lat))*Math.PI/180;return [(lng+180)/360*W-D.x0*D.size,(1-Math.asinh(Math.tan(phi))/Math.PI)/2*W-D.y0*D.size]}
 function unproject(x,y){return {lng:Math.round(((x+D.x0*D.size)/W*360-180)*1e5)/1e5,lat:Math.round(Math.atan(Math.sinh(Math.PI*(1-2*(y+D.y0*D.size)/W)))*180/Math.PI*1e5)/1e5}}
 const city=[['황푸구',121.480,31.210],['징안구',121.438,31.247],['푸둥신구',121.558,31.208],['쉬후이구',121.422,31.182],['창닝구',121.381,31.207],['훙커우구',121.482,31.280],['양푸구',121.534,31.299],['푸퉈구',121.405,31.272],['민항구',121.369,31.126],['훙차오 공항',121.337,31.195],['푸둥 국제공항',121.803,31.15],['촨사',121.687,31.190],['루자쭈이',121.509,31.241,1],['와이탄',121.4877,31.2417,1],['인민광장',121.472,31.230,1],['프랑스 조계지 일대',121.452,31.214,1],['상하이 디즈니 리조트',121.657,31.135,1],['황푸강',121.510,31.214,2],['쑤저우허',121.477,31.244,2]];
 const labels=city.map(([name,lng,lat,t=0])=>({name,p:project(lng,lat),t}));
 const icons={plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',fit:'<path d="M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4"/><circle cx="12" cy="12" r="3"/>',add:'<path d="M12 21s7-6.8 7-12a7 7 0 0 0-14 0c0 5.2 7 12 7 12z"/><path d="M9 9h6m-3-3v6"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>'};
 const ic=k=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[k]+'</svg>';
 const color={hotel:'#ad543d',place:'#30716c'};
 const paths=new WeakMap();
 function tilePaths(t){if(!paths.has(t)){let rs={};for(let [key,path] of Object.entries(t.g)){try{rs[key]=new Path2D(path)}catch(e){}}paths.set(t,rs)}return paths.get(t)}
 function markerSvg(k,selected){let inner=k==='hotel'?'<path d="M9.8 18v-8m0 6h15v4m-14.5-6h4v-3h-4m4 0h6a4 4 0 0 1 4 4v1h-10z"/>':'<circle cx="17" cy="14.3" r="4.2"/><path d="M17 9v1m0 8.5v1M11 14.3h1m10 0h1"/>';return '<svg viewBox="0 0 34 40" aria-hidden="true"><path class="sm-tip" d="M17 38c-2.6-4.7-13.4-14.6-13.4-23.2A13.4 13.4 0 0 1 30.4 14.8C30.4 23.4 19.6 33.3 17 38z" fill="'+color[k]+'"/><g fill="none" stroke="#fffaf0" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+inner+'</g></svg>'}
 function mount(parent,opts={}){
   const model=(opts.places||[]).filter(p=>typeof p.lat==='number'&&typeof p.lng==='number'&&Number.isFinite(p.lat)&&Number.isFinite(p.lng)&&Math.abs(p.lat)<=85.05&&Math.abs(p.lng)<=180).map(p=>({p,xy:project(p.lng,p.lat)}));
   const ids=new Map(model.map(a=>[a.p.id,a]));let selected=null,adding=false,gone=false,init=false,raf=0,view={x:0,y:0,s:1},w=0,h=0,px=1;
   const root=document.createElement('div');root.className='sm-map';root.tabIndex=0;root.setAttribute('role','region');root.setAttribute('aria-label','상하이 위치 지도. 방향키로 이동하고 더하기와 빼기 키로 확대 또는 축소합니다.');
   root.innerHTML='<canvas aria-hidden="true"></canvas><div class="sm-pins"></div><div class="sm-legend" aria-label="지도 범례"><span><i class="sm-dot" style="background:'+color.hotel+'"></i>숙소</span><span><i class="sm-dot" style="background:'+color.place+'"></i>장소</span></div><div class="sm-tools"><div><button type="button" data-m="plus" aria-label="지도 확대" title="지도 확대">'+ic('plus')+'</button><button type="button" data-m="minus" aria-label="지도 축소" title="지도 축소">'+ic('minus')+'</button><button type="button" data-m="fit" aria-label="모든 핀 보기" title="모든 핀 보기">'+ic('fit')+'</button></div>'+(opts.onAddPlaceAt?'<button type="button" data-m="add" aria-label="지도에 새 핀 추가" title="지도에 새 핀 추가" aria-pressed="false">'+ic('add')+'핀 추가</button>':'')+'</div><div class="sm-scale" aria-hidden="true"><span></span><b></b></div><button type="button" class="sm-info" data-m="info" aria-expanded="false" aria-label="지도 출처와 이용 안내">'+ic('info')+' © OpenStreetMap</button><div class="sm-attributions" hidden><b>상하이 오프라인 지도</b><br><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© OpenStreetMap 기여자</a> · <a href="https://openmaptiles.org/" target="_blank" rel="noopener noreferrer">OpenMapTiles</a> · <a href="https://openfreemap.org/" target="_blank" rel="noopener noreferrer">OpenFreeMap</a><br>도로·수역 자료는 <a href="https://opendatacommons.org/licenses/odbl/1-0/" target="_blank" rel="noopener noreferrer">ODbL 1.0</a> 적용 · <button type="button" data-m="data">지도 데이터 저장</button></div><div class="sm-pop" hidden></div><div class="sm-instruction" aria-live="polite" hidden>새 후보를 저장할 위치를 눌러주세요.</div>';
   parent.replaceChildren(root);
   const $=s=>root.querySelector(s), canvas=$('canvas'), ctx=canvas.getContext('2d'), pins=$('.sm-pins'), popup=$('.sm-pop'), info=$('.sm-attributions'), instr=$('.sm-instruction'), scaleEl=$('.sm-scale');
   const drawSoon=()=>{if(!gone&&!raf)raf=requestAnimationFrame(()=>{raf=0;draw()})};
   function img(x,y){return [(x-view.x)*view.s+w/2,(y-view.y)*view.s+h/2]}
   function world(a,b){return [(a-w/2)/view.s+view.x,(b-h/2)/view.s+view.y]}
   const hardMin=()=>Math.max(.00000025, model.some(({xy:[x,y]})=>x<D.bounds[0]||x>D.bounds[2]||y<D.bounds[1]||y>D.bounds[3])?.00000025:Math.min(w/(D.bounds[2]-D.bounds[0]),h/(D.bounds[3]-D.bounds[1]))*.61);
   function fit(ms){if(!w||!h)return;const a=ms.length?ms.map(m=>m.xy):[project(121.430,31.251),project(121.520,31.203)];
     let xb=Infinity,yb=Infinity,xe=-Infinity,ye=-Infinity;for(const [x,y] of a){xb=Math.min(xb,x);xe=Math.max(xe,x);yb=Math.min(yb,y);ye=Math.max(ye,y)}
     const padX=Math.min(65,w*.19),padY=Math.min(79,h*.20);const ww=Math.max(125,xe-xb),hh=Math.max(105,ye-yb);
     view={x:(xb+xe)/2,y:(yb+ye)/2,s:Math.min(4.4,Math.max(hardMin(),Math.min((w-2*padX)/ww,(h-2*padY)/hh)))};drawSoon()}
   function zoom(factor,cx=w/2,cy=h/2){const [beforeX,beforeY]=world(cx,cy);let n=Math.max(hardMin(),Math.min(9,view.s*factor));
     view.x=beforeX-(cx-w/2)/n;view.y=beforeY-(cy-h/2)/n;view.s=n;drawSoon()}
   function select(id,move=true){let m=ids.get(id);if(!m){selected=null;popup.hidden=true;drawSoon();return}selected=id;if(move){view.x=m.xy[0];view.y=m.xy[1];view.s=Math.max(view.s,2.15)}
     const p=m.p;popup.replaceChildren();const top=document.createElement('div');top.className='sm-pop-top';const label=document.createElement('strong');label.className='sm-name';label.textContent=p.name;top.append(label);
     const close=document.createElement('button');close.type='button';close.className='sm-close';close.dataset.m='close';close.setAttribute('aria-label','선택한 핀 닫기');close.innerHTML=ic('close');top.append(close);popup.append(top);
     const sub=document.createElement('span');sub.className='sm-sub';sub.textContent=[p.kind==='hotel'?'숙소':p.category||'장소',p.area,p.localName].filter(Boolean).join(' · ');popup.append(sub);
     const acts=document.createElement('div');acts.className='sm-actions';
     for(const [action,title,cb] of [['day','일정에 담기',opts.onAddToDay],['edit','후보 상세',opts.onEdit]]){if(cb){const b=document.createElement('button');b.type='button';b.dataset.m=action;b.textContent=title;acts.append(b)}}
     const gUrl=opts.googleMapsUrl?.(p);if(gUrl){const g=document.createElement('a');g.href=gUrl;g.target='_blank';g.rel='noopener noreferrer';g.textContent='Google 지도에서 열기';g.setAttribute('aria-label',p.name+' · Google 지도에서 열기 (새 창)');acts.append(g)}
     const ext=document.createElement('a');ext.href='https://www.openstreetmap.org/?mlat='+encodeURIComponent(p.lat)+'&mlon='+encodeURIComponent(p.lng)+'#map=17/'+encodeURIComponent(p.lat)+'/'+encodeURIComponent(p.lng);ext.target='_blank';ext.rel='noopener noreferrer';ext.textContent='OpenStreetMap';acts.append(ext);popup.append(acts);popup.hidden=adding;drawSoon()}
   function viewPins(){const pnts=model.map(m=>({m,pos:img(...m.xy)})).filter(a=>a.pos[0]>-35&&a.pos[0]<w+35&&a.pos[1]>-10&&a.pos[1]<h+40);const buckets=[];
     for(const a of pnts){let g;if(a.m.p.id!==selected)g=buckets.find(q=>q.isGroup&&Math.hypot(a.pos[0]-q.x,a.pos[1]-q.y)<(view.s>=7?13:35));if(!g){g={isGroup:a.m.p.id!==selected,x:a.pos[0],y:a.pos[1],list:[]};buckets.push(g)}g.list.push(a);g.x+=(a.pos[0]-g.x)/g.list.length;g.y+=(a.pos[1]-g.y)/g.list.length}
     return buckets}
   let lastPins='';
   function draw(){if(gone||!ctx||!w||!h)return;const s=view.s;ctx.setTransform(px,0,0,px,0,0);ctx.fillStyle='#e6e9e2';ctx.fillRect(0,0,w,h);
     const [x0,y0]=world(0,0),[x1,y1]=world(w,h),tiles=D.tiles.filter(t=>t.b[0]<x1&&t.b[2]>x0&&t.b[1]<y1&&t.b[3]>y0);
     ctx.setTransform(px*s,0,0,px*s,px*(w/2-s*view.x),px*(h/2-s*view.y));
     ctx.fillStyle='#efefe7';ctx.fillRect(D.bounds[0],D.bounds[1],D.bounds[2]-D.bounds[0],D.bounds[3]-D.bounds[1]);
     ctx.lineCap='round';ctx.lineJoin='round';const road=(k,c,ww)=>{ctx.strokeStyle=c;ctx.lineWidth=ww/s;for(const t of tiles){const a=tilePaths(t)[k];if(a)ctx.stroke(a)}};
     const area=(k,c)=>{ctx.fillStyle=c;for(const t of tiles){const a=tilePaths(t)[k];if(a)ctx.fill(a,'evenodd')}};
     area('field','#e4e8d6');if(s>.21)area('blocks','#e6e5d9');area('grass','#d7e1c9');area('park','#c6d8bd');
     area('water','#a7cecb');road('stream','#a7cecb',Math.min(3,Math.max(.7,1.35*Math.sqrt(s))));
     if(s>.29)road('street','#fbfbf3',Math.min(4,Math.max(.65,1.3*Math.sqrt(s))));
     if(s>.75)road('rail','#c1c4ba',.8);
     road('main','#d9d5c7',Math.min(5.3,Math.max(.95,2.4*Math.sqrt(s))));road('main','#faf8eb',Math.min(3.9,Math.max(.68,1.68*Math.sqrt(s))));
     road('express','#c7bfa9',Math.min(6.3,Math.max(1.3,3.0*Math.sqrt(s))));road('express','#f5e9ca',Math.min(4.7,Math.max(.8,2.1*Math.sqrt(s))));
     ctx.setTransform(px,0,0,px,0,0);const buckets=viewPins();const collisions=buckets.map(g=>[g.x-16,g.y-34,g.x+16,g.y+4]);let seenNames=new Set();
     function label(text,xx,yy,ang,kind){if(xx<23||xx>w-23||yy<15||yy>h-14||seenNames.has(text))return;
       const isRoad=kind===3,fs=isRoad?Math.max(10,Math.min(13,10+s*.4)):kind===0?14:12;
       ctx.font=(isRoad?'450 ':kind===0?'680 ':'560 ')+fs+'px -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "PingFang SC", "Malgun Gothic", sans-serif';
       const width=ctx.measureText(text).width;let bd=[xx-width*.5-3,yy-fs*.6-3,xx+width*.5+3,yy+fs*.6+3];
       if(collisions.some(q=>bd[0]<q[2]&&bd[2]>q[0]&&bd[1]<q[3]&&bd[3]>q[1]))return;
       collisions.push(bd);seenNames.add(text);ctx.save();ctx.translate(xx,yy);ctx.rotate(ang*Math.PI/180);ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineWidth=isRoad?2.5:3.3;ctx.lineJoin='round';ctx.strokeStyle=isRoad?'#f4f2e4':'#f0f1e8';ctx.strokeText(text,0,0);ctx.fillStyle=kind===2?'#3d7779':kind===0?'#57716a':isRoad?'#86897a':'#697b6d';ctx.fillText(text,0,0);ctx.restore()}
     for(const z of labels){if(z.t>0&&s<.67)continue;const [a,b]=img(...z.p);label(z.name,a,b,z.t===2?-18:0,z.t)}
     if(s>1.15){for(const t of tiles)for(const p of (t.n||[])){if(p[3]&&s<2.1)continue;const [a,b]=img(p[0],p[1]);label(p[4],a,b,p[2],3)}}
     const stamp=buckets.map(g=>g.list.map(a=>a.m.p.id).join('|')+'@'+Math.round(g.x)+','+Math.round(g.y)).join('/')+'#'+selected;
     if(stamp!==lastPins){const focused=document.activeElement?.dataset?.pin;lastPins=stamp;pins.replaceChildren();bucketsForClick=buckets;
       buckets.forEach((g,i)=>{const bt=document.createElement('button');bt.type='button';bt.style.left=g.x+'px';bt.style.top=g.y+'px';bt.dataset.group=String(i);
         if(g.list.length>1){bt.className='sm-cluster';bt.textContent=g.list.length;bt.setAttribute('aria-label',g.list.length+'개 후보 모아서 보기');bt.title=g.list.map(v=>v.m.p.name).join(' · ')}
         else{const p=g.list[0].m.p,isSel=p.id===selected;bt.className='sm-pin'+(isSel?' sm-selected':'');bt.dataset.pin=p.id;bt.setAttribute('aria-label',p.name+' 위치');bt.title=p.name;bt.innerHTML=markerSvg(p.kind==='hotel'?'hotel':'place',isSel)}
         pins.append(bt);if(focused&&bt.dataset.pin===focused)bt.focus({preventScroll:true})})}
     const lat=unproject(view.x,view.y).lat,meterPerPixel=40075016.686*Math.cos(lat*Math.PI/180)/W/s;const tgt=meterPerPixel*65;const pow=10**Math.floor(Math.log10(tgt));let n=[1,2,5,10].map(q=>q*pow).filter(v=>v<=tgt).pop()||pow;scaleEl.firstChild.textContent=(n>=1000?(n/1000).toLocaleString('ko-KR')+' km':Math.round(n)+' m');scaleEl.lastChild.style.width=Math.round(n/meterPerPixel)+'px';
     $('[data-m="plus"]').disabled=s>8.99;$('[data-m="minus"]').disabled=s<=hardMin()*1.01;
   }
   let bucketsForClick=[];let pts=new Map(),gesture=false,moved=false,down=null;
   function setAdding(a){adding=a;root.classList.toggle('sm-adding',a);const btn=$('[data-m="add"]');if(btn)btn.setAttribute('aria-pressed',String(a));instr.hidden=!a;popup.hidden=a||!selected;root.setAttribute('aria-label',a?'새 후보 위치 선택. 지도를 누르거나 방향키로 이동한 다음 Enter 키를 누르세요.':'상하이 위치 지도. 방향키로 이동하고 더하기와 빼기 키로 확대 또는 축소합니다.')}
   function refresh(){const nr=root.getBoundingClientRect();const nw=Math.round(nr.width),nh=Math.round(nr.height);if(!nw||!nh)return;w=nw;h=nh;px=Math.max(1,Math.min(window.devicePixelRatio||1,2.5));canvas.width=Math.round(w*px);canvas.height=Math.round(h*px);if(!init){fit(model);init=true;if(opts.selectedId&&ids.has(opts.selectedId))select(opts.selectedId,true)}drawSoon()}
   const ro=typeof ResizeObserver!=='undefined'?new ResizeObserver(refresh):null;if(ro)ro.observe(root);else window.addEventListener('resize',refresh);
   const actualGroup=(g)=>{if(!g)return;if(g.list.length===1){const id=g.list[0].m.p.id;select(id,true);opts.onSelect?.(id);return}const subset=g.list.map(a=>a.m);const maxSeparation=Math.max(...subset.map(a=>Math.hypot(a.xy[0]-subset[0].xy[0],a.xy[1]-subset[0].xy[1])));if(maxSeparation<5&&view.s>=4.1){popup.replaceChildren();const title=document.createElement('strong');title.className='sm-name';title.textContent='이 위치의 후보';popup.append(title);const actions=document.createElement('div');actions.className='sm-actions';for(const m of subset){const b=document.createElement('button');b.type='button';b.textContent=m.p.name;b.addEventListener('click',()=>{select(m.p.id,true);opts.onSelect?.(m.p.id)});actions.append(b)}popup.append(actions);popup.hidden=false}else{const old=view.s;fit(subset);view.s=Math.min(9,Math.max(view.s,old*1.8));drawSoon()}};
   root.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b||!root.contains(b))return;
     if('group'in b.dataset){if(adding){const g=bucketsForClick[Number(b.dataset.group)];if(g){const [x,y]=world(g.x,g.y);setAdding(false);opts.onAddPlaceAt?.(unproject(x,y))}}else actualGroup(bucketsForClick[Number(b.dataset.group)]);return}
     switch(b.dataset.m){case 'plus':zoom(1.65);break;case 'minus':zoom(1/1.65);break;case 'fit':setAdding(false);selected=null;popup.hidden=true;opts.onSelect?.(null);fit(model);break;
       case 'add':setAdding(!adding);if(adding)root.focus({preventScroll:true});break;case 'close':selected=null;popup.hidden=true;opts.onSelect?.(null);drawSoon();break;case 'day':if(selected)opts.onAddToDay?.(selected);break;case 'edit':if(selected)opts.onEdit?.(selected);break;
       case 'info':info.hidden=!info.hidden;b.setAttribute('aria-expanded',String(!info.hidden));break;case 'data':{const blob=new Blob([JSON.stringify({attribution:'© OpenStreetMap contributors · OpenMapTiles · OpenFreeMap',license:'https://opendatacommons.org/licenses/odbl/1-0/',...D})],{type:'application/json'});const uri=URL.createObjectURL(blob),a=document.createElement('a');a.href=uri;a.download='shanghai-offline-map-odbl.json';a.click();setTimeout(()=>URL.revokeObjectURL(uri),2000);break}}
   });
   const local=ev=>{const r=canvas.getBoundingClientRect();return [ev.clientX-r.left,ev.clientY-r.top]};
   const mean=arr=>[(arr[0][0]+arr[1][0])/2,(arr[0][1]+arr[1][1])/2],dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
   canvas.addEventListener('pointerdown',ev=>{if(ev.button!==0)return;const pos=local(ev);pts.set(ev.pointerId,pos);canvas.setPointerCapture?.(ev.pointerId);if(pts.size===1){gesture=false;moved=false;down=pos}if(pts.size>1)gesture=true;root.classList.add('sm-dragging');root.focus({preventScroll:true})});
   canvas.addEventListener('pointermove',ev=>{if(!pts.has(ev.pointerId))return;const old=[...pts.values()];const prev=pts.get(ev.pointerId),p=local(ev);pts.set(ev.pointerId,p);
      if(pts.size===1){if((down&&dist(p,down)>4)||moved){moved=true;view.x-=(p[0]-prev[0])/view.s;view.y-=(p[1]-prev[1])/view.s;drawSoon()}}
      else if(pts.size===2){const nw=[...pts.values()],a=mean(old),b=mean(nw);view.x-=(b[0]-a[0])/view.s;view.y-=(b[1]-a[1])/view.s;zoom(dist(...nw)/Math.max(1,dist(...old)),b[0],b[1]);moved=true}});
   const end=ev=>{if(!pts.has(ev.pointerId))return;const p=local(ev);pts.delete(ev.pointerId);
      if(ev.type==='pointerup'&&!pts.size&&!gesture&&!moved&&adding){const [x,y]=world(...p);setAdding(false);opts.onAddPlaceAt?.(unproject(x,y))}
      if(!pts.size)root.classList.remove('sm-dragging');else down=[...pts.values()][0]};
   canvas.addEventListener('pointerup',end);canvas.addEventListener('pointercancel',end);
   canvas.addEventListener('dblclick',ev=>{if(adding)return;zoom(1.75,...local(ev))});
   canvas.addEventListener('wheel',ev=>{if(!ev.ctrlKey&&!ev.metaKey&&!root.contains(document.activeElement))return;ev.preventDefault();const [x,y]=local(ev);zoom(Math.exp(-Math.max(-240,Math.min(240,ev.deltaY))*.0025),x,y)},{passive:false});
   root.addEventListener('keydown',ev=>{if(ev.target!==root)return;const d=65/view.s;switch(ev.key){case '+':case '=':zoom(1.55);break;case '-':zoom(1/1.55);break;case 'ArrowLeft':view.x-=d;break;case 'ArrowRight':view.x+=d;break;case 'ArrowUp':view.y-=d;break;case 'ArrowDown':view.y+=d;break;case 'Escape':setAdding(false);select(null,false);opts.onSelect?.(null);break;case 'Enter':if(adding){setAdding(false);opts.onAddPlaceAt?.(unproject(view.x,view.y))}break;default:return}ev.preventDefault();drawSoon()});
   refresh();return {select(id){select(id,true)},destroy(){gone=true;if(raf)cancelAnimationFrame(raf);ro?.disconnect();window.removeEventListener('resize',refresh);parent.replaceChildren()},fitAll(){fit(model)}};
 }
 window.ShanghaiMap={mount};
})();
