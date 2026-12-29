/* LPM best-voice picker: every spoken line in both Bibles uses the best American voice on the device. */
(function(){
'use strict';
var SS=window.speechSynthesis;if(!SS||!window.SpeechSynthesisUtterance)return;
var list=[];
function load(){try{list=SS.getVoices()||[];}catch(e){list=[];}}
load();try{SS.addEventListener('voiceschanged',load);}catch(e){}
function score(v){
  var n=((v.name||'')+' '+(v.voiceURI||'')).toLowerCase(),l=(v.lang||'').toLowerCase().replace('_','-'),s=0;
  if(/natural|neural/.test(n))s+=60;
  if(/online|network/.test(n)||v.localService===false)s+=40;
  if(/premium|enhanced|siri/.test(n))s+=45;
  if(/google/.test(n))s+=25;
  if(/espeak|compact|pico|festival|flite|robot|novelty|whisper|zarvox|albert|fred|junior|kathy|ralph/.test(n))s-=80;
  if(l==='en-us'||l==='es-us')s+=30;
  return s;
}
function saved(lang){
  try{var a=JSON.parse(localStorage.getItem('iba_voice_v2')||'{}'),b=JSON.parse(localStorage.getItem('iba_voice_v1')||'{}');return a[lang]||(lang==='en'?b.voice:'')||'';}catch(e){return '';}
}
var speak=SS.speak.bind(SS);
try{SS.speak=function(u){
  try{
    if(u&&u.volume!==0){
      if(!list.length)load();
      var lang=(u.lang||(u.voice&&u.voice.lang)||'en').slice(0,2).toLowerCase(),pick=saved(lang);
      var L=list.filter(function(v){return (v.lang||'').slice(0,2).toLowerCase()===lang;});
      var v=L.filter(function(x){return x.voiceURI===pick;})[0]||L.sort(function(a,b){return score(b)-score(a);})[0];
      /* a voice the person just tapped to sample is left alone */
      if(v&&!(u.voice&&/shepherd|pastor/.test(u.text))){u.voice=v;u.lang=v.lang;}
    }
  }catch(e){}
  speak(u);
};}catch(e){}
})();
