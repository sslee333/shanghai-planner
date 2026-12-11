import {readFile,writeFile,mkdir} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import vm from 'node:vm';
const repo=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),src=path.join(repo,'src');
const args=process.argv.slice(2);
const read=name=>readFile(path.join(src,name),'utf8');
const file=(opt, fallback)=>args.includes(opt)?path.resolve(args[args.indexOf(opt)+1]):fallback;
const dataSource=await readFile(file('--seed',path.join(src,'data.js')),'utf8');
const mrSource=await readFile(file('--mr',path.join(src,'mr-data.js')),'utf8');
const treasureSource=await readFile(file('--treasure',path.join(src,'treasure-data.js')),'utf8');
const context={window:{}};
for(const source of [dataSource,mrSource,treasureSource])vm.runInNewContext(source,context);
const trip=context.window.TRIP_SEED;if(trip?.version!==1||trip.days?.length!==5||!trip.places?.length)throw Error('Invalid trip data');
const ids=new Set();for(const p of trip.places){if(!p.id||!p.name||ids.has(p.id))throw Error('Bad or duplicate place '+p.id);ids.add(p.id)}
const mr=context.window.TRIP_MR;if(!mr||!Array.isArray(mr.places)||!Array.isArray(mr.policies))throw Error('Invalid MR collection');
for(const p of mr.places){if(p.kind!=='hotel'||!p.id||ids.has(p.id)||!p.mr?.program||!p.mr?.cardPoints||!p.mr?.availability||!p.mr?.occupancy)throw Error('Incomplete MR hotel '+p.id);ids.add(p.id)}
const treasure=context.window.TRIP_TREASURE?.place;
if(treasure?.kind!=='hotel'||!treasure.id||ids.has(treasure.id)||!treasure.name||treasure.stayResearch?.segments?.length!==3)throw Error('Invalid Treasure hotel or stay research');
ids.add(treasure.id);
for(const d of trip.days){for(const e of d.entries??[]){if(e.placeId&&!ids.has(e.placeId))throw Error('Broken itinerary reference '+e.placeId)}}
const script=(id,source)=>'<script data-trip-runtime="'+id+'">\n'+source.replace(/<\/script/gi,'<\\/script')+'\n</script>';
let html=await read('shell.html');
const styles=[await read('app.css'),await read('map.css')].join('\n');
const scripts=[script('data',dataSource),script('mr-data',mrSource),script('treasure-data',treasureSource)];for(const f of ['art','map-data','map','app'])scripts.push(script(f,await read(f+'.js')));
for(const [token,content] of [['STYLE','<style data-trip-runtime="styles">'+styles+'</style>'],['SKYLINE', await read('skyline.svg')],['SCRIPT',scripts.join('\n')]]){
 const pattern='<!--'+token+'-->';if(!html.includes(pattern))throw Error('Missing '+token);html=html.replace(pattern,()=>content);
}
const out=file('--out',path.join(repo,'dist','index.html'));await mkdir(path.dirname(out),{recursive:true});await writeFile(out,html);
console.log('Built',out,Buffer.byteLength(html).toLocaleString()+' bytes ·',ids.size+' candidates including '+mr.places.length+' MR options ·',trip.days.length+' days');
