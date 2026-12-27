window.ENG={
  esc:function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c];});},
  shuffle:function(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;},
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
        '<div class="qt">'+(i+1)+'. '+esc(q.q)+'</div>';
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
