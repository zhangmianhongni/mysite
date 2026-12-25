/* 数学/物理基础提分专题共用工具 */
window.STU = {
  esc: function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c];});},
  norm: function(s){return String(s||'').replace(/[\s，。；：、,.!?;:"'‘’“”（）()《》〈〉【】\[\]—…·°]+/g,'').toLowerCase();},
  shuffle: function(a){var r=a.slice();for(var i=r.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=r[i];r[i]=r[j];r[j]=t;}return r;},
  read: function(k,def){try{var v=localStorage.getItem(k);return v?JSON.parse(v):def;}catch(e){return def;}},
  save: function(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}},
  backTop: function(){
    var b=document.getElementById('wbBackTop');if(!b)return;
    var ticking=false;
    function sync(){var y=window.scrollY||document.documentElement.scrollTop||0;b.classList.toggle('wb-show',y>320);ticking=false;}
    window.addEventListener('scroll',function(){if(!ticking){ticking=true;window.requestAnimationFrame(sync);}},{passive:true});
    b.addEventListener('click',function(){try{window.scrollTo({top:0,behavior:'smooth'});}catch(e){window.scrollTo(0,0);}});
    sync();
  }
};
