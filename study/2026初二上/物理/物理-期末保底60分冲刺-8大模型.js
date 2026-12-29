/* 八上物理期末 8 大高频模型详解（参考小红书《初二物理八上期末 先把这8个模型吃透》逐页核对，图形按原图结构自绘并校正几何，离线可用） */
window.PHY_8MODELS=[
{
 no:1,title:'凸透镜成像动态与截镜',sub:'实像倒立刚好屏承接；虚像正立同侧透过看',
 svg:`<svg viewBox="0 0 640 195" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="凸透镜成像分界尺与u大于2f光路图">
 <rect width="640" height="195" fill="#fbfdfb"/>
 <text x="320" y="17" text-anchor="middle" font-size="12" font-weight="700" fill="#126a5c">凸透镜成像分界尺（f 为焦距）</text>
 <line x1="40" y1="70" x2="600" y2="70" stroke="#5b6c7a" stroke-width="1.5"/>
 <line x1="320" y1="30" x2="320" y2="110" stroke="#126a5c" stroke-width="6" stroke-linecap="round" opacity=".75"/>
 <polygon points="320,26 314,38 326,38" fill="#126a5c"/><polygon points="320,114 314,102 326,102" fill="#126a5c"/>
 <g font-size="10" fill="#24486e"><circle cx="160" cy="70" r="3" fill="#24486e"/><text x="160" y="86" text-anchor="middle">2F</text>
 <circle cx="240" cy="70" r="3" fill="#24486e"/><text x="240" y="86" text-anchor="middle">F</text>
 <text x="320" y="86" text-anchor="middle">O</text>
 <circle cx="400" cy="70" r="3" fill="#24486e"/><text x="400" y="86" text-anchor="middle">F</text>
 <circle cx="480" cy="70" r="3" fill="#24486e"/><text x="480" y="86" text-anchor="middle">2F</text></g>
 <line x1="105" y1="70" x2="105" y2="43" stroke="#c95d2e" stroke-width="2.5"/><polygon points="105,39 100,49 110,49" fill="#c95d2e"/>
 <text x="105" y="35" text-anchor="middle" font-size="10" fill="#c95d2e">物 u&gt;2f</text>
 <line x1="445" y1="70" x2="445" y2="85" stroke="#c95d2e" stroke-width="2.5"/><polygon points="445,89 440,79 450,79" fill="#c95d2e"/>
 <text x="445" y="103" text-anchor="middle" font-size="10" fill="#c95d2e">倒立缩小实像</text>
 <path d="M105 43 L320 43 L445 85" fill="none" stroke="#c95d2e" stroke-width="1.7"/>
 <path d="M105 43 L320 70 L445 85" fill="none" stroke="#24486e" stroke-width="1.5"/>
 <g font-size="9.5" fill="#5b6c7a"><text x="70" y="126">u&gt;2f：f&lt;v&lt;2f，倒立缩小实像（照相机）　｜　u=2f：v=2f，倒立等大实像</text>
 <text x="70" y="145">f&lt;u&lt;2f：v&gt;2f，倒立放大实像（投影仪）　｜　u=f 不成像；u&lt;f：正立放大虚像（像物同侧）</text>
 <text x="70" y="164">实像物近像远像变大；虚像物近像远变小　｜　烛焰烧短，倒立实像上移（过光心光线方向不变）</text>
 <text x="70" y="183" fill="#c95d2e" font-weight="700">遮住半个透镜：像仍完整，只是亮度变暗；镜前加近视镜（凹）像后移，屏远离</text></g>
 </svg>`,
 points:[
  '<b>1. 一倍分虚实，二倍分大小：</b>u&gt;2f 倒小实；u=2f 倒等实（v=2f）；f&lt;u&lt;2f 倒大实；u=f 不成像；u&lt;f 正大虚（像物同侧，眼在另一侧看）。',
  '<b>2. 动态移像（同一凸透镜固定）：</b>成实像（u&gt;f）：物近像远变大，物像同向移；成虚像（0&lt;u&lt;f）：物近像远变小（仍放大）。',
  '<b>3. 截镜调屏 &amp; 遮半镜（物、透镜固定仍成实像）：</b>镜前加近视镜（凹透镜）→ 光线发散、像后移，屏需远离；加老花镜（凸透镜）相反；遮半镜像完整仅变暗。'
 ],
 tip:'实像「物近像远像变大」，虚像相反！透镜光屏固定时，烛焰烧短，倒立实像上移。',
 warn:'不要把「遮半个透镜」答成「像少一半」；近视镜是凹透镜、老花镜是凸透镜，调屏方向别写反。'
},
{
 no:2,title:'列车过桥与分段平均速度',sub:'匀速过桥抓车头；平均速度用总路程 ÷ 总时间',
 svg:`<svg viewBox="0 0 640 195" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="列车完全过桥与全车在桥内示意图">
 <rect width="640" height="195" fill="#fbfdfb"/>
 <text x="320" y="17" text-anchor="middle" font-size="12" font-weight="700" fill="#126a5c">抓车头：先看清「完全通过」还是「全在桥内」</text>
 <text x="40" y="39" font-size="10.5" font-weight="700" fill="#c95d2e">① 完全通过（头上桥 → 尾离桥）</text>
 <rect x="55" y="52" width="310" height="12" fill="#dfe8e2" stroke="#126a5c"/>
 <rect x="55" y="50" width="70" height="14" fill="none" stroke="#24486e" stroke-dasharray="4 3"/>
 <rect x="365" y="50" width="70" height="14" fill="#eaf1fa" stroke="#24486e"/>
 <text x="400" y="47" text-anchor="middle" font-size="9" fill="#24486e">L车</text>
 <text x="210" y="61" text-anchor="middle" font-size="9" fill="#126a5c">L桥</text>
 <line x1="55" y1="78" x2="435" y2="78" stroke="#c95d2e" stroke-width="2"/>
 <polygon points="55,78 65,73 65,83" fill="#c95d2e"/><polygon points="435,78 425,73 425,83" fill="#c95d2e"/>
 <text x="245" y="75" text-anchor="middle" font-size="10" font-weight="700" fill="#c95d2e">s₁ = L桥 + L车</text>
 <text x="40" y="108" font-size="10.5" font-weight="700" fill="#c95d2e">② 全车在桥内（L桥 &gt; L车，车头从桥头到桥尾）</text>
 <rect x="55" y="121" width="310" height="12" fill="#dfe8e2" stroke="#126a5c"/>
 <rect x="185" y="119" width="70" height="14" fill="#eaf1fa" stroke="#24486e"/>
 <line x1="55" y1="148" x2="295" y2="148" stroke="#c95d2e" stroke-width="2"/>
 <polygon points="55,148 65,143 65,153" fill="#c95d2e"/><polygon points="295,148 285,143 285,153" fill="#c95d2e"/>
 <text x="175" y="145" text-anchor="middle" font-size="10" font-weight="700" fill="#c95d2e">s₂ = L桥 − L车</text>
 <text x="40" y="180" font-size="9.5" fill="#5b6c7a">前后等程：v均 = 2v₁v₂/(v₁+v₂)　｜　前后等时：v均 = (v₁+v₂)/2　｜　通用：v均 = s总/t总（停留计入总时间）</text>
 </svg>`,
 points:[
  '<b>1. 列车过桥 / 穿隧道「抓车头法」：</b>完全通过（头上桥→尾离桥）：s₁ = L桥 + L车 = v₁t₁；全车在桥内（L桥&gt;L车）：s₂ = L桥 − L车 = v₂t₂。',
  '<b>2. 分段平均速度（先分等路程还是等时间）：</b>通用法 v均 = s总/t总（1 m/s = 3.6 km/h）；前后各半路程 v₁、v₂：v均 = 2v₁v₂/(v₁+v₂)；两段等时：v均 = (v₁+v₂)/2。',
  '<b>3. 中途停留时间算不算总时间？</b>必须算！起止时间之间的停留、等红灯都计入 t总。'
 ],
 tip:'过桥先判「完全通过」还是「全在桥内」，再选加 L车 还是减 L车。',
 warn:'等路程且两段速度不同时，不能直接 (v₁+v₂)/2！这是最常见的送分变陷阱。'
},
{
 no:3,title:'不准温度计与体温计',sub:'示数与真实温度线性对应；1 标准大气压下 0℃ 与 100℃',
 svg:`<svg viewBox="0 0 640 195" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="不准温度计比例法与体温计缩口示意图">
 <rect width="640" height="195" fill="#fbfdfb"/>
 <text x="155" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#126a5c">线性对应（比例法）</text>
 <line x1="70" y1="42" x2="70" y2="122" stroke="#24486e" stroke-width="2"/><line x1="240" y1="42" x2="240" y2="122" stroke="#c95d2e" stroke-width="2"/>
 <line x1="70" y1="42" x2="240" y2="42" stroke="#9fb3aa" stroke-dasharray="4 3"/><line x1="70" y1="122" x2="240" y2="122" stroke="#9fb3aa" stroke-dasharray="4 3"/>
 <line x1="70" y1="106" x2="240" y2="106" stroke="#c95d2e" stroke-width="2.2"/>
 <text x="62" y="46" text-anchor="end" font-size="10" fill="#24486e">100℃</text><text x="62" y="126" text-anchor="end" font-size="10" fill="#24486e">0℃</text>
 <text x="248" y="46" font-size="10" fill="#c95d2e">t₁₀₀(95℃)</text><text x="248" y="126" font-size="10" fill="#c95d2e">t₀(5℃)</text>
 <text x="62" y="110" text-anchor="end" font-size="10" fill="#24486e">t真(20℃)</text><text x="248" y="110" font-size="10" fill="#c95d2e">t示(23℃)</text>
 <text x="155" y="145" text-anchor="middle" font-size="10" fill="#126a5c" font-weight="700">t真/100 = (t示 − t₀)/(t₁₀₀ − t₀)</text>
 <text x="425" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#126a5c">传统水银体温计（缩口，只升不降）</text>
 <circle cx="322" cy="71" r="11" fill="#c95d2e"/>
 <rect x="332" y="58" width="205" height="26" rx="13" fill="#fff" stroke="#24486e" stroke-width="1.6"/>
 <path d="M338 64 Q344 71 338 78" fill="none" stroke="#c95d2e" stroke-width="2.5"/>
 <rect x="346" y="67" width="122" height="8" rx="4" fill="#c95d2e"/>
 <g font-size="8.5" fill="#5b6c7a"><text x="350" y="98">35</text><text x="395" y="98">37</text><text x="440" y="98">39</text><text x="505" y="98">42℃</text></g>
 <text x="425" y="122" text-anchor="middle" font-size="10" fill="#c95d2e" font-weight="700">细缩口：示数只升不降，测量前需用力甩</text>
 <text x="425" y="140" text-anchor="middle" font-size="9.5" fill="#5b6c7a">原 38.0℃ 未甩：测 37.2℃ 仍 38.0℃；测 38.5℃ 升至 38.5℃</text>
 <text x="35" y="176" font-size="9.5" fill="#5b6c7a">例：冰水 5℃、沸水 95℃，示数 23℃ → t真 = (23−5)/(95−5)×100 = 20℃；示数等于真值时 t = 50℃</text>
 </svg>`,
 points:[
  '<b>1. 不准温度计「比例法」（刻度均匀、示数稳定）：</b>1 标准大气压下，纯冰水混合物 t₀、纯水沸腾 t₁₀₀；比例式 t真/100 = (t示−t₀)/(t₁₀₀−t₀)；求示数 t示 = t₀ + (t真/100)(t₁₀₀−t₀)。',
  '<b>2. 常考算示数（记方法不背数）：</b>冰水 5℃、沸水 95℃，测得示数 23℃：t真 = [(23−5)/(95−5)]×100 = 20℃；示数等于真值：t = 50℃。',
  '<b>3. 传统水银体温计（有缩口，限量程）：</b>可离开人体读数；未甩先测：新示数取「原示数与所测温度中的较大值」（高于原值才升，低于不变）。'
 ],
 tip:'不准温度计列「真温差 ÷ 100 = 示数差 ÷ 总示数差」；水银体温计没甩就测：只升不降！',
 warn:'先确认冰水混合物与沸水对应的两个端点，不要直接拿 t示 − t₀ 当真实温度。'
},
{
 no:4,title:'晶体熔化曲线与套管沸腾',sub:'1 标准大气压：冰熔点 0℃，水沸点 100℃',
 svg:`<svg viewBox="0 0 640 195" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="晶体与非晶体熔化曲线、套管烧杯与沸腾气泡示意图">
 <rect width="640" height="195" fill="#fbfdfb"/>
 <text x="160" y="17" text-anchor="middle" font-size="11.5" font-weight="700" fill="#126a5c">晶体与非晶体熔化 T-t 对比</text>
 <line x1="45" y1="148" x2="295" y2="148" stroke="#5b6c7a" stroke-width="1.5"/><line x1="45" y1="148" x2="45" y2="34" stroke="#5b6c7a" stroke-width="1.5"/>
 <text x="34" y="36" font-size="9" fill="#5b6c7a">T/℃</text><text x="282" y="161" font-size="9" fill="#5b6c7a">t/min</text>
 <line x1="45" y1="92" x2="235" y2="92" stroke="#9fb3aa" stroke-width="1" stroke-dasharray="4 3"/>
 <text x="34" y="95" font-size="9" fill="#126a5c">T熔</text>
 <line x1="55" y1="132" x2="105" y2="92" stroke="#126a5c" stroke-width="2.2"/>
 <line x1="105" y1="92" x2="195" y2="92" stroke="#c95d2e" stroke-width="2.8"/>
 <line x1="195" y1="92" x2="255" y2="50" stroke="#126a5c" stroke-width="2.2"/>
 <line x1="55" y1="132" x2="265" y2="36" stroke="#9fb3aa" stroke-width="1.5" stroke-dasharray="5 3"/>
 <g font-size="8.5" fill="#24486e"><text x="52" y="143">A</text><text x="100" y="86">B</text><text x="192" y="86">C</text><text x="255" y="45">D</text>
 <text x="55" y="120" fill="#126a5c">固态升温</text><text x="112" y="85" fill="#c95d2e">BC 固液共存</text><text x="112" y="105" fill="#c95d2e">吸热温度不变</text>
 <text x="202" y="112" fill="#126a5c">液态升温</text><text x="155" y="52" fill="#8a9aa5">非晶体（无固定熔点）</text></g>
 <text x="405" y="17" text-anchor="middle" font-size="11.5" font-weight="700" fill="#126a5c">同压敞口纯水套管</text>
 <rect x="358" y="52" width="94" height="76" fill="#eaf4fa" stroke="#24486e" stroke-width="1.5"/>
 <line x1="360" y1="72" x2="450" y2="72" stroke="#5b9bc4" stroke-width="1.4"/>
 <rect x="383" y="34" width="44" height="70" fill="#fff" stroke="#c95d2e" stroke-width="1.5"/>
 <line x1="385" y1="72" x2="425" y2="72" stroke="#5b9bc4" stroke-width="1.4"/>
 <text x="405" y="88" text-anchor="middle" font-size="9" fill="#c95d2e">100℃</text>
 <path d="M405 142 Q398 133 405 128 Q412 133 405 142 Z" fill="#e26b3a"/>
 <rect x="399" y="142" width="12" height="5" rx="2" fill="#8a5812"/>
 <text x="405" y="158" text-anchor="middle" font-size="8.5" fill="#c95d2e">外水沸腾｜内水不沸腾</text>
 <text x="525" y="17" text-anchor="middle" font-size="11.5" font-weight="700" fill="#126a5c">水沸腾气泡对比</text>
 <rect x="486" y="52" width="52" height="74" fill="#eaf4fa" stroke="#24486e" stroke-width="1.2"/>
 <circle cx="512" cy="112" r="5" fill="#fff" stroke="#24486e"/><circle cx="512" cy="90" r="3" fill="#fff" stroke="#24486e"/><circle cx="512" cy="64" r="2" fill="#fff" stroke="#24486e"/>
 <rect x="560" y="52" width="52" height="74" fill="#eaf4fa" stroke="#24486e" stroke-width="1.2"/>
 <circle cx="586" cy="112" r="2" fill="#fff" stroke="#24486e"/><circle cx="586" cy="90" r="4" fill="#fff" stroke="#24486e"/><circle cx="586" cy="64" r="6" fill="#fff" stroke="#24486e"/>
 <text x="512" y="140" text-anchor="middle" font-size="8.5" fill="#5b6c7a">沸腾前：变小</text><text x="586" y="140" text-anchor="middle" font-size="8.5" fill="#126a5c">沸腾时：变大</text>
 <text x="45" y="180" font-size="9.5" fill="#c95d2e" font-weight="700">沸腾两条件：① 达沸点；② 能继续吸热。晶体在熔点可能是固、液或固液共存！同压套管内水无温差不能吸热，不沸腾。</text>
 </svg>`,
 points:[
  '<b>1. 晶体 vs 非晶体熔化与凝固：</b>一定气压下，晶体有固定熔点：B 开始熔化，BC 段固液共存、继续吸热、温度不变，C 全熔；同压凝固点 = 熔点；非晶体无固定熔点，熔化时吸热温度持续上升。',
  '<b>2. 水沸腾气泡变化（常考选填）：</b>临近沸腾：水蒸气气泡上升遇冷液化变小；沸腾时：上下水温均匀，气泡上升变大至水面破裂。',
  '<b>3. 套管 / 烧杯（持续沸腾、熔化两条件）：</b>两条件：① 达沸点（或熔点）；② 能继续吸热；同压敞口试管烧杯：内水达 100℃ 与外水同温，无温差不吸热不会沸腾；换沸点 78℃ 的乙醚则能沸腾。'
 ],
 tip:'沸腾须「达沸点 + 能继续吸热」；晶体熔化须「达熔点 + 继续吸热」。',
 warn:'晶体在熔点时可能是固、液或固液共存！同压纯水套管内水无温差不能吸热，不会沸腾。'
},
{
 no:5,title:'光的折射与视深偏高',sub:'空气与水/玻璃斜射发生折射，空气侧角较大',
 svg:`<svg viewBox="0 0 640 195" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="岸上看鱼视深变浅与平行玻璃砖光路图">
 <rect width="640" height="195" fill="#fbfdfb"/>
 <text x="170" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#126a5c">岸上看鱼：视深变浅</text>
 <rect x="35" y="65" width="270" height="90" fill="#eaf4fa"/>
 <line x1="35" y1="65" x2="305" y2="65" stroke="#24486e" stroke-width="2"/>
 <text x="45" y="58" font-size="9.5" fill="#24486e">空气</text><text x="45" y="150" font-size="9.5" fill="#24486e">水</text>
 <line x1="170" y1="40" x2="170" y2="148" stroke="#9fb3aa" stroke-width="1.2" stroke-dasharray="4 3"/>
 <circle cx="120" cy="128" r="5" fill="#c95d2e"/><text x="60" y="132" font-size="9" fill="#c95d2e">实际鱼 B（深）</text>
 <circle cx="120" cy="81" r="4" fill="none" stroke="#c95d2e"/><text x="62" y="84" font-size="9" fill="#c95d2e">虚像 B′（变浅）</text>
 <path d="M120 128 L170 65 L255 38" fill="none" stroke="#c95d2e" stroke-width="2"/>
 <polygon points="255,38 244,40 249,50" fill="#c95d2e"/>
 <line x1="170" y1="65" x2="120" y2="81" stroke="#c95d2e" stroke-width="1.4" stroke-dasharray="4 3"/>
 <path d="M235 42 Q255 32 270 42" fill="none" stroke="#24486e" stroke-width="1.6"/><text x="272" y="42" font-size="9" fill="#24486e">人眼</text>
 <text x="180" y="33" font-size="9" fill="#c95d2e">空气侧角大 i&gt;r</text>
 <text x="180" y="134" font-size="9" fill="#c95d2e">叉鱼瞄下方 ↓</text>
 <text x="465" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#126a5c">两面平行玻璃砖：出射光平行、仅侧移</text>
 <rect x="365" y="58" width="200" height="68" fill="#eaf4fa" stroke="#24486e" stroke-width="1.5"/>
 <line x1="405" y1="38" x2="405" y2="80" stroke="#9fb3aa" stroke-width="1" stroke-dasharray="3 3"/>
 <line x1="465" y1="104" x2="465" y2="145" stroke="#9fb3aa" stroke-width="1" stroke-dasharray="3 3"/>
 <path d="M340 40 L405 58 L465 126 L530 144" fill="none" stroke="#c95d2e" stroke-width="2"/>
 <polygon points="530,144 519,139 522,150" fill="#c95d2e"/>
 <line x1="340" y1="40" x2="530" y2="144" stroke="#9fb3aa" stroke-width="1" stroke-dasharray="3 3"/>
 <text x="465" y="157" text-anchor="middle" font-size="9" fill="#5b6c7a">两侧均为空气，出射光 ∥ 原入射光</text>
 <text x="40" y="180" font-size="9.5" fill="#c95d2e" font-weight="700">箭头从鱼指向眼，反向延长画虚线不带箭头！岸看水浅、水看岸高。</text>
 </svg>`,
 points:[
  '<b>1. 规律速记「斜射时，空气侧角较大」：</b>光在空气与水或玻璃间斜射发生折射，不论哪边入射，始终空气侧与法线的夹角更大；垂直界面入射时方向不变，入射角 = 折射角 = 0°。',
  '<b>2. 岸上看鱼 vs 水中看岸（画两条光线定像点）：</b>岸上看鱼：光从鱼射向人眼，折射远离法线→视深变浅（虚像在上方），叉鱼瞄准所见的下方；水中看树上/鸟：光从岸上入水折向法线→视高增大（虚像偏高）。',
  '<b>3. 两面平行玻璃砖：</b>外侧介质相同，斜射穿过两平行面：出射光线与原入射光线平行，仅发生侧移。'
 ],
 tip:'「斜射空气侧角大」；岸看水浅、水看岸高。',
 warn:'画「岸上看鱼」箭头要从鱼指向眼，反向延长线用虚线且不标箭头，画反直接扣分。'
},
{
 no:6,title:'平面镜成像与反射作图',sub:'像物等大、关于镜面对称、连线垂直镜面、虚像',
 svg:`<svg viewBox="0 0 640 195" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="平面镜对称作图和反射进眼光路图">
 <rect width="640" height="195" fill="#fbfdfb"/>
 <text x="165" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#126a5c">① 已知物 AB 作像 A′B′（对称法）</text>
 <line x1="165" y1="38" x2="165" y2="150" stroke="#24486e" stroke-width="3"/>
 <text x="170" y="46" font-size="9" fill="#5b6c7a">平面镜</text>
 <path d="M100 122 L120 70" stroke="#c95d2e" stroke-width="2.2"/><polygon points="120,70 111,78 121,81" fill="#c95d2e"/>
 <text x="90" y="126" font-size="10" fill="#c95d2e" font-weight="700">A</text><text x="90" y="92" font-size="10" fill="#c95d2e" font-weight="700">B</text>
 <line x1="100" y1="122" x2="230" y2="122" stroke="#9fb3aa" stroke-dasharray="4 3"/>
 <path d="M230 122 L210 70" stroke="#c95d2e" stroke-width="2" stroke-dasharray="5 3"/>
 <polygon points="210,70 219,78 209,81" fill="#c95d2e"/>
 <text x="234" y="126" font-size="10" fill="#c95d2e" font-weight="700">A′</text><text x="234" y="92" font-size="10" fill="#c95d2e" font-weight="700">B′（虚像）</text>
 <text x="40" y="168" font-size="9" fill="#5b6c7a">实线画物、虚线画像；像与物到镜面距离相等</text>
 <text x="455" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#126a5c">② S 经镜面反射进入人眼 P</text>
 <line x1="400" y1="118" x2="620" y2="118" stroke="#24486e" stroke-width="3"/>
 <line x1="482.5" y1="86" x2="482.5" y2="150" stroke="#9fb3aa" stroke-width="1.2" stroke-dasharray="3 3"/>
 <circle cx="390" cy="62" r="3.5" fill="#126a5c"/><text x="374" y="56" font-size="10" fill="#126a5c" font-weight="700">S</text>
 <circle cx="390" cy="174" r="3.5" fill="none" stroke="#c95d2e"/><text x="350" y="164" font-size="9.5" fill="#c95d2e">S′（虚像）</text>
 <circle cx="575" cy="62" r="3.5" fill="#126a5c"/><text x="582" y="58" font-size="9.5" fill="#126a5c">P(眼)</text>
 <line x1="390" y1="62" x2="482.5" y2="118" stroke="#c95d2e" stroke-width="2"/>
 <polygon points="482.5,118 471,114 476,106" fill="#c95d2e"/>
 <line x1="482.5" y1="118" x2="575" y2="62" stroke="#c95d2e" stroke-width="2"/>
 <polygon points="575,62 564,64 569,73" fill="#c95d2e"/>
 <line x1="390" y1="174" x2="575" y2="62" stroke="#c95d2e" stroke-width="1.4" stroke-dasharray="5 3"/>
 <circle cx="482.5" cy="118" r="3" fill="#126a5c"/><text x="488" y="132" font-size="9" fill="#126a5c">O(入射点)</text>
 <text x="40" y="186" font-size="9.5" fill="#c95d2e" font-weight="700">实线带箭头=实际光线；虚像、法线、反向延长线全用虚线不标箭头。先对称 S′，再连 S′P 定 O！</text>
 </svg>`,
 points:[
  '<b>1. 像的大小只由物体决定：</b>像物等大，关于镜面对称，与物距远近、镜子大小无关；镜面所在平面不变时，平移或倾斜镜，像的位置大小不变（视野范围可能变）。',
  '<b>2. 反射进眼作图「先对称、再连线」：</b>先作像点 S′ → 连 S′P 交实际镜面于入射点 O → 补 SO；实际光线用实线带箭头；虚像、法线、延长线全用虚线（不标箭头）。',
  '<b>3. 两大高频变式（靠近 &amp; 镜中时钟）：</b>人垂直靠近镜面 d，像也靠近 d，像与人距离缩短 2d；12 小时指针左右镜像：实际时刻 = 12:00 − 镜中时刻（12 小时循环）。'
 ],
 tip:'反射进眼作图三步：先对称作像 → 连像与眼定入射点 → 补入射光线。',
 warn:'反射角等于入射角，叙述要「反射角等于入射角」；虚像、法线、延长线画成实线容易扣分。'
},
{
 no:7,title:'运动学 s-t 与 v-t 双图像',sub:'同一直线单向运动（v&gt;0），读图先看纵轴！',
 svg:`<svg viewBox="0 0 640 195" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="s-t 与 v-t 双图像对照图">
 <rect width="640" height="195" fill="#fbfdfb"/>
 <text x="165" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#126a5c">位置—时间 s-t（交点 = 相遇）</text>
 <line x1="45" y1="148" x2="295" y2="148" stroke="#5b6c7a" stroke-width="1.5"/><line x1="45" y1="148" x2="45" y2="36" stroke="#5b6c7a" stroke-width="1.5"/>
 <text x="30" y="38" font-size="9" fill="#5b6c7a">s/m</text><text x="285" y="162" font-size="9" fill="#5b6c7a">t/s</text>
 <text x="35" y="96" font-size="9" fill="#5b6c7a">s₀</text>
 <line x1="50" y1="148" x2="265" y2="55" stroke="#126a5c" stroke-width="2.2"/>
 <line x1="50" y1="92" x2="275" y2="92" stroke="#24486e" stroke-width="2.2"/>
 <circle cx="180" cy="92" r="4" fill="#c95d2e"/>
 <line x1="180" y1="92" x2="180" y2="148" stroke="#c95d2e" stroke-width="1" stroke-dasharray="3 3"/>
 <text x="186" y="82" font-size="9.5" fill="#c95d2e" font-weight="700">P：位置相同（相遇）</text>
 <text x="196" y="50" font-size="9" fill="#126a5c">甲（匀速，越陡越快）</text><text x="230" y="106" font-size="9" fill="#24486e">乙（静止）</text>
 <text x="460" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#126a5c">速度—时间 v-t（交点 = 速度相等）</text>
 <line x1="340" y1="148" x2="595" y2="148" stroke="#5b6c7a" stroke-width="1.5"/><line x1="340" y1="148" x2="340" y2="36" stroke="#5b6c7a" stroke-width="1.5"/>
 <text x="322" y="38" font-size="9" fill="#5b6c7a">v/(m/s)</text><text x="585" y="162" font-size="9" fill="#5b6c7a">t/s</text>
 <line x1="345" y1="92" x2="575" y2="92" stroke="#24486e" stroke-width="2.2"/>
 <line x1="345" y1="148" x2="555" y2="55" stroke="#126a5c" stroke-width="2.2"/>
 <circle cx="472" cy="92" r="4" fill="#c95d2e"/>
 <line x1="472" y1="92" x2="472" y2="148" stroke="#c95d2e" stroke-width="1" stroke-dasharray="3 3"/>
 <polygon points="472,92 555,92 555,55" fill="#e8f5ef" opacity=".9"/>
 <text x="478" y="84" font-size="9.5" fill="#c95d2e" font-weight="700">Q：速度相等（不一定相遇）</text>
 <text x="505" y="110" font-size="9" fill="#126a5c">面积 Δs = 路程</text>
 <text x="350" y="106" font-size="9" fill="#24486e">水平=匀速</text>
 <text x="40" y="180" font-size="9.5" fill="#c95d2e" font-weight="700">s-t 水平线是静止，v-t 水平线(v&gt;0)是匀速！v-t 交点只表示速度相等，不一定相遇。</text>
 </svg>`,
 points:[
  '<b>1. 读图第一步：先看纵轴是 s 还是 v！</b>s-t 图（同标度）：斜直线 = 匀速（越陡越快）；水平线 = 静止；曲线 = 变速；v-t 图（v&gt;0 单向）：v&gt;0 水平线 = 匀速（重合 t 轴 = 静止）；斜上加速、斜下减速，匀速矩形面积 = vt。',
  '<b>2. 两线交点 &amp; 面积辨析（严防混用）：</b>同图交点：s-t 图交点 = 位置相同（相遇）；v-t 图交点 = 速度相等（不一定相遇，另看位置）；纵截距看纵轴含义（初位置或初速度）。',
  '<b>3. 同一直线相对运动判别：</b>同向相对速度取差，反向取和；同速同向相对静止。'
 ],
 tip:'先看纵轴！s-t 交点=相遇，v-t 交点=速度相等；v-t 图线与 t 轴围成面积=路程。',
 warn:'「s-t 水平 = 静止」和「v-t 水平 = 匀速」最容易写反；v-t 相交绝不能直接答「相遇」。'
},
{
 no:8,title:'声波波形与回声测距',sub:'同标度与波段条件；15℃ 空气声速取 340 m/s',
 svg:`<svg viewBox="0 0 640 195" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="示波器波形对比与汽车鸣笛回声测距示意图">
 <rect width="640" height="195" fill="#fbfdfb"/>
 <text x="165" y="16" text-anchor="middle" font-size="11.5" font-weight="700" fill="#126a5c">同时同标度波形对比（示波器）</text>
 <rect x="35" y="26" width="265" height="32" fill="#fff" stroke="#d9e2dc"/><path d="M40 42 Q55 27 70 42 T100 42 T130 42 T160 42 T190 42 T220 42 T250 42 T290 42" fill="none" stroke="#126a5c" stroke-width="1.8"/>
 <text x="307" y="46" font-size="9" fill="#5b6c7a">甲</text><text x="40" y="66" font-size="8.5" fill="#5b6c7a">基准波</text>
 <rect x="35" y="72" width="265" height="32" fill="#fff" stroke="#d9e2dc"/><path d="M40 88 Q55 64 70 88 T100 88 T130 88 T160 88 T190 88 T220 88 T250 88 T290 88" fill="none" stroke="#c95d2e" stroke-width="1.8"/>
 <text x="307" y="92" font-size="9" fill="#c95d2e">乙</text><text x="40" y="112" font-size="8.5" fill="#c95d2e">振幅大 → 响度大</text>
 <rect x="35" y="118" width="265" height="32" fill="#fff" stroke="#d9e2dc"/><path d="M40 134 Q49 120 58 134 T76 134 T94 134 T112 134 T130 134 T148 134 T166 134 T184 134 T202 134 T220 134 T238 134 T256 134 T274 134 T292 134" fill="none" stroke="#24486e" stroke-width="1.8"/>
 <text x="307" y="138" font-size="9" fill="#24486e">丙</text><text x="40" y="158" font-size="8.5" fill="#24486e">变密 → 音调高</text>
 <text x="480" y="16" text-anchor="middle" font-size="11.5" font-weight="700" fill="#126a5c">汽车匀速直向静止山崖鸣笛（v车 &lt; v声）</text>
 <rect x="360" y="46" width="240" height="8" fill="#dfe8e2" stroke="#126a5c"/>
 <rect x="585" y="30" width="12" height="78" fill="#8a5812"/>
 <rect x="370" y="53" width="36" height="18" rx="3" fill="none" stroke="#24486e" stroke-dasharray="3 2"/>
 <rect x="425" y="53" width="36" height="18" rx="3" fill="#eaf1fa" stroke="#24486e"/>
 <text x="388" y="66" text-anchor="middle" font-size="7.5" fill="#5b6c7a">鸣笛处</text><text x="443" y="66" text-anchor="middle" font-size="7.5" fill="#24486e">听回声处</text>
 <line x1="406" y1="42" x2="585" y2="42" stroke="#c95d2e" stroke-width="2"/><polygon points="585,42 575,37 575,47" fill="#c95d2e"/>
 <text x="495" y="37" text-anchor="middle" font-size="8.5" fill="#c95d2e">s声 = v声·t</text>
 <line x1="388" y1="82" x2="443" y2="82" stroke="#24486e" stroke-width="1.8"/><polygon points="443,82 434,78 434,86" fill="#24486e"/>
 <text x="415" y="94" text-anchor="middle" font-size="8" fill="#24486e">s车=v车·t</text>
 <line x1="461" y1="104" x2="585" y2="104" stroke="#c95d2e" stroke-width="1.6"/>
 <polygon points="461,104 470,100 470,108" fill="#c95d2e"/><polygon points="585,104 576,100 576,108" fill="#c95d2e"/>
 <text x="523" y="100" text-anchor="middle" font-size="8" fill="#c95d2e">听回声处距山 s₁</text>
 <line x1="370" y1="124" x2="585" y2="124" stroke="#126a5c" stroke-width="1.6"/>
 <polygon points="370,124 379,120 379,128" fill="#126a5c"/><polygon points="585,124 576,120 576,128" fill="#126a5c"/>
 <text x="477" y="120" text-anchor="middle" font-size="8" fill="#126a5c">鸣笛处距山 s₀</text>
 <text x="360" y="146" font-size="9" fill="#126a5c" font-weight="700">s₀ = (v声+v车)t/2　｜　s₁ = (v声−v车)t/2</text>
 <text x="40" y="186" font-size="9.5" fill="#c95d2e" font-weight="700">核心几何关系 s₀+s₁ = v声·t；静止回声 s = ½v声 t；汽车远离山崖时上两式加减号互换！</text>
 </svg>`,
 points:[
  '<b>1. 示波器波形「三看」（同标度、同接收条件）：</b>看疏密（相同时间振动次数）→ 音调（越密越高）；看高低（振幅，其他条件同）→ 响度；单周期形状 → 音色。',
  '<b>2. 静止回声测距（别忘除以 2）：</b>声源与反射面静止，声音往返：s = ½ v声 t。',
  '<b>3. 汽车匀速直向静止山崖鸣笛（v车 &lt; v声）：</b>鸣笛处距山 s₀ = (v声 + v车)t/2；听回声处距山 s₁ = (v声 − v车)t/2。'
 ],
 tip:'波形三看：疏密→音调、振幅→响度、形状→音色；回声距离记得除以 2。',
 warn:'同介质条件下声速与响度无关！若汽车匀速远离山崖鸣笛，上两式加减号恰好互换。'
}
];
