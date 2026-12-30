import {english,localize} from './i18n.js'

// Device coordinates stay in memory. No position is stored or sent to our server.
export function initLocation(M,{show,toast,isReady,prepareRegion}){
 const button=document.querySelector('#locateMe'),status=document.querySelector('#locationStatus')
 const pick=(zh,en)=>english()?en:zh
 let watch=null,fix=null,following=false,error='',generation=0,waiting=false
 const accuracy=()=>Math.ceil(fix.accuracy)
 const stale=()=>fix&&Date.now()-fix.timestamp>60000
 const detailsOpen=()=>document.querySelector('#locationDetails')&&!document.querySelector('#drawer').hidden
 const coordinateText=()=>fix.latitude.toFixed(6)+'°, '+fix.longitude.toFixed(6)+'° (WGS 84)'
 const estimateText=()=>pick('系统估计精度 ±','Estimated accuracy ±')+accuracy()+' m · '+pick('更新于 ','Updated ')+new Date(fix.timestamp).toLocaleTimeString(english()?'en-GB':'zh-CN')+(stale()?pick(' · 旧位置，请重新获取',' · Old fix. Refresh location.'):'')
 const coverageText=()=>M.locationCoverage(fix.latitude,fix.longitude).regional?pick('位于当前地形覆盖范围内。','Inside terrain coverage.'):pick('位于当前地形覆盖范围外，地图不显示当前位置。','Outside terrain coverage. Your position cannot be shown on this terrain.')
 const externalURL=()=> 'https://www.openstreetmap.org/?mlat='+fix.latitude+'&mlon='+fix.longitude+'#map=16/'+fix.latitude+'/'+fix.longitude
 function refreshDetails(){
  if(!detailsOpen())return
  const area=document.querySelector('#locationDetails'),coordinates=area.querySelector('.gpsCoordinates')
  if(fix&&!coordinates){details();return}
  const alert=area.querySelector('#gpsError');alert.hidden=!error;alert.textContent=error
  if(fix){coordinates.textContent=coordinateText();area.querySelector('#gpsEstimate').textContent=estimateText();area.querySelector('#gpsCoverage').textContent=coverageText();area.querySelector('.gpsExternal').href=externalURL()}
  area.querySelector('#gpsRecenter').textContent=watch!==null?pick('回到我的位置并跟随','Recenter & follow'):pick('开启手机定位','Enable phone location')
 }
 function paint(){
  button.setAttribute('aria-pressed',watch!==null&&following?'true':'false')
  button.classList.toggle('tracking',watch!==null)
  button.title=pick('在地图上定位我','Show my location')
  status.hidden=watch===null&&!fix&&!error
  status.classList.toggle('uncertain',!!error||stale()||!!fix&&fix.accuracy>100)
  status.textContent=error?pick('定位不可用 · 查看','Location unavailable · Details'):waiting?pick('正在定位…','Finding location…'):fix?
   (stale()?pick('旧位置','Old fix'):pick('我的位置','My location'))+' · ±'+accuracy()+' m'+(!M.locationCoverage(fix.latitude,fix.longitude).regional?pick(' · 地图范围外',' · Outside map'):''):
   pick('定位已停止','Location stopped')
 }
 function stop(){
  generation++;if(watch!==null)navigator.geolocation?.clearWatch(watch)
  watch=null;fix=null;following=false;waiting=false;error='';M.setLocation(null);paint()
 }
 async function center(){
  if(!fix)return
  const id=generation,p=M.locationCoverage(fix.latitude,fix.longitude)
  if(!p.regional){following=false;paint();toast(pick('当前位置在地形覆盖范围外，请使用手机系统地图','You are outside terrain coverage. Use your phone map.'));return}
  if(!p.resort&&!M.wide){
   try{const activate=await prepareRegion();if(id!==generation||!following)return;activate()}catch{if(id===generation)toast(pick('周边地形加载失败，坐标仍可查看','Regional terrain failed to load. Coordinates remain available.'));return}
  }
  if(id!==generation||!following)return
  M.centerLocation();paint()
 }
 function start(){
  if(!isReady()){toast(pick('请等待地图加载完成','Please wait for the map to load'));return}
  if(!window.isSecureContext){error=pick('定位需要 HTTPS。请打开公开网站。','Location requires HTTPS. Open the public website.');paint();details();return}
  if(!navigator.geolocation){error=pick('此浏览器不支持定位。请使用手机系统地图。','Location is unavailable in this browser. Use your phone map.');paint();details();return}
  if(watch!==null){if(error){stop();start();return}following=true;if(fix)center();return}
  const id=++generation;waiting=true;following=true;error='';paint()
  try{watch=navigator.geolocation.watchPosition(p=>{
   if(id!==generation)return
   const c=p.coords
   if(!Number.isFinite(c.latitude)||Math.abs(c.latitude)>90||!Number.isFinite(c.longitude)||Math.abs(c.longitude)>180||!Number.isFinite(c.accuracy)||c.accuracy<0)return
   fix={latitude:c.latitude,longitude:c.longitude,accuracy:c.accuracy,timestamp:Number.isFinite(p.timestamp)?p.timestamp:Date.now()}
   waiting=false;error='';M.setLocation(fix);paint()
   if(following&&!stale())center()
   refreshDetails()
  },e=>{
   if(id!==generation)return
   waiting=false
   error=e.code===1?pick('定位权限被拒绝。请在浏览器或手机设置中允许此网站访问位置，然后重试。','Location permission denied. Allow location for this site in your browser or phone settings, then retry.'):
    e.code===3?pick('定位超时。请到开阔处重试，旧位置不能代表当前位置。','Location timed out. Retry in an open area. An old fix is not your current position.'):
    pick('暂时无法获取定位。请检查手机定位服务。','Location unavailable. Check your phone location services.')
   if(fix)M.setLocation({...fix,uncertain:true})
   if(e.code===1){if(watch!==null)navigator.geolocation.clearWatch(watch);watch=null;generation++;following=false}
   paint();toast(error);refreshDetails()
  },{enableHighAccuracy:true,maximumAge:0,timeout:20000})}catch{
   error=pick('定位启动失败。请检查浏览器权限后重试。','Location could not start. Check browser permissions and retry.');waiting=false;watch=null;paint();details()
  }
  paint()
 }
 function details(){
  show('location',pick('我的手机定位','My phone location'),'<div id="locationDetails"></div>')
  const area=document.querySelector('#locationDetails')
  const alert=document.createElement('p');alert.id='gpsError';alert.className='caution';alert.textContent=error;alert.hidden=!error;area.append(alert)
  if(fix){
   const coords=document.createElement('p');coords.className='gpsCoordinates';coords.textContent=coordinateText();area.append(coords)
   const note=document.createElement('p');note.id='gpsEstimate';note.textContent=estimateText();area.append(note)
   const coverage=document.createElement('p');coverage.id='gpsCoverage';coverage.textContent=coverageText();area.append(coverage)
   const actions=document.createElement('div');actions.className='gpsActions';area.append(actions)
   const copy=document.createElement('button');copy.className='wide';copy.textContent=pick('复制坐标与精度','Copy coordinates & accuracy');copy.onclick=async()=>{
    try{await navigator.clipboard.writeText('WGS 84 '+fix.latitude.toFixed(6)+', '+fix.longitude.toFixed(6)+' ±'+accuracy()+' m; '+new Date(fix.timestamp).toISOString());toast(pick('已复制坐标与精度','Coordinates and accuracy copied'))}catch{toast(pick('复制失败，请手动选择坐标','Copy failed. Select the coordinates manually.'))}
   };actions.append(copy)
   const link=document.createElement('a');link.className='wide gpsExternal';link.target='_blank';link.rel='noopener noreferrer';link.href=externalURL();link.textContent=pick('在 OpenStreetMap 查看此坐标 ↗','View coordinates on OpenStreetMap ↗');actions.append(link)
  }
  const startButton=document.createElement('button');startButton.id='gpsRecenter';startButton.className='wide primary';startButton.textContent=watch!==null?pick('回到我的位置并跟随','Recenter & follow'):pick('开启手机定位','Enable phone location');startButton.onclick=()=>{start();if(watch!==null&&fix){document.querySelector('#drawer').hidden=true;document.body.classList.remove('open');M.redraw()}};area.append(startButton)
  if(watch!==null){const b=document.createElement('button');b.className='wide';b.textContent=pick('停止定位并清除位置','Stop & clear location');b.onclick=()=>{stop();details()};area.append(b)}
  const note=document.createElement('p');note.className='muted';note.textContent=pick('定位仅在本机内存中使用，不上传、不保存。点击外部地图链接会将该坐标交给地图服务。精度圈最多绘制 5 km，完整精度以上方数值为准。手机锁屏或切到后台可能暂停更新。本网站不提供离线导航或安全线路判断，请携带离线地图并核对现场路标。','Location stays in device memory and is neither uploaded nor saved. Opening the external map shares these coordinates with that service. The accuracy ring is capped at 5 km. The numeric estimate above remains complete. Updates may pause when your phone locks or the browser is in the background. This site does not provide offline navigation or safe-route guidance. Carry an offline map and check signs on the ground.');area.append(note)
  localize(area)
 }
 button.onclick=start;status.onclick=details
 const manual=()=>{if(following){following=false;paint()}}
 const map=document.querySelector('#map')
 for(const event of ['pointerdown','wheel','keydown'])map.addEventListener(event,manual,{passive:true})
 document.addEventListener('click',e=>{if(e.target.closest('button')&&!e.target.closest('#locateMe,#locationStatus,#locationDetails,#language'))manual()})
 addEventListener('languagechange',()=>{paint();if(detailsOpen())details()})
 addEventListener('pagehide',stop)
 addEventListener('visibilitychange',()=>{paint();if(!document.hidden&&detailsOpen())details()})
 setInterval(()=>{paint();refreshDetails()},5000)
 paint()
}
