/* LPM recorded voices (King James): Iron John reads every book; Grace Ann reads John. */
(function(){
'use strict';
var base=(document.currentScript&&document.currentScript.src||'').replace(/[^\/]*$/,'')+'john-audio/';
var ALL='https://raw.githubusercontent.com/timgidman/lpm-live-demo/audio/iron-john/';
var BOOKS=["Genesis","Exodus","Leviticus","Numbers","Deuteronomy","Joshua","Judges","Ruth","1 Samuel","2 Samuel","1 Kings","2 Kings","1 Chronicles","2 Chronicles","Ezra","Nehemiah","Esther","Job","Psalms","Proverbs","Ecclesiastes","Song of Solomon","Isaiah","Jeremiah","Lamentations","Ezekiel","Daniel","Hosea","Joel","Amos","Obadiah","Jonah","Micah","Nahum","Habakkuk","Zephaniah","Haggai","Zechariah","Malachi","Matthew","Mark","Luke","John","Acts","Romans","1 Corinthians","2 Corinthians","Galatians","Ephesians","Philippians","Colossians","1 Thessalonians","2 Thessalonians","1 Timothy","2 Timothy","Titus","Philemon","Hebrews","James","1 Peter","2 Peter","1 John","2 John","3 John","Jude","Revelation"];
var au=new Audio(),bar=null,key='',starts=[],who='',last=-1,cur=null;
var NAMES={'iron-john':'Iron John','grace-ann':'Grace Ann'},pref='iron-john';
try{if(sessionStorage.getItem('lpm_narrator')==='grace-ann')pref='grace-ann';}catch(e){}
function other(){return pref==='iron-john'?'grace-ann':'iron-john';}
var css=document.createElement('style');
css.textContent='.lpmj{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0;padding:8px;background:#fff3cf;border:3px solid #7d2020;border-radius:10px}.lpmj b{width:100%;color:#000;font:800 18px Arial,sans-serif}.lpmj button{flex:1;min-height:52px;border:0;border-radius:10px;font:800 19px Arial,sans-serif;background:#14532d!important;color:#fff!important}.lpmj button.on{background:#c2410c!important}.lpmj button.alt{flex:1 0 100%;min-height:46px;font-size:17px;background:#fff!important;color:#000!important;border:2px solid #14532d}.lpmj.live{position:fixed;left:8px;right:8px;bottom:14px;z-index:9999;margin:0 auto;max-width:520px;box-shadow:0 4px 16px rgba(0,0,0,.5)}.lpmj.live b{display:none}#lpmv{position:relative;z-index:2147483000;display:flex;flex-wrap:wrap;gap:8px;box-sizing:border-box;width:100%;padding:8px;background:#fff;border-bottom:4px solid #7d2020;text-align:center;font-family:Arial,sans-serif}#lpmv b{width:100%;color:#000;font:800 17px Arial,sans-serif}#lpmv button{flex:1;min-height:48px;margin:0;border:3px solid #000;border-radius:10px;background:#fff;color:#000;font:800 19px Arial,sans-serif}#lpmv button.sel{background:#14532d;color:#fff}p.lpmj-v,p.lpmj-v *{background:#c9f7c0!important;color:#000!important;font-weight:800!important}';
document.head.appendChild(css);
function bookNo(n){return n==='Psalm'?18:n==='Song of Songs'?21:BOOKS.indexOf(n);}
function where(){
  var t=document.getElementById('menuTitle'),first=document.querySelector('.read p.v');
  if(first&&t){var m=/^(.+?)\s+(\d+)$/.exec(t.textContent.trim()),i=m?bookNo(m[1]):-1;if(i<0)return null;
    var c=document.querySelector('.verbar .chip.sel[data-ver]');return {b:i,ch:+m[2],ver:c?c.getAttribute('data-ver'):'KJV',first:first};}
  first=document.querySelector('p[data-act="vtap"]');if(!first)return null;
  try{var s=JSON.parse(localStorage.getItem('nb_state_v1'))||{};}catch(e){return null;}
  var n=bookNo(s.book);return n<0?null:{b:n,ch:s.ch,ver:s.ver,first:first};
}
function reader(w){return w.b===42?pref:'iron-john';}
function file(w){return w.b===42?base+reader(w)+'-'+w.ch:ALL+w.b+'-'+w.ch;}
function mark(i){
  [].forEach.call(document.querySelectorAll('.lpmj-v'),function(e){e.classList.remove('lpmj-v');});
  if(i<0)return;var p=document.getElementById('v'+(i+1));if(p){p.classList.add('lpmj-v');p.scrollIntoView({block:'center',behavior:'smooth'});}
}
function paintTop(){
  [].forEach.call(document.querySelectorAll('#lpmv button'),function(b){var on=b.getAttribute('data-n')===pref;b.classList.toggle('sel',on);b.setAttribute('aria-pressed',on);var t=(on?'\u2714 ':'')+NAMES[b.getAttribute('data-n')];if(b.textContent!==t)b.textContent=t;});
}
function choose(n){pref=n;try{sessionStorage.setItem('lpm_narrator',n);}catch(x){}paintTop();}
/* John is recorded in the King James: switch to it if needed, then play */
function playJohn(){
  var w=where();if(!w||w.ver==='RV')return;
  if(w.ver!=='KJV'){var c=document.querySelector('[data-act="ver"][data-p="KJV"],.verbar [data-ver="KJV"]');if(!c)return;c.click();}
  var n=0;(function go(){var x=where();if(x&&x.ver==='KJV'){check();play(x);}else if(n++<25)setTimeout(go,100);})();
}
/* the voice choice sits at the top of every screen */
var top_=document.createElement('div');top_.id='lpmv';
top_.innerHTML='<b>Iron John reads every book. Grace Ann reads John.</b><button type="button" data-n="iron-john"></button><button type="button" data-n="grace-ann"></button>';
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
  if(m){m.classList.toggle('on',on);var r=cur?reader(cur):pref;m.textContent=(on?'\u275A\u275A Pause ':'\u25B6 Listen: ')+NAMES[r];if(a)a.textContent='Change to '+NAMES[other()];}
  var b=cur&&cur.ver==='KJV'&&document.getElementById('snb');if(b){b.innerHTML=on?'&#128266; Sound ON':'&#128264; Sound OFF';b.classList.toggle('lon',on);}
}
function stop(){au.pause();who='';starts=[];last=-1;mark(-1);paint();}
function play(w,from){
  try{window.speechSynthesis.cancel();}catch(e){}
  var f=file(w);
  if(f===who&&from===undefined){if(au.paused)au.play();else au.pause();return;}
  if(f!==who){stop();who=f;au.src=f+'.mp3';
    fetch(f+'.json').then(function(r){return r.json();}).then(function(j){if(who!==f)return;starts=j;if(want>=0){au.currentTime=j[want]||0;want=-1;}}).catch(function(){});}
  if(from!==undefined){if(starts.length)au.currentTime=starts[from]||0;else want=from;}
  au.play().catch(function(e){if(e&&e.name!=='AbortError'){who='';paint();if(e.name!=='NotAllowedError'&&bar)bar.querySelector('b').textContent='Iron John is still recording this book. Please try again later.';}});
}
au.addEventListener('play',paint);au.addEventListener('pause',paint);au.addEventListener('ended',stop);
au.addEventListener('timeupdate',function(){
  var i=-1;for(var n=0;n<starts.length;n++)if(au.currentTime>=starts[n])i=n;
  if(i!==last){last=i;mark(i);}
});
function check(){
  placeTop();var w=where(),k=w?w.b+'|'+w.ch+'|'+w.ver:'';
  if(k===key&&(!w||(bar&&bar.isConnected))){cur=w;return;}
  if(k!==key)stop();key=k;cur=w;if(bar)bar.remove();bar=null;if(!w||w.ver!=='KJV')return;
  bar=document.createElement('div');bar.className='lpmj';
  bar.innerHTML='<b>Human voice: '+BOOKS[w.b]+' '+w.ch+'</b><button type="button" data-go="1"></button>'+(w.b===42?'<button type="button" class="alt"></button>':'');
  bar.addEventListener('click',function(e){
    var b=e.target.closest('button');if(!b)return;e.stopPropagation();
    if(b.hasAttribute('data-go')){play(w);return;}
    var was=!!who&&!au.paused;choose(other());
    stop();if(was)play(w);
  });
  w.first.parentNode.insertBefore(bar,w.first);paint();
}
var t=0;new MutationObserver(function(){if(!t)t=setTimeout(function(){t=0;check();},150);}).observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['class']});
check();
/* tapping a verse moves the recording to that verse */
document.addEventListener('click',function(e){
  if(!who||!cur||e.target.closest('button,a,sup,[data-act="vnum"]'))return;
  var p=e.target.closest('p[data-act="vtap"],.read p.v');if(!p)return;
  var i=[].indexOf.call(document.querySelectorAll(p.matches('.read p.v')?'.read p.v':'p[data-act="vtap"]'),p);
  if(i>=0)setTimeout(function(){check();if(cur)play(cur,i);},50);
},true);
/* the Bible's own sound buttons use the chosen narrator on John (KJV); other places keep the phone voice */
window.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('button');if(!b||b.closest('.lpmj,#lpmv'))return;
  if(b.matches('#snb,[data-spk="play"],[data-iba="snd"]')){
    var w=where();
    if(w&&w.ver!=='RV'){e.preventDefault();e.stopImmediatePropagation();playJohn();return;}
  }
  if(who&&(b.matches('[data-act="vsnd"],#mclose,[data-spk="stop"]')||/sound|listen/i.test(b.textContent)))stop();
},true);
/* a verse the Bible would read with the phone voice is read by the recording instead */
if(window.speechSynthesis){
  var say=window.speechSynthesis.speak.bind(window.speechSynthesis);
  window.speechSynthesis.speak=function(u){
    var w=u&&u.volume!==0&&where();
    if(w&&w.ver==='KJV'){
      var norm=function(x){return x.toLowerCase().replace(/[^a-z]/g,'');},t=norm(u.text||''),v=document.querySelectorAll(document.getElementById('menuTitle')&&document.querySelector('.read p.v')?'.read p.v':'p[data-act="vtap"]');
      for(var i=0;i<v.length;i++){var x=norm(v[i].textContent).slice(0,30);if(x.length>8&&t.indexOf(x)>=0){check();play(w,i);return;}}
    }
    var n=clips[key_(u&&u.text)];
    if(u&&u.volume!==0&&n!==undefined){q.push({n:n,u:u});if(q.length===1)next();return;}
    say(u);
  };
  /* menu words recorded in Iron John's voice */
  var clips={},q=[],pa=new Audio(),pb=base.replace('john-audio/','prompt-audio/');
  var key_=function(t){return String(t||'').toLowerCase().replace(/[^a-z0-9]/g,'');};
  fetch(pb+'index.json').then(function(r){return r.json();}).then(function(j){clips=j;}).catch(function(){});
  var finish=function(){var x=q.shift();if(x&&x.u.onend)try{x.u.onend({});}catch(e){}if(q.length)next();};
  var next=function(){var x=q[0];if(!x)return;pa.src=pb+x.n+'.mp3';pa.play().catch(function(e){if(q[0]===x&&e.name!=='AbortError'){q.shift();say(x.u);}});};
  pa.addEventListener('ended',finish);pa.addEventListener('error',function(){var x=q.shift();if(x)say(x.u);if(q.length)next();});
  var hush=window.speechSynthesis.cancel.bind(window.speechSynthesis);
  window.speechSynthesis.cancel=function(){q=[];pa.pause();hush();};
}
document.addEventListener('visibilitychange',function(){if(document.hidden)au.pause();});
})();
