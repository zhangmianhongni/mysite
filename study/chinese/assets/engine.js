window.CH = (function(){
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
  function load(key,def){try{var v=localStorage.getItem('chinese_'+key);return v?JSON.parse(v):def;}catch(e){return def;}}
  function save(key,val){try{localStorage.setItem('chinese_'+key,JSON.stringify(val));}catch(e){}}
  function wrongKey(mod){return 'wrong_'+mod;}
  function getWrong(mod){return load(wrongKey(mod),[]);}
  function addWrong(mod,item){
    var arr=getWrong(mod),k=item.key||item.word||item.title;
    arr=arr.filter(function(x){return (x.key||x.word||x.title)!==k;});
    arr.unshift(item);save(wrongKey(mod),arr.slice(0,200));
  }
  function removeWrong(mod,k){save(wrongKey(mod),getWrong(mod).filter(function(x){return (x.key||x.word||x.title)!==k;}));}
  function initNav(){
    var page=document.body.getAttribute('data-page')||'';
    Array.prototype.forEach.call(document.querySelectorAll('.topbar a[data-nav]'),function(a){
      if(a.getAttribute('data-nav')===page){a.classList.add('here');a.setAttribute('aria-current','page');}
    });
  }
  document.addEventListener('DOMContentLoaded',initNav);
  return {esc:esc,shuffle:shuffle,load:load,save:save,getWrong:getWrong,addWrong:addWrong,removeWrong:removeWrong};
})();
