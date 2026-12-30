import * as T from './assets/three.module.min.js';
import {escapeHTML as safe} from './data.js';
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
export let reducedMotion=motionPreference.matches;
motionPreference.addEventListener('change',e=>{reducedMotion=e.matches;dirty=true});
const $=s=>document.querySelector(s),clamp=(a,l,h)=>Math.max(l,Math.min(a,h)), rad=Math.PI/180;
export const grades={easy:['初级','#04b870'],intermediate:['中级','#0873fb'],advanced:['高级','#f33b44'],expert:['专家','#242637'],lift:['索道','#122e4a'],freeride:['野雪','#a44bd2']};
export const dot=g=>'<i class="dot '+g+'" style="--dot:'+grades[g][1]+'"></i>';
export const layers={wind:true,trees:true,buildings:true,names:true,light:true,snow:true};
export const active=new Set(Object.keys(grades).filter(g=>g!='freeride'));
export let runs=[],selected=null;
grades.tour=['登山滑雪','#008582'];grades.gpx=['本地轨迹','#064af2'];
// Hemu valley, 48 km square. Scene coordinates are shared with the ski map.
const VX=(87.4303716-87.555)*73700,VZ=(48.606-48.5692063)*111200
export let wide=false,peaks=[],gpx=[],slope=false,contour=true,peak=null,pois=[],avalanche=true
let focusedPOI=null
export function setAvalanche(v=!avalanche){avalanche=v;dirty=true}
export function focusPOI(p){focusedPOI=p;clear();go({...loc(p.x-(W>760?650:0),p.z,55,0,p.kind==='village'?4500:2300),y:ground(p.x,p.z).y-(W>760?0:350)})}
let grid,regional,regionalLoading
export const isTour=r=>r.id===1597702405
export const backcountry=r=>isTour(r)||r.grade==='freeride'||/^F[区1]/.test(r.name)
export const inGrid=(x,z)=>Math.max(Math.abs(x-VX),Math.abs(z-VZ))<=23970
const mountainLines=()=>wide?[...runs.filter(backcountry),...gpx]:runs.filter(r=>!isTour(r))
export function setShade(k){if(k==='slope')slope=!slope;else contour=!contour;dirty=true}
function hill(x,z){
 const u=clamp((x-VX)/30+800,0,1599.999),v=clamp((z-VZ)/30+800,0,1599.999)
 const i=Math.floor(v)*1601+Math.floor(u),a=u%1,b=v%1
 return (grid[i]*(1-a)+grid[i+1]*a)*(1-b)+(grid[i+1601]*(1-a)+grid[i+1602]*a)*b
}
function regionMesh(tex){
 const geo=new T.PlaneGeometry(48000,48000,800,800).rotateX(-Math.PI/2)
 let v=geo.attributes.position
 for(let j=0;j<=800;j++)for(let i=0;i<=800;i++)v.setY(j*801+i,(grid[j*3202+2*i]-1700)*scale)
 const grade=new Uint8Array(grid.length)
 for(let i=1601;i<grid.length-1601;i++){
  const tan=Math.hypot(grid[i+1]-grid[i-1],grid[i+1601]-grid[i-1601])/60
  grade[i]=Math.round(Math.atan(tan)/rad*2)
 }
 const slopeTex=new T.DataTexture(grade,1601,1601,T.RedFormat)
 slopeTex.minFilter=slopeTex.magFilter=T.LinearFilter;slopeTex.needsUpdate=true;slopeTex.flipY=true
 const mat=new T.ShaderMaterial({
  uniforms:{relief:{value:tex},angles:{value:slopeTex},showSlope:{value:false},lines:{value:true},hazard:{value:true}},
  vertexShader:`varying vec2 uv0;varying float h;
  void main(){uv0=uv;h=position.y/1.27+1700.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 uv0;varying float h;
  uniform sampler2D relief;uniform sampler2D angles;uniform bool showSlope;uniform bool lines;uniform bool hazard;
  void main(){
   vec3 c=texture2D(relief,uv0).rgb;
   float a=texture2D(angles,uv0).r*127.5;
   if(showSlope&&a>=25.){
    vec3 b=a>=45.?vec3(.46,.11,.56):a>=40.?vec3(.78,.13,.28):a>=35.?vec3(1.,.34,.18):a>=30.?vec3(1.,.60,.12):vec3(1.,.86,.26);
    c=mix(c,b*(.5+.55*c.g),.71);
   }
   if(lines){
    float gap=abs(fract(h/100.+.5)-.5);
    float width=max(.0025,fwidth(h)*.009);
    c=mix(c,vec3(.15,.29,.42),.46*(1.-smoothstep(0.,width,gap))*(1.-smoothstep(.16,.47,width)));
   }
   if(hazard&&a>=30.){
    vec3 h=a>=45.?vec3(.53,.17,.48):a>=35.?vec3(.94,.24,.24):vec3(1.,.57,.17);
    float hatch=step(.64,fract((uv0.x+uv0.y)*640.));
    c=mix(c,h,.25+hatch*.19);
   }
   gl_FragColor=vec4(c,1.);
  }`,side:T.DoubleSide
 })
 regional=new T.Mesh(geo,mat);regional.position.set(VX,0,VZ);regional.visible=wide;scene.add(regional)
}
export async function loadValley(){
 if(!regionalLoading)regionalLoading=(async()=>{
  let name='valley',n='valley.bin'
  const [r,t]=await Promise.all([fetch('./assets/'+n,{signal:AbortSignal.timeout(30000)}),Promise.race([new T.TextureLoader().loadAsync('./assets/'+name+'.jpg'),new Promise((_,reject)=>setTimeout(()=>reject(Error('texture timeout')),30000))])])
  if(!r.ok)throw Error('DEM request')
  grid=new Uint16Array(await r.arrayBuffer())
  if(grid.length!==1601*1601)throw Error('DEM')
  regionMesh(t)
 })().catch(e=>{regionalLoading=null;throw e})
 return regionalLoading
}
export function setValley(value){
 if(value===wide)return
 clear();tween=null;hover=null;wide=value;peak=null;$('#hover').hidden=true
 document.body.classList.toggle('wide-map',wide)
 for(let obj of scene.children)if(obj.isMesh&&obj!==woods)obj.visible=obj===regional?wide:!wide
 view=wide?valleyOverview():overview()
 dirty=true
}
function valleyOverview(){
 let m=innerWidth<760
 return {...loc(VX+(m?900:2700),VZ-1950,m?56:48,8,m?30200:21900),y:290}
}
export function valleyHome(){clear();peak=null;go(valleyOverview())}
export function regionRoutes(){clear();peak=null;go({...loc(-4700,-450,46,18,W<760?17500:11200),y:150})}
export function seePeak(p){
 clear();peak=p
 const a=view.yaw*rad,d=5100,shift=W<760?0:-1350
 go({x:p.x+shift*Math.cos(a),z:p.z-shift*Math.sin(a),y:ground(p.x,p.z).y-(W<760?1150:510),yaw:view.yaw,d,tilt:35})
}
export function readPoint(x,z){
 if(wide?!inGrid(x,z):Math.max(Math.abs(x),Math.abs(z))>8700)return
 const h=wide?hill:alt
 let gx=(h(x+30,z)-h(x-30,z))/60,gz=(h(x,z+30)-h(x,z-30))/60
 return {height:Math.round(h(x,z)),slope:Math.round(Math.atan(Math.hypot(gx,gz))/rad),aspect:Math.round((Math.atan2(-gx,gz)/rad+360)%360)%360}
}
function inspect(x,y){
 const ray=new T.Raycaster()
 ray.setFromCamera(new T.Vector2(2*x/W-1,1-2*y/H),cam)
 const p=(wide?ray.intersectObject(regional,false):ray.intersectObjects(scene.children.filter(o=>o.isMesh&&o.geometry?.type==='PlaneGeometry'&&o!==regional),false))[0]?.point
 if(!p)return
 let info=readPoint(p.x,p.z)
 if(info){traced=ground(p.x,p.z,8);window.dispatchEvent(new CustomEvent('measure',{detail:info}))}
}
export function importTrack(xml){
 const doc=new DOMParser().parseFromString(xml,'application/xml')
 if(doc.querySelector('parsererror'))throw Error('GPX 文件格式错误')
 let sections=Array.from(doc.querySelectorAll('trkseg,rte'))
 if(!sections.length||sections.length>100)throw Error('请选择包含轨迹或路线的 GPX 文件，最多 100 段')
 const metadata=doc.querySelector('metadata')
 const rawName=doc.querySelector('trk > name,rte > name')?.textContent?.trim()||'我的轨迹'
 const trackName=rawName.replace(/[\x00-\x1f]/g,'').slice(0,100)||'我的轨迹'
 const author=metadata?.querySelector('author > name')?.textContent?.trim().slice(0,100)||''
 let source=''
 try{const u=new URL(metadata?.querySelector('link')?.getAttribute('href'));if(u.protocol==='https:'&&!u.username&&!u.password)source=u.href}catch{}
 let count=0,subdivisions=0,parts=[]
 for(let section of sections){
  let pts=[]
  for(let p of section.querySelectorAll('trkpt,rtept')){
   if(++count>50000)throw Error('请先精简轨迹至 5 万点以内')
   const lon=Number(p.getAttribute('lon')),lat=Number(p.getAttribute('lat'))
   if(!p.hasAttribute('lat')||!p.hasAttribute('lon')||!Number.isFinite(lat)||!Number.isFinite(lon)||Math.abs(lat)>90||Math.abs(lon)>180)throw Error('轨迹含无效经纬度，未导入')
   let x=(lon-87.555)*73700,z=(48.606-lat)*111200
   if(!inGrid(x,z))throw Error('轨迹超出禾木 48 km 地形范围，未导入')
   let last=pts.at(-1),d=last?Math.hypot(last[0]-x,last[1]-z):0
   if(last&&d<1)continue
   if(d>2000)throw Error('相邻点间隔超过 2 km，请检查轨迹是否断开')
   subdivisions+=Math.ceil(d/35)
   if(subdivisions>80000)throw Error('轨迹过长，请分段导入')
   pts.push([x,z])
  }
  if(pts.length>1)parts.push(prepare({name:trackName+(sections.length>1?' · 段 '+(parts.length+1):''),author,source,id:'local'+parts.length,local:true,grade:'gpx',pts},0))
 }
 if(!parts.length)throw Error('没有找到有效轨迹点')
 gpx=parts;dirty=true
}
export function removeTracks(){gpx=[];clear()}
function regionalPins(put){
 const sorted=[...peaks].sort((a,b)=>(b===peak)-(a===peak)||Number(!!b.name)-Number(!!a.name)||a.distance-b.distance)

 for(let p of sorted){
  let title=p.name||p.code
  put(ground(p.x,p.z),'hill'+p.code,icon('mount',15)+title+'<small>'+p.ele+' m</small>',p===peak?'peak focus':p.name?'peak':'summit',p.name?148:119,()=>window.dispatchEvent(new CustomEvent('peak',{detail:p})),p===peak)
 }
 for(let r of mountainLines().filter(r=>isTour(r)||r.local||r.name.includes('谷底线')||view.d<6600)){
  if(r.screen?.length)put(r.mid,r.id,dot(r.grade)+safe(r.name),'run',110,()=>choose(r))
 }
}

const map=$('#map'), track=$('#lines').getContext('2d'), flow=$('#motion').getContext('2d');
let windGrid,cols,rows;let traced=null;export function sample(p){traced=p}
let W,H,dpr,dirty=true,renderer,cam,scene,near,far,woods,houses,view,target,tween,frame=0,lastTime=0,fly=null,moveStart,pan,hover,winds=[],flakes=[],shadow,sky;
let forecast={speed:3,dir:45,snow:0,cloud:10,hour:14};
const terrainReady=[];
const R=8900,N=641,scale=1.27;
const vec=(x,y,z)=>new T.Vector3(x,y,z);
export function alt(x,z){
 if(wide&&grid)return hill(x,z)
 const u=clamp((x/R+1)*320,0,639.99),v=clamp((z/R+1)*320,0,639.99),i=Math.floor(u)+Math.floor(v)*N,dx=u%1,dz=v%1;
 return (near[i]*(1-dx)+near[i+1]*dx)*(1-dz)+(near[i+N]*(1-dx)+near[i+N+1]*dx)*dz
}
const ground=(x,z,d=0)=>vec(x,(alt(x,z)-1700)*scale+d,z);
const project=v=>{let p=v.clone().project(cam);return [(1+p.x)*W/2,(1-p.y)*H/2,p.z]};
const loc=(x,z,tilt,yaw,d)=>({x,z,tilt,yaw,d,y:ground(x,z).y});
function overview(){let mobile=W<700;return {...loc(-140,0, mobile?41:25,mobile?35:58,Math.max(6900,5150*H/W)),y:mobile?325:350}}
function buildTerrain(data,size,r,name){
 const geo=new T.PlaneGeometry(2*r,2*r,size-1,size-1);geo.rotateX(-Math.PI/2);
 const attr=geo.attributes.position;
 for(let i=0;i<data.length;i++){
  let x=attr.getX(i),z=attr.getZ(i),y=(Math.min(data[i],4000)-1700)*scale;
  if(name=='far'&&Math.max(Math.abs(x),Math.abs(z))<R+400)y=ground(x,z).y-20;
  attr.setY(i,y)
 }
 let resolveTexture,rejectTexture
 terrainReady.push(new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('texture timeout')),30000);resolveTexture=()=>{clearTimeout(timer);resolve()};rejectTexture=e=>{clearTimeout(timer);reject(e)}}))
 const texture=new T.TextureLoader().load('./assets/'+name+'.jpg',()=>{dirty=true;resolveTexture()},undefined,rejectTexture)
 texture.anisotropy=4;
 const angles=new Uint8Array(data.length),step=2*r/(size-1);
 for(let j=1;j<size-1;j++)for(let i=1;i<size-1;i++){let k=j*size+i;angles[k]=Math.round(Math.atan(Math.hypot(data[k+1]-data[k-1],data[k+size]-data[k-size])/(2*step))/rad*2)}
 const angleTex=new T.DataTexture(angles,size,size,T.RedFormat);angleTex.flipY=true;angleTex.minFilter=angleTex.magFilter=T.LinearFilter;angleTex.needsUpdate=true;
 const mat=new T.ShaderMaterial({uniforms:{surface:{value:texture},angles:{value:angleTex},hazard:{value:avalanche},dusk:shadow,atmos:sky},
 vertexShader:`varying vec2 tex; varying float dist; varying vec3 pos;
 void main(){tex=uv;pos=position; vec4 v=modelViewMatrix*vec4(position,1.);dist=-v.z;gl_Position=projectionMatrix*v;}`,
 fragmentShader:`varying vec2 tex;varying float dist;varying vec3 pos;
 uniform sampler2D surface;uniform sampler2D angles;uniform bool hazard;uniform float dusk;uniform vec3 atmos;
 float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
 void main(){
 vec3 c=texture2D(surface,tex).rgb;
 float grain=hash(floor(pos.xz*1.7))-.5;
 c+=grain*.06;
 float a=texture2D(angles,tex).r*127.5;
 if(hazard&&a>=30.){vec3 h=a>=45.?vec3(.53,.17,.48):a>=35.?vec3(.94,.24,.24):vec3(1.,.57,.17);float hatch=step(.64,fract((pos.x+pos.z)/70.));c=mix(c,h,.25+hatch*.19);}
 c=mix(c,c*vec3(.52,.67,.87)+vec3(.024,.023,.05),dusk);
 float haze=1.-exp(-pow(max(0.,dist-cameraPosition.y*.2-3800.)*.000074,1.6));
 gl_FragColor=vec4(mix(c,atmos,haze),1.);}`,side:T.DoubleSide});
 const mountain=new T.Mesh(geo,mat);scene.add(mountain);
}
function forest(img){
 const c=document.createElement('canvas');c.width=c.height=img.width;
 const ctx=c.getContext('2d');ctx.drawImage(img,0,0);const pixels=ctx.getImageData(0,0,c.width,c.height).data;
 let seed=268,random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const geom=new T.ConeGeometry(1,1,4),mat=new T.MeshBasicMaterial();
 const maxTrees=W<700?18000:40000;woods=new T.InstancedMesh(geom,mat,maxTrees);
 let n=0,m=new T.Matrix4(),color=new T.Color();
 for(let i=0;i<300000&&n<maxTrees;i++){
  let x=(random()-.5)*11900,z=(random()-.5)*10800,u=Math.floor((x/R+1)*768),v=Math.floor((z/R+1)*768);
  if(pixels[4*(v*1536+u)]<155||alt(x,z)>2450)continue;
  let s=random()*14+10,p=ground(x,z,s*.38),b=.28+random()*.43;
  m.makeScale(s*.235,s,s*.235).setPosition(p);woods.setMatrixAt(n,m);
  woods.setColorAt(n++,color.setRGB(.29+b*.25,.39+b*.25,.45+b*.27));
 }
 woods.count=n;woods.instanceMatrix.needsUpdate=true;woods.computeBoundingSphere();scene.add(woods)
}
function buildings(data){
 const mesh=new T.BoxGeometry(),mat=new T.MeshBasicMaterial({color:0xa18c7c});
 const a=new T.InstancedMesh(mesh,mat,data.length),b=new T.InstancedMesh(mesh,new T.MeshBasicMaterial({color:0xf7fcff}),data.length);
 data.forEach((pts,i)=>{
  let [x,z]=pts[0],[x1,z1]=pts[1],mid=pts.slice(1).reduce((v,[x,z])=>[v[0]+x/(pts.length-1),v[1]+z/(pts.length-1)],[0,0]);
  let l=Math.min(85,Math.hypot(x1-x,z1-z)),w=Math.min(50,Math.hypot(x1-pts[2][0],z1-pts[2][1]));
  let m=new T.Matrix4().makeRotationY(-Math.atan2(z1-z,x1-x)),p=ground(...mid,3);
  a.setMatrixAt(i,m.clone().scale(vec(l,12,w)).setPosition(p));p.y+=7;b.setMatrixAt(i,m.scale(vec(l+2,2,w+2)).setPosition(p));
 });
 houses=new T.Group();houses.add(a,b);scene.add(houses)
}
function prepare(r,i){
 r.name=r.name||'未命名线段 · OSM '+r.id;
 let pts=[],dist=[0],len=0;
 for(let j=1;j<r.pts.length;j++){
  let [x,z]=r.pts[j-1],[a,b]=r.pts[j],n=Math.ceil(Math.hypot(a-x,b-z)/35);
  for(let k=0;k<n;k++)pts.push(ground(x+(a-x)*k/n,z+(b-z)*k/n,6))
 }
 pts.push(ground(...r.pts.at(-1),6));
 if(!r.local&&((pts[0].y<pts.at(-1).y)!==!!r.lift))pts.reverse();
 for(let k=1;k<pts.length;k++){
  let a=pts[k],b=pts[k-1];len+=Math.hypot(a.x-b.x,(a.y-b.y)/scale,a.z-b.z);dist.push(len)
 }
 const heights=pts.map(p=>Math.round(alt(p.x,p.z)));
 return {...r,pts,dist,len,heights,drop:Math.max(...heights)-Math.min(...heights),mid:pts[Math.floor(pts.length*.5)]}
}
function resize(){
 W=innerWidth;H=innerHeight;dpr=Math.min(devicePixelRatio,1.75);
 renderer.setPixelRatio(dpr);renderer.setSize(W,H);cam.aspect=W/H;cam.updateProjectionMatrix();
 for(let ctx of [track,flow]){ctx.canvas.width=W*dpr;ctx.canvas.height=H*dpr;ctx.scale(dpr,dpr)}
 if(wide){dirty=true;return}
 if(!view||(!selected&&!fly&&((view.d>6500&&W<700)||(view.d>10200&&W>700))))view=overview();
 dirty=true
}
function render(){
 let {x,y,z,d,tilt,yaw}=view,t=tilt*rad,a=yaw*rad;
 cam.position.set(x+d*Math.sin(a)*Math.cos(t),y+d*Math.sin(t),z+d*Math.cos(a)*Math.cos(t));
 if(wide?inGrid(cam.position.x,cam.position.z):Math.abs(cam.position.x)<R&&Math.abs(cam.position.z)<R)cam.position.y=Math.max(cam.position.y,ground(cam.position.x,cam.position.z).y+115);
 cam.lookAt(x,y,z);cam.updateMatrixWorld();
 for(let o of scene.children)if(o.material?.uniforms?.hazard)o.material.uniforms.hazard.value=avalanche;
 houses.visible=layers.buildings&&!wide;if(woods)woods.visible=layers.trees&&!wide;
 if(regional){regional.material.uniforms.showSlope.value=slope;regional.material.uniforms.lines.value=contour}
 let f=forecast;shadow.value=layers.light?clamp((Math.abs(f.hour-14.5)-3.5)*.16,0,.68)+f.cloud*.001:0;
 sky.value.set(.83-shadow.value*.32,.91-shadow.value*.25,.99-shadow.value*.15);
 map.style.background='linear-gradient(rgb('+(115-95*shadow.value)+' '+(183-110*shadow.value)+' '+(243-90*shadow.value)+'),rgb('+sky.value.toArray().map(x=>x*255).join(' ')+') 30%)';
 renderer.render(scene,cam);drawRoutes();labels();if(!wide&&layers.wind)makeField();
 $('#compass div').style.transform='rotate('+yaw+'deg)';
 $('#tilt').textContent=tilt>85?'3D':'2D';
 let m=d>20000?3000:d>9400?1000:d>4400?500:d>1900?200:100;
 $('#scale').textContent=m>=1000?(m/1000)+' km':m+' m';$('#scale').style.width=(m*H/(d*2*Math.tan(cam.fov*rad/2)))+'px'
}
function visible(p){
 if(view.tilt>65)return true;
 let c=cam.position,dx=c.x-p.x,dy=c.y-p.y,dz=c.z-p.z;
 for(let k=.016;k<.85;k+=.024){
  let h=p.y+k*dy;if(h>2040&&dy>0)break;
  if((alt(p.x+dx*k,p.z+dz*k)-1700)*scale>h+14)return false
 }return true
}
function drawRoutes(){
 track.clearRect(0,0,W,H);
 const paths=[];
 for(let r of mountainLines()){
  r.screen=[];if(!wide&&!active.has(r.grade))continue;
  let path=new Path2D(),prev=false;
  for(let p of r.pts){
   const [x,y,a]=project(p),show=a<1&&a>0&&visible(p);
   if(show){if(prev)path.lineTo(x,y);else path.moveTo(x,y)}
   r.screen.push(show?[x,y]:null);prev=show;
  }paths.push([r,path])
 }
 track.lineCap='round';track.lineJoin='round';
 paths.sort(([a],[b])=>(a===selected?10:a.lift?2:0)-(b===selected?10:b.lift?2:0));
 for(let k of [0,1])for(let [r,p] of paths){
  let sel=r===selected||r===hover,w=isTour(r)||r.local?3.6:clamp(H/view.d*21,1.7,4);
  track.globalAlpha=selected&&!sel?.36:.97;
  track.lineWidth=(sel?5:r.lift?2:w)+(k?0:2.1);
  track.strokeStyle=k?grades[r.grade][1]:'#ffffffdf';
  track.setLineDash(k&&r.lift?[5,5]:k&&r.grade=='freeride'?[3,4]:[]);
  if(sel&&k){track.shadowBlur=9;track.shadowColor='white'}
  track.stroke(p);track.shadowBlur=0
 }
 track.globalAlpha=1;track.setLineDash([])
}
export const places=[
 ['云霄峰',-220,-2649,'peak','mount','2,779 m'],['阿西麦里峰',949,-2961,'peak','mount','2,848 m'],
 ['东区服务中心',214,2110,'site','house'],['西区服务中心',-1150,2480,'site','house'],
['初学区',-1750,1830,'','flag']
];
function labels(){
 const group=$('#annotations'),items=[],taken=[],mob=W<700;
 function put(v,id,text,cls,w,fn,force=false){
  let [x,y,a]=project(v);y-=cls=='run'?0:13;
  if(document.body.classList.contains('map-focus'))return
  if(mob&&!wide&&cls==="peak"&&x<W+10&&x>0){x=clamp(x,76,W-76);w=135}
  if(a>1||a<0||x<w/2||x>W-w/2||y<82||y>H-(mob?100:85)||(!force&&!visible(v)))return
  for(const ui of document.querySelectorAll('#brand,#topRight,#weatherQuick,#locationStatus:not([hidden]),#controls,nav,#drawer:not([hidden]),#probe:not([hidden]),#relief:not([hidden])')){
   const b=ui.getBoundingClientRect(),style=getComputedStyle(ui)
   if(style.visibility!=='hidden'&&b.width&&b.height&&x+w/2>b.left-6&&x-w/2<b.right+6&&y+12>b.top-6&&y-31<b.bottom+6)return
  }
  if(taken.some(([a,b,c])=>Math.abs(a-x)<(w+c)*.5+9&&Math.abs(y-b)<(cls=='run'?37:48)))return;
  taken.push([x,y,w]);items.push({id,text,x,y,cls,fn})
 }
 if(!fly&&layers.names){
  for(let p of [...pois].sort((a,b)=>(b===focusedPOI)-(a===focusedPOI)||(a.kind==='medical'?-1:1))){
   if(!wide&&Math.hypot(p.x,p.z)>8000)continue;
   put(ground(p.x,p.z),'poi'+p.id,(p.kind==='medical'?'<b class="healthMark">＋</b>':icon('house',15))+p.name+(p.approx?'<small>约位</small>':''),p.kind==='medical'?'medical':'site',p.kind==='medical'?178:140,()=>window.dispatchEvent(new CustomEvent('poi',{detail:p})),p===focusedPOI)
  }
 }
 if(wide&&!fly)regionalPins(put);
 else if(layers.names&&!fly){
  places.forEach(([n,x,z,c,i,h],j)=>put(ground(x,z),'p'+j,icon(i,16)+n+(h?'<small>'+h+'</small>':''),c,h?150:112,()=>focusPlace(j),j==0));
  for(let r of runs.filter(r=>r.lift&&r.name.includes('号'))){
   if(active.has('lift'))put(r.mid,r.id,icon('cable',16)+r.name,' ',86,()=>choose(r))
  }
  if(!mob||view.d<4500){
   let count=0;
   for(let name of ['可可托海道','禾木道','白哈巴道','友谊峰道','吉克普林道','泰加林道','青格里道','云霄峰道','神仙湾道','彩虹谷山脊线',...runs.map(r=>r.name)]){
    let r=runs.find(r=>r.name===name&&active.has(r.grade));if(!r||r.lift||items.some(a=>a.id==r.id)||r.len<view.d*.08)continue;
    let n=items.length;put(r.mid,r.id,dot(r.grade)+safe(r.name),'run',r.name.length*12+23,()=>choose(r));
    if(items.length>n&&++count>=(view.d>5400?5:11))break
   }
  }
 }
 for(let el of [...group.children])if(!items.some(i=>i.id==el.key))el.remove();
 for(let q of items){
  let b=[...group.children].find(b=>b.key==q.id);
  if(!b){b=document.createElement('button');b.key=q.id;b.className='pin '+q.cls;b.innerHTML=q.text;b.onclick=q.fn;group.append(b)}
  b.style.left=q.x+'px';b.style.top=q.y+'px'
 }
}
let icon,showRun;
export function go(to,ms=700){if(reducedMotion){view={...to};tween=null;dirty=true;return}tween={from:{...view},to,start:performance.now(),ms};dirty=true}
export function focusPlace(j){let [name,x,z]=places[j];go(loc(x,z,32,view.yaw,2500));window.dispatchEvent(new CustomEvent('place',{detail:name}))}
export function choose(r){
 selected=r;peak=null;if(!wide)active.add(r.grade);showRun(r);
 if(wide){
  let xs=r.pts.map(p=>p.x),zs=r.pts.map(p=>p.z)
  let x=(Math.min(...xs)+Math.max(...xs))/2,z=(Math.min(...zs)+Math.max(...zs))/2
  let span=Math.hypot(Math.max(...xs)-Math.min(...xs),Math.max(...zs)-Math.min(...zs),r.drop)
  let d=clamp(span*(W<760?3.2:1.65)+550,2000,44500)
  go({...loc(x-(W<760?0:d*.19),z,52,0,d),y:r.mid.y-d*(W<760?.23:.07)});return
 }
 let p=r.mid,d=clamp(r.len*(W<700?2.6:1.34)+750,1800,8600),a=view.yaw*rad,shift=W>850?-.17*d*W/H:0;
 go({...loc(p.x+shift*Math.cos(a),p.z-shift*Math.sin(a),40,view.yaw,d),y:p.y-(W<700?d*.225:d*.06)})
}
export function clear(){traced=null;selected=null;dirty=true}
export function home(){go(overview());clear()}
export function redraw(){dirty=true}
let gps=null
export function locationCoverage(latitude,longitude){
 const x=(longitude-87.555)*73700,z=(48.606-latitude)*111200
 return {x,z,regional:inGrid(x,z),resort:Math.max(Math.abs(x),Math.abs(z))<7600}
}
export function setLocation(value){gps=value;dirty=true}
export function centerLocation(){
 if(!gps||!view)return false
 const p=locationCoverage(gps.latitude,gps.longitude)
 if(wide?!p.regional:!p.resort)return false
 go({...loc(p.x,p.z,65,view.yaw,Math.min(3200,Math.max(1100,view.d))),y:ground(p.x,p.z).y},450)
 return true
}
function drawLocation(){
 if(!gps||!cam)return
 const p=locationCoverage(gps.latitude,gps.longitude)
 if(wide?!p.regional:!p.resort)return
 const center=ground(p.x,p.z,12),[x,y,d]=project(center)
 if(d< -1||d>1||!visible(center))return
 const stale=gps.uncertain||gps.accuracy>100||Date.now()-gps.timestamp>60000,color=stale?'#805e24':'#0768f9'
 flow.save();flow.strokeStyle=color;flow.fillStyle=stale?'#dba13a28':'#2379ff24';flow.lineWidth=1.5
 if(stale)flow.setLineDash([5,4])
 // A ground-projected circle uses the browser's horizontal accuracy estimate.
 flow.beginPath()
 const radius=Math.min(gps.accuracy,5000)
 let ringVisible=true
 for(let j=0;j<=64;j++){
  const a=j*Math.PI/32,q=ground(p.x+Math.cos(a)*radius,p.z+Math.sin(a)*radius,8),[u,v,z]=project(q)
  if(!Number.isFinite(u)||!Number.isFinite(v)||z< -1||z>1){ringVisible=false;break}
  if(j)flow.lineTo(u,v);else flow.moveTo(u,v)
 }
 if(ringVisible){flow.closePath();flow.fill();flow.stroke()}flow.setLineDash([])
 flow.beginPath();flow.arc(x,y,9,0,Math.PI*2);flow.fillStyle=color;flow.strokeStyle='white';flow.lineWidth=3;flow.shadowColor='#103b7f80';flow.shadowBlur=8;flow.fill();flow.stroke()
 flow.restore()
}
export function weather(f){forecast=f;dirty=true}
// Estimate slope deflection in a coarse screen grid. This visual layer
// uses the selected model wind, not a local weather station or a CFD solver.
function makeField(){
 cols=Math.ceil(W/42)+1;rows=Math.ceil(H/42)+1
 windGrid=new Float32Array(cols*rows)
 const c=cam.position,p=new T.Vector3(),a=forecast.dir*rad
 for(let i=0;i<windGrid.length;i++){
  p.set(2*(i%cols)*42/W-1,1-2*Math.floor(i/cols)*42/H,.5).unproject(cam).sub(c).normalize()
  if(p.y>-.04)continue
  let d=Math.max(0,(view.y-c.y)/p.y)
  for(let k=0;k<4;k++){
   let u=c.x+p.x*d,v=c.z+p.z*d
   d+=((alt(u,v)-1700)*scale-c.y-p.y*d)/p.y*.6
  }
  let x=c.x+p.x*d,z=c.z+p.z*d
  if(Math.max(Math.abs(x),Math.abs(z))>8700||d<0)continue
  let gx=(alt(x+100,z)-alt(x-100,z))/200,gz=(alt(x,z+100)-alt(x,z-100))/200
  let cross=Math.cos(a)*gx+Math.sin(a)*gz
  windGrid[i]=clamp(-cross*.67,-.53,.53)
 }
}
function deflect(x,y){
 if(!windGrid)return 0
 let u=clamp(x/42,0,cols-1.01),v=clamp(y/42,0,rows-1.01),i=Math.floor(v)*cols+Math.floor(u),dx=u%1,dy=v%1
 return (windGrid[i]*(1-dx)+windGrid[i+1]*dx)*(1-dy)+(windGrid[i+cols]*(1-dx)+windGrid[i+cols+1]*dx)*dy
}
function drawWind(dt){
 flow.clearRect(0,0,W,H);
 const {speed,dir,snow}=forecast;
 if(!wide&&layers.wind&&speed>.02&&!reducedMotion){
  let angle=(dir+view.yaw)*rad,dx=-Math.sin(angle),dy=Math.cos(angle)*Math.sin(view.tilt*rad);
  let mag=Math.hypot(dx,dy);dx/=mag;dy/=mag;
  let n=Math.min(230,Math.floor(W*H/6500));
  while(winds.length<n)winds.push([Math.random()*W,Math.random()*H,Math.random(),Math.random()]);
  flow.lineCap='round';
  for(let p of winds.slice(0,n)){
   let [x,y,t,k]=p,phi=deflect(x,y)+Math.sin(x/138+y/188+frame*.00021)*.18+Math.sin(y/77-x/193)*.11;
   let a=dx*Math.cos(phi)-dy*Math.sin(phi),b=dy*Math.cos(phi)+dx*Math.sin(phi),l=(.68+k*.9)*(32+speed*6);
   p[0]+=a*l*dt*1.38;p[1]+=b*l*dt*1.38;p[2]+=dt*(.21+k*.27);
   if(t>1||x<-80||y<-80||x>W+80||y>H+80){p[0]=Math.random()*(W+60)-30;p[1]=Math.random()*(H+60)-30;p[2]=0;continue}
   let opacity=Math.sin(t*Math.PI)*(.42+k*.16);
   flow.lineWidth=.9+k*.96;
   for(let j=0;j<4;j++){
    flow.strokeStyle='rgba(255,255,255,'+opacity*(1-j*.25)+')';
    let ds=l/4;flow.beginPath();flow.moveTo(x,y);x-=ds*a;y-=ds*b;flow.lineTo(x,y);flow.stroke();
    let bend=(deflect(x,y)-phi)*.4+phi*.09;a-=b*bend;b+=a*bend
   }
  }
 }
 // Animated cabins mark the uphill direction. They do not indicate operating status.
 if(!wide&&!reducedMotion&&active.has('lift')&&view.d<5600){
  flow.save()
  for(let r of runs){
   if(!['gondola','chair_lift'].includes(r.lift)||selected&&selected!==r)continue
   let count=Math.max(2,Math.floor(r.len/240))
   for(let k=0;k<count;k++){
    let p=pathPoint(r,(k/count+frame*.009/r.len)%1)
    let [x,y,d]=project(p)
    if(d>1||x<0||x>W||y<0||y>H||!visible(p))continue
    let w=clamp(26000/view.d,6,17)
    flow.fillStyle='#15375d';flow.strokeStyle='white';flow.lineWidth=1.35
    flow.beginPath();flow.roundRect(x-w/2,y-w*.52,w,w*.85,w*.18);flow.fill();flow.stroke()
    flow.fillStyle='#a5d7ff';flow.fillRect(x-w*.33,y-w*.32,w*.66,w*.25)
   }
  }
  flow.restore()
 }
 if(traced||fly){
  let [x,y]=project(traced||pathPoint(fly.r,fly.t))
  flow.save();flow.beginPath();flow.arc(x,y,7,0,2*Math.PI);flow.lineWidth=3;flow.strokeStyle='white';flow.fillStyle='#1168ff';flow.shadowColor='#174eea';flow.shadowBlur=10;flow.fill();flow.stroke();flow.restore()
 }
 if(!wide&&layers.snow&&snow>0&&!reducedMotion){
  while(flakes.length<650)flakes.push([Math.random()*W,Math.random()*H,Math.random()+.3]);
  flow.fillStyle='#fffe';for(let p of flakes.slice(0,Math.min(650,150+snow*160))){
   p[1]=(p[1]+dt*60*p[2])%H;p[0]=(p[0]+W-dt*Math.sin((dir+view.yaw)*rad)*speed*8)%W;
   flow.beginPath();flow.arc(p[0],p[1],p[2]*1.6,0,7);flow.fill()
  }
 }
}
function pick(x,y){
 let best=null,m=10;
 for(let r of mountainLines()){
  let last;for(let q of r.screen||[]){
   if(q&&last){let [u,v]=last,a=q[0]-u,b=q[1]-v,t=clamp(((x-u)*a+(y-v)*b)/(a*a+b*b||1),0,1),d=Math.hypot(x-u-t*a,y-v-t*b);if(d<m){best=r;m=d}}
   last=q
  }
 }return best
}
function controls(){
 let points=new Map(),moved=false,prevGap=0;
 const tooltip=$('#hover');
 function zoom(factor){if(fly)return;go({...view,d:clamp((tween?.to.d||view.d)*factor,350,wide?49000:17600)},230)}
 $('#plus').onclick=()=>zoom(.72);$('#minus').onclick=()=>zoom(1.39);$('#tilt').onclick=()=>go({...view,tilt:view.tilt>85?30:89.99});
 $('#compass').onclick=()=>go({...view,yaw:Math.round(view.yaw/360)*360});
 map.oncontextmenu=e=>e.preventDefault();
 map.onwheel=e=>{e.preventDefault();zoom(Math.exp(clamp(e.deltaY*.0013,-.45,.45)))};
 map.onpointerdown=e=>{
  if(e.target!==map||fly)return;map.setPointerCapture(e.pointerId);tween=null;
  points.set(e.pointerId,[e.clientX,e.clientY]);moveStart=[e.clientX,e.clientY];pan=e.button!==0||e.shiftKey;prevGap=0;moved=points.size>1;tooltip.hidden=true
 };
 map.onpointermove=e=>{
  let x=e.clientX,y=e.clientY;
  if(!points.has(e.pointerId)){
   if(e.pointerType!='mouse'||fly)return;
   let hit=pick(x,y);if(hover!==hit){hover=hit;drawRoutes()}
   map.style.cursor=hover?'pointer':'grab';tooltip.hidden=!hit;
   if(hit){tooltip.innerHTML=dot(hit.grade)+' '+safe(hit.name)+' · '+(hit.len/1000).toFixed(2)+' km';tooltip.style.left=Math.min(x+15,W-210)+'px';tooltip.style.top=y+14+'px'}
   return
  }
  let [a,b]=points.get(e.pointerId);points.set(e.pointerId,[x,y]);
  let dx=x-a,dy=y-b;
  if(Math.hypot(moveStart[0]-x,moveStart[1]-y)>4)moved=true;
  if(!moved)return;
  if(points.size===2){let [[x1,y1],[x2,y2]]=[...points.values()],gap=Math.hypot(x1-x2,y1-y2);if(prevGap)view.d=clamp(view.d*prevGap/gap,350,wide?49000:17600);prevGap=gap}
  if(pan||points.size>1||view.tilt>85||e.pointerType=='touch'&&view.d<4000){
   let a=view.yaw*rad,f=view.d*.86/H/(points.size==2?2:1);dy/=Math.max(.4,Math.sin(view.tilt*rad));
   view.x=clamp(view.x-f*(dx*Math.cos(a)+dy*Math.sin(a)),wide?VX-22800:-8350,wide?VX+22800:8350);
   view.z=clamp(view.z-f*(dy*Math.cos(a)-dx*Math.sin(a)),wide?VZ-22800:-8100,wide?VZ+22800:8100);view.y=ground(view.x,view.z).y
  }else{view.yaw-=dx*.24;view.tilt=clamp(view.tilt+dy*.16,9,84)}
  dirty=true
 };
 map.onpointerleave=()=>{tooltip.hidden=true;hover=null;dirty=true};
 map.onpointercancel=()=>points.clear();
 map.onpointerup=e=>{
  if(!points.delete(e.pointerId))return;
  if(!moved&&e.button===0){let hit=pick(e.clientX,e.clientY);if(hit)choose(hit);else if(wide||avalanche)inspect(e.clientX,e.clientY);else window.dispatchEvent(new Event('dismiss'))}
 };
 map.onkeydown=e=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','=','-'].includes(e.key))e.preventDefault();if(e.key=='+'||e.key=='=')zoom(.8);if(e.key=='-')zoom(1.25);if(e.key.startsWith('Arrow')){view.yaw+=e.key=='ArrowLeft'?-8:e.key=='ArrowRight'?8:0;view.tilt=clamp(view.tilt+(e.key=='ArrowUp'?4:e.key=='ArrowDown'?-4:0),9,84);dirty=true}}
}
function pathPoint(r,t){
 let s=clamp(t,0,1)*r.len,j=Math.max(1,r.dist.findIndex(d=>d>=s));
 return r.pts[j-1].clone().lerp(r.pts[j],(s-r.dist[j-1])/(r.dist[j]-r.dist[j-1]||1))
}
export function startFlight(){
 if(!selected)return;
 let r=selected;fly={r,t:0,play:true,prev:{...view},duration:clamp(r.len/120,12,45)};
 tween=null;document.body.classList.add('flying');let f=$('#flight');f.hidden=false;
 f.innerHTML='<button class="sq">'+icon('pause')+'</button><b>'+safe(r.name)+'</b><input type="range" min="0" max="1000" value="0" aria-label="飞行进度"><small></small><button class="sq">'+icon('close')+'</button>';
 f.firstChild.onclick=()=>{fly.play=!fly.play;f.firstChild.innerHTML=icon(fly.play?'pause':'play')};
 f.lastChild.onclick=endFlight;f.querySelector('input').oninput=e=>fly.t=e.target.value/1000;
}
export function endFlight(){
 if(!fly)return;document.body.classList.remove('flying');$('#flight').hidden=true;go(fly.prev);fly=null
}
function flyAlong(dt){
 let {r,t}=fly;let p=pathPoint(r,t),a=pathPoint(r,t-200/r.len),b=pathPoint(r,t+160/r.len);
 let yaw=Math.atan2(a.x-b.x,a.z-b.z)/rad;
 if(t>0)yaw=view.yaw+(((yaw-view.yaw)%360+540)%360-180)*Math.min(1,dt*3);
 view={x:p.x,z:p.z,y:p.y+35,yaw,tilt:r.lift?20:34,d:355};
 dirty=true;
 $('#flight input').value=t*1000;$('#flight small').textContent=Math.round(alt(p.x,p.z))+' m';
 if(fly.play)fly.t+=dt/fly.duration;if(fly.t>1)endFlight()
}
function tick(now){
 requestAnimationFrame(tick);
 if(document.hidden){lastTime=now;return}
 if(now-lastTime<1000/32)return;
 let dt=Math.min(.125,(now-lastTime)/1000);lastTime=now;
 if(tween){
  let t=clamp((now-tween.start)/tween.ms,0,1);for(let k in view)view[k]=tween.from[k]+(tween.to[k]-tween.from[k])*t*t*(3-2*t);
  if(t===1)tween=null;dirty=true
 }
 if(fly)flyAlong(dt);
 if(dirty){render();dirty=false}
 frame=now;drawWind(dt);drawLocation()
}
export async function init(ico,onChoose){
 icon=ico;showRun=onChoose;
 renderer=new T.WebGLRenderer({canvas:$('#terrain'),antialias:true,alpha:true,powerPreference:'high-performance'});
 $('#terrain').addEventListener('webglcontextlost',e=>{e.preventDefault();window.dispatchEvent(new Event('renderlost'))})
 $('#terrain').addEventListener('webglcontextrestored',()=>{dirty=true;window.dispatchEvent(new Event('renderrestored'))})
 scene=new T.Scene();cam=new T.PerspectiveCamera(47,1,5,75000);
 shadow={value:0};sky={value:new T.Vector3()};
 const fetchData=async n=>{let res=await fetch('./assets/'+n,{signal:AbortSignal.timeout(30000)});if(!res.ok)throw Error('asset '+n);return n.endsWith('bin')?new Uint16Array(await res.arrayBuffer()):res.json()};
 let data,blocks;[near,far,data,blocks]=await Promise.all(['near.bin','far.bin','routes.json','buildings.json'].map(fetchData));
 if(near.length!==N*N||far.length!==513*513)throw Error('DEM size');
 runs=data.map(r=>isTour(r)?{...r,grade:'tour'}:r).map(prepare)
 pois=(await fetchData('pois.json')).map(p=>({...p,x:(p.lon-87.555)*73700,z:(48.606-p.lat)*111200}))
 peaks=(await fetchData('peaks.json')).map((p,i)=>({...p,code:'P'+String(i+1).padStart(2,'0'),x:VX+p.east,z:VZ+p.south,distance:Math.hypot(p.east,p.south),bearing:Math.round((Math.atan2(p.east,-p.south)/rad+360)%360)%360}))
 resize();buildTerrain(far,513,34000,'far');buildTerrain(near,N,R,'near');buildings(blocks);
 let img=new Image();img.onload=()=>{forest(img);dirty=true};img.src='./assets/trees.png';
 controls();addEventListener('resize',resize);await Promise.all(terrainReady);render();requestAnimationFrame(tick);
}
