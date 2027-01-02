// Coordinates and label offsets share one viewBox so labels scale with their points.
const lessons = [
  {
    name:'倍长中线', cue:'见中点，延一倍，连一线，造全等。', when:'有中线或中点，要求中线的范围，或想比较分散在两处的线段。',
    points:{A:[130,25,0,-8],B:[35,111,-10,5],C:[255,111,10,5],D:[145,111,9,16],E:[160,197,10,5]}, lines:['ABCA','BC','AD'], red:['DE','BE'], marks:['BD:1','DC:1','AD:2','DE:2'],
    draw:'延长 AD 到 E，<strong>使 DE＝AD</strong>，连接 BE。绕 D 转 180°，A、C 分别与 E、B 重合。',
    proof:['D 是 BC 的中点，所以 BD＝CD。','∠ADC＝∠EDB（对顶角），AD＝ED（作法）。','△ADC≌△EDB（SAS），所以 <strong>BE＝AC</strong>，∠DEB＝∠CAD。'],
    result:'在 △ABE 中用三边关系，把 BE 换成 AC、AE 换成 2AD，得 |AB－AC|＜2AD＜AB＋AC。原图下界写作 AB－AC，取绝对值可同时涵盖 AB＜AC。',
    example:'AB＝5，AC＝3，AD 是中线，求 AD 的范围。由 5－3＜2AD＜5＋3，三项同除以 2，得 <strong>1＜AD＜4</strong>。', mistakes:'漏写 DE＝AD，或求出 2AD 的范围就停笔。', practice:'△ABC 中，AD 是中线，E 在 AC 上，BE 交 AD 于 F，AE＝EF。求证 AC＝BF。', hint:'倍长 AD 到 G，连接 BG。先证 BG＝AC 且 BG∥AC，再用 △AEF 的等底角证明 BG＝BF。'
  },
  {
    name:'角平分线',cue:'图中有角平分线，可向两边作垂线。',when:'已知角平分线，线上有一点，题目涉及到角两边的距离或垂线。',
    points:{O:[28,174,-9,12],A:[262,174,9,6],B:[136,30,8,-4],P:[148,114,9,-6],M:[148,174,0,16],N:[100,78,-10,-4],X:[225,75.5]},lines:['BOA','OX'],red:['PM','PN'],right:['OMP','ONP'],
    draw:'过 P 作 PM⊥OA 于 M，<strong>PN⊥OB 于 N</strong>，写清两个垂足。这里的距离指垂线段的长度。',proof:['∠MOP＝∠NOP（角平分线），∠OMP＝∠ONP＝90°。','OP＝OP（公共边），所以 △OPM≌△OPN（AAS）。','对应边相等，<strong>PM＝PN</strong>，OM＝ON。'],result:'PM＝PN，OM＝ON。还可考虑在两边截取等长线段（SAS），或延长垂线交另一边，寻找等腰三角形和中点。',
    example:'Rt△ABC 中，∠C＝90°，AC＝BC，AD 平分 ∠BAC，D 在 BC 上，DE⊥AB 于 E，AB＝10。△ACD≌△AED，故 DE＝DC、AE＝AC＝BC。△DEB 周长＝DE＋DB＋EB＝BC＋EB＝AE＋EB＝<strong>10</strong>。',mistakes:'直接写 PM＝PN，却没有说明垂直关系。截取等长线段时要写清与哪条线段相等。',practice:'AB＝AC，∠A＝90°，BD 平分 ∠ABC 且交 AC 于 D。CE⊥BD 于 E。求证 BD＝2CE。',hint:'延长 CE 与直线 BA 交于 F，利用角平分线两侧的全等关系，再比较 CF 与 BD。'
  },
  {
    name:'截长补短',cue:'长的截一段，短的补一段，把“和”变成“相等”。',when:'结论形如一条线段等于另外两条之和，三段不共线，常伴角平分线。',
    points:{A:[165,66.47,0,-9],B:[30,144.41,-9,6],C:[210,144.41,9,0],D:[144.12,144.41,-4,16],E:[87.06,111.47,-6,-8],F:[242.94,201.46,8,6]},lines:['ABCA','AD'],red:['ED'],blue:['CF','DF'],
    draw:'截长法：在 AB 上取 E，<strong>使 AE＝AC</strong>，连接 ED。补短法：延长 AC 到 F，<strong>使 CF＝CD</strong>，连接 DF。图中红虚线对应截长，蓝虚线对应补短。',proof:['已知 ∠C＝2∠B，AD 平分 ∠BAC。用截长法，AE＝AC，∠EAD＝∠CAD，AD＝AD。','△AED≌△ACD（SAS），所以 DE＝DC，∠AED＝∠C＝2∠B。','∠AED＝∠B＋∠EDB（外角），故 ∠EDB＝∠B，<strong>EB＝ED＝DC</strong>。'],result:'AB＝AE＋EB＝AC＋CD。',example:'△ABC 中，∠C＝2∠B，AD 平分 ∠BAC，AC＝4，CD＝3。由上式得 <strong>AB＝4＋3＝7</strong>。',mistakes:'截长时取点要在长线段上，补短时须写明 CF＝CD。',practice:'AB∥CD，AE、DE 分别平分 ∠BAD、∠ADC，E 在 BC 上。求证 AD＝AB＋CD。',hint:'按原题的凸四边形构型，在 AD 上取 AF＝AB，连接 EF，用两次全等分别得到 BE＝EF 和 DF＝CD。'
  },
  {
    name:'手拉手',cue:'等腰共顶点，手拉手相连；左手拉左手，全等必出现。',when:'两个等腰三角形共用一个顶点，两个顶角相等，图示为两个等边三角形。',points:{A:[24,158,-8,12],B:[91,41.95,0,-8],C:[158,158,0,17],D:[206,74.86,4,-8],E:[254,158,10,8],O:[164.1051,93.9981,1,-7]},lines:['ABCA','CDEC'],red:['AD','BE'],draw:'先找共同顶点 C，分清两组对应端点，<strong>连接 AD、BE</strong>，记交点为 O。',proof:['CA＝CB，CD＝CE，∠ACB＝∠DCE。','两个相等的角都加上 ∠BCD，得 ∠ACD＝∠BCE。','△ACD≌△BCE（SAS），所以 <strong>AD＝BE</strong>，∠CAD＝∠CBE。'],result:'两条连线等长，所成的对应夹角等于顶角。图中绕 C 旋转 60° 可使 △ACD 与 △BCE 重合；OC 平分 ∠AOE。',example:'等边 △ABC、△CDE 中，A、C、E 共线。AD 与 BE 交于 O。由 ∠CAD＝∠CBE，在 △AOB 中，∠BAO＋∠ABO＝∠BAC＋∠ABC＝120°，故 <strong>∠AOB＝60°</strong>。',mistakes:'连成 AE、BD 会改变对应关系。写 ∠ACD＝∠BCE 时要交代等角加同角。',practice:'正方形 ABCD、CEFG 共顶点 C，按相应旋转方向连接 BE、DG。求证 BE＝DG 且 BE⊥DG。',hint:'用 SAS 证 △BCE≌△DCG。对应边等长，旋转角为 90°。'
  },
  {
    name:'一线三等角',cue:'一线三等角，外角来搭桥；再有一边等，全等跑不了。',when:'直线上出现三个相等的角，或等腰直角三角形的直角顶点在直线上；坐标题中常见旋转 90°。',points:{A:[70,87,-8,-3],B:[229,26,7,-6],C:[180,136,0,18],D:[70,136,0,18],E:[229,136,0,18],L:[24,136],R:[266,136,4,-5,'ℓ']},lines:['ABCA','LR'],red:['AD','BE'],right:['ADC','CEB','ACB'],draw:'从 A、B 向直线 ℓ 作垂线，垂足分别为 D、E，<strong>补出另两个直角</strong>，形成 K 字型。',proof:['∠ADC＝∠CEB＝90°。∠CAD 与 ∠BCE 都是 ∠ACD 的余角。','AC＝CB，所以 △ADC≌△CEB（AAS）。','对应直角边相等，<strong>AD＝CE，CD＝BE</strong>。'],result:'C 在 D、E 之间时，DE＝DC＋CE＝AD＋BE。等角也可以是 60° 或 45°，还须找到对应边相等。',example:'点 B(3, 1) 绕原点逆时针旋转 90° 到 C。向 x 轴作垂线，两直角三角形全等。横纵坐标交换，原纵坐标取相反数作新横坐标，故 <strong>C(−1, 3)</strong>。',mistakes:'只证角相等还缺对应边。直线穿过三角形时，先查垂足次序，再判断该取和还是差。',practice:'∠ACB＝90°，AC＝BC，直线 ℓ 过 C 且穿过 △ABC，AD⊥ℓ，BE⊥ℓ。试求 DE 与 AD、BE 的关系。',hint:'两三角形仍由 AAS 全等，垂足在 C 的同侧，DE＝|AD－BE|。'
  },
  {
    name:'半角模型',cue:'半角模型要旋转，邻边相等是关键。',when:'正方形中出现 45°，两条射线在大角内夹出半角，大角的两条邻边相等。',points:{A:[100,32,-8,-6],B:[100,176,-4,16],C:[244,176,7,13],D:[244,32,7,-5],E:[148,176,0,17],F:[244,104,10,4],G:[28,176,-5,16]},lines:['ABCDA','AEFA'],red:['AG','GB'],draw:'延长 CB 到 G，<strong>使 BG＝DF</strong>，连接 AG。相当于将 △ADF 绕 A 旋转 90°。',proof:['AB＝AD，∠ABG＝∠ADF＝90°，BG＝DF，所以 △ABG≌△ADF（SAS）。','AG＝AF，∠BAG＝∠DAF。∠GAE＝∠BAG＋∠BAE＝90°－∠EAF＝45°。','AE 是公共边，所以 △GAE≌△FAE（SAS）。故 <strong>EF＝GE＝BE＋DF</strong>。'],result:'EF＝BE＋DF；△CEF 的周长等于正方形边长的 2 倍；A 到直线 EF 的距离等于边长。',example:'正方形 ABCD 中，∠EAF＝45°，BE＝2，DF＝3。EF＝5。设边长为 a，在 Rt△CEF 中，(a－2)²＋(a－3)²＝25。得 a＝6 或 −1，舍去负根，<strong>边长为 6</strong>。',mistakes:'须由作法说明 G、B、E 共线，并用角的运算得到 ∠GAE＝45°。',practice:'正方形边长为 6，E、F 分别在 BC、CD 上，∠EAF＝45°。求 △CEF 的周长。',hint:'CE＋EF＋CF＝CE＋BE＋DF＋CF＝2×6＝12。'
  },
  {
    name:'对角互补',cue:'对角互补角平分，双垂一作全等生。',when:'四边形 ODCE 有一组对角互补，C 在 ∠AOB 的平分线上，题目询问长度和或面积是否为定值。',points:{O:[50,181,-10,10],A:[257,181,9,4],B:[50,24,-9,4],C:[142,89,7,-5],M:[142,181,0,17],N:[50,89,-12,4],D:[180,181,4,17],E:[50,127,-12,5]},lines:['BOA','OC','ECD'],red:['CM','CN'],right:['OMC','ONC'],fill:'OMCN',draw:'过 C 作 CM⊥OA 于 M，<strong>CN⊥OB 于 N</strong>。主图中 ∠AOB＝90°，OMCN 为正方形。',proof:['C 在角平分线上，故 CM＝CN，OM＝ON。','由 ∠DCE＝∠MCN，同减 ∠MCE 得 ∠DCM＝∠ECN；∠CMD＝∠CNE＝90°。','△CMD≌△CNE（ASA），所以 <strong>CD＝CE，DM＝EN</strong>。'],result:'按图中点序，OD＋OE＝(OM＋MD)＋(ON－NE)＝2OM，四边形 ODCE 与正方形 OMCN 面积相等。长度和在 90°、120°、60° 三类中分别为 √2·OC、OC、√3·OC。',example:'∠AOB＝120°，OC 平分 ∠AOB，OC＝4，∠DCE＝60°。∠MOC＝60°，OM＝OC/2＝2，故 <strong>OD＋OE＝4</strong>。',mistakes:'先作垂线并证明全等，再写 CD＝CE。若 D 在反向延长线上，要重新判断和差。',practice:'∠AOB＝60°，OC 平分 ∠AOB，C 到 OA 的距离为 3，∠DCE＝120°。求 OD＋OE。',hint:'∠MOC＝30°，OM＝√3·CM＝3√3，所以 OD＋OE＝6√3。'
  },
  {
    name:'婆罗摩笈多',cue:'中点倍长证垂直，垂直双垂找中点。',when:'在 AB、AC 外侧作共直角顶点 A 的等腰直角三角形 ABE、ACF，已知 BC 的中点，要求证明垂直。',points:{A:[135,105,10,3],B:[75,165,-10,7],C:[215,145,10,6],E:[75,45,-9,0],F:[175,25,8,0],M:[145,155,10,10],P:[155,205,4,15],N:[121.154,35.77,-3,-8]},lines:['EAF','BAC','BC','EF','AM'],red:['AN','MP','BP'],right:['ENA'],draw:'延长 AM 到 P，<strong>使 MP＝AM</strong>，连接 BP。直线 AM 向另一侧延长交 EF 于 N。',proof:['BM＝CM，AM＝MP，对顶角相等，所以 △AMC≌△PMB（SAS）。BP＝AC＝AF，且 BP∥AC。','∠ABP 与 ∠EAF 都与 ∠BAC 互补，且 AB＝AE，所以 △ABP≌△EAF（SAS）。','<strong>EF＝AP＝2AM</strong>，∠BAP＝∠AEF。由 AB⊥AE 及图中角的位置，得到 AN⊥EF。'],result:'AN⊥EF，EF＝2AM。反过来，由垂直证中点可用两个 K 字型；△ABC 与 △AEF 面积相等。',example:'以 AB、AC 为直角边向外作等腰直角 △ABE、△ACF，中线 AM＝3。EF＝2AM，且 AM⊥EF，所以 <strong>EF＝6</strong>。',mistakes:'SAS 需要两组对应边的夹角。已知中点时倍长，已知垂直时考虑作两条垂线。',practice:'同样条件下，AD⊥BC 于 D，延长 DA 交 EF 于 N。求证 N 是 EF 的中点。',hint:'过 E、F 向 DN 作垂线，构成两个 K 字型，利用对应的垂线段长度证明 EN＝NF。'
  }
];

function diagram(model) {
  const point = name => model.points[name];
  const coords = ([x,y]) => `${x},${y}`;
  function path(names,color,dashed=false) {
    return `<polyline points="${[...names].map(name=>coords(point(name))).join(' ')}" fill="none" stroke="${color}" stroke-width="1.8" ${dashed?'stroke-dasharray="5 3"':''}/>`;
  }
  function unit(a,b) {
    const length=Math.hypot(b[0]-a[0],b[1]-a[1]);
    return [(b[0]-a[0])/length,(b[1]-a[1])/length];
  }
  function corner(names) {
    const [a,b,c]=[...names].map(point), u=unit(b,a), v=unit(b,c);
    const corners=[[1,0],[1,1],[0,1]].map(([i,j])=>coords([b[0]+6*(i*u[0]+j*v[0]),b[1]+6*(i*u[1]+j*v[1])]));
    return `<polyline points="${corners.join(' ')}" fill="none" stroke="#414c5b"/>`;
  }
  function ticks(spec) {
    const [line,count]=spec.split(':'),[a,b]=[...line].map(point),[ux,uy]=unit(a,b);
    return Array.from({length:Number(count)},(_,i)=>{
      const offset=(i-(Number(count)-1)/2)*4;
      const x=(a[0]+b[0])/2+offset*ux,y=(a[1]+b[1])/2+offset*uy;
      return `<line x1="${x-4*uy}" y1="${y+4*ux}" x2="${x+4*uy}" y2="${y-4*ux}" stroke="${count==='2'?'#ac2b35':'#27323e'}"/>`;
    }).join('');
  }
  const parts=[];
  if(model.fill) parts.push(`<polygon points="${[...model.fill].map(name=>coords(point(name))).join(' ')}" fill="#fff2b4"/>`);
  model.lines.forEach(line=>parts.push(path(line,'#27323e')));
  model.red.forEach(line=>parts.push(path(line,'#ae303b',line!=='BE'||model.name!=='倍长中线')));
  (model.blue||[]).forEach(line=>parts.push(path(line,'#365e96',true)));
  (model.right||[]).forEach(names=>parts.push(corner(names)));
  (model.marks||[]).forEach(mark=>parts.push(ticks(mark)));
  for(const [name,[x,y,dx,dy,label]] of Object.entries(model.points)) {
    if(dx!==undefined) parts.push(`<text x="${x+dx}" y="${y+dy}" text-anchor="middle" font-family="Georgia,serif" font-size="14">${label||name}</text>`);
  }
  if(model.name==='半角模型') parts.push('<text x="120" y="66" fill="#365e96" font-size="13">45°</text>');
  return `<svg class="diagram" role="img" aria-label="${model.name}辅助线图" viewBox="0 0 292 230">${parts.join('')}</svg>`;
}

const contents=document.getElementById('contents');
const lessonsRoot=document.getElementById('lessons');
lessons.forEach((model,i)=>{
  const id=`lesson-${i+1}`;
  contents.insertAdjacentHTML('beforeend',`<li><a href="#${id}"><b>${model.name}</b></a>　${model.cue}</li>`);
  const heading=text=>`<h3><span>${text}</span></h3>`;
  lessonsRoot.insertAdjacentHTML('beforeend',`<article class="paper" id="${id}"><h2>第 ${i+1} 讲　${model.name}</h2>${heading('① 看到这些，就想到它')}<p>${model.when}</p><div class="working">${diagram(model)}<div>${heading('② 辅助线怎么画')}<p>${model.draw}</p>${heading('③ 推理')}<ol>${model.proof.map(step=>`<li>${step}</li>`).join('')}</ol></div></div>${heading('④ 结论')}<p class="result">${model.result}</p>${heading('⑤ 例题')}<p>${model.example}</p><p class="mistake"><strong>易错点</strong>　${model.mistakes}</p>${heading('⑥ 自己试一试')}<p>${model.practice}</p><details><summary>查看提示</summary><p>${model.hint}</p></details><p><strong>${model.cue}</strong></p><a href="#overview">回到模型速查</a></article>`);
});
