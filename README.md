# 禾木 · 吉克普林 Three.js 交互地图

公开网站位于 https://whosthatsabrina.github.io/hemu-ski-map/ 。区域视图可使用 #tour。

原生 JavaScript、Three.js r170、自定义地形 shader，无前端框架。支持手机与桌面浏览器。双击 Hemu-3D.html 可打开内置资源的独立版本，需要 WebGL 2。独立版联网时仍会请求天气更新。

## 已实现

- 三维雪场，旋转、缩放、平移、俯视、难度过滤、雪道搜索及收藏。
- 雪道剖面采样、沿线飞行、分段与来源查看。
- 48 × 48 km 禾木周边地形，36个山峰与DEM高点、等高线、坡度及坡向采样。
- 禾木老村、新村、美丽峰村，以及卫生院和雪场急救联络约位。每个地点附坐标、来源和限制。
- 急救面板提供120、110，以及政务号2025-03-11公布的吉克普林救援联络400-004-5800。支持点击拨号和本机获取坐标，不上传用户定位。
- Three.js shader绘制坡度30°以上的潜在雪崩起滑坡面，雪场与区域视图均可开关。
- 三区七天逐小时天气、风线、降雪与光照。区域视图隐藏仅适用于雪场的天气风场。
- GPX本机导入，分段保留，不上传。两步路、六只脚、Wikiloc保留检索入口及访问状态说明。
- 雪友动态只保留原帖链接，公开站和独立版均无评论摘录。

## 数据来源与限制

- © OpenStreetMap贡献者，ODbL。线路、索道、建筑、两个具名山峰及部分地点于2026-12-30提取。134条为地图线段数，不能视作134条独立雪道。
- assets/routes.json保留OSM名称、编号、piste类型、grooming和note。63个线段的名称可与2022–2023导览图对应，4个线段存在名称或编号差异。23个未命名线段以编号或OSM ID标注。L9拼写单独标为待核。当前雪季完整官方名录尚未取得。
- 历史导览图 https://66ski.com/img/trailmap/hemu.jpg 仅链接至来源，不复制发布。透视图没有足够配准资料，未将其雪崩区边界转绘为地理围栏。
- Copernicus DEM GLO-30，经修改的Copernicus数据。三维高度放大1.27倍。原高程用于长度、落差和坡度估算。区域为48km方形，1601²高程点。34个未具名高点使用P编号，无正式山名依据。
- 雪崩着色仅为坡度筛查，颜色表示坡度范围，无法表达危险等级。未计算雪层稳定性、风积雪、弱层、雪崩路径、堆积区或冲出区。30m网格会遗漏局部地形。无着色区域也可能受雪崩影响，没有实时雪崩预报。
- 坡度方法参考Avalanche.org Slope Angle与SLF Avalanche types，2026-12-30查阅。资料链接在页面方法面板中。
- 医疗点和村落均标明约位。卫生院线索来自“卫生院内”酒店地址，BD-09经GCJ-02转换到WGS84。西区医务室服务见2024-01-12政务号攻略，落点为近似服务大厅。东区急救依据2022–2023导览图，大厅坐标来自OSM。具体入口、房间、当前值守和卫生院直拨电话仍待核实。
- 雪场救援联络来源 https://m.thepaper.cn/newsDetail_forward_30382131 ，发布者为富蕴县文旅局官方澎湃号。西区医务室来源 https://www.thepaper.cn/newsDetail_forward_26009025 。号码均未实际拨测。
- ESA WorldCover2021，© ESA WorldCover project 2021，Contains modified Copernicus Sentinel data (2021)，CC BY4.0。雪面、树木、建筑体量、局地气流和吊厢动画为可视化效果。
- Open-Meteo，CC BY4.0。模型风向为来向，白线向下风方向运动。风速、雪深和能见度为预报模型值，启动及每30分钟尝试更新。请求失败保留带状态标识的快照。
- Three.js MIT许可证见assets/three-LICENSE.txt。交互参考Montafon及dash122/ski_map。

不能依靠本地图选择安全路线、进行滑行或救援导航。历史轨迹不能证明当前开放，出行前应核实当地管控、天气、雪况与救援条件。

## 开发和验证

从项目目录运行以下命令。

```sh
python -m http.server 8173 --bind 127.0.0.1
node tools/smoke.cjs
node tools/regional.cjs
node tools/features.cjs
```

测试依赖Playwright和Edge。features测试覆盖雪崩图层、来源差异、编号搜索、急救电话、医疗点、新村、隐私与手机布局。

`python tools/package.py` 重建独立文件。  
`python tools/public_site.py` 按允许列表重建public目录，保留其中的Git仓库。  
`public/` 是已获授权的GitHub Pages公开仓库，仅提交这里经过检查的网站资源。

work目录用于处理原始响应与测试截图，不发布。不要上传原始接口响应、缓存、凭据或临时文件。

