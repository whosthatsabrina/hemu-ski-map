// Source strings remain Chinese. Translation changes presentation only, never IDs or coordinates.
const dictionary = Object.fromEntries(`
跳到三维地图|Skip to 3D map
正在展开禾木雪山…|Opening Hemu's mountains…
首次加载需下载地形资源|Downloading terrain for the first visit
加载异常时点此重试|Reload if loading stalls
禾木 · 吉克普林|Hemu · Jikepulin
雪场地图|Resort
登山滑雪|Ski touring
雪道索引|Trails
天气预报|Weather
雪友动态|Community
净览|Focus
急救|Help
风场|Wind
图层|Layers
天气|Weather
资料核验 ↗|Data review ↗
初级|Easy
中级|Intermediate
高级|Advanced
专家|Expert
索道|Lift
野雪|Off-piste
收藏|Saved
⚠ 坡度着色 · 非风险预报|⚠ Slope shading · No danger forecast
潜在起滑坡面 ≥30°|Potential release slopes ≥30°
未覆盖冲出区 · 无着色也可能有风险|Runout zones missing. Unshaded terrain can be hazardous.
方法与局限 ↗|Method & limits ↗
禾木河谷|Hemu Valley
村落与雪场 ↗|Villages & resort ↗
禾木老村|Hemu Old Village
禾木新村|Hemu New Village
新村|New Village
吉克普林|Jikepulin
云霄峰|Yunxiao Peak
阿西麦里峰|Aximaili Peak
初学区|Learning area
西区大厅·医务室约位|West base · First aid (approx.)
东区大厅·急救联络点|East base · Rescue (approx.)
禾木乡卫生院|Hemu Township Clinic
美丽峰村|Meilifeng Village
东区服务中心|East base services
西区服务中心|West base services
约位|Approximate location
位置概览 · 非导航底图|Overview for orientation only
三维渲染已暂停，急救电话仍可使用。|3D rendering paused. Help contacts remain accessible.
重新加载|Reload
山脚|Base
山腰|Mid-mountain
山顶|Summit
预报快照|Forecast snapshot
晴|Clear
少云|Partly cloudy
阴|Overcast
有雾|Fog
雷暴|Thunderstorm
降雪|Snow
降雨|Rain
阵风|Gusts
积雪深度|Snow depth
北京时间|Beijing time (UTC+8)
风向未知|Wind direction unavailable
数据缺失|No data
天气数据缺失|Weather data unavailable
吉克普林交互式三维地形，拖动旋转，右键平移，滚轮缩放|Interactive Jikepulin terrain. Drag to rotate, right-drag to pan, scroll to zoom.
地图标记|Map markers
主要功能|Main navigation
打开山地天气|Open mountain weather
隐藏界面，专心看地图|Hide controls for a clear map
急救电话与医疗点|Emergency contacts & medical facilities
图层设置|Layer settings
全屏|Fullscreen
查看雪崩地形说明|View avalanche terrain limitations
关闭坡度说明|Close slope legend
禾木河谷位置概览|Hemu Valley overview
禾木村落与吉克普林位置概览，北朝上|Hemu villages and Jikepulin overview. North is up.
打开图层与显示设置|Open layers and display settings
正北朝上|Point north
切换俯视图|Toggle top-down view
恢复全景|Reset view
放大|Zoom in
缩小|Zoom out
天气海拔|Forecast elevation
逐小时播放|Play hourly forecast
暂停|Pause
预报日期|Forecast date
前一小时|Previous hour
后一小时|Next hour
地图详情|Map details
雪道与索道|Trails & lifts
关闭|Close
开启|Enable
搜索雪道名或编号，如 E1、N12|Search name or ID, e.g. Hemu, E1, N12
搜索雪道|Search trails
山地天气|Mountain weather
回到当前|Current forecast
能见度|Visibility
每小时降雪|Hourly snowfall
云量|Cloud cover
逐日预报|Daily forecast
重新获取天气|Refresh weather
Open-Meteo 离线快照，可能已过期。时间为北京时间。风线按所选海拔的近地风向与风速绘制，局部弯曲根据山坡模拟。积雪为模型值。|Open-Meteo snapshot, possibly outdated. Times use UTC+8. Wind lines use the selected elevation's model wind, with simulated terrain deflection. Snow depth is a model estimate.
点击前往公开原帖。内容由各平台提供。|Open original public posts. Content is hosted by each platform. Titles remain in their original language.
当前预报|Current forecast
逐时预报|Hourly forecast
地图图层|Map layers
雪道难度筛选|Filter trail difficulty
雪崩地形着色|Avalanche terrain shading
坡度图例与方法|Slope legend & method
动态风场|Animated wind
随预报降雪|Snowfall animation
随时间调整光照|Time-based lighting
立体森林|3D forest
建筑|Buildings
地名与线路标注|Place & trail labels
野雪线路|Off-piste lines
野雪线路仅供了解地形，不能用于导航。风场为当前所选海拔的模拟流线。|Off-piste lines are for terrain study only. Wind streamlines are simulated for the selected elevation.
地图操作与数据来源|Map controls & sources
从村落到雪山|From village to summit
新疆 · 阿勒泰地区 · 布尔津县|Burqin County · Altay · Xinjiang
＋ 急救电话与医疗点|＋ Emergency contacts & medical facilities
约位 · 点击查看来源与限制|Approximate. Open sources & limitations.
雪场全景|Resort overview
地图使用说明与数据来源|Map guide & sources
地图说明|About this map
探索雪场|Explore the resort
拖动旋转和调节俯仰，右键或 Shift 拖动平移，滚轮缩放。触屏双指平移与缩放。点击线路查看剖面与飞行，点击图例筛选难度。指南针朝北，定位按钮恢复全景。|Drag to rotate and tilt. Right-drag or Shift-drag to pan. Scroll to zoom. Use two fingers on touchscreens. Select a trail for its profile and flyover. Open Layers to filter difficulty. The compass points north, the home button resets the view, and the location button uses your phone's GPS.
查看资料核验与已知缺口|Review evidence & known gaps
数据与限制|Data & limitations
雪道、索道、道路及建筑轮廓来自|Trails, lifts, roads and building footprints come from
© OpenStreetMap 贡献者（ODbL）|© OpenStreetMap contributors (ODbL)
，2026-12-30 提取。建筑体量和服务区位置为近似值。雪道按地图线段计数，难度依照原始标记。没有实时开闭数据，请以现场为准。|, extracted on 2026-12-30. Building volumes and service locations are approximate. Counts refer to map segments. Difficulty follows source tags. Live opening status is unavailable. Check on-site notices.
高程源自|Elevation comes from
，包含经处理的 Copernicus 数据。三维高度放大 1.27 倍。植被参考 © ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021)，|, containing processed Copernicus data. Vertical scale is exaggerated 1.27×. Vegetation uses © ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021),
。雪面与树木为渲染效果。|. Snow and trees are visual effects.
提供天气预报（CC BY 4.0）。风线朝下风方向移动。地图中移动的吊厢是方向动画，不代表索道正在运营。局地气流和光照为视觉模拟，无法用于判断安全性。|provides model weather forecasts (CC BY 4.0). Wind lines move downwind. Animated cabins indicate direction only. They do not show operating status. Local airflow and lighting are visual simulations and cannot establish safety.
雪道名称同时显示OSM编号与2022–2023历史导览图编号，存在差异时单独标记。没有取得当前雪季完整官方名录。|Trail names show both OSM IDs and 2022–2023 historical map IDs. Conflicts are flagged. A complete current-season official inventory is unavailable. English names are reading aids. Check Chinese names and IDs on the ground.
雪崩图层仅按30m高程的坡度筛查潜在起滑坡面。当前危险等级、雪层稳定性、完整冲出区均未知。医疗点多为约位，电话资料未实际拨测。|Avalanche shading screens slopes using 30 m elevation data. Current danger, snow stability and complete runout zones are unknown. Medical locations are approximate and phone numbers have not been call-tested.
雪友动态只保留公开原帖链接，非雪场公告。本站为独立地形浏览工具，不能用于滑行导航。|Community links lead to original public posts, separate from resort announcements. This independent terrain viewer does not provide turn-by-turn ski navigation.
资料核验|Data review
每一层，都有依据与边界|Evidence & limitations by layer
最后整理于 2026-12-30。此页展示证据覆盖情况，完整程度需要随官方资料持续更新。|Compiled on 2026-12-30. This page summarizes evidence coverage. Official updates are still needed.
地图线段|Map segments
历史名称对应|Historical name matches
名称或编号差异|Name or ID conflicts
有据可查的山名|Source-backed peak names
雪道名称与编号|Trail names & IDs
OSM 记录与 2022–2023 历史图并列展示。当前雪季完整官方名录尚未取得，历史图不能证明今天的开放状态。|OSM records are shown alongside the 2022–2023 historical map. The complete current-season official inventory is unavailable. Historical maps cannot establish today's opening status.
查找其他雪道|Find other trails
急救与医疗|Emergency & medical facilities
救援号码附政务号发布日期。医疗点采用服务大厅或地址约位，卫生院入口、医务室房间及直拨电话仍待核实。号码均未实际拨测。|Rescue numbers include their official account publication date. Medical markers use approximate service-hall or address locations. Entrances, rooms and direct numbers remain unverified. Numbers have not been call-tested.
查看急救联系方式|Open emergency contacts
雪崩图层|Avalanche layer
基于约 30 m 高程的坡度筛查，无实时危险等级。历史图风险区尚无可准确配准的边界。没有颜色的区域仍可能位于雪崩路径或冲出区。|Slope screening uses roughly 30 m elevation data and has no live danger rating. Historical hazard areas lack accurately georeferenced boundaries. Unshaded terrain may lie in avalanche paths or runouts.
查看方法与原图|View method & source map
周边线路与山名|Regional routes & peak names
目前有 1 段 OSM 登山滑雪回村轨迹。两步路等平台保留溯源入口，未获得的轨迹没有编造补绘。34 个无可靠名称的高点保留 P 编号。可导入经许可的本地 GPX。|One OSM ski-touring descent toward the village is mapped. Links to 2bulu and other sources are provided without inventing unavailable tracks. The 34 unnamed high points retain P codes. Authorized local GPX files can be imported.
天气与气流|Weather & airflow
Open-Meteo 模型预报，局地风线为视觉模拟。缺失项显示 —。网络更新失败时保留带日期的快照。|Open-Meteo model forecasts with visually simulated local streamlines. Missing values show —. A dated snapshot remains if updates fail.
完整数据来源与许可|All sources & licenses
急救与求助|Emergency help
医疗急救|Medical emergency
点击拨号 · 请说明禾木 / 吉克普林及具体位置|Tap to review number. Give Hemu / Jikepulin and your exact location.
报警求助|Police
吉克普林雪场救援联络|Jikepulin resort rescue contact
富蕴县文旅局官方澎湃号于2025-03-11公布的吉克普林救援电话。2026-12-30查阅，未实际拨测，当前接通与值守情况请确认。未接通时拨120并联系现场巡逻人员。|Published by Fuyun's official tourism account on 2025-03-11. Accessed 2026-12-30. The number has not been call-tested and current staffing is unconfirmed. If unanswered, call 120 and contact on-site patrol.
富蕴旅游·救援电话出处 ↗|Fuyun Tourism · Rescue number source ↗
其他雪场咨询联络 · 用途待确认|Other resort number · Purpose unverified
第三方雪场介绍页所列号码，当前有效性与具体用途待确认。|Listed by a third-party resort directory. Current validity and purpose are unverified.
第三方号码出处 ↗|Third-party number source ↗
获取我的坐标用于报位|Get coordinates for reporting
定位只在本机读取，不上传。山区可能无网络或定位不准。|Location is read on this device only. It is not uploaded. Mountain reception and accuracy may be poor.
保存急救联络卡 TXT|Save emergency contacts as TXT
可提前保存在手机本地，离线时查看。保存文件不会获取定位。|Save on your phone before departure for offline reading. Saving does not request location.
医疗设施与服务大厅|Medical facilities & base services
卫生院入口、雪场医务室房间及直拨号码仍待核实。标记为约位。不要依靠此地图决定转运或自救路线。|Clinic entrances, first-aid rooms and direct numbers remain unverified. Markers are approximate. Do not use this map to select evacuation or self-rescue routes.
电话报位时|Reporting your location
说清雪道名及编号、最近索道站或救援定位牌、人数及伤情、可回拨号码。优先向巡逻人员提供现场定位牌信息。|Give the trail name and ID, nearest lift station or rescue marker, number of people, injuries and a callback number. Prioritize on-site rescue marker information.
资料核对日期2026-12-30，电话尚未实际拨测。|Sources reviewed 2026-12-30. Phone numbers have not been call-tested.
雪崩地形筛查|Avalanche terrain screening
无着色区域也可能遭受雪崩。|Unshaded terrain may also be affected by avalanches.
此图没有覆盖完整的雪崩路径、堆积区或冲出区，不能用于选择安全线路。|Complete avalanche paths, deposits and runouts are not mapped. This layer cannot identify safe routes.
潜在起滑坡面|Potential release slopes
根据 Copernicus GLO-30 高程相邻采样估算坡度，并由 Three.js shader 贴合三维地形绘制。橙色为30–35°，红色为35–45°，紫色为45°以上。颜色仅对应坡度，不表示风险等级。|Slopes are estimated from adjacent Copernicus GLO-30 samples and shaded on the terrain using Three.js. Orange is 30–35°, red is 35–45°, and purple is ≥45°. Colors represent slope angle only.
板状雪崩常从30°以上坡面启动，并能冲入更缓的地形。网格约30m，局部陡坎、小沟和地形陷阱可能遗漏。未计算降雪、弱层、风积雪、气温或人为触发。|Slab avalanches commonly release on slopes above 30° and can reach gentler terrain. The roughly 30 m grid may miss cliffs, gullies and terrain traps. Snowfall, weak layers, wind loading, temperature and human triggers are not modeled.
富蕴旅游·2025-03-11野雪与雪崩防范提示 ↗|Fuyun Tourism · Avalanche guidance, 2025-03-11 ↗
历史图上的雪崩风险区|Hazard areas on the historical map
2022–2023导览图在多处标示“雪崩风险区”。这张透视图缺少可用于准确配准的坐标，目前提供原图核对，尚未将其边界转绘为精确地理围栏。当前管控以雪场公告及现场封闭标识为准。|The 2022–2023 perspective map marks several avalanche hazard areas. It lacks coordinates for accurate georeferencing. The source image is linked, without tracing precise boundaries. Follow current resort closures and on-site signs.
2022–2023导览原图 ↗|Original 2022–2023 trail map ↗
查阅日期2026-12-30。出发前向雪场及具备资质的当地向导确认，并接受雪崩教育。本站不提供实时雪崩预报。|Accessed 2026-12-30. Consult resort staff and qualified local guides before departure and obtain avalanche training. This site has no live avalanche forecast.
吊厢|Gondola
吊椅|Chairlift
线段全长|Segment length
垂直落差|Vertical drop
平均坡角|Mean slope
仅 OSM 名称，现场待核|OSM name only. Verify on site.
名称尚未核实|Name unverified
名称拼写待核|Name spelling unverified
OSM 索道标注|OSM lift record
查看历史导览原图 ↗|Open historical trail map ↗
海拔剖面|Elevation profile
沿曲线查看高程|Move along the profile for elevation
沿线飞行|Fly along trail
高程与长度由地图估算，同名线路可能分段。开放状态请以雪场当天公告为准。|Elevation and length are map estimates. A named trail may contain several segments. Check today's resort notices for opening status.
查看 OpenStreetMap 原始线段 ↗|Open original OpenStreetMap segment ↗
返回索引|Back to trails
复制此地点或线路的链接|Copy this place or trail link
复制分享链接|Copy share link
后山回村线|Backcountry village descent
山峰与线路|Peaks & routes
坡度|Slope
等高线|Contours
全域|Full area
禾木周边|Around Hemu
山峰 36|36 peaks
滑雪线路|Ski routes
村落与医疗|Villages & care
导入 GPX|Import GPX
仅供行前看地形。开放、通行与雪崩状况未核实。低坡度也可能位于雪崩路径，请向当地管理方与专业向导核实。|For pre-trip terrain study. Access, opening status and avalanche conditions are unverified. Gentle slopes may lie in avalanche paths. Consult local authorities and qualified guides.
以禾木村为中心，按直线距离排序。P 编号为地图高点，未核实山名。点空白山坡可读坡度与坡向。|Distances are straight-line from Hemu Village. P codes identify high points with unverified names. Tap a slope to read angle and aspect.
有名山峰|Named peaks
展开全图 ↗|Show full map ↗
周边高点|Nearby high points
登山滑雪 · OSM 标注 1 段|Ski touring · 1 OSM segment
后山回村线为下行方向的回村轨迹，未核实上山路径。以下轨迹没有开放证明。|The village route is a downhill track. An ascent route is unverified. None of these tracks establishes permission or opening status.
野雪下滑 · 25 段|Off-piste descents · 25 segments
其他专家级下滑线|Other expert descents
第三方线路溯源|Third-party route sources
以下为平台检索入口。当前未取得可公开验证的具体轨迹，登录或访问限制期间不复制线路，不将平台入口计为已验证滑雪路线。|These links open platform searches. Specific verifiable tracks have not been obtained. Search links do not count as verified ski routes.
两步路 · 禾木线路检索 ↗|2bulu · Search Hemu routes ↗
六只脚 · 禾木线路检索 ↗|Foooooot · Search Hemu routes ↗
可在“导入GPX”中查看经许可获得的轨迹，原文件保留其平台与作者来源。历史轨迹不能证明当日开放或安全。|Import authorized GPX tracks while retaining platform and author sources in the file. Historical tracks cannot establish present access or safety.
新老村分开标记。医疗点优先展示，每个约位附有地址依据与核实状态。|Old and new villages have separate markers. Medical locations include address evidence and verification status.
查看本地轨迹|View local tracks
选择当地向导提供的 GPX。轨迹只在当前浏览器内存中解析，刷新后清除。分段保留，海拔统一按地形估算。|Select an authorized GPX from a local guide. It stays in browser memory and clears on reload. Segments are preserved. Elevation is estimated from terrain.
选择 GPX 文件|Choose GPX file
移除轨迹|Remove tracks
OSM 山峰标注|OSM peak record
OSM 无名峰 · 高程估算|Unnamed OSM peak · Estimated elevation
DEM 局部高点 · 非正式地名|DEM high point · Unofficial label
海拔|Elevation
距禾木村|From Hemu Village
相对村中心|Bearing from village
地图坐标 · WGS 84|Map coordinates · WGS 84
点山坡查看坡度、坡向和海拔。坡度根据约 30 米网格估算，局部陡坎可能未体现。|Tap a slope for angle, aspect and elevation. The roughly 30 m grid may miss local steep sections.
查看 OSM 标记 ↗|View OSM record ↗
收起面板查看地形|Close panel to view terrain
坐标 WGS 84|Coordinates WGS 84
拨打120医疗急救|Call 120 medical emergency
机构医务室直拨电话尚未核实。120可协助确认医疗接诊与转运安排。|Direct facility numbers are unverified. Call 120 to confirm treatment and transport arrangements.
其他急救联络与报位|Other emergency contacts & location reporting
携程·卫生院地址线索 ↗|Ctrip · Clinic address evidence ↗
2025-03-11政务号·雪场救援联络 ↗|Official account · Rescue contact, 2025-03-11 ↗
核对日期2026-12-30。约位仅用于浏览，入口、开放和接诊能力请先确认。|Reviewed 2026-12-30. Approximate locations are for browsing. Confirm entrances, opening hours and medical capacity.
收起面板查看位置|Close panel to view location
仅定位到地址线索附近。酒店页面地址为“禾木哈纳斯蒙古族乡卫生院内”，坐标由 BD-09 转换。当前入口、接诊能力与院方直拨电话均待核实，请先拨120确认。|Located near indirect address evidence. A hotel page lists an address inside the Hemu Township Clinic. Coordinates were converted from BD-09. The entrance, treatment capacity and direct phone are unverified. Call 120 to confirm.
确认拨打电话|Confirm phone call
将打开手机拨号界面。|Your phone's dialer will open.
取消|Cancel
确认拨号|Open dialer
在地图上定位我|Show my location
读取天气资料…|Reading weather data…
正在定位…|Finding location…
正在获取…|Fetching…
正在加载 48 × 48 km 地形…|Loading 48 × 48 km terrain…
加载失败|Loading failed
重试|Retry
当前窗口不支持全屏|Fullscreen is unavailable here
已复制分享链接|Share link copied
请复制已选中的链接|Copy the selected link
独立文件无法通过链接分享，请打开公开网站|Open the public website to share a link
未找到分享的线路|Shared trail not found
沿途坡度分布|Slope distribution
坡向|Aspect
我的轨迹|My track
本地轨迹|Local track
本机导入轨迹|Imported on this device
GPX 文件格式错误|Invalid GPX format
请选择小于 6 MB 的 GPX|Choose a GPX smaller than 6 MB
无法获取定位。请使用手机系统地图、现场定位牌或向工作人员报位。|Location unavailable. Use your phone map, on-site rescue markers or ask staff.
此浏览器不支持定位。请提供现场定位牌或手机系统地图中的位置。|Location unavailable in this browser. Report an on-site rescue marker or your phone map position.
已复制坐标，请向接线员说明现场标志|Coordinates copied. Describe nearby signs to the operator.
复制失败，请手动选择坐标|Copy failed. Select the coordinates manually.
复制报位坐标|Copy reporting coordinates
手机报告坐标|Phone-reported coordinates
已生成急救联络卡，请确认文件保存到手机|Emergency card generated. Check it is saved on your phone.
三维地图暂未加载|3D map unavailable
请检查网络及浏览器 WebGL 2 支持。|Check your network and browser WebGL 2 support.
重新加载地图|Reload map
紧急情况请直接拨号并联系现场人员。|In an emergency, call and contact on-site personnel.
更新失败，保留上次可用数据。|Update failed. Last available data retained.
本地天气数据不可用。|Local weather data unavailable.
天气暂不可用 · 重试|Weather unavailable · Retry
模型预报|Model forecast
离线快照|Offline snapshot
预报获取|Forecast fetched
模型值|Model value
体感|Feels like
落差|Drop
历史图|Historical map
名称待核|Name unverified
名称/编号待核|Name / ID unverified
未标注|Unmarked
OSM 编号|OSM ID
历史图编号|Historical map ID
名称见 2022–2023 导览图|Name on 2022–2023 trail map
提取日期 2026-12-30。历史图仅用于名称比对，当前雪季、走向和开放状态均待现场核实。|Extracted 2026-12-30. Historical maps are for name comparison. Current-season routes and opening status require on-site verification.
未命名线段|Unnamed segment
高点|High point
周边高点|Nearby high points
直线|Straight-line
坡度 ≥|Slope ≥
读取|Reading
关闭 Three.js 地形着色|Disable Three.js terrain shading
开启 Three.js 地形着色|Enable Three.js terrain shading
` .trim().split('\n').map(line=>line.split('|')))

const names=Object.fromEntries(`
可可托海道|Koktokay
禾木道|Hemu
白哈巴道|Baihaba
泰加林道|Taiga Forest
蔷薇道|Qiangwei
喀纳斯道|Kanas
丁香道|Dingxiang
冷杉道|Lengshan
云杉道|Yunshan
巴丹莉道|Badanli
红柳道|Hongliu
山楂道|Shanzha
柳兰道|Liulan
芍药道|Shaoyao
金莲花道|Jinlianhua
滴水泉道|Dishuiquan
石泉道|Shiquan
蝴蝶泉道|Hudiequan
云霄峰道|Yunxiao Peak Trail
五指泉道|Wuzhiquan
响泉道|Xiangquan
也麦盖特道|Yemaigaite
青格里道|Qinggeli
野卡峡道|Yekaxia
不冻泉道|Budongquan
圣泉道|Shengquan
望泉道|Wangquan
友谊峰道|Youyi Peak Trail
清泉道|Qingquan
净泉道|Jingquan
谷帘泉道|Gulianquan
将军山道|Jiangjunshan
白桦道|Baihua
花楸道|Huaqiu
盘古道|Pangu
美丽峰道|Meilifeng Trail
伊雷木湖道|Yileimu Lake
云湖道|Yunhu
双湖道|Shuanghu
干湖道|Ganhu
连接道|Connector
黑湖道|Heihu
白沙湖道|Baisha Lake
白湖道|Baihu
贾登峪道|Jiadengyu
狼山道|Langshan
鸭泽湖道|Yaze Lake
白杨道|Baiyang
吉克普林道|Jikepulin
五彩滩道|Wucaitan
卧龙湾道|Wolong Bay
神仙湾道|Shenxian Bay
驼颈湾道|Tuojing Bay
月亮湾道|Moon Bay
神石城道|Shenshicheng
彩虹谷山脊线|Caihong Valley Ridge
真青格里道|Zhen Qinggeli
F1洪巴斯道（山脊回村道）|F1 Hongbasi (village ridge descent)
拖牵索道|Surface lift
` .trim().split('\n').map(line=>line.split('|')))
Object.assign(dictionary,names)
Object.assign(dictionary,Object.fromEntries(`
雪场救援联络|Resort rescue contact
早期规划的可可托海道下段，现为盘山公路未扩建|Originally planned as the lower Koktokay trail. Now a mountain road, not widened into a piste.
近水平|Nearly level
仍可能处于冲出区|May be in an avalanche runout
清除采样|Clear sample
飞行进度|Flyover progress
沿线地形采样|Terrain samples along the line
采样点坡度占比|Slope distribution of sample points
°。按约 30 m 高程网格估算，百分比为采样点占比，低坡度仍可能位于冲出区。这不是雪崩危险等级，也不是雪道官方最大坡度。|°. Estimated from a roughly 30 m elevation grid. Percentages refer to sample points. Gentle slopes may lie in avalanche runouts. This is neither an avalanche danger rating nor an official trail gradient.
沿线地形最大坡度约 |Maximum sampled terrain slope about 
累计爬升|Total ascent
累计下降|Total descent
按约 30 m 采样估算，含高程噪声。|Estimated at roughly 30 m intervals. Includes elevation noise.
已收藏|Saved
魔毯|Carpet lift
拖牵|Surface lift
非巡护区域，有雪崩等风险，请勿据此滑行。|Unpatrolled terrain with avalanche and other hazards. Do not ski based on this map.
野雪区存在雪崩和迷路等风险，请勿依据地图进入。|Off-piste terrain has avalanche and navigation hazards. Do not enter based on this map.
来源存在差异。原始记录 |Sources conflict. Original record 
，历史图对应 |, historical map 
。保留差异供现场核对。|. Both are retained for on-site checks.
OSM 标记为非压雪 / backcountry，需另行核实是否属于受管理区域。|OSM tags this as backcountry / ungroomed. Verify whether it is within managed terrain.
OSM中同名存在W1与W19编号，历史图同名为W1，需现场核对。|OSM uses both W1 and W19 for this name. The historical map uses W1. Check on site.
文件所附来源 ↗|Source attached to file ↗
文件未附可用的 HTTPS 来源链接。|The file has no usable HTTPS source link.
作者与链接来自 GPX 元数据，未经平台或本站核验。轨迹未上传。高程根据本地图地形估算。|Author and link come from unverified GPX metadata. The track is not uploaded. Elevation is estimated from map terrain.
作者 |Author 
没有匹配的线路|No matching trails
原帖列表暂未加载，请稍后刷新。没有缓存评论或个人资料。|Post links could not load. Try refreshing later. Comments and profiles are not cached.
天气暂不可用|Weather unavailable
未取得有效预报，地图仍可使用。|No valid forecast. The map remains available.
快照中没有当前时刻|The snapshot does not cover the current time
网格预报|Gridded forecast
离线快照，可能已过期|Offline snapshot, possibly outdated
。时间为北京时间。风线按所选海拔的近地风向与风速绘制，局部弯曲根据山坡模拟。积雪为模型值。|. Times use UTC+8. Wind lines use the selected elevation's model wind with simulated terrain deflection. Snow depth is a model estimate.
 缺失值以 — 显示。| Missing values show —.
 获取模型预报| Model forecast fetched
浏览器未允许保存，收藏仅在本次会话有效|Storage unavailable. Favorites last only for this session.
收藏仅在本次会话有效|Favorites last only for this session
请选择包含轨迹或路线的 GPX 文件，最多 100 段|Choose a GPX with tracks or routes, up to 100 segments
请先精简轨迹至 5 万点以内|Reduce the track to fewer than 50,000 points
轨迹含无效经纬度，未导入|Track contains invalid coordinates. Not imported.
轨迹超出禾木 48 km 地形范围，未导入|Track is outside the 48 km Hemu terrain. Not imported.
相邻点间隔超过 2 km，请检查轨迹是否断开|Adjacent points are over 2 km apart. Check for gaps.
轨迹过长，请分段导入|Track too long. Import in smaller sections.
没有找到有效轨迹点|No valid track points
采用 OSM 禾木村中心作为老村浏览中心。新老村边界未绘制。|The OSM village center is used to browse the old village. Village boundaries are not mapped.
以“禾木村新村183号”的酒店地址作为片区位置线索，坐标由 BD-09 转换。片区中心与边界待核实。|A hotel at New Village No. 183 provides approximate address evidence. Coordinates were converted from BD-09. The area center and boundaries are unverified.
OSM 地点名。此标记指聚落，尚无足够依据给附近山顶定名为美丽峰。|An OSM settlement name. This marker identifies the village. Evidence is insufficient to name a nearby summit Meilifeng.
2022–2023导览图在东区服务大厅标有巡逻及急救图标。此处落点为 OSM 大厅位置，医务室具体房间、当前值守与直拨电话待核实。到场请找工作人员。 雪场救援联络400-004-5800来自2025-03-11政务号公告，未实际拨测。|The 2022–2023 map shows patrol and first-aid symbols at the east base. This marker uses the OSM hall location. The exact room, staffing and direct number are unverified. Ask staff on arrival. Resort rescue 400-004-5800 was published by an official account on 2025-03-11 and has not been call-tested.
2024-01-12政务号攻略明确列出西区服务大厅提供医务室服务，2022–2023导览图亦标有急救图标。落点为服务区近似位置，当前具体房间、值守与医务室直拨电话待核实。雪场救援联络400-004-5800来自2025-03-11政务号公告，未实际拨测。|An official guide dated 2024-01-12 lists a medical room at the west base. The 2022–2023 map also shows first aid. This marker is approximate. Current room, staffing and direct number are unverified. Resort rescue 400-004-5800 was published by an official account on 2025-03-11 and has not been call-tested.
OSM 村中心|OSM village center
携程·新村地址线索|Ctrip · New Village address evidence
OSM 东区服务大厅|OSM east base hall
历史导览图·2022–2023|Historical trail map · 2022–2023
2024-01-12政务号·西区医务室|Official guide · West first aid, 2024-01-12
OSM 地点|OSM place
禾木 / 吉克普林 · 急救联络卡|Hemu / Jikepulin · Emergency contacts
整理日期 2026-12-30|Compiled 2026-12-30
雪场号码由富蕴县文旅局官方澎湃号于2025-03-11公布，未实际拨测，当前值守情况待确认。未接通时请拨120并联系现场人员。|Resort number published by Fuyun's official tourism account on 2025-03-11. Not call-tested. Current staffing is unconfirmed. If unanswered, call 120 and contact on-site personnel.
号码出处 |Number source 
报位时说明|When reporting your position
雪道名称及编号、最近索道站、现场救援定位牌、人数及伤情、可回拨号码。请优先使用现场定位牌，手机坐标需说明来源与精度。|Give the trail name and ID, nearest lift station, rescue marker, people, injuries and callback number. Prioritize on-site rescue markers. For phone coordinates, state their source and accuracy.
医疗地点均为约位|All medical locations are approximate
卫生院入口、医务室具体房间、当前接诊与机构直拨号码仍待核实。此卡不能用于救援导航或选择转运路线。|Clinic entrances, first-aid rooms, current care capacity and direct numbers are unverified. This card cannot guide rescue navigation or evacuation routes.
网站 |Website 
雪场号码来自2025-03-11政务号，未拨测。|Resort number from an official account dated 2025-03-11. Not call-tested.
` .trim().split('\n').map(line=>line.split('|'))))
const entries=Object.entries(dictionary).sort((a,b)=>b[0].length-a[0].length)
const directions={'东北':'NE','东南':'SE','西南':'SW','西北':'NW','北':'N','东':'E','南':'S','西':'W'}
let locale='zh-CN'
try{locale=localStorage.getItem('hemu-language')||(navigator.language.toLowerCase().startsWith('zh')?'zh-CN':'en')}catch{locale=navigator.language.toLowerCase().startsWith('zh')?'zh-CN':'en'}
locale=locale==='en'?'en':'zh-CN'
export const english=()=>locale==='en'
export function translate(value){
 let text=String(value),trim=text.trim()
 if(dictionary[trim])return text.replace(trim,dictionary[trim])
 if(directions[trim])return text.replace(trim,directions[trim])
 text=text.replace(/(\d+)号索道(上段|下段)?/g,(_,n,s)=>'Lift '+n+(s==='上段'?' upper':s==='下段'?' lower':''))
  .replace(/初学区魔毯\s*(\d+)/g,'Learning area carpet $1')
  .replace(/后山([A-Z])区谷底线/g,'Backcountry $1 valley')
  .replace(/后山([A-Z])区线(\d+)/g,'Backcountry $1 line $2')
  .replace(/F区(\d+)号线/g,'F zone line $1')
  .replace(/禾木村(东北|东南|西南|西北|北|东|南|西)/g,(_,d)=>directions[d]+' of Hemu')
  .replace(/(东北|东南|西南|西北|北|东|南|西)风/g,(_,d)=>directions[d]+' wind')
  .replace(/(\d+)月(\d+)日 (今天|周[日一二三四五六])/g,(_,m,d,w)=>m+'/'+d+' '+(w==='今天'?'Today':{日:'Sun',一:'Mon',二:'Tue',三:'Wed',四:'Thu',五:'Fri',六:'Sat'}[w[1]]))
  .replace(/(\d+) 个地图线段 · 开放情况请以现场为准/g,'$1 map segments · Check opening status on site')
  .replace(/相对村中心高差约 (\d+) m。距离为直线，实际爬升与里程取决于路线。/g,'About $1 m above the village. Distance is straight-line. Actual ascent and distance depend on the route.')
  .replace(/系统估计精度 ±([\d]+) m。请同时描述现场标志。/g,'Estimated accuracy ±$1 m. Also describe on-site signs.')
  .replace(/离线快照覆盖 (.*?) 至 ([\d-]+ [\d:]+)/g,'Snapshot covers $1 to $2')
  .replace(/小红书 · 参考笔记 (\d+)（可能需要登录）/g,'Xiaohongshu · Reference post $1 (login may be required)')
  .replace(/源数据 (\d+) 段/g,'$1 source segments')
 for(const [zh,en] of entries)text=text.split(zh).join(en)
 text=text.replace(/约 (?=\d)/g,'Approx. ').replace(/ m 处 · /g,' m · ').replace(/ 至 /g,' to ').replace(/ · 段 (\d+)/g,' · Segment $1').replace(/。/g,'. ')
 text=text.replace(/^查看/,'View ')
 text=text.replace(/(东北|东南|西南|西北|北|东|南|西)坡/g,(_,d)=>directions[d]+' aspect')
 return text
}

const originals=new WeakMap(),attrs=new WeakMap()
let observer
function applyText(node){
 if(node.parentElement?.closest('script,style,[data-original-language]'))return
 const value=node.nodeValue,old=originals.get(node)
 const source=old&&value===old.output?old.source:value
 const output=english()?translate(source):source
 originals.set(node,{source,output});if(output!==value)node.nodeValue=output
}
function applyAttrs(el){
 if(el.closest('[data-original-language]'))return
 let saved=attrs.get(el)||{}
 for(const attr of ['title','aria-label','placeholder','alt']){
  if(!el.hasAttribute(attr))continue
  const value=el.getAttribute(attr),old=saved[attr],source=old&&value===old.output?old.source:value
  const output=english()?translate(source):source;saved[attr]={source,output}
  if(value!==output)el.setAttribute(attr,output)
 }
 attrs.set(el,saved)
}
export function localize(root=document.body){
 if(!root)return
 if(root.nodeType===3){applyText(root);return}
 if(root.nodeType===1)applyAttrs(root)
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT)
 let node;while(node=walker.nextNode()){if(node.nodeType===3)applyText(node);else applyAttrs(node)}
}
function setLanguage(next){
 locale=next;document.documentElement.lang=locale
 try{localStorage.setItem('hemu-language',locale)}catch{}
 localize(document.body)
 document.title=english()?'Hemu · Jikepulin | 3D Ski & Touring Map':'禾木 · 吉克普林 | 3D 雪场与登山滑雪地图'
 const button=document.querySelector('#language');button.textContent=english()?'中文':'EN';button.setAttribute('aria-label',english()?'切换到中文':'Switch to English')
 window.dispatchEvent(new Event('languagechange'))
}
export function initLanguage(){
 setLanguage(locale)
 observer=new MutationObserver(records=>{
  observer.disconnect()
  for(const r of records){
   if(r.type==='childList')r.addedNodes.forEach(localize)
   else if(r.type==='characterData')localize(r.target)
   else applyAttrs(r.target)
  }
  observe()
 })
 const observe=()=>observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['title','aria-label','placeholder','alt']})
 observe();document.querySelector('#language').onclick=()=>setLanguage(english()?'zh-CN':'en')
}
