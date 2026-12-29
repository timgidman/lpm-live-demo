/* LPM recorded voices: Grace Ann and Iron John read John (King James). */
(function(){
'use strict';
var base=(document.currentScript&&document.currentScript.src||'').replace(/[^\/]*$/,'')+'john-audio/';
var au=new Audio(),bar=null,key='',starts=[],who='',last=-1;
var css=document.createElement('style');
css.textContent='.lpmj{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0;padding:8px;background:#fff3cf;border:3px solid #7d2020;border-radius:10px}.lpmj b{width:100%;color:#000;font:800 18px Arial,sans-serif}.lpmj button{flex:1;min-height:52px;border:0;border-radius:10px;font:800 19px Arial,sans-serif;background:#14532d!important;color:#fff!important}.lpmj button.on{background:#c2410c!important}.lpmj.live{position:fixed;left:8px;right:8px;bottom:14px;z-index:9999;margin:0 auto;max-width:520px;box-shadow:0 4px 16px rgba(0,0,0,.5)}.lpmj.live b{display:none}p.lpmj-v,p.lpmj-v *{background:#c9f7c0!important;color:#000!important;font-weight:800!important}';
document.head.appendChild(css);
function where(){
  var t=document.getElementById('menuTitle'),first=document.querySelector('.read p.v');
  if(first&&t){var m=/^John\s+(\d+)$/.exec(t.textContent.trim());if(!m)return null;
    var c=document.querySelector('.verbar .chip.sel[data-ver]');return {ch:+m[1],ver:c?c.getAttribute('data-ver'):'KJV',first:first};}
  first=document.querySelector('p[data-act="vtap"]');if(!first)return null;
  try{var s=JSON.parse(localStorage.getItem('nb_state_v1'))||{};}catch(e){return null;}
  return s.book==='John'?{ch:s.ch,ver:s.ver,first:first}:null;
}
function mark(i){
  [].forEach.call(document.querySelectorAll('.lpmj-v'),function(e){e.classList.remove('lpmj-v');});
  if(i<0)return;var p=document.getElementById('v'+(i+1));if(p){p.classList.add('lpmj-v');p.scrollIntoView({block:'center',behavior:'smooth'});}
}
function paint(){
  if(!bar)return;bar.classList.toggle('live',!!who);[].forEach.call(bar.querySelectorAll('button[data-w]'),function(b){
    var w=b.getAttribute('data-w'),on=w===who&&!au.paused;b.classList.toggle('on',on);
    b.textContent=(on?'\u275A\u275A ':'\u25B6 ')+(w==='grace-ann'?'Grace Ann':'Iron John');});
}
function stop(){au.pause();who='';starts=[];last=-1;mark(-1);paint();}
function play(w,ch){
  try{window.speechSynthesis.cancel();}catch(e){}
  if(w===who){if(au.paused)au.play();else au.pause();return;}
  stop();who=w;au.src=base+w+'-'+ch+'.mp3';
  au.play().catch(function(e){if(e&&e.name!=='AbortError'){who='';paint();bar.querySelector('b').textContent='This recording did not load. Please try again.';}});
  fetch(base+w+'-'+ch+'.json').then(function(r){return r.json();}).then(function(j){if(who===w)starts=j;}).catch(function(){});
}
au.addEventListener('play',paint);au.addEventListener('pause',paint);au.addEventListener('ended',stop);
au.addEventListener('timeupdate',function(){
  var i=-1;for(var n=0;n<starts.length;n++)if(au.currentTime>=starts[n])i=n;
  if(i!==last){last=i;mark(i);}
});
function check(){
  var w=where(),k=w?w.ch+'|'+w.ver:'';
  if(k===key&&(!w||(bar&&bar.isConnected)))return;
  if(k!==key)stop();key=k;if(bar)bar.remove();bar=null;if(!w)return;
  bar=document.createElement('div');bar.className='lpmj';
  if(w.ver==='KJV'){
    bar.innerHTML='<b>Human voices: John '+w.ch+'</b><button type="button" data-w="grace-ann"></button><button type="button" data-w="iron-john"></button>';
    bar.addEventListener('click',function(e){var b=e.target.closest('button');if(b){e.stopPropagation();play(b.getAttribute('data-w'),w.ch);}});
  }else bar.innerHTML='<b>Choose the KJV Bible to hear Grace Ann and Iron John read John.</b>';
  w.first.parentNode.insertBefore(bar,w.first);paint();
}
var t=0;new MutationObserver(function(){if(!t)t=setTimeout(function(){t=0;check();},150);}).observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['class']});
/* stop when the reader is closed or the phone voice is started */
document.addEventListener('click',function(e){var b=who&&e.target.closest&&e.target.closest('button');if(b&&!b.closest('.lpmj')&&(b.matches('[data-spk="play"],[data-iba="snd"],[data-act="vsnd"],#mclose')||/sound|listen/i.test(b.textContent)))stop();},true);
document.addEventListener('visibilitychange',function(){if(document.hidden)au.pause();});
})();
