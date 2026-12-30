// Shared validation and display helpers. Missing model values stay unknown.
export const escapeHTML=value=>String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;")
export const numeric=value=>typeof value==='number'&&Number.isFinite(value)
export const display=(value,digits=0)=>numeric(value)?value.toFixed(digits):'—'
export function readFavorites(storage){
 try{const a=JSON.parse(storage.getItem('hemuFavorites')||'[]');return Array.isArray(a)?[...new Set(a.filter(v=>Number.isSafeInteger(v)&&v>0))]:[]}catch{return []}
}
export function writeFavorites(storage,values){
 try{storage.setItem('hemuFavorites',JSON.stringify(values));return true}catch{return false}
}
const ranges={temperature_2m:[-90,60],apparent_temperature:[-110,80],weather_code:[0,99],wind_speed_10m:[0,150],wind_direction_10m:[0,360],wind_gusts_10m:[0,180],snowfall:[0,300],snow_depth:[0,100],visibility:[0,1000000],cloud_cover:[0,100]}
export function normalizeForecast(input){
 if(!Array.isArray(input)||input.length!==3)return null
 const times=input[0]?.hourly?.time
 if(!Array.isArray(times)||!times.length||times.length>240||times.some((t,i)=>typeof t!=='string'||!/^\d{4}-\d\d-\d\dT\d\d:00$/.test(t)||!Number.isFinite(Date.parse(t+'+08:00'))||i>0&&Date.parse(t+'+08:00')-Date.parse(times[i-1]+'+08:00')!==3600000))return null
 if(input.some(z=>!Array.isArray(z?.hourly?.time)||z.hourly.time.length!==times.length||z.hourly.time.some((t,i)=>t!==times[i])))return null
 return input.map(z=>({...z,hourly:{time:[...times],...Object.fromEntries(Object.entries(ranges).map(([key,[min,max]])=>[key,times.map((_,i)=>{const n=z.hourly[key]?.[i];return numeric(n)&&n>=min&&n<=max&&(key!=='weather_code'||[0,1,2,3,45,48,51,53,55,56,57,61,63,65,66,67,71,73,75,77,80,81,82,85,86,95,96,99].includes(n))?n:null})]))}}))
}
export function forecastHour(weather,i,level){
 const v=weather[level].hourly
 const round=(key,m=1)=>numeric(v[key][i])?Math.round(v[key][i]*m):null
 return {time:v.time[i],temp:round('temperature_2m'),feel:round('apparent_temperature'),code:v.weather_code[i],speed:v.wind_speed_10m[i],dir:v.wind_direction_10m[i],gust:v.wind_gusts_10m[i],snow:v.snowfall[i],depth:round('snow_depth',100),vis:v.visibility[i],cloud:v.cloud_cover[i],hour:Number(v.time[i].slice(11,13))}
}

