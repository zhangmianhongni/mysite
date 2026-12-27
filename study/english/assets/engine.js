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
