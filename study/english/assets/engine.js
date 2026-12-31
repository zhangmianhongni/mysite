window.ENG={
  esc:function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c];});},
  shuffle:function(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;},
  splitSentences:function(s){
    return String(s||'').replace(/\b(Mr|Mrs|Ms|Dr|St)\./g,'$1\u0001')
      .split(/(?<=[.!?])\s+(?=[A-Z"“'])/)
      .map(function(x){return x.replace(/\u0001/g,'.').trim();}).filter(Boolean);
  },
  // 逐句对照渲染：text 为段落数组，cn 为与英文逐句一一对应的中文数组
  renderBilingual:function(text,cn){
    var E=window.ENG,idx=0,esc=E.esc;
    return text.map(function(par){
      return '<p>'+E.splitSentences(par).map(function(sent){
        var k=idx++,zh=(cn&&cn[k])||'';
        if(!zh)return esc(sent);
        return '<span class="bisen">'+esc(sent)+'<button type="button" class="cn-btn" data-sc="'+k+'">译</button>'+
          '<span class="cn-s hidden" data-scline="'+k+'">'+esc(zh)+'</span></span>';
      }).join(' ')+'</p>';
    }).join('');
  },
  // 绑定「显示中文」按钮：单题 data-cn / 逐句 data-sc，点击切换，再次点击取消
  bindCn:function(box){
    box.addEventListener('click',function(e){
      var b=e.target.closest('[data-cn],[data-sc]');if(!b)return;
      var isQ=b.hasAttribute('data-cn');
      var target=box.querySelector((isQ?'[data-cnline="':'[data-scline="')+b.getAttribute(isQ?'data-cn':'data-sc')+'"]');
      if(!target)return;
      var show=target.classList.contains('hidden');
      target.classList.toggle('hidden',!show);
      b.classList.toggle('on',show);
      if(isQ)b.textContent=show?'隐藏中文':'显示中文';
    });
  },
  read:function(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}},
  save:function(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}},
  // q: {q, opts:[4], a:int, why, clue, other, tag, ctx}
  renderQuiz:function(box,qs,ans,key){
    var esc=this.esc;
    if(!qs.length){box.innerHTML='<div class="note">暂无题目。</div>';return;}
    var done=0,ok=0;
    box.innerHTML=qs.map(function(q,i){
      var a=ans[i],isDone=a!==undefined;
      if(isDone){done++;if(a.ok)ok++;}
      var h='<div class="q-card">'+(q.tag?'<span class="tag">'+esc(q.tag)+'</span>':'')+(isDone?'<span class="etag">'+(a.ok?'✓ 正确':'✗ 答错')+'</span>':'')+
        '<div class="qt">'+(i+1)+'. '+esc(q.q)+
        (q.cn?' <button type="button" class="cn-btn" data-cn="'+i+'">显示中文</button>':'')+'</div>'+
        (q.cn?'<div class="cn-line hidden" data-cnline="'+i+'">'+esc(q.cn)+'</div>':'');
      if(q.ctx)h+='<div class="explain ex-ctx"><b>相关上下文：</b>'+esc(q.ctx)+'</div>';
      h+=q.opts.map(function(o,j){var c=isDone?(j===q.a?'ok':(j===a?'bad':'')):'';
        return '<div class="opt '+c+'" data-i="'+i+'" data-o="'+j+'"><span class="letter">'+'ABCD'[j]+'</span><span>'+esc(o)+'</span></div>';}).join('');
      if(isDone){
        h+='<div class="explain"><div class="ex-line"><b>正确答案：'+'ABCD'[q.a]+' · '+esc(q.opts[q.a])+'</b></div>';
        if(q.why)h+='<div class="ex-line"><b>为什么选它：</b>'+esc(q.why)+'</div>';
        if(q.clue)h+='<div class="ex-line"><b>解题线索 / 语法依据：</b>'+esc(q.clue)+'</div>';
        if(q.other)h+='<div class="ex-line"><b>其他选项辨析：</b>'+esc(q.other)+'</div>';
        h+='</div>';
      }
      return h+'</div>';
    }).join('');
    return {done:done,ok:ok};
  },
  // 文章内题号/空号快答浮层：getItems() 返回 [{tag,opts,letters,ans,right}]，onPick(i,got) 统一写入作答
  inlinePop:function(box,getItems,onPick){
    var esc=this.esc,popIdx=-1;
    function el(){return box.querySelector('.cloze-pop');}
    function close(){popIdx=-1;var p=el();if(p){p.classList.add('hidden');p.innerHTML='';}}
    function open(btn,items){
      var i=+btn.getAttribute('data-qpick'),it=items[i],p=el();
      if(!it||!p)return;
      popIdx=i;var L=it.letters||'ABCD';
      var h='<div class="pop-h"><span>'+esc(it.tag||('第 '+(i+1)+' 题'))+' · 选答案</span><button type="button" class="pop-close" aria-label="关闭">×</button></div>';
      h+=it.opts.map(function(o,j){
        var cls='opt';
        if(it.ans){if(j===it.right)cls+=' right';else if(j===it.ans.got)cls+=' bad';}
        return '<div class="'+cls+'" data-qo="'+j+'"><span class="letter">'+L[j]+'</span><span>'+esc(o)+'</span></div>';
      }).join('');
      h+='<div class="pop-tip">'+(it.ans?('已选 '+L[it.ans.got]+'，正确答案 '+L[it.right]+' · 点选项可改选'):'点选即判；再次点题号可重选')+'</div>';
      p.innerHTML=h;p.classList.remove('hidden');
      var host=box.querySelector('.passage'),pr=(host||box).getBoundingClientRect(),br=btn.getBoundingClientRect();
      var pw=p.offsetWidth||300,ph=p.offsetHeight||200;
      var left=br.left-pr.left+br.width/2-pw/2;
      left=Math.max(8,Math.min(left,Math.max(8,pr.width-pw-8)));
      var top=br.bottom-pr.top+6;
      if(top+ph>pr.height+30&&br.top-pr.top-ph-6>8)top=br.top-pr.top-ph-6;
      p.style.left=Math.round(left)+'px';p.style.top=Math.round(top)+'px';
    }
    box.addEventListener('click',function(e){
      var b=e.target.closest('[data-qpick]');
      if(b){e.stopImmediatePropagation();var items=getItems();
        if(popIdx===+b.getAttribute('data-qpick')&&el()&&!el().classList.contains('hidden'))close();else open(b,items);return;}
      var o=e.target.closest('[data-qo]');
      if(o){e.stopImmediatePropagation();var got=+o.getAttribute('data-qo');
        if(popIdx>=0)onPick(popIdx,got);close();return;}
      if(e.target.closest('.pop-close')){e.stopImmediatePropagation();close();return;}
      if(popIdx>=0)close();
    });
    document.addEventListener('click',function(e){if(popIdx>=0&&!box.contains(e.target))close();});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
    return {close:close};
  },
  secnav:function(){
    var bar=document.querySelector('.secnav');if(!bar)return;
    var links=[].slice.call(bar.querySelectorAll('a[href^="#sec"]'));
    var heads=links.map(function(l){return document.querySelector(l.getAttribute('href'));});
    function mark(id){links.forEach(function(l){l.classList.toggle('on',l.getAttribute('href')==='#'+id);});}
    links.forEach(function(l){l.addEventListener('click',function(){mark(l.getAttribute('href').slice(1));});});
    var tick=false;
    window.addEventListener('scroll',function(){if(tick)return;tick=true;window.requestAnimationFrame(function(){
      var y=(window.scrollY||document.documentElement.scrollTop||0)+130,cur=null;
      heads.forEach(function(h){if(h&&h.offsetTop<=y)cur=h;});
      if(cur)mark(cur.id);tick=false;
    });},{passive:true});
  }
};
