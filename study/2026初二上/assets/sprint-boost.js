/* 八上期末冲刺页通用增强：随机 8 题 / 限时 8 分钟 / 只练选择 / 错题重做
   用法：在冲刺页内联脚本前引入本文件，并在其末尾调用 SPRINT_BOOST.init({...})
   不改动原题库与原作答记录；随机模式使用临时答案，错题重做答对后同步消化主记录。 */
window.SPRINT_BOOST = (function(){
  var cfg=null, active=false, mode='', pool=[], tmpAns={}, timer=null, remain=480, choiceOnly=true, submitted=false, hiddenNodes=[];
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function norm(s){return String(s||'').replace(/[\s，。；：、,.!?;:"'‘’“”（）()°]+/g,'').toLowerCase();}
  function isChoice(q){return Array.isArray(q.o)&&q.o.length>=2;}
  function explain(q){return q.sol||q.e||'';}
  function errOf(q){return q.err||q.tag||'';}
  function readAns(){try{var v=localStorage.getItem(cfg.storageKey);return v?JSON.parse(v):{};}catch(e){return {};}}
  function saveAns(a){try{localStorage.setItem(cfg.storageKey,JSON.stringify(a));}catch(e){}}
  function slot(){
    var el=document.getElementById('boostSlot');
    if(!el){el=document.createElement('div');el.id='boostSlot';var q=document.getElementById('qArea');if(q&&q.parentNode)q.parentNode.insertBefore(el,q);}
    return el;
  }
  function injectUI(){
    var hero=document.querySelector('.hero .badges');
    if(hero&&!document.getElementById('boostQuick')){
      var a=document.createElement('a');a.id='boostQuick';a.href='#boostSlot';a.className='btn';
      a.style.cssText='margin-top:10px;width:max-content';a.textContent='直接开练：随机 8 题 ↓';
      a.addEventListener('click',function(){if(!active)start('random8');});
      hero.parentNode.insertBefore(a,hero.nextSibling);
    }
    var s=slot();
    if(!document.getElementById('boostBar')){
      var bar=document.createElement('div');bar.id='boostBar';bar.className='card';
      bar.style.cssText='margin-bottom:12px;border-left:4px solid var(--green);padding:13px 16px';
      bar.innerHTML='<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">'+
        '<b style="font-size:14px">8 题短循环 · 专治走神</b>'+
        '<button type="button" class="btn" data-boost="random8">随机 8 题 / 限时</button>'+
        '<button type="button" class="btn ghost" data-boost="wrong">重做错题</button>'+
        '<label class="chk" style="margin-left:auto;font-size:12.5px"><input type="checkbox" id="boostChoiceOnly" checked> 只抽选择题</label>'+
        '</div><div class="mini muted" style="margin-top:6px">每次只做 8 题、8 分钟倒计时；随机模式不改动主记录，错题重做答对后自动从错题本移除。</div>';
      s.appendChild(bar);
      bar.addEventListener('click',function(e){var b=e.target.closest('[data-boost]');if(!b)return;start(b.getAttribute('data-boost'));});
      document.getElementById('boostChoiceOnly').addEventListener('change',function(){choiceOnly=this.checked;});
    }
  }
  function hideOriginal(){
    if(hiddenNodes.length)return;
    ['chTabs','qArea'].forEach(function(id){var el=document.getElementById(id);if(el){hiddenNodes.push({el:el,old:el.style.display});el.style.display='none';}});
    var c=document.getElementById('qArea'),el=c?c.previousElementSibling:null;
    while(el&&el.id!=='boostSlot'){
      if(el.classList&&el.classList.contains('controls')){hiddenNodes.push({el:el,old:el.style.display});el.style.display='none';break;}
      el=el.previousElementSibling;
    }
  }
  function showOriginal(){
    hiddenNodes.forEach(function(x){x.el.style.display=x.old;});hiddenNodes=[];
  }
  function stopTimer(){if(timer){clearInterval(timer);timer=null;}}
  function fmt(sec){var m=Math.floor(sec/60),s=sec%60;return (m<10?'0':'')+m+':'+(s<10?'0':'')+s;}
  function startTimer(){
    stopTimer();remain=480;submitted=false;
    timer=setInterval(function(){
      remain--;
      var t=document.getElementById('boostClock');if(t)t.textContent=fmt(remain);
      if(remain<=0){stopTimer();finish(true);}
    },1000);
  }
  function start(kind){
    if(!cfg)return;
    var qs=cfg.qs,mainAns=cfg.getAns()||{},idx=[];
    if(kind==='wrong'){
      idx=qs.map(function(q,i){return i;}).filter(function(i){return mainAns[i]&&!mainAns[i].ok&&isChoice(qs[i]);});
      if(!idx.length){alert('本页还没有错题，先完成几道基础题再来重做。');return;}
    }else{
      var base=qs.map(function(q,i){return i;}).filter(function(i){return !choiceOnly||isChoice(qs[i]);});
      for(var j=base.length-1;j>0;j--){var k=Math.floor(Math.random()*(j+1));var t=base[j];base[j]=base[k];base[k]=t;}
      idx=base.slice(0,Math.min(8,base.length));
    }
    pool=idx;tmpAns={};active=true;mode=kind;submitted=false;
    hideOriginal();startTimer();render();
    var box=document.getElementById('boostSlot');if(box&&box.scrollIntoView)box.scrollIntoView({behavior:'smooth',block:'start'});
  }
  function finish(auto){
    stopTimer();submitted=true;
    var ok=0;pool.forEach(function(i){var a=tmpAns[i];if(a&&a.ok)ok++;});
    if(mode==='wrong'){
      var mainAns=cfg.getAns()||{},changed=false;
      pool.forEach(function(i){var a=tmpAns[i];if(a&&a.ok&&mainAns[i]&&!mainAns[i].ok){mainAns[i]={got:a.got,ok:true};changed=true;}});
      if(changed){saveAns(mainAns);}
    }
    render();
    var sum=document.getElementById('boostSummary');
    if(sum)sum.scrollIntoView&&sum.scrollIntoView({behavior:'smooth',block:'nearest'});
  }
  function exit(){
    stopTimer();active=false;submitted=false;pool=[];tmpAns={};
    var box=document.getElementById('boostSlot');if(box)box.innerHTML='';
    injectUI();showOriginal();if(cfg&&cfg.render)cfg.render();
  }
  function render(){
    var box=document.getElementById('boostSlot');if(!box)return;
    injectUI();
    var bar=document.getElementById('boostBar');if(bar&&active)bar.style.display='none';
    var old=document.getElementById('boostPanel');if(old)old.remove();
    if(!active){if(bar)bar.style.display='';return;}
    var qs=cfg.qs,ok=0,answered=0;
    pool.forEach(function(i){var a=tmpAns[i];if(a){answered++;if(a.ok)ok++;}});
    var p=document.createElement('div');p.id='boostPanel';p.className='card';
    p.style.cssText='margin-bottom:14px;border:1px solid var(--green)';
    var head='<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding-bottom:10px;border-bottom:1px dashed var(--line)">'+
      '<b style="font-size:15px">'+(mode==='wrong'?'错题重做':'随机 8 题')+'</b>'+
      '<span class="tag" style="font-size:11px;padding:1px 8px;border-radius:6px;background:var(--mint);color:var(--green);font-weight:700">'+cfg.label+'</span>'+
      '<span class="mini muted" id="boostClock">'+fmt(remain)+'</span>'+
      '<span class="mini muted" id="boostScore">已答 '+answered+' / '+pool.length+' · 正确 '+ok+'</span>'+
      '<button type="button" class="btn ghost" data-boost-act="finish" style="margin-left:auto">交卷看分</button>'+
      '<button type="button" class="btn ghost" data-boost-act="exit">退出模式</button></div>';
    var body=pool.map(function(i,ord){
      var q=qs[i],a=tmpAns[i],done=!!a;
      var h='<div class="q-card" style="margin-top:10px"><span class="tag">'+esc(q.tag||q.cat||'基础')+'</span>'+
        (done?'<span class="etag">'+esc(errOf(q))+'</span>':'')+
        '<div class="qt">'+(ord+1)+'. '+esc(q.q)+'</div>';
      if(isChoice(q)){
        h+=q.o.map(function(o,j){var c=done?(j===q.a?'ok':(j===a.got?'bad':'')):'';
          return '<div class="opt '+c+'" data-bq="'+i+'" data-bo="'+j+'"><span class="letter">'+'ABCD'[j]+'</span><span>'+esc(o)+'</span></div>';}).join('');
      }else{
        h+='<input class="ans-input" data-binput="'+i+'" placeholder="输入答案后点核对"'+(done?' disabled':'')+' value="'+(done?esc(a.got):'')+'">'+
          '<div class="controls"><button type="button" class="btn" data-bcheck="'+i+'"'+(done?' disabled':'')+'>核对答案</button></div>';
      }
      if(done)h+='<div class="explain"><b>'+(a.ok?'✓ 正确':'✗ 答错')+'</b> · 答案：'+(isChoice(q)?'ABCD'[q.a]:esc(q.a))+'<br>'+esc(explain(q))+'<br><span class="muted">错因提醒：'+esc(errOf(q))+'</span></div>';
      return h+'</div>';
    }).join('');
    var foot=submitted?'<div class="note" id="boostSummary" style="margin-top:10px"><b>本轮得分：'+ok+' / '+pool.length+'</b>（'+Math.round(ok/pool.length*100)+'%）· 答对 '+ok+' · 答错 '+(answered-ok)+' · 未答 '+(pool.length-answered)+'。'+
      (mode==='wrong'?'答对的题已从主错题本移除。':'错题请点上方「重做错题」再练一遍，或退出后点「只看错题」。')+'</div>':'';
    p.innerHTML=head+body+foot;
    box.appendChild(p);
  }
  function bind(){
    document.addEventListener('click',function(e){
      if(!active)return;
      var act=e.target.closest('[data-boost-act]');
      if(act){var a=act.getAttribute('data-boost-act');if(a==='finish')finish(false);else if(a==='exit')exit();return;}
      var o=e.target.closest('[data-bo]');
      if(o&&!submitted){var i=+o.getAttribute('data-bq'),got=+o.getAttribute('data-bo');if(tmpAns[i]!==undefined)return;
        tmpAns[i]={got:got,ok:got===cfg.qs[i].a};render();return;}
      var c=e.target.closest('[data-bcheck]');
      if(c&&!submitted){var k=+c.getAttribute('data-bcheck'),inp=document.querySelector('.ans-input[data-binput="'+k+'"]'),v=inp?inp.value.trim():'';
        tmpAns[k]={got:v,ok:v.length>0&&norm(v)===norm(cfg.qs[k].a)};render();}
    });
  }
  function init(options){
    cfg=options;injectUI();bind();
    function fromHash(){
      var m=/[#&]drill=(random8|wrong|choice8)/.exec(location.hash||'');
      if(m){var kind=m[1]==='choice8'?'random8':m[1];if(kind==='wrong')choiceOnly=true;setTimeout(function(){start(kind);},80);}
    }
    window.addEventListener('hashchange',fromHash);
    fromHash();
  }
  return {init:init,start:start,exit:exit};
})();
