window.HIS=(function(){
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c];});}
  function escRe(s){return String(s).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');}
  function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
  function read(k,def){try{var v=localStorage.getItem(k);return v?JSON.parse(v):def;}catch(e){return def;}}
  function save(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
  function norm(s){return String(s==null?'':s).replace(/[\s，。！？；：、,.!?;:"'“”‘’（）()《》〈〉·—\-]/g,'');}
  function words(s,sep){return String(s||'').split(sep||/[,，、;；/\s]+/).map(function(x){return x.trim();}).filter(Boolean);}
  function renderQuiz(box,qs,ans,opt){
    opt=opt||{};var h='';
    qs.forEach(function(q,i){
      var a=ans[i],done=!!a,show=!!(a&&a.show);
      h+='<div class="q-card">'+(q.tag?'<span class="tag">'+esc(q.tag)+'</span>':'')+(done?'<span class="etag">'+(a.ok?'✓ 正确':'✗ 答错')+'</span>':'')+
        (q.svg?'<div class="q-svg">'+q.svg+'</div>':'')+
        '<div class="qt">'+(i+1)+'. '+esc(q.q)+(q.cn?'<button type="button" class="cn-btn" data-cn="'+i+'">显示中文</button>':'')+'</div>'+
        (q.cn?'<div class="cn-line hidden" data-cnline="'+i+'">'+esc(q.cn)+'</div>':'')+
        '<div class="opts">'+q.opts.map(function(o,j){
          var c=done?(j===q.a?'ok':(j===a.got?'bad':'')):'';
          return '<div class="opt '+c+'" data-i="'+i+'" data-o="'+j+'"><span class="letter">'+'ABCD'[j]+'</span><span>'+esc(o)+'</span></div>';
        }).join('')+'</div>';
      if(!done)h+='<div class="controls"><button type="button" class="pill" data-show="'+i+'">'+(show?'收起解析':'直接看解析')+'</button></div>';
      if(done||show){
        h+='<div class="explain"><b>'+(done?(a.ok?'✓ 正确':'✗ 答错'):'标准答案')+'</b> · 答案：'+'ABCD'[q.a]+'　'+esc(q.opts[q.a])+'<br>'+
          (q.why?'<b>为什么选它：</b>'+esc(q.why)+'<br>':'')+
          (q.clue?'<span class="ln"><b>定位与依据：</b>'+esc(q.clue)+'</span><br>':'')+
          (q.other?'<span class="ot"><b>其余选项为何错：</b>'+esc(q.other)+'</span>':'')+'</div>';
      }
      h+='</div>';
    });
    box.innerHTML=h;
    var d=0,o=0;qs.forEach(function(q,i){if(ans[i]!==undefined){d++;if(ans[i].ok)o++;}});
    return {done:d,ok:o};
  }
  function bindCn(root){
    if(!root)return;
    root.addEventListener('click',function(e){
      var b=e.target.closest('[data-cn]');if(!b)return;
      var line=root.querySelector('[data-cnline="'+b.getAttribute('data-cn')+'"]');if(!line)return;
      var on=line.classList.toggle('hidden');b.textContent=on?'显示中文':'隐藏中文';
    });
  }
  function bindQuiz(root,getState,key,cb){
    bindCn(root);
    root.addEventListener('click',function(e){
      var st=typeof getState==='function'?getState():getState;
      var qs=st.qs,ans=st.ans;if(!qs||!ans)return;
      var c=e.target.closest('[data-cn]');if(c)return;
      var o=e.target.closest('[data-o]');
      if(o){var i=+o.getAttribute('data-i'),got=+o.getAttribute('data-o');if(!qs[i]||ans[i]!==undefined)return;
        ans[i]={got:got,ok:got===qs[i].a};save(key,ans);if(cb)cb();return;}
      var s=e.target.closest('[data-show]');
      if(s){var t=+s.getAttribute('data-show');if(!qs[t])return;ans[t]=ans[t]||{got:-1,ok:false};ans[t].show=!ans[t].show;save(key,ans);if(cb)cb();}
    });
  }
  function maskText(text,keys){
    var s=esc(text),ks=(Array.isArray(keys)?keys:words(keys)).slice().sort(function(a,b){return b.length-a.length;});
    if(!ks.length)return s;
    var re=new RegExp(ks.map(function(k){return escRe(esc(k));}).join('|'),'g');
    return s.replace(re,function(m){return '<span class="mask" data-m="'+esc(m)+'">'+esc(m)+'</span>';});
  }
  function bindMask(root){
    if(!root)return;
    root.addEventListener('click',function(e){var m=e.target.closest('.mask');if(m)m.classList.toggle('reveal');});
  }
  function bindSecNav(){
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
  return {esc:esc,escRe:escRe,shuffle:shuffle,read:read,save:save,norm:norm,words:words,
    renderQuiz:renderQuiz,bindCn:bindCn,bindQuiz:bindQuiz,maskText:maskText,bindMask:bindMask,bindSecNav:bindSecNav};
})();
