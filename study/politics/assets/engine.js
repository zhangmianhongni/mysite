/* 道法专题共用工具：转义、随机、本地记录 */
window.POL = {
  esc: function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c];});},
  shuffle: function(a){var r=a.slice();for(var i=r.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=r[i];r[i]=r[j];r[j]=t;}return r;},
  read: function(k,def){try{var v=localStorage.getItem(k);return v?JSON.parse(v):def;}catch(e){return def;}},
  save: function(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}},
  norm: function(s){return String(s||'').replace(/[\s，。！？；：、,.!?;:"'‘’“”（）()《》〈〉【】\[\]—…·]/g,'');}
};
