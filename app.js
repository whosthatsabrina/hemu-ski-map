import * as M from './mountain.js'
const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s))
const paths={
 down:'M6 9l6 6 6-6',right:'M9 6l6 6-6 6',left:'M15 6l-6 6 6 6',close:'M6 6l12 12M6 18 18 6',
 mount:'M2 19 10 4l4 7 3-4 6 12H2ZM7 10l3 2 3-2',
 route:'M7 6a2.5 2.5 0 1 0-5 0 2.5 2.5 0 1 0 5 0M7 6h10a3 3 0 0 1 0 6H7a3 3 0 0 0 0 6h10m5 0a2.5 2.5 0 1 0-5 0 2.5 2.5 0 1 0 5 0',
 cloud:'M6 19a4.5 4.5 0 0 1-.7-9 7 7 0 0 1 13.6 1A4 4 0 0 1 18 19H6Z',
 chat:'M21 11.5a9 9 0 0 1-12 8.6L3 21l1.4-5A9 9 0 1 1 21 11.5ZM8 12h.2m3.8 0h.2m3.8 0h.2',
 wind:'M2 8h10a3 3 0 1 0-3-3M3 12h16a3 3 0 1 0-3-3M5 16h8a3 3 0 1 1-3 3',
 layers:'M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',
 full:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
 center:'M21 12a9 9 0 1 0-18 0 9 9 0 1 0 18 0M12 1v5m0 12v5M1 12h5m12 0h5M13 12a1 1 0 1 0-2 0 1 1 0 1 0 2 0',
 plus:'M4 12h16M12 4v16',minus:'M4 12h16',play:'M7 4v16l13-8Z',pause:'M6 5h3v14H6ZM15 5h3v14h-3Z',
 info:'M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0M12 11v6m0-10v.5',
 cable:'M1 7l22-5M12 5v4M4 13q0-4 4-4h8q4 0 4 4v5q0 3-3 3H7q-3 0-3-3ZM4 16h16M12 9v7',
 house:'M2 10 12 2l10 8M5 9v12h14V9M10 21v-7h4v7',
 snow:'M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3M3 11l4-2-1-4m12 14-1-4 4-2M3 13l4 2-1 4m12-14-1 4 4 2',
 flag:'M5 22V3q4-2 8 0t7 0v10q-4 2-7 0t-8 0',
 bookmark:'M5 3h14v19l-7-5-7 5Z',pin:'M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 0-6 0 3 3 0 1 0 6 0',
 arrow:'M5 19 19 5M6 5h13v13',plane:'M2 10 22 2 14 22l-3-9Z M11 13 22 2'
}
function icon(k,s=19){return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${['play','pause'].includes(k)?'currentColor':'none'}" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[k]}"/></svg>`}
$$('[data-i]').forEach(i=>i.innerHTML=icon(i.dataset.i,i.dataset.i=='info'?14:20))
const wxNames=c=>c==0?'晴':c<3?'少云':c==3?'阴':c<50?'有雾':c>=95?'雷暴':(c>=71&&c<=77||c>=85)?'降雪':'降雨'
function wx(c,size=31,h=12){
 let night=h<9||h>18,clear=c==0,ice=wxNames(c)=='降雪'
 return `<svg width="${size}" height="${size}" viewBox="0 0 56 54" aria-label="${wxNames(c)}">
 <defs><linearGradient id="cloud" x2=".2" y2="1"><stop stop-color="#f8fcff"/><stop offset="1" stop-color="#a5c9f1"/></linearGradient><linearGradient id="sun" x2=".6" y2="1"><stop stop-color="#ffe75d"/><stop offset="1" stop-color="#ff9f18"/></linearGradient></defs>
 ${c<3?`<g transform="translate(${clear?'28 27':'21 20'}) scale(${clear?1.15:.9})">${night?'<path fill="#8198cf" d="M-3 -17A18 18 0 1 0 17 4 16 16 0 0 1-3-17Z"/>':`<circle r="13" fill="url(#sun)"/>${Array.from({length:8},(_,i)=>'<path d="M0 -17v-3" stroke="#ffb71a" stroke-width="3.1" stroke-linecap="round" transform="rotate('+i*45+')"/>').join('')}`}</g>`:''}
 ${clear?'':`<path d="M15 43a10 10 0 0 1-1-20 14 14 0 0 1 27 0 10 10 0 1 1 2 20Z" fill="url(#cloud)" stroke="#a8cbee" stroke-width=".8" transform="translate(0 ${c>3?-7:0})"/>`}
 ${c>3?[15,28,41].map(x=>ice?`<path d="M${x} 40v11m-5-8 10 5m-10 0 10-5" stroke="#418cec" stroke-width="2"/>`:`<path d="M${x} 40l-4 8" stroke="#458eea" stroke-width="3" stroke-linecap="round"/>`).join(''):''}</svg>`
}
let panel='',idx=14,level=2,weather,live=false,clock,noticeId,community=[],fav=JSON.parse(localStorage.getItem('hemuFavorites')||'[]');
const zones=['山脚','山腰','山顶'],heights=[1440,2115,2767],drawer=$('#drawer'),fmt=n=>String(n).padStart(2,'0');
function toast(s){$('#notice').textContent=s;$('#notice').hidden=false;clearTimeout(noticeId);noticeId=setTimeout(()=>$('#notice').hidden=true,2600)}
const weatherUrl='https://api.open-meteo.com/v1/forecast?latitude=48.5875,48.6063,48.6296&longitude=87.558,87.5527,87.5546&elevation=1440,2115,2767&hourly=temperature_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,wind_gusts_10m,snowfall,snow_depth,visibility,cloud_cover&wind_speed_unit=ms&timezone=Asia%2FShanghai&forecast_days=7';
function beijing(){return new Date(Date.now()+28800000).toISOString().slice(0,13)}
function loadForecast(d,remote=false){
 if(!Array.isArray(d)||d.length!=3||!d[0].hourly?.time?.length)return;
 weather=d;live=remote;let now=d[0].hourly.time.findIndex(s=>s.startsWith(beijing()));
 idx=now>=0?now:14;paintWeather()
}
function hour(i=idx,l=level){
 let v=weather[l].hourly;return {time:v.time[i],temp:Math.round(v.temperature_2m[i]),feel:Math.round(v.apparent_temperature[i]),code:v.weather_code[i],speed:v.wind_speed_10m[i],dir:v.wind_direction_10m[i],gust:v.wind_gusts_10m[i],snow:v.snowfall[i],depth:Math.round(v.snow_depth[i]*100),vis:v.visibility[i],cloud:v.cloud_cover[i],hour:i%24}
}
function windName(d){return ['北','东北','东','东南','南','西南','西','西北'][Math.round(d/45)%8]+'风'}
function dayName(i){
 let s=hour(i*24).time.slice(0,10),today=beijing().slice(0,10)
 return s.slice(5).replace('-','月')+'日 '+(s==today?'今天':'周'+'日一二三四五六'[new Date(s+'T00:00:00Z').getUTCDay()])
}
const stats=data=>'<div class="data">'+data.map(([label,v,unit])=>`<div><small>${label}</small>${v} <em>${unit||''}</em></div>`).join('')+'</div>'
function paintWeather(){
 if(!weather)return;
 let f=hour(),d=Math.floor(idx/24),n=weather[0].hourly.time.length,now=f.time.startsWith(beijing());
 M.weather(f)
 $('#weather').innerHTML=`<div class="between"><select id="zone" aria-label="天气海拔">${zones.map((s,i)=>`<option ${level==i?'selected':''} value="${i}">${s} · ${heights[i].toLocaleString('en-US')} m</option>`).join('')}</select><span class="status ${live?'':'stale'}">${live?(now?'当前预报':'逐时预报'):'预报快照'}</span></div>
 <button class="now flex" data-wind="${windName(f.dir)} ${f.speed.toFixed(1)} m/s" data-panel="forecast">${wx(f.code,58,f.hour)}<span id="temp">${f.temp}°C</span><div><b>${wxNames(f.code)}</b><br><small>体感 ${f.feel}°C</small></div></button>
 ${stats([[windName(f.dir),f.speed.toFixed(1),'m/s'],['阵风',f.gust.toFixed(1),'m/s'],['积雪深度',f.depth,'cm']])}`
 $('#zone').onchange=e=>{level=+e.target.value;paintWeather()}
 let num=innerWidth<650?6:innerWidth<1150?8:10,start=Math.min(n-num,Math.max(0,idx-Math.floor((num-1)/2)))
 $('#timeline').innerHTML=`<div class="between"><div class="flex"><button class="primary" id="play" title="${clock?'暂停':'逐小时播放'}">${icon(clock?'pause':'play',15)}</button>
 <select id="day" aria-label="预报日期">${Array.from({length:Math.floor(n/24)},(_,i)=>`<option value="${i}" ${i===d?'selected':''}>${dayName(i)}</option>`).join('')}</select><span class="time">${f.time.slice(11)}</span></div>
 <div class="flex"><span class="muted">北京时间</span><button class="sq" id="prev" aria-label="前一小时">${icon('left',17)}</button><button class="sq" id="next" aria-label="后一小时">${icon('right',17)}</button></div></div>
 <div class="hours">${Array.from({length:num},(_,j)=>{let i=start+j,h=hour(i);return `<button data-hour="${i}" class="hour ${idx===i?'chosen':''}" title="${h.time.replace('T',' ')} · ${wxNames(h.code)} · ${windName(h.dir)} ${h.speed} m/s"><small>${fmt(h.hour)}:00</small>${wx(h.code,31,h.hour)}${h.temp}°</button>`}).join('')}</div>`
 $('#day').onchange=e=>changeTime(+e.target.value*24+idx%24)
 $('#prev').onclick=()=>changeTime(idx-1);$('#next').onclick=()=>changeTime(idx+1)
 $('#play').onclick=()=>{if(clock){clearInterval(clock);clock=null}else clock=setInterval(()=>{idx=(idx+1)%n;paintWeather()},1800);paintWeather()}
 if(panel=='forecast')forecastPanel()
}
function changeTime(i){clearInterval(clock);clock=null;idx=(i+weather[0].hourly.time.length)%weather[0].hourly.time.length;paintWeather()}
function legend(){
 $('#legend').innerHTML=Object.entries(M.grades).filter(([g])=>!['gpx','tour'].includes(g)&&(g!='freeride'||M.active.has(g))).map(([g,[s]])=>`<button class="${M.active.has(g)?'':'off'}" aria-pressed="${M.active.has(g)}" data-grade="${g}">${M.dot(g)}${s}</button>`).join('')
}
let tab='peaks',requestId=0
const bearingName=a=>['北','东北','东','东南','南','西南','西','西北'][Math.round(a/45)%8]
const caution='<div class="caution">仅供行前看地形。开放、通行与雪崩状况未核实。低坡度也可能位于雪崩路径，请向当地管理方与专业向导核实。</div>'
async function enterRegion(page='peaks',r){
 const id=++requestId
 if(!M.wide){
  show('valley','禾木周边','<p>正在加载 48 × 48 km 地形…</p>')
  try{await M.loadValley()}catch{if(id===requestId)show('valley','加载失败','<button class="wide primary" id="retry">重试</button>');if($('#retry'))$('#retry').onclick=()=>enterRegion(page,r);return}
  if(id!==requestId)return
  M.setValley(true);reliefBar()
 }
 if(r)M.choose(r);else valleyPanel(page)
}
function reliefBar(){
 const bar=$('#relief')
 bar.hidden=!M.wide
 bar.innerHTML=`<div class="flex"><button id="listRegion">${icon('mount',16)}山峰与线路</button><button id="slope" class="${M.slope?'active':''}">坡度</button><button id="contour" class="${M.contour?'active':''}">等高线</button><button id="allHills">${icon('center',16)}全域</button></div>
 ${M.slope?'<div class="angleKey"><span>坡度 ≥</span>'+[25,30,35,40,45].map((x,i)=>'<span><i style="background:'+['#ffda43','#ff991f','#ff562e','#c72147','#751c8f'][i]+'"></i>'+x+'°</span>').join('')+'</div>':''}
 <small>禾木周边 48 × 48 km · ${M.contour?'等高距 100 m · ':''}非导航用途</small>`
 $('#listRegion').onclick=()=>{if(drawer.hidden)valleyPanel(tab,false);else closeRegionPanel()}
 $('#allHills').onclick=()=>{closeRegionPanel();M.valleyHome()}
 for(let k of ['contour','slope'])$('#'+k).onclick=()=>{M.setShade(k);reliefBar()}
}
function closeRegionPanel(){
 drawer.hidden=true;document.body.classList.remove('open');panel='valley';activeNav();M.redraw()
}
function exitRegion(){
 requestId++;$('#probe').hidden=true;$('#relief').hidden=true
 M.setValley(false)
}
function peakRow(p){
 return `<button class="row" data-pk="${p.code}"><i class="summitIcon">${icon('mount')}</i><span>${p.name||p.code+' · 高点'}<small>禾木村${bearingName(p.bearing)} · 直线 ${(p.distance/1000).toFixed(1)} km</small></span><b>${p.name?'':'≈ '}${p.ele} m</b>${icon('right',15)}</button>`
}
function valleyPanel(next='peaks',move=true){
 tab=next;M.clear();$('#probe').hidden=true
 show('valley','禾木周边',`<div class="chips">${[['peaks','山峰 36'],['lines','滑雪线路'],['places','村落与医疗'],['upload','导入 GPX']].map(([k,v])=>`<button class="${tab==k?'active':''}" data-tab="${k}">${v}</button>`).join('')}</div>${caution}<div id="guide"></div>`)
 $$('[data-tab]').forEach(b=>b.onclick=()=>valleyPanel(b.dataset.tab))
 const area=$('#guide')
 if(tab==='peaks'){
  if(move)M.valleyHome()
  area.innerHTML='<p>以禾木村为中心，按直线距离排序。P 编号为地图高点，未核实山名。点空白山坡可读坡度与坡向。</p><div class="between"><b>有名山峰</b><button class="link" id="allMap">展开全图 ↗</button></div>'+M.peaks.filter(p=>p.name).map(peakRow).join('')+'<h3>周边高点</h3>'+M.peaks.filter(p=>!p.name).sort((a,b)=>a.distance-b.distance).map(peakRow).join('')
  $('#allMap').onclick=closeRegionPanel
  $$('[data-pk]').forEach(b=>b.onclick=()=>peakInfo(M.peaks.find(p=>p.code===b.dataset.pk)))
 }else if(tab==='lines'){
  if(move)M.regionRoutes()
  const lines=M.runs.filter(M.backcountry)
  area.innerHTML='<h3>登山滑雪 · OSM 标注 1 段</h3><p>后山回村线为下行方向的回村轨迹，未核实上山路径。以下轨迹没有开放证明。</p>'+lines.filter(M.isTour).map(row).join('')+'<h3>野雪下滑 · 25 段</h3>'+lines.filter(r=>r.grade==='freeride').map(row).join('')+'<h3>其他专家级下滑线</h3>'+lines.filter(r=>r.grade==='expert').map(row).join('')+sourceDirectory()
 }else if(tab==='places'){
  area.innerHTML='<p>新老村分开标记。医疗点优先展示，每个约位附有地址依据与核实状态。</p>'+poiRows(M.pois);bindPOIs()
 }else{
  area.innerHTML=`<h3>查看本地轨迹</h3><p>选择当地向导提供的 GPX。轨迹只在当前浏览器内存中解析，刷新后清除。分段保留，海拔统一按地形估算。</p><label class="fileBtn">选择 GPX 文件<input type="file" accept=".gpx,application/gpx+xml" id="upload"></label><p id="importError" role="status"></p>${M.gpx.map(row).join('')}${M.gpx.length?'<button id="forget" class="wide">移除轨迹</button>':''}`
  $('#upload').onchange=async e=>{
   const file=e.target.files[0];if(!file)return
   try{
    if(file.size>6000000)throw Error('请选择小于 6 MB 的 GPX')
    const s=await file.text()
    if(!M.wide||!e.target.isConnected)return
    M.importTrack(s);M.choose(M.gpx[0])
   }catch(err){$('#importError').textContent=err.message;e.target.value=''}
  }
  if($('#forget'))$('#forget').onclick=()=>{M.removeTracks();valleyPanel('upload')}
 }
}
function peakInfo(p){
 tab='peaks';M.seePeak(p);$('#probe').hidden=true
 show('valley',`<div class="flex"><button id="backList">${icon('left')}</button>${p.name||p.code+' · 周边高点'}</div>`,`
 <div class="flex muted">${icon('mount',18)}${p.name?'OSM 山峰标注':p.node?'OSM 无名峰 · 高程估算':'DEM 局部高点 · 非正式地名'}</div>
 ${stats([['海拔',p.ele,'m'],['距禾木村',(p.distance/1000).toFixed(1),'km'],['相对村中心',bearingName(p.bearing),p.bearing+'°']])}
 <div class="box"><b>地图坐标 · WGS 84</b><p>${p.lat.toFixed(5)}° N &nbsp; ${p.lon.toFixed(5)}° E</p>相对村中心高差约 ${p.ele-1093} m。距离为直线，实际爬升与里程取决于路线。</div>
 <p>点山坡查看坡度、坡向和海拔。坡度根据约 30 米网格估算，局部陡坎可能未体现。</p>${caution}
 ${p.node?'<a target="_blank" rel="noopener" href="https://www.openstreetmap.org/node/'+p.node+'">查看 OSM 标记 ↗</a>':''}
 <button class="wide primary" id="study">收起面板查看地形</button>`)
 $('#study').onclick=closeRegionPanel;$('#backList').onclick=()=>valleyPanel()
}
addEventListener('peak',e=>peakInfo(e.detail))
addEventListener('measure',e=>{
 let a=e.detail;let p=$('#probe')
 if(innerWidth<760&&M.wide)closeRegionPanel()
 p.hidden=false;p.innerHTML=`<b>≈ ${a.height} m</b> · 坡度 ${a.slope}° · ${a.slope<2?'近水平':bearingName(a.aspect)+'坡 '+a.aspect+'°'} ${M.avalanche?'<small> · '+(a.slope>=30?'潜在起滑坡面':'仍可能处于冲出区')+'</small>':''}<button aria-label="清除采样">${icon('close',16)}</button>`
 p.lastChild.onclick=()=>{p.hidden=true;M.sample(null)}
})

function activeNav(){
 $$('nav button').forEach(b=>b.classList.toggle('active',b.dataset.panel==(M.wide||panel=='valley'?'valley':['detail','runs'].includes(panel)?'runs':['social','forecast'].includes(panel)?panel:'map')))
}
function show(name,title,body){
 if(name!='forecast'&&clock){clearInterval(clock);clock=null;$('#play').innerHTML=icon('play',15)}panel=name;activeNav();drawer.hidden=false;drawer.classList.toggle('right',name=='layers')
 document.body.classList.toggle('open',name!='layers'||innerWidth<600)
 drawer.innerHTML=`<div class="head between">${title}<button data-panel="map" aria-label="关闭">${icon('close',18)}</button></div><div class="body">${body}</div>`
}
function dismiss(){
 exitRegion();
 drawer.hidden=true;document.body.classList.remove('open');panel='';M.clear();activeNav();legend()
}
const length=r=>(r.len/1000).toFixed(2)+' km'
const row=r=>`<button class="row" data-run="${r.id}">${M.dot(r.grade)}<span>${r.name}<small>${r.chartRef?'历史图 '+r.chartRef:r.ref?'OSM '+r.ref:r.lift?'索道':'名称/编号待核'} · ${M.grades[r.grade][0]} · ${length(r)} · 落差 ${r.drop} m</small></span>${fav.includes(r.id)?icon('bookmark',15):''}${icon('right',16)}</button>`
function runPanel(){
 show('runs','雪道与索道',`<input class="search" placeholder="搜索雪道名或编号，如 E1、N12" aria-label="搜索雪道"><div class="chips"></div><div id="count" class="muted"></div><div id="results"></div>`)
 let filter='all'
 function update(){
  let q=$('.search').value.trim().toLowerCase(),arr=M.runs.filter(r=>[r.name,r.ref,r.chartRef,r.osmName].some(v=>String(v||'').toLowerCase().includes(q))&&(filter=='all'?!M.backcountry(r):filter=='saved'?fav.includes(r.id):r.grade==filter))
  $('.chips').innerHTML=[['all',['常规索引']],...Object.entries(M.grades).filter(([g])=>g!=='gpx'),['saved',['收藏']]].map(([g,[s]])=>`<button data-g="${g}" class="${g==filter?'active':''}">${s}</button>`).join('')
  $('#count').textContent=(filter=='freeride'?'非巡护区域，有雪崩等风险，请勿据此滑行。':'')+arr.length+' 个地图线段 · 开放情况请以现场为准'
  $('#results').innerHTML=arr.map(row).join('')||'<p>没有匹配的线路</p>'
  $$('[data-g]').forEach(b=>b.onclick=()=>{filter=b.dataset.g;update()})
 }
 $('.search').oninput=update;update()
}
function gain(r,sign){
 let h=r.heights,sum=0,last=h[0],d=0
 for(let i=1;i<h.length;i++)if(r.dist[i]-d>=30||i===h.length-1){sum+=Math.max(0,(h[i]-last)*sign);d=r.dist[i];last=h[i]}
 return sum
}
function detail(r){
 $('#probe').hidden=true
 if(M.wide)tab=r.local?'upload':'lines'
 legend()
 let a=Math.min(...r.heights),b=Math.max(...r.heights),pts=r.heights.map((v,i)=>(r.dist[i]/r.len*320).toFixed(1)+','+(92-84*(v-a)/(b-a||1)).toFixed(1)).join(' ')
 let saved=fav.includes(r.id)
 show('detail',`<div class="flex"><button id="returnRuns" aria-label="返回索引">${icon('left',16)}</button>${r.name}</div>`,`
 <div class="between"><div class="flex">${M.dot(r.grade)} ${M.grades[r.grade][0]}${r.lift?({gondola:' · 吊厢',chair_lift:' · 吊椅',platter:' · 拖牵',magic_carpet:' · 魔毯'})[r.lift]||'':''}</div><button class="chip" id="save" ${r.local?"hidden":""}>${icon('bookmark',16)}${saved?'已收藏':'收藏'}</button></div>
 ${stats([['线段全长',(r.len/1000).toFixed(2),'km'],['垂直落差',r.drop,'m'],['平均坡角',Math.round(Math.asin(Math.min(1,r.drop/r.len))*180/Math.PI),'°']])}
 ${M.wide?caution+stats([['累计爬升',gain(r,1),'m'],['累计下降',gain(r,-1),'m']])+'<small>按约 30 m 采样估算，含高程噪声。</small>':''}
 ${trailSource(r)}
 <h3 class="between">海拔剖面<span class="readout">沿曲线查看高程</span></h3><div class="muted">${b} m</div>
 <svg id="profile" class="chart" viewBox="0 0 320 96"><path d="M0 8h320M0 49h320M0 92h320" stroke="#c4d4e6" stroke-dasharray="4 4"/><polygon fill="${M.grades[r.grade][1]}1F" points="0,96 ${pts} 320,96"/><polyline points="${pts}" stroke="${M.grades[r.grade][1]}" stroke-width="2.5" fill="none"/><circle id="sample" r="4" fill="#145cfa" stroke="white" stroke-width="2" visibility="hidden"/></svg>
 <div class="between muted"><span>${a} m</span><span>${length(r)}</span></div>
 <button class="wide primary" id="fly">${icon('plane')}沿线飞行</button>
 <p>${r.grade=='freeride'?'野雪区存在雪崩和迷路等风险，请勿依据地图进入。':''}高程与长度由地图估算，同名线路可能分段。开放状态请以雪场当天公告为准。</p>
 <a ${r.local?"hidden":""} target="_blank" rel="noopener" href="https://www.openstreetmap.org/way/${r.id}">查看 OpenStreetMap 原始线段 ↗</a>
 ${M.runs.filter(a=>a!==r&&a.name==r.name).map(row).join('')}`)
 $('#returnRuns').onclick=()=>M.wide?valleyPanel(tab):runPanel()
 $('#save').onclick=()=>{fav=saved?fav.filter(i=>i!==r.id):[...fav,r.id];localStorage.setItem('hemuFavorites',JSON.stringify(fav));detail(r)}
 $('#fly').onclick=()=>{M.sample(null);M.startFlight()}
 const profile=$('#profile')
 profile.onpointermove=profile.onpointerdown=e=>{
  let u=(e.clientX-profile.getBoundingClientRect().left)/profile.clientWidth,j=r.dist.findIndex(d=>d>=u*r.len)
  j=j<0?r.dist.length-1:j;let circle=$('#sample')
  circle.setAttribute('cx',320*r.dist[j]/r.len);circle.setAttribute('cy',92-84*(r.heights[j]-a)/(b-a||1));circle.setAttribute('visibility','visible')
  $('.readout').textContent=Math.round(r.dist[j])+' m 处 · 海拔 '+r.heights[j]+' m';M.sample(r.pts[j])
 }
 profile.onpointerleave=()=>{M.sample(null);$('#sample').setAttribute('visibility','hidden');$('.readout').textContent='沿曲线查看高程'}
}
function forecastPanel(){
 let f=hour()
 show('forecast','山地天气',`<div class="between muted">${f.time.replace('T',' ')} · 北京时间<button class="link" id="now">回到当前</button></div>
 <div class="chips">${zones.map((s,i)=>`<button class="${i==level?'active':''}" data-level="${i}">${s} ${heights[i]} m</button>`).join('')}</div>
 <div class="box"><div class="between"><div class="flex">${wx(f.code,51,f.hour)}<strong style="font-size:28px">${f.temp}°</strong> ${wxNames(f.code)}</div><span>体感 ${f.feel}°C</span></div>
 ${stats([[windName(f.dir)+' '+f.dir+'°',f.speed.toFixed(1),'m/s'],['阵风',f.gust.toFixed(1),'m/s'],['能见度',(f.vis/1000).toFixed(1),'km']])}
 ${stats([['每小时降雪',f.snow,'cm'],['积雪深度',f.depth,'cm'],['云量',f.cloud,'%']])}</div>
 <h3>未来七天</h3>${Array.from({length:7},(_,i)=>{let a=weather[level].hourly.temperature_2m.slice(i*24,i*24+24);let w=hour(i*24+14);return `<button class="row" data-hour="${i*24+idx%24}"><span>${dayName(i)}</span>${wx(w.code,25)} ${Math.round(Math.min(...a))}° ~ ${Math.round(Math.max(...a))}° ${icon('right',15)}</button>`}).join('')}
 <p>Open-Meteo ${live?'网格预报':'离线快照，可能已过期'}。时间为北京时间。风线按所选海拔的近地风向与风速绘制，局部弯曲根据山坡模拟。积雪为模型值。</p>`)
 $$('[data-level]').forEach(b=>b.onclick=()=>{level=+b.dataset.level;paintWeather()})
 $('#now').onclick=()=>{let n=weather[0].hourly.time.findIndex(a=>a.startsWith(beijing()));if(n<0)toast('快照中没有当前时刻');else changeTime(n)}
}
function windButton(){
 $('#wind').classList.toggle('active',M.layers.wind);$('#wind').setAttribute('aria-pressed',M.layers.wind);M.redraw()
}
function layerPanel(){
 let opts={wind:'动态风场',snow:'随预报降雪',light:'随时间调整光照',trees:'立体森林',buildings:'建筑',names:'地名与线路标注',free:'野雪线路'}
 show('layers','地图图层',Object.entries(opts).map(([k,t])=>`<button class="row" data-layer="${k}"><span>${t}</span><i class="toggle ${(k=='free'?M.active.has('freeride'):M.layers[k])?'on':''}"></i></button>`).join('')+'<p>野雪线路仅供了解地形，不能用于导航。风场为当前所选海拔的模拟流线。</p><button class="link" data-panel="info">地图操作与数据来源</button>')
 $$('[data-layer]').forEach(b=>b.onclick=()=>{let k=b.dataset.layer;if(k=='free')switchGrade('freeride');else M.layers[k]=!M.layers[k];windButton();layerPanel()})
}
function switchGrade(g){
 if(M.active.has(g))M.active.delete(g);else M.active.add(g);legend();M.redraw()
}
const safe=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function socialPanel(){
  show('social','雪友动态','<p>点击前往公开原帖。内容由各平台提供。</p>'+community.map(p=>'<a class="row sourceLink" target="_blank" rel="noopener noreferrer" href="'+p.url+'"><span>'+safe(p.name)+'</span>'+icon('arrow',15)+'</a>').join(''))
}
function placePanel(){
 show('place','禾木 · 吉克普林',`<p>新疆 · 阿勒泰地区 · 布尔津县</p><button class="row" data-panel="emergency">＋ 急救电话与医疗点</button>${poiRows(M.pois)}<button class="row" id="overview">${icon('mount')} 雪场全景</button>${M.places.map(([s,x,z,c,i,a],j)=>`<button class="row" data-place="${j}">${icon(i)}<span>${s}</span><small>${a||''}</small>${icon('right',15)}</button>`).join('')}<button class="wide link" data-panel="info">地图使用说明与数据来源</button>`)
 bindPOIs();$('#overview').onclick=()=>{dismiss();M.home()};$$('[data-place]').forEach(b=>b.onclick=()=>{dismiss();M.focusPlace(+b.dataset.place)})
}
function infoPanel(){
 show('info','地图说明',`<h3>探索雪场</h3><p>拖动旋转和调节俯仰，右键或 Shift 拖动平移，滚轮缩放。触屏双指平移与缩放。点击线路查看剖面与飞行，点击图例筛选难度。指南针朝北，定位按钮恢复全景。</p><h3>数据与限制</h3>
 <p>雪道、索道、道路及建筑轮廓来自 <a href="https://www.openstreetmap.org/copyright" target="_blank">© OpenStreetMap 贡献者（ODbL）</a>，2026-12-30 提取。建筑体量和服务区位置为近似值。雪道按地图线段计数，难度依照原始标记。没有实时开闭数据，请以现场为准。</p>
 <p>高程源自 <a target="_blank" href="https://registry.opendata.aws/copernicus-dem/">Copernicus DEM GLO-30</a>，包含经处理的 Copernicus 数据。三维高度放大 1.27 倍。植被参考 © ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021)，<a target="_blank" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>。雪面与树木为渲染效果。</p>
 <p><a target="_blank" href="https://open-meteo.com/">Open-Meteo</a> 提供天气预报（CC BY 4.0）。风线朝下风方向移动。地图中移动的吊厢是方向动画，不代表索道正在运营。局地气流和光照为视觉模拟，无法用于判断安全性。</p>
 <p>雪道名称同时显示OSM编号与2022–2023历史导览图编号，存在差异时单独标记。没有取得当前雪季完整官方名录。</p><p>雪崩图层仅按30m高程的坡度筛查潜在起滑坡面。当前危险等级、雪层稳定性、完整冲出区均未知。医疗点多为约位，电话资料未实际拨测。</p>
 <p>雪友动态只保留公开原帖链接，非雪场公告。本站为独立地形浏览工具，不能用于滑行导航。</p>`)
}
document.addEventListener('click',e=>{
 let b=e.target.closest('button');if(!b)return;let {panel:k,run,grade,hour:h}=b.dataset;
 if(k){M.sample(null);M.endFlight()
  if(k==='emergency'){M.clear();emergencyPanel();return}
  if(k==='hazard'){M.clear();hazardPanel();return}
  if(k==='valley'){if(M.wide)valleyPanel(tab,false);else enterRegion();return}
  if(M.wide&&k==='map'&&b.closest('#drawer')){closeRegionPanel();return}
  exitRegion()
  if(panel==k||k=='map')dismiss();else{M.clear();({runs:runPanel,forecast:forecastPanel,social:socialPanel,place:placePanel,layers:layerPanel,info:infoPanel})[k]()}}
 if(run){
  let r=[...M.runs,...M.gpx].find(r=>r.id==run)
  if(!M.wide&&M.backcountry(r))enterRegion('lines',r);else M.choose(r)
 }
 if(grade)switchGrade(grade);if(h!=null)changeTime(+h)
})
$('#wind').onclick=()=>{M.layers.wind=!M.layers.wind;windButton();if(panel=='layers')layerPanel()}
$('#home').onclick=()=>{if(M.wide){closeRegionPanel();M.valleyHome()}else{dismiss();M.home()}}
$('#full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{toast('当前窗口不支持全屏')}}
addEventListener('dismiss',dismiss);addEventListener('keydown',e=>{if(e.key=='Escape'){if(!$('#flight').hidden)M.endFlight();else if(M.wide&&!drawer.hidden)closeRegionPanel();else dismiss()}})
addEventListener('place',e=>toast(e.detail))
addEventListener('resize',()=>paintWeather())
const trailMap='https://66ski.com/img/trailmap/hemu.jpg'
function trailSource(r){
 if(r.local)return ''
 let status={historical:'名称见 2022–2023 导览图',osm:'仅 OSM 名称，现场待核',unnamed:'名称尚未核实',review:'名称拼写待核'}[r.nameStatus]||'OSM 索道标注'
 return '<div class="box trailSource"><b>'+status+'</b><p>OSM 编号 '+(r.ref||'未标注')+(r.chartRef?' · 历史图编号 '+r.chartRef:'')+'</p>'+(r.conflict?'<p class="warningText">来源存在差异。原始记录 '+r.osmName+' / '+r.ref+'，历史图对应 '+r.name+' / '+r.chartRef+'。保留差异供现场核对。</p>':'')+(r.note?'<p class="warningText">'+safe(r.note)+'</p>':'')+(r.grooming==='backcountry'?'<p class="warningText">OSM 标记为非压雪 / backcountry，需另行核实是否属于受管理区域。</p>':'')+'<small>提取日期 2026-12-30。历史图仅用于名称比对，当前雪季、走向和开放状态均待现场核实。</small><p><a target="_blank" rel="noopener" href="'+trailMap+'">查看历史导览原图 ↗</a></p></div>'
}
function hazardPanel(){
 show('hazard','雪崩地形筛查',`<div class="caution"><b>无着色区域也可能遭受雪崩。</b><br>此图没有覆盖完整的雪崩路径、堆积区或冲出区，不能用于选择安全线路。</div>
 <button id="toggleHazard" class="wide primary">${M.avalanche?'关闭':'开启'} Three.js 地形着色</button>
 <h3>潜在起滑坡面</h3><p>根据 Copernicus GLO-30 高程相邻采样估算坡度，并由 Three.js shader 贴合三维地形绘制。橙色为30–35°，红色为35–45°，紫色为45°以上。颜色仅对应坡度，不表示风险等级。</p>
 <p>板状雪崩常从30°以上坡面启动，并能冲入更缓的地形。网格约30m，局部陡坎、小沟和地形陷阱可能遗漏。未计算降雪、弱层、风积雪、气温或人为触发。</p>
 <a class="sourceLink row" target="_blank" rel="noopener" href="https://m.thepaper.cn/newsDetail_forward_30382131">富蕴旅游·2025-03-11野雪与雪崩防范提示 ↗</a><h3>历史图上的雪崩风险区</h3><p>2022–2023导览图在多处标示“雪崩风险区”。这张透视图缺少可用于准确配准的坐标，目前提供原图核对，尚未将其边界转绘为精确地理围栏。当前管控以雪场公告及现场封闭标识为准。</p>
 <a class="sourceLink row" target="_blank" rel="noopener" href="${trailMap}">2022–2023导览原图 ↗</a>
 <a class="sourceLink row" target="_blank" rel="noopener" href="https://avalanche.org/avalanche-encyclopedia/terrain/slope-angle/">Avalanche.org · Slope Angle ↗</a>
 <a class="sourceLink row" target="_blank" rel="noopener" href="https://www.slf.ch/en/avalanches/avalanche-science-and-prevention/avalanche-types/">SLF · Avalanche types ↗</a><p>查阅日期2026-12-30。出发前向雪场及具备资质的当地向导确认，并接受雪崩教育。本站不提供实时雪崩预报。</p>`)
 $('#toggleHazard').onclick=()=>{M.setAvalanche();hazardButton();hazardPanel()}
}
function hazardButton(){
 $('#hazard').setAttribute('aria-pressed',M.avalanche)
 $('#hazard').classList.toggle('active',M.avalanche)
 $('#hazardKey').hidden=!M.avalanche
 M.redraw()
}
$('#hazard').onclick=()=>{M.setAvalanche();hazardButton()}
function poiRows(list){
 return list.map(p=>'<button class="row" data-poi="'+p.id+'">'+(p.kind==='medical'?'<b class="healthMark">＋</b>':icon('house'))+'<span>'+p.name+'<small>约位 · 点击查看来源与限制</small></span>'+icon('right',15)+'</button>').join('')
}
function bindPOIs(){
 $$('[data-poi]').forEach(b=>b.onclick=()=>openPOI(M.pois.find(p=>p.id===b.dataset.poi)))
}
async function openPOI(p){
 if(!p)return
 if(!M.wide){await enterRegion('places');if(!M.wide)return}
 show('poi',p.name,`<div class="caution">${p.note}</div><p>坐标 WGS 84<br>${p.lat.toFixed(5)}° N &nbsp; ${p.lon.toFixed(5)}° E</p>
 ${p.kind==='medical'?'<a class="call emergencyCall" href="tel:120">拨打120医疗急救</a>'+ (p.id.startsWith('aid-')?'<a class="call" href="tel:4000045800">雪场救援联络 400-004-5800</a>':'') + '<p>机构医务室直拨电话尚未核实。120可协助确认医疗接诊与转运安排。</p><button class="wide" data-panel="emergency">其他急救联络与报位</button>':''}
 ${p.sources.map(([n,u])=>'<a class="row sourceLink" target="_blank" rel="noopener" href="'+u+'">'+n+' ↗</a>').join('')}<p>核对日期2026-12-30。约位仅用于浏览，入口、开放和接诊能力请先确认。</p><button id="poiMap" class="wide primary">收起面板查看位置</button>`)
 M.focusPOI(p)
 $('#poiMap').onclick=closeRegionPanel
}
addEventListener('poi',e=>openPOI(e.detail))
function emergencyPanel(){
 show('emergency','急救与求助',`<a class="call emergencyCall" href="tel:120"><span>医疗急救</span><strong>120</strong><small>点击拨号 · 请说明禾木 / 吉克普林及具体位置</small></a>
 <a class="call" href="tel:110"><span>报警求助</span><strong>110</strong></a>
 <div class="box"><b>吉克普林雪场救援联络</b><a class="call emergencyCall" href="tel:4000045800"><strong>400-004-5800</strong></a><p>富蕴县文旅局官方澎湃号于2025-03-11公布的吉克普林救援电话。2026-12-30查阅，未实际拨测，当前接通与值守情况请确认。未接通时拨120并联系现场巡逻人员。</p><a target="_blank" rel="noopener" href="https://m.thepaper.cn/newsDetail_forward_30382131">富蕴旅游·救援电话出处 ↗</a></div>
 <div class="box"><b>其他雪场咨询联络 · 用途待确认</b><a class="call" href="tel:09066515555"><strong>0906-6515555</strong></a><p>第三方雪场介绍页所列号码，当前有效性与具体用途待确认。</p><a target="_blank" rel="noopener" href="https://www.xuenarui.com/resorts/63">第三方号码出处 ↗</a></div>
 <button id="locateEmergency" class="wide primary">获取我的坐标用于报位</button><p id="myLocation" role="status">定位只在本机读取，不上传。山区可能无网络或定位不准。</p>
 <h3>医疗设施与服务大厅</h3>${poiRows(M.pois.filter(p=>p.kind==='medical'))}
 <div class="caution">卫生院入口、雪场医务室房间及直拨号码仍待核实。标记为约位。不要依靠此地图决定转运或自救路线。</div>
 <h3>电话报位时</h3><p>说清雪道名及编号、最近索道站或救援定位牌、人数及伤情、可回拨号码。优先向巡逻人员提供现场定位牌信息。</p><small>资料核对日期2026-12-30，电话尚未实际拨测。</small>`)
 bindPOIs()
 $('#locateEmergency').onclick=()=>{
  const output=$('#myLocation')
  if(!navigator.geolocation){output.textContent='此浏览器不支持定位。请提供现场定位牌或手机系统地图中的位置。';return}
  output.textContent='正在定位…'
  navigator.geolocation.getCurrentPosition(p=>{
   if(!output.isConnected)return
   const {latitude:a,longitude:o,accuracy}=p.coords
   output.innerHTML='手机报告坐标<br><b>'+a.toFixed(6)+'° N, '+o.toFixed(6)+'° E</b><br>系统估计精度 ±'+Math.round(accuracy)+' m。请同时描述现场标志。'
  },()=>{if(output.isConnected)output.textContent='无法获取定位。请使用手机系统地图、现场定位牌或向工作人员报位。'},{enableHighAccuracy:true,timeout:15000,maximumAge:0})
 }
}
function sourceDirectory(){
 return '<h3>第三方线路溯源</h3><p>以下为平台检索入口。当前未取得可公开验证的具体轨迹，登录或访问限制期间不复制线路，不将平台入口计为已验证滑雪路线。</p>'+[
 ['两步路 · 禾木线路检索','https://www.2bulu.com/track/track_search.htm?keyword=%E7%A6%BE%E6%9C%A8'],
 ['六只脚 · 禾木线路检索','https://www.foooooot.com/search/?c=trip&keyword=%E7%A6%BE%E6%9C%A8'],
 ['Wikiloc · Xinjiang ski touring','https://www.wikiloc.com/trails/ski-touring/china/xinjiang']
 ].map(([n,u])=>'<a class="row sourceLink" href="'+u+'" target="_blank" rel="noopener">'+n+' ↗</a>').join('')+'<p>可在“导入GPX”中查看经许可获得的轨迹，原文件保留其平台与作者来源。历史轨迹不能证明当日开放或安全。</p>'
}


hazardButton()
try{
 const read=async name=>(await fetch('./assets/'+name+'.json')).json()
 let [_,data,posts]=await Promise.all([M.init(icon,detail),read('weather'),read('community')])
 community=posts;legend();loadForecast(data);$('#loading').hidden=true;if(location.hash==='#tour')enterRegion('lines')
 async function refresh(){try{let r=await fetch(weatherUrl,{signal:AbortSignal.timeout(12000)});if(r.ok){let d=await r.json();let old=hour().time;if(weather&&idx!==weather[0].hourly.time.findIndex(s=>s.startsWith(beijing()))){let i=d[0].hourly.time.indexOf(old);if(i>=0){weather=d;idx=i;live=true;paintWeather();return}}loadForecast(d,true)}}catch{}}
 refresh();setInterval(refresh,1800000)
}catch(e){console.error(e);$('#loading').textContent='地图加载失败，请使用支持 WebGL 2 的浏览器，并从本地服务打开。'}
