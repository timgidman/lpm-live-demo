/* LPM recorded voices (King James) and the one control bar:
   Sound on the left, voice on the right, Spotlight below, just above the current verse. */
(function(){
'use strict';
var here=(document.currentScript&&document.currentScript.src||'').replace(/[^\/]*$/,'');
var base=here+'john-audio/',pb=here+'prompt-audio/';
var ALL='https://raw.githubusercontent.com/timgidman/lpm-live-demo/audio/iron-john/';
var BOOKS=["Genesis","Exodus","Leviticus","Numbers","Deuteronomy","Joshua","Judges","Ruth","1 Samuel","2 Samuel","1 Kings","2 Kings","1 Chronicles","2 Chronicles","Ezra","Nehemiah","Esther","Job","Psalms","Proverbs","Ecclesiastes","Song of Solomon","Isaiah","Jeremiah","Lamentations","Ezekiel","Daniel","Hosea","Joel","Amos","Obadiah","Jonah","Micah","Nahum","Habakkuk","Zephaniah","Haggai","Zechariah","Malachi","Matthew","Mark","Luke","John","Acts","Romans","1 Corinthians","2 Corinthians","Galatians","Ephesians","Philippians","Colossians","1 Thessalonians","2 Thessalonians","1 Timothy","2 Timothy","Titus","Philemon","Hebrews","James","1 Peter","2 Peter","1 John","2 John","3 John","Jude","Revelation"];
var NAMES={'iron-john':'Iron John','grace-ann':'Grace Ann'},pref='iron-john';
try{if(sessionStorage.getItem('lpm_narrator')==='grace-ann')pref='grace-ann';}catch(e){}
var au=new Audio(),who='',starts=[],want=-1,last=-1,cur=null,key='',at=0,muted=false,note='',shown='';
var synth=window.speechSynthesis,say=synth&&synth.speak.bind(synth),hush=synth&&synth.cancel.bind(synth);

var css=document.createElement('style');
css.textContent='#lpmbar{position:fixed;left:6px;right:6px;top:0;z-index:2147483000;max-width:520px;margin:0 auto;box-sizing:border-box;display:flex;flex-wrap:wrap;gap:6px;padding:6px;background:#fff;border:3px solid #000;border-radius:12px;box-shadow:0 3px 12px rgba(0,0,0,.45);font-family:Arial,sans-serif}'+
'#lpmbar button,#lpmspot button{margin:0;padding:2px 4px;border:3px solid #000;border-radius:10px;background:#fff;color:#000;font:800 17px/1.15 Arial,sans-serif;min-height:52px}'+
'#lpmbar [data-s]{flex:1 1 30%;background:#9f1d1d;color:#fff}#lpmbar [data-s].on{background:#14532d}#lpmbar [data-n]{flex:1 1 27%}#lpmbar [data-n].sel{background:#14532d;color:#fff}#lpmbar [data-n]:disabled{background:#ddd;color:#444;border-color:#777}#lpmbar small{display:block;font-size:12px}'+
'#lpmbar [data-spot]{flex:1 0 100%;min-height:46px;background:#ffd400;font-size:19px}#lpmbar b{flex:1 0 100%;text-align:center;color:#9f1d1d;font-size:14px}#lpmbar b:empty{display:none}'+
'#lpmspot{position:fixed!important;top:0!important;left:0!important;width:100%!important;height:100%!important;max-height:none!important;z-index:2147483600;overflow:auto;padding:12px;box-sizing:border-box;background:#1c130a}#lpmspot h2{margin:4px 0 10px;text-align:center;color:#ffd400;font:800 24px Arial,sans-serif}#lpmspot button{display:block;width:100%;max-width:520px;margin:0 auto 8px;min-height:56px;font-size:21px}#lpmspot button.x{background:#ffd400}'+
'body:has(#menu.on) #snd{display:none!important}'+
'#snb,#snd39,button.s41,button.s42,.ibfb-snd,[data-iba="snd"],#lpmsnd-hide{display:none!important}p.lpmj-v,p.lpmj-v *{background:#c9f7c0!important;color:#000!important;font-weight:800!important}';
document.head.appendChild(css);

function bookNo(n){return n==='Psalm'?18:n==='Song of Songs'?21:BOOKS.indexOf(n);}
function verses(w){return document.querySelectorAll(w.leaders?'.read p.v':'p[data-act="vtap"]');}
function where(){
  var m=document.getElementById('menu'),t=document.getElementById('menuTitle'),first=document.querySelector('.read p.v');
  if(m){if(!m.classList.contains('on')||!first||!t)return null;
    var x=/^(.+?)\s+(\d+)$/.exec(t.textContent.trim()),i=x?bookNo(x[1]):-1;if(i<0)return null;
    var c=document.querySelector('.verbar .chip.sel[data-ver]');return {b:i,ch:+x[2],ver:c?c.getAttribute('data-ver'):'KJV',leaders:true};}
  if(!document.querySelector('p[data-act="vtap"]'))return null;
  try{var s=JSON.parse(localStorage.getItem('nb_state_v1'))||{};}catch(e){return null;}
  var n=bookNo(s.book);return n<0?null:{b:n,ch:s.ch,ver:s.ver};
}
function reader(w){return w.b===42?pref:'iron-john';}
function file(w){return w.b===42?base+reader(w)+'-'+w.ch:ALL+w.b+'-'+w.ch;}
function playing(){return !!who&&!au.paused;}
/* lets the Scroll switch follow the reader without sound ever moving the page on its own */
window.lpmVoiceOn=function(){return playing()&&starts.length>0;};

function mark(i){
  [].forEach.call(document.querySelectorAll('.lpmj-v'),function(e){e.classList.remove('lpmj-v');});
  if(i<0||!cur)return;var p=verses(cur)[i];if(!p)return;at=i;p.classList.add('lpmj-v');place();if(document.querySelector('#scr39.on,#scb.son'))p.scrollIntoView({block:'center',behavior:'smooth'});
}
function stop(){au.pause();who='';starts=[];want=-1;last=-1;[].forEach.call(document.querySelectorAll('.lpmj-v'),function(e){e.classList.remove('lpmj-v');});paint();}
function play(w,from){
  if(hush)hush();q=[];pa.pause();note='';
  var f=file(w);
  if(f!==who){stop();who=f;au.src=f+'.mp3';
    fetch(f+'.json').then(function(r){return r.json();}).then(function(j){if(who!==f)return;starts=j;if(want>=0){au.currentTime=j[want]||0;want=-1;}}).catch(function(){});}
  if(from!==undefined){if(starts.length)au.currentTime=starts[from]||0;else want=from;}
  au.play().catch(function(e){if(e&&e.name!=='AbortError'){who='';if(e.name!=='NotAllowedError')note='Iron John could not load this chapter. Please try again later.';paint();}});
}
au.addEventListener('play',paint);au.addEventListener('pause',paint);au.addEventListener('ended',stop);
au.addEventListener('timeupdate',function(){
  var i=-1;for(var n=0;n<starts.length;n++)if(au.currentTime>=starts[n])i=n;
  if(i!==last){last=i;mark(i);}
});
/* the recordings are King James: switch to it if needed, then start at the current verse */
function start(){
  var w=where();if(!w)return;muted=false;
  if(w.ver!=='KJV'){var c=document.querySelector('[data-act="ver"][data-p="KJV"],.verbar [data-ver="KJV"]');if(!c)return;c.click();}
  var v=at,n=0;(function go(){var x=where();if(x&&x.ver==='KJV'){check();play(x,v>0?v:undefined);}else if(n++<25)setTimeout(go,100);})();
}

/* menu words recorded in Iron John's voice */
var clips={},q=[],pa=new Audio();
function norm(t){return String(t||'').toLowerCase().replace(/[^a-z0-9]/g,'');}
fetch(pb+'index.json').then(function(r){return r.json();}).then(function(j){clips=j;}).catch(function(){});
function next(){var x=q[0];if(!x)return;pa.src=pb+x.n+'.mp3';pa.play().catch(function(e){if(q[0]===x&&e.name!=='AbortError'){q.shift();say(x.u);}});}
pa.addEventListener('ended',function(){var x=q.shift();if(x&&x.u.onend)try{x.u.onend({});}catch(e){}next();});
pa.addEventListener('error',function(){var x=q.shift();if(x)say(x.u);next();});
if(synth){
  synth.cancel=function(){q=[];pa.pause();hush();};
  synth.speak=function(u){
    if(!u||u.volume===0)return say(u);
    if(muted){if(u.onend)setTimeout(function(){u.onend({});},0);return;}
    var w=where();
    if(w&&w.ver==='KJV'){
      var t=norm(u.text),v=verses(w);
      for(var i=0;i<v.length;i++){var x=norm(v[i].textContent).slice(0,30);if(x.length>8&&t.indexOf(x)>=0){check();play(w,i);return;}}
    }
    var n=clips[norm(u.text)];
    if(n!==undefined){q.push({n:n,u:u});if(q.length===1)next();return;}
    say(u);
  };
}

/* ---- the control bar ---- */
var bar=document.createElement('div');bar.id='lpmbar';
bar.innerHTML='<button type="button" data-s="1"></button><button type="button" data-n="iron-john"></button><button type="button" data-n="grace-ann"></button><button type="button" data-spot="1">\u2605 SPOTLIGHT: find anything</button><b></b>';
var gap=document.createElement('div');gap.id='lpmgap';
function set(el,html){if(el.getAttribute('data-h')!==html){el.setAttribute('data-h',html);el.innerHTML=html;}}
function paint(){
  var on=cur?playing():!muted,s=bar.querySelector('[data-s]');
  s.classList.toggle('on',on);set(s,(on?'\uD83D\uDD0A Sound ON':'\uD83D\uDD08 Sound OFF'));
  var johnOnly=!!cur&&cur.b!==42;
  [].forEach.call(bar.querySelectorAll('[data-n]'),function(b){
    var n=b.getAttribute('data-n'),sel=n===(johnOnly?'iron-john':pref);
    b.disabled=johnOnly&&n==='grace-ann';b.classList.toggle('sel',sel);b.setAttribute('aria-pressed',sel);
    set(b,(sel?'\u2714 ':'')+NAMES[n]+(b.disabled?'<small>John only</small>':''));
  });
  set(bar.querySelector('b'),note);
}
bar.addEventListener('click',function(e){
  e.stopPropagation();var b=e.target.closest('button');if(!b||b.disabled)return;
  if(b.hasAttribute('data-spot'))return spotlight();
  if(b.hasAttribute('data-n')){
    pref=b.getAttribute('data-n');try{sessionStorage.setItem('lpm_narrator',pref);}catch(x){}
    stop();if(cur)start();paint();return;
  }
  if(cur){
    if(playing()){muted=true;au.pause();}
    else if(cur.ver==='RV'){muted=false;var a=document.querySelector('#snb,#snd39');if(a)a.click();}
    else if(who){muted=false;au.play();}
    else start();
  }else{muted=!muted;if(muted){q=[];pa.pause();if(hush)hush();}}
  paint();
});
function headerBottom(){
  var y=4;[].forEach.call(document.querySelectorAll('#app .top,.rnav,#bk50,#hm53'),function(e){
    var r=e.getBoundingClientRect();if(r.height&&r.top<90&&r.bottom>y&&r.bottom<innerHeight*0.45&&getComputedStyle(e).display!=='none')y=r.bottom+4;});
  return y;
}
function place(){
  var m=document.getElementById('menu'),over=document.querySelector('#kgo.on .kgw'),host=over||(m?(m.classList.contains('on')?m:null):(document.querySelector('#app .top')&&document.getElementById('app')));
  /* stay out of the way of the small pop-up that asks to be closed */
  bar.style.visibility=[].some.call(document.querySelectorAll('button'),function(b){return b.offsetHeight&&b.textContent.trim()==='Tap here to close';})?'hidden':'';
  if(!host){bar.remove();gap.remove();return;}
  /* every device: the controls live in the top bar, never floating over the page */
  if(!document.getElementById('lpmdockcss')){var st=document.createElement('style');st.id='lpmdockcss';st.textContent="#lpmbar.dock{position:static!important;display:flex!important;flex-wrap:nowrap!important;justify-content:center;align-items:center;flex:0 0 auto;width:100%!important;max-width:none!important;gap:6px;margin:0!important;padding:3px 4px!important;transform:none!important;background:none!important;border:0!important;box-shadow:none!important}#lpmbar.dock button{display:block!important;flex:0 1 auto!important;width:auto!important;min-width:0!important;min-height:36px!important;height:36px!important;padding:2px 9px!important;margin:0!important;font:900 14px/1 Arial,Helvetica,sans-serif!important;border-width:2px!important;border-radius:18px!important;white-space:nowrap}#lpmbar.dock small,#lpmbar.dock b:empty{display:none!important}@media(max-width:599px){#lpmbar.dock{gap:4px}#lpmbar.dock button{font-size:12px!important;padding:2px 7px!important}#lpmbar.dock [data-spot]{font-size:0!important}#lpmbar.dock [data-spot]::after{content:\"\u2605 Find\";font-size:12px}.top:has(#lpmbar){padding:3px 4px!important;gap:4px!important}.top:has(#lpmbar)>.ttl{font-size:15px!important}.top:has(#lpmbar) .tb,.top:has(#lpmbar) #spt,.top:has(#lpmbar) #fbar .scb{min-height:36px!important;font-size:14px!important;padding:2px 8px!important;margin:0!important}}.top:has(#lpmbar){flex-wrap:wrap!important}.top>#lpmbar.dock,header>#lpmbar.dock{order:9;flex:0 0 100%}.top:has(#lpmbar) #fbar{width:auto!important;padding:0!important;flex:0 0 auto}.top:has(#lpmbar) #fbar .snb{display:none}.top:has(#lpmbar) #fbar .scb{min-height:36px!important;font-size:14px!important;padding:2px 12px!important;border-width:2px!important}@media(min-width:900px){.top:has(#lpmbar){justify-content:center!important;column-gap:8px}.top:has(#lpmbar) #lpmbar.dock{flex:0 0 auto;width:auto!important}.top:has(#lpmbar) .tb,.top:has(#lpmbar) #spt{min-height:36px!important;font-size:15px!important;margin:0;padding:2px 12px!important}.top:has(#lpmbar) .ttl{order:-1;flex:0 0 100%;text-align:center;font-size:18px!important}}";document.head.appendChild(st);}
  gap.remove();bar.classList.add('dock');bar.style.top='';
  var h=host.querySelector(':scope>.top,:scope>header');
  if(h){if(bar.parentNode!==h)h.appendChild(bar);}
  else{var t_=host.querySelector(':scope>#menuTitle');
    if(t_){if(t_.nextSibling!==bar)host.insertBefore(bar,t_.nextSibling);}
    else if(host.firstChild!==bar)host.insertBefore(bar,host.firstChild);}
  var rb=h&&document.querySelector('#app .rbar');if(rb)rb.style.top=h.offsetHeight+'px';
}

/* ---- Spotlight: one big list of the main functions ---- */
function tap(sel){var e=document.querySelector(sel);if(e)e.click();return !!e;}
function chain(a){if(!a.length)return;tap(a[0]);setTimeout(function(){chain(a.slice(1));},350);}
function spotlight(){
  var leaders=!!document.getElementById('menu');
  var home=leaders?'#hm53':'[data-act="home"]';
  var go=function(p){return [home,'[data-act="go"][data-p="'+p+'"]'];},ch=function(n){return [home,'.choice[data-n="'+n+'"]'];};
  var list=leaders?[['Home',[home]],['Go back',['#bk50']],['Start here: new to the Bible',ch('New to the Bible? Start here')],['Old Testament books',ch('Old Testament')],['New Testament books',ch('New Testament')],['Look up a verse',ch('Scripture Look Up')],['Search the Bible',ch('Search the Bible')],['What I am going through',ch('What I Am Going Through')],['Know God',ch('Know God')],['My bookmarks',ch('Bookmarks')],['Daily devotional',ch('Daily Devotional')],['Lighting, Bibles and text size',[home,'.lbf']]]
    :[['Home',[home]],['Go back',['[data-act="back"]']],['Start here: new to the Bible',go('start')],['Read a Bible book',go('books')],['Look up a verse',go('find')],['What am I going through?',go('topics')],['Know God personally',go('know')],['My bookmarks',go('mine')],['Bigger words',['[data-act="fs"][data-p="2"]']],['Smaller words',['[data-act="fs"][data-p="-2"]']],['Bible versions and settings',go('settings')]];
  var box=document.createElement('div');box.id='lpmspot';box.innerHTML='<h2>\u2605 What do you want?</h2>';
  var add=function(label,fn,cls){var b=document.createElement('button');b.type='button';b.textContent=label;if(cls)b.className=cls;b.onclick=function(e){e.stopPropagation();box.remove();if(fn)fn();};box.appendChild(b);};
  list.forEach(function(x){if(x[1].length===1&&x[1][0]!==home&&!document.querySelector(x[1][0]))return;add(x[0],function(){stop();chain(x[1]);});});
  document.body.appendChild(box);
}

function check(){
  var w=where(),k=w?w.b+'|'+w.ch+'|'+w.ver:'';
  if(k!==key){var same=cur&&w&&cur.b===w.b&&cur.ch===w.ch;if(who)stop();key=k;if(!same)at=0;note='';}
  cur=w;place();paint();
  /* a newly opened chapter starts with the bar and first verse in view */
  if(cur&&shown!==cur.b+'|'+cur.ch){shown=cur.b+'|'+cur.ch;setTimeout(function(){if(!cur||at||playing()||!gap.isConnected)return;gap.style.scrollMarginTop=headerBottom()+'px';gap.scrollIntoView({block:'start'});place();},400);}
  if(!cur)shown='';
}
var t=0;new MutationObserver(function(m){
  if(!t&&m.some(function(x){return !(x.target===bar||bar.contains(x.target));}))t=setTimeout(function(){t=0;check();},120);
}).observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['class']});
addEventListener('scroll',place,true);addEventListener('resize',place);setInterval(place,400);
/* tapping a verse makes it the current verse */
document.addEventListener('click',function(e){
  if(!cur||e.target.closest('button,a,sup,#lpmbar'))return;
  var p=e.target.closest('p[data-act="vtap"],.read p.v');if(!p)return;
  var i=[].indexOf.call(verses(cur),p);if(i<0)return;at=i;
  setTimeout(function(){check();if(who&&cur)play(cur,i);},50);
},true);
/* hidden sound buttons the apps press by themselves use the chosen voice */
window.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('button');if(!b||b.closest('#lpmbar,#lpmspot'))return;
  if(b.matches('#snb,#snd39,.ibfb-snd,[data-spk="play"],[data-iba="snd"]')){
    var w=where();
    if(w&&w.ver!=='RV'){e.preventDefault();e.stopImmediatePropagation();if(!muted&&!playing()){check();start();}return;}
  }
  if(who&&b.matches('[data-act="vsnd"],#mclose,[data-spk="stop"]'))stop();
},true);
document.addEventListener('visibilitychange',function(){if(document.hidden)au.pause();});
check();
})();
