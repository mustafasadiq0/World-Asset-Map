const fs=require('fs'),d3=require('d3-geo'),pc=require('polygon-clipping'),{topology}=require('topojson-server'),{feature}=require('topojson-client'),ts=require('topojson-simplify');
const polylabel=require('polylabel').default||require('polylabel');
const rd=f=>JSON.parse(fs.readFileSync(__dirname+'/data/'+f+'.geojson')).features;
const C=rd('ne_10m_admin_0_countries'),U=rd('ne_10m_admin_0_map_units'),D=rd('ne_10m_admin_0_disputed_areas'),B=rd('ne_10m_admin_0_boundary_lines_disputed_areas');
const mp=f=>f.geometry.type=='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;
const G={};for(const f of C)G[f.properties.ADM0_A3]=mp(f);
const unit=k=>U.filter(f=>f.properties.GU_A3==k).flatMap(mp);
G.FRA=unit('FXX');G.NOR=unit('NOW');G.NLD=unit('NLX');G.NZL=unit('NZL');delete G.IOA;
for(const k of['GUF','MTQ','GLP','REU','MYT','NSV','NJM','BVT','NLY','CCK','CXR','TKL'])G[k]=unit(k);
G.AKD=[...G.ESB,...G.WSB];delete G.ESB;delete G.WSB;
const dis=(n,o)=>D.filter(f=>f.properties.BRK_NAME==n&&(!o||f.properties.ADM0_A3==o)).flatMap(mp);
const move=(area,from,to)=>{const a=dis(area,from);if(!a.length)throw area;G[from]=pc.difference(G[from],a);G[to]=pc.union(G[to],a);return a};
const H=[...move('Crimea','RUS','UKR'),...move('Golan Heights','ISR','SYR'),...move('East Jerusalem','ISR','PSX')];
move('W. Sahara','MAR','SAH');H.push(...G.SAH);
// drop slivers, fix winding for d3
const fix=polys=>polys.filter(p=>Math.abs(ar(p[0]))>1e-9).map(p=>{const f={type:'Polygon',coordinates:p};return d3.geoArea(f)>2*Math.PI?p.map(r=>r.slice().reverse()):p});
function ar(r){let a=0;for(let i=0,j=r.length-1;i<r.length;j=i++)a+=r[j][0]*r[i][1]-r[i][0]*r[j][1];return a/2}
// Equal Earth, centred on 11E so that the Bering Strait is the cut
const proj=d3.geoEqualEarth().rotate([-11,0]).precision(0).scale(1).translate([0,0]);
const b=d3.geoPath(proj).bounds({type:'Sphere'});const s=1000/(b[1][0]-b[0][0]);proj.scale(s).translate([500,-b[0][1]*s]);
const prj=g=>{const out=[];let ring;const st={point(x,y){ring.push([Math.round(x*1e4)/1e4,Math.round(y*1e4)/1e4])},lineStart(){ring=[]},lineEnd(){out[out.length-1].push(ring)},polygonStart(){out.push([])},polygonEnd(){},sphere(){}};d3.geoStream(g,proj.stream(st));return out};
const P={};
for(const k in G){P[k]=[];for(const p of fix(G[k])){const o=prj({type:'Polygon',coordinates:p})[0]||[];
  // after antimeridian clipping rings may be several outers: split by winding
  const rs=o.map(r=>{const q=r.filter((v,i)=>!i||v[0]!=r[i-1][0]||v[1]!=r[i-1][1]);const f=q[0],l=q[q.length-1];if(f[0]!=l[0]||f[1]!=l[1])q.push(f);return q}).filter(r=>r.length>3&&Math.abs(ar(r))>0);
  const S=Math.sign(rs.length?ar(rs.reduce((a,b)=>Math.abs(ar(a))>Math.abs(ar(b))?a:b)):1);
  const outs=rs.filter(r=>Math.sign(ar(r))==S).map(r=>[r]);
  for(const h of rs.filter(r=>Math.sign(ar(r))!=S)){(outs.find(o=>inside(h[0],o[0]))||outs[0]).push(h)}
  P[k].push(...outs)}}
function inside(p,r){let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++)if((r[i][1]>p[1])!=(r[j][1]>p[1])&&p[0]<(r[j][0]-r[i][0])*(p[1]-r[i][1])/(r[j][1]-r[i][1])+r[i][0])c=!c;return c}
const objs={};for(const k in P)objs[k]={type:'MultiPolygon',coordinates:P[k]};
let T=ts.presimplify(topology(objs));T=ts.simplify(T,0.012);
const enc=(poly,ox,oy)=>poly.map(r=>{const q=r.map(p=>[Math.round((p[0]-ox)*1e4),Math.round((p[1]-oy)*1e4)]);let s=`m${q[0][0]} ${q[0][1]}l`,l=q[0],a=[];for(let i=1;i<q.length-1;i++){const dx=q[i][0]-l[0],dy=q[i][1]-l[1];if(dx||dy)a.push(dx+(dy<0?'':' ')+dy);l=q[i]}return [q[0],a.join(' ')]});
const pathOf=(polys,ox,oy)=>polys.flatMap(p=>enc(p,ox,oy)).map(([m,a])=>`M${m[0]} ${m[1]}l${a}z`).join('');
const bb=rs=>{let a=[1e9,1e9,-1e9,-1e9];for(const p of rs)for(const [x,y] of p[0]){a[0]=Math.min(a[0],x);a[1]=Math.min(a[1],y);a[2]=Math.max(a[2],x);a[3]=Math.max(a[3],y)}return a.map(v=>+v.toFixed(4))};
const lo=[],hi=[];
for(const k in P){const all=P[k];if(!all.length){console.log('EMPTY',k);continue}
  const A=all.map(p=>Math.abs(ar(p[0]))),tot=A.reduce((a,b)=>a+b),big=all[A.indexOf(Math.max(...A))];const B0=bb(all),Bb=bb([big]);
  const lab=polylabel(big,Math.max(1e-5,(Bb[2]-Bb[0])/200));
  const o=[B0[0],B0[1]];
  let L=tot<2?all:feature(T,T.objects[k]).geometry.coordinates.filter(p=>p[0].length>3&&Math.abs(ar(p[0]))>.004);
  lo.push({k,b:B0,m:Bb,a:+tot.toFixed(5),c:[+lab[0].toFixed(5),+lab[1].toFixed(5),+lab.distance.toFixed(5)],p:pathOf(L,...o)});
  hi.push({k,p:all.map(p=>[bb([p]),pathOf([p],...o)])})}
const lines=B.flatMap(f=>{const g=f.geometry,l=g.type=='LineString'?[g.coordinates]:g.coordinates;return l.map(c=>{const q=c.map(p=>proj(p));return 'M'+q.map(p=>p.map(v=>v.toFixed(3)).join(' ')).join('L')})}).join('');
const hatch=fix(H.map(p=>p)).map(p=>pathOf(prj({type:'Polygon',coordinates:p}),0,0)).join('');
// graticule + sphere
const gp=d3.geoPath(d3.geoEqualEarth().rotate([-11,0]).precision(.02).scale(s).translate([500,-b[0][1]*s])).digits(2);
const extra=[{sphere:gp({type:'Sphere'}),grat:gp(d3.geoGraticule().step([30,30])()),lines,hatch,h:+((b[1][1]-b[0][1])*s).toFixed(2)}];
const w=(f,a)=>{fs.writeFileSync(__dirname+'/../web/'+f,'[\n'+a.map(x=>JSON.stringify(x)).join(',\n')+'\n]');console.log(f,a.length,fs.statSync(__dirname+'/../web/'+f).size)};
w('borders-world.json',lo);w('borders-detail.json',hi);w('lines.json',extra);
