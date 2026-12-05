"""Produce a small, offline Shanghai vector basemap for data inspection and offline use.
Build dependency: python -m pip install requests shapely mapbox-vector-tile.
Source: OpenFreeMap / OpenMapTiles / OpenStreetMap, ODbL 1.0. See map-source.txt.
A unique agent, maximum four requests at once and a single cache are used.
"""
import os, math, pathlib, tempfile, json
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
import requests, mapbox_vector_tile
from shapely.geometry import shape, box
from shapely.affinity import affine_transform
from shapely.ops import unary_union, linemerge

HERE=pathlib.Path(__file__).resolve().parents[1]
CACHE=pathlib.Path(tempfile.gettempdir()) / 'familytrip-shanghai-ofm'
CACHE.mkdir(exist_ok=True)
Z=12
SIZE=512
X0=3427
Y0=1671
LON1,LAT1,LON2,LAT2 = 121.245,30.988,121.845,31.390
def project(lon,lat):
    return [((lon+180)/360*2**Z-X0)*SIZE,((1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*2**Z-Y0)*SIZE]
xmin,ymin=project(LON1,LAT2); xmax,ymax=project(LON2,LAT1)
bounds=[xmin,ymin,xmax,ymax]
extent=box(*bounds)
headers={'User-Agent':'ShanghaiFamilyTripPlanner/1.0 (one offline Shanghai city basemap)'}
TILEJSON='https://tiles.openfreemap.org/planet'
template=requests.get(TILEJSON,headers=headers,timeout=20).json()['tiles'][0]
release=template.split('/planet/')[-1].split('/')[0]
def svg_line(coords,closed=False):
    pts=[]
    for point in coords:
        p=tuple(round(a) for a in point[:2])
        if not pts or p!=pts[-1]: pts.append(p)
    if closed and len(pts)>1 and pts[0]==pts[-1]: pts.pop()
    if len(pts)<(3 if closed else 2): return ''
    x,y=pts[0]; out='M%d %d'%(x,y)
    rel=[]
    for nx,ny in pts[1:]:
        rel.append('%d %d'%(nx-x,ny-y)); x,y=nx,ny
    return out+'l'+' '.join(rel)+('z' if closed else '')
def path(g):
    if g.is_empty: return ''
    if g.geom_type=='Polygon': return svg_line(g.exterior.coords,True)+''.join(svg_line(h.coords,True) for h in g.interiors)
    if g.geom_type=='LineString': return svg_line(g.coords)
    return ''.join(path(p) for p in g.geoms) if hasattr(g,'geoms') else ''
def process(tile):
    x,y=tile
    cached=CACHE/f'{release}-{Z}-{x}-{y}.pbf'
    if not cached.exists():
        r=requests.get(template.format(z=Z,x=x,y=y),headers=headers,timeout=30);r.raise_for_status();cached.write_bytes(r.content)
    raw=mapbox_vector_tile.decode(cached.read_bytes(),default_options={'y_coord_down':True})
    basex=(x-X0)*SIZE;basey=(y-Y0)*SIZE
    region=box(basex,basey,basex+SIZE,basey+SIZE).intersection(extent)
    groups=defaultdict(list)
    for layer in ('landuse','landcover','park','waterway','transportation','water'):
        collection=raw.get(layer,{'features':[],'extent':4096}); ratio=SIZE/collection.get('extent',4096)
        for f in collection['features']:
            props=f['properties']; cl=props.get('class','');typ=f['geometry']['type']; key=''
            if layer=='landuse' and cl in ('commercial','retail','industrial','residential','school'): key='blocks'
            if layer=='landcover' and cl in ('wood','grass','farmland'): key='grass' if cl!='farmland' else 'field'
            if layer=='park': key='park'
            if layer=='water' and cl not in ['swimming_pool']: key='water'
            if layer=='waterway' and cl in ('canal','river'): key='stream'
            if layer=='transportation' and typ.endswith('LineString'):
                # Exclude subway tunnels, motor ramps and the finest service roads in this regional map.
                if props.get('brunnel')=='tunnel' or props.get('ramp')==1: continue
                if cl in ('motorway','trunk'): key='express'
                elif cl in ('primary','secondary'): key='main'
                elif cl in ('tertiary','minor'): key='street'
                elif cl=='rail' and props.get('subclass') in ('rail','light_rail'): key='rail'
            if not key: continue
            if key in ('blocks','field','park','grass','water') and not typ.endswith('Polygon'): continue
            try:
                geom=affine_transform(shape(f['geometry']),[ratio,0,0,ratio,basex,basey])
                if not geom.is_valid: geom=geom.buffer(0)
                geom=geom.intersection(region)
                if geom.is_empty: continue
                if key in ('blocks','field','park','grass','water') and geom.area < (8 if key=='water' else 23): continue
                groups[key].append(geom)
            except Exception: continue
    out={}
    for k,geoms in groups.items():
        poly=k in ('blocks','field','park','grass','water')
        if poly:
            combined=unary_union(geoms).simplify(.68, preserve_topology=True)
        else:
            combined=unary_union(geoms)
            if combined.geom_type=='MultiLineString': combined=linemerge(combined)
            combined=combined.simplify(.88 if k=='street' else .65, preserve_topology=False)
        d=path(combined).replace(' -','-'); 
        if d: out[k]=d
    # Keep real street names located along their longest segment in this tile.
    names={}
    nl=raw.get('transportation_name',{'features':[],'extent':4096}); ratio=SIZE/nl.get('extent',4096)
    for f in nl['features']:
        pr=f['properties']; name=pr.get('name:zh') or pr.get('name',''); cl=pr.get('class','')
        if not name or len(name)>24 or cl not in ('primary','secondary','tertiary','motorway','trunk','minor'): continue
        line=affine_transform(shape(f['geometry']),[ratio,0,0,ratio,basex,basey]).intersection(region)
        if line.is_empty: continue
        segments=list(line.geoms) if hasattr(line,'geoms') else [line]
        ln=max(segments,key=lambda g:g.length); length=ln.length
        if ln.geom_type!='LineString' or length<33 or (name in names and length<=names[name][0]):continue
        a=ln.interpolate(.46,normalized=True); m=ln.interpolate(.5,normalized=True); b=ln.interpolate(.54,normalized=True)
        ang=round(math.degrees(math.atan2(b.y-a.y,b.x-a.x)))
        if ang < -90: ang+=180
        if ang>90: ang-=180
        names[name]=(length,[round(m.x),round(m.y),ang,0 if cl in ('primary','motorway','trunk') else 1,name])
    print(x,y,flush=True)
    return {'b':[basex,basey,basex+SIZE,basey+SIZE],'g':out,'n':[v[1] for v in sorted(names.values(),key=lambda t:-t[0])[:70]]}
tiles=[(x,y) for x in range(X0+math.floor(xmin/SIZE),X0+math.floor(xmax/SIZE)+1) for y in range(Y0+math.floor(ymin/SIZE),Y0+math.floor(ymax/SIZE)+1)]
with ThreadPoolExecutor(max_workers=4) as pool: result=list(pool.map(process,tiles))
obj={'z':Z,'x0':X0,'y0':Y0,'size':SIZE,'bounds':[round(v) for v in bounds],'tiles':result}
s=HERE/'src';s.mkdir(exist_ok=True)
(s/'map-data.js').write_text('window.ShanghaiGeo='+json.dumps(obj,separators=(',',':'))+';\n')
(s/'map-source.txt').write_text(f'Offline Shanghai basemap generated by tools/prepare_map.py.\n© OpenStreetMap contributors, ODbL 1.0\nhttps://www.openstreetmap.org/copyright\nhttps://opendatacommons.org/licenses/odbl/1-0/\nOpenMapTiles https://openmaptiles.org/\nOpenFreeMap https://openfreemap.org/\nSource archive layer release: {release}\nBounds (longitude, latitude): {LON1},{LAT1} to {LON2},{LAT2}\nDerived vector geometry: src/map-data.js, freely reusable under ODbL 1.0. The HTML includes a downloadable copy.\n')
