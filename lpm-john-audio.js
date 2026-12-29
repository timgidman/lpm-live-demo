/* LPM recorded voices: Grace Ann and Iron John read John (King James). */
(function(){
'use strict';
var base=(document.currentScript&&document.currentScript.src||'').replace(/[^\/]*$/,'')+'john-audio/';
var au=new Audio(),bar=null,key='',starts=[],who='',last=-1,cur=null;
var NAMES={'iron-john':'Iron John','grace-ann':'Grace Ann'},pref='iron-john';
try{if(localStorage.getItem('lpm_narrator')==='grace-ann')pref='grace-ann';}catch(e){}
function other(){return pref==='iron-john'?'grace-ann':'iron-john';}
var css=document.createElement('style');
css.textContent='.lpmj{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0;padding:8px;background:#fff3cf;border:3px solid #7d2020;border-radius:10px}.lpmj b{width:100%;color:#000;font:800 18px Arial,sans-serif}.lpmj button{flex:1;min-height:52px;border:0;border-radius:10px;font:800 19px Arial,sans-serif;background:#14532d!important;color:#fff!important}.lpmj button.on{background:#c2410c!important}.lpmj button.alt{flex:1 0 100%;min-height:46px;font-size:17px;background:#fff!important;color:#000!important;border:2px solid #14532d}.lpmj.live{position:fixed;left:8px;right:8px;bottom:14px;z-index:9999;margin:0 auto;max-width:520px;box-shadow:0 4px 16px rgba(0,0,0,.5)}.lpmj.live b{display:none}#lpmv{position:relative;z-index:2147483000;display:flex;flex-wrap:wrap;gap:8px;box-sizing:border-box;width:100%;padding:8px;background:#fff;border-bottom:4px solid #7d2020;text-align:center;font-family:Arial,sans-serif}#lpmv b{width:100%;color:#000;font:800 17px Arial,sans-serif}#lpmv button{flex:1;min-height:48px;margin:0;border:3px solid #000;border-radius:10px;background:#fff;color:#000;font:800 19px Arial,sans-serif}#lpmv button.sel{background:#14532d;color:#fff}p.lpmj-v,p.lpmj-v *{background:#c9f7c0!important;color:#000!important;font-weight:800!important}';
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
function paintTop(){
  [].forEach.call(document.querySelectorAll('#lpmv button'),function(b){var on=b.getAttribute('data-n')===pref;b.classList.toggle('sel',on);b.setAttribute('aria-pressed',on);var t=(on?'\u2714 ':'')+NAMES[b.getAttribute('data-n')];if(b.textContent!==t)b.textContent=t;});
}
function choose(n){pref=n;try{localStorage.setItem('lpm_narrator',n);}catch(x){}paintTop();}
/* John is recorded in the King James: switch to it if needed, then play */
function playJohn(){
  var w=where();if(!w)return;
  if(w.ver!=='KJV'){var c=document.querySelector('[data-act="ver"][data-p="KJV"],.verbar [data-ver="KJV"]');if(!c)return;c.click();}
  var n=0;(function go(){var x=where();if(x&&x.ver==='KJV'){check();play(pref,x.ch);}else if(n++<25)setTimeout(go,100);})();
}
/* the voice choice sits at the top of every screen */
var top_=document.createElement('div');top_.id='lpmv';
top_.innerHTML='<b>Choose the voice that reads John</b><button type="button" data-n="iron-john"></button><button type="button" data-n="grace-ann"></button>';
top_.addEventListener('click',function(e){
  e.stopPropagation();var b=e.target.closest('button');if(!b)return;
  stop();choose(b.getAttribute('data-n'));paint();playJohn();
});
function placeTop(){
  var m=document.getElementById('menu'),h=m?(m.classList.contains('on')?m:null):(document.querySelector('#app .top')&&document.getElementById('app'));
  if(!h){if(top_.parentNode)top_.remove();return;}if(top_.parentNode!==h||h.firstChild!==top_){h.insertBefore(top_,h.firstChild);paintTop();}
}
function paint(){
  paintTop();if(!bar)return;var on=!!who&&!au.paused;bar.classList.toggle('live',!!who);
  var m=bar.querySelector('[data-go]'),a=bar.querySelector('.alt');
  if(m){m.classList.toggle('on',on);m.textContent=(on?'\u275A\u275A Pause ':'\u25B6 Listen: ')+NAMES[pref];a.textContent='Change to '+NAMES[other()];}
  var b=cur&&cur.ver==='KJV'&&document.getElementById('snb');if(b){b.innerHTML=on?'&#128266; Sound ON':'&#128264; Sound OFF';b.classList.toggle('lon',on);}
}
function stop(){au.pause();who='';starts=[];last=-1;mark(-1);paint();}
function play(w,ch){
  try{window.speechSynthesis.cancel();}catch(e){}
  if(w===who){if(au.paused)au.play();else au.pause();return;}
  stop();who=w;au.src=base+w+'-'+ch+'.mp3';
  au.play().catch(function(e){if(e&&e.name!=='AbortError'){who='';paint();if(e.name!=='NotAllowedError')bar.querySelector('b').textContent='This recording did not load. Please try again.';}});
  fetch(base+w+'-'+ch+'.json').then(function(r){return r.json();}).then(function(j){if(who===w)starts=j;}).catch(function(){});
}
au.addEventListener('play',paint);au.addEventListener('pause',paint);au.addEventListener('ended',stop);
au.addEventListener('timeupdate',function(){
  var i=-1;for(var n=0;n<starts.length;n++)if(au.currentTime>=starts[n])i=n;
  if(i!==last){last=i;mark(i);}
});
function check(){
  placeTop();var w=where(),k=w?w.ch+'|'+w.ver:'';
  if(k===key&&(!w||(bar&&bar.isConnected))){cur=w;return;}
  if(k!==key)stop();key=k;cur=w;if(bar)bar.remove();bar=null;if(!w||w.ver!=='KJV')return;
  bar=document.createElement('div');bar.className='lpmj';
  bar.innerHTML='<b>Human voice: John '+w.ch+'</b><button type="button" data-go="1"></button><button type="button" class="alt"></button>';
  bar.addEventListener('click',function(e){
    var b=e.target.closest('button');if(!b)return;e.stopPropagation();
    if(b.hasAttribute('data-go')){play(pref,w.ch);return;}
    var was=!!who&&!au.paused;choose(other());
    stop();if(was)play(pref,w.ch);
  });
  w.first.parentNode.insertBefore(bar,w.first);paint();
}
var t=0;new MutationObserver(function(){if(!t)t=setTimeout(function(){t=0;check();},150);}).observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['class']});
check();
/* the Bible's own sound buttons use the chosen narrator on John (KJV); other places keep the phone voice */
window.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('button');if(!b||b.closest('.lpmj,#lpmv'))return;
  if(b.matches('#snb,[data-spk="play"],[data-iba="snd"]')){
    var w=where();
    if(w){e.preventDefault();e.stopImmediatePropagation();playJohn();return;}
  }
  if(who&&(b.matches('[data-act="vsnd"],#mclose,[data-spk="stop"]')||/sound|listen/i.test(b.textContent)))stop();
},true);
document.addEventListener('visibilitychange',function(){if(document.hidden)au.pause();});
})();
