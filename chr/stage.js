/* LPM stage: topic background + 3-line lyric band + LPM QR, on every song */
(function(){
var W=1280,H=720,ctx,cv=document.createElement('canvas');cv.width=W;cv.height=H;cv.className='stage';ctx=cv.getContext('2d');
var qr=new Image();qr.src='qr.svg';
var KEYS=[['water',/water|river|sea|rain|baptis|thirst|well|stream|flood/],['mountain',/mountain|hill|climb|rock|stronghold|foothold|toehold|stone/],['field',/harvest|seed|field|grain|wheat|sow|thresh|reap/],['night',/night|dark|fog|sleep|second day|wake|star|shadow/],['cross',/cross|blood|sacrific|grace|forgiv|calvary|lamb/],['forest',/tree|garden|root|forest|olive|vine|branch|leaf/],['fire',/fire|spirit|holy|flame|burn|pentecost/],['road',/road|journey|walk|pilgrim|path|way|travel/],['dawn',/light|morning|dawn|hope|sun|new/]];

function rnd(i){const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)}
function grad(a,b,y0=0,y1=H){const g=ctx.createLinearGradient(0,y0,0,y1);g.addColorStop(0,a);g.addColorStop(1,b);ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
function hills(col,base,amp,t,sp,ph){ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(0,H);for(let x=0;x<=W;x+=20)ctx.lineTo(x,base+Math.sin(x/180+ph+t*sp)*amp+Math.sin(x/70+ph*2)*amp*.3);ctx.lineTo(W,H);ctx.fill()}
function sun(x,y,r,t,c){const g=ctx.createRadialGradient(x,y,0,x,y,r*4);g.addColorStop(0,c+'ee');g.addColorStop(.3,c+'55');g.addColorStop(1,c+'00');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.fillStyle='#FFF3C4';ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.save();ctx.globalAlpha=.12;ctx.strokeStyle='#fff';ctx.lineWidth=8;for(let i=0;i<14;i++){const a=i*Math.PI/7+t*.05;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(a)*1400,y+Math.sin(a)*1400);ctx.stroke()}ctx.restore()}
function drawScene(t,s){
 if(s==='water'){grad('#0b3c5d','#4CA8C9',0,H);for(let k=0;k<6;k++){ctx.fillStyle=`rgba(255,255,255,${.05+k*.02})`;ctx.beginPath();ctx.moveTo(0,H);for(let x=0;x<=W;x+=16)ctx.lineTo(x,260+k*70+Math.sin(x/90+t*(.6+k*.15)+k)*18);ctx.lineTo(W,H);ctx.fill()}sun(320,140,46,t,'#FFD27A')}
 else if(s==='mountain'){grad('#7fb8d8','#f6e6b8');sun(980,170,50,t,'#FFD27A');hills('#6f8fa6',430,60,t,.02,1);hills('#44647c',500,70,t,.03,3);hills('#223a4c',590,50,t,.04,5)}
 else if(s==='field'){grad('#f3c96b','#fbe8a8');sun(640,230,60,t,'#ffb347');for(let r=0;r<9;r++){const y=420+r*34;ctx.strokeStyle=`rgba(120,80,10,${.25+r*.05})`;ctx.lineWidth=2+r*.6;for(let x=0;x<W;x+=14+r*3){const sw=Math.sin(t*1.2+x/60+r)*6;ctx.beginPath();ctx.moveTo(x,y+40);ctx.lineTo(x+sw,y-20-r*3);ctx.stroke()}}}
 else if(s==='night'){grad('#050b24','#1c2f66');for(let i=0;i<120;i++){const a=.35+.65*Math.abs(Math.sin(t*(.5+rnd(i))+i));ctx.fillStyle=`rgba(255,255,255,${a})`;ctx.fillRect(rnd(i+1)*W,rnd(i+9)*H*.65,2.4,2.4)}ctx.fillStyle='#FFF3C4';ctx.beginPath();ctx.arc(1020,150,48,0,7);ctx.fill();ctx.fillStyle='#050b24';ctx.beginPath();ctx.arc(1042,138,44,0,7);ctx.fill();hills('#0a1230',560,40,t,.01,2)}
 else if(s==='cross'){grad('#2b1b3a','#f0a35b',0,H*.8);sun(640,430,70,t,'#ffd27a');hills('#1a1116',560,30,t,0,1);ctx.fillStyle='#0d0709';ctx.fillRect(626,260,28,300);ctx.fillRect(570,320,140,26)}
 else if(s==='forest'){grad('#cfe8c9','#6aa56a');sun(300,150,44,t,'#fff2a8');for(let i=0;i<16;i++){const x=i*85+(rnd(i)*30),h=200+rnd(i+3)*160;ctx.fillStyle='#3b2a14';ctx.fillRect(x+36,H-h*.5,12,h*.5);ctx.fillStyle=`rgba(${30+i*3},${100+rnd(i)*50},50,.9)`;ctx.beginPath();ctx.arc(x+42+Math.sin(t+i)*3,H-h*.55,70+rnd(i+5)*30,0,7);ctx.fill()}}
 else if(s==='fire'){grad('#1a0505','#c4410c');for(let i=0;i<70;i++){const p=((t*.25+rnd(i))%1),x=rnd(i+2)*W+Math.sin(t+i)*30,y=H-p*H*1.1;ctx.fillStyle=`rgba(255,${150+rnd(i)*90|0},40,${1-p})`;ctx.beginPath();ctx.arc(x,y,3+rnd(i+4)*7*(1-p),0,7);ctx.fill()}}
 else if(s==='road'){grad('#9fd0ea','#f6e6b8');sun(640,250,48,t,'#FFD27A');hills('#7fa86f',420,40,t,.02,2);ctx.fillStyle='#4b4b4b';ctx.beginPath();ctx.moveTo(610,420);ctx.lineTo(670,420);ctx.lineTo(1080,H);ctx.lineTo(200,H);ctx.fill();ctx.strokeStyle='#f6e6b8';ctx.lineWidth=6;ctx.setLineDash([30,30]);ctx.lineDashOffset=-t*60;ctx.beginPath();ctx.moveTo(640,420);ctx.lineTo(640,H);ctx.stroke();ctx.setLineDash([])}
 else{grad('#4CA8C9','#fbe8b0');sun(640,330,64,t,'#FFD27A');hills('#79a98a',470,50,t,.02,1);hills('#4f7f64',560,40,t,.03,4)}
}

var scene='dawn',lastCur=-2;
function pickScene(){var txt=(SONGS[cur].t+' '+LY.map(function(x){return x.e.textContent}).join(' ')).toLowerCase();scene='dawn';for(var i=0;i<KEYS.length;i++){if(KEYS[i][1].test(txt)){scene=KEYS[i][0];break}}}
function fit(txt,maxW){var fs=56;ctx.font='bold '+fs+'px Arial';while(ctx.measureText(txt).width>maxW&&fs>34){fs-=2;ctx.font='bold '+fs+'px Arial'}return fs}
var pos=0,pcur=-1;
function rr(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function draw(){
 if(typeof cur==='undefined'||cur<0)return;
 if(lastCur!==cur){pickScene();lastCur=cur;draw.n=LY.length;pos=0}
 if(draw.n!==LY.length){pickScene();draw.n=LY.length}
 var t=a.currentTime||0;drawScene(t,scene);
 ctx.fillStyle='#fff';ctx.shadowColor='#000';ctx.shadowBlur=8;ctx.font='bold 38px Arial';ctx.fillText(SONGS[cur].t,40,60);ctx.shadowBlur=0;
 var bx=40,bw=950,bh=250,by=H-40-bh,rh=(bh-30)/3;
 ctx.fillStyle='#000';rr(bx,by,bw,bh,32);ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#F2C14E';ctx.stroke();
 var L=LY.length?LY.map(function(x){return x.e.textContent}):[SONGS[cur].t];
 var ci=-1;if(LY.length){for(var j=0;j<LY.length;j++){if(LY[j].t<=t+.3)ci=j;else break}}else ci=0;
 pos+=(Math.max(ci,0)-pos)*.18;
 ctx.save();rr(bx+3,by+3,bw-6,bh-6,29);ctx.clip();ctx.textBaseline='middle';
 for(var k=Math.floor(pos)-2;k<=Math.ceil(pos)+2;k++){if(k<0||k>=L.length)continue;
  var y=by+bh/2+(k-pos)*rh,act=(k===ci);var fs=fit(L[k],bw-80);ctx.font='bold '+fs+'px Arial';ctx.fillStyle=act?'#FFD700':'#fff';ctx.fillText(L[k],bx+40,y)}
 ctx.restore();ctx.textBaseline='alphabetic';
 var q=230,qx=W-40-q,qy=by+(bh-q)/2;ctx.fillStyle='#fff';rr(qx,qy,q,q,14);ctx.fill();if(qr.complete&&qr.naturalWidth)ctx.drawImage(qr,qx,qy,q,q);
}
function loop(){draw();requestAnimationFrame(loop)}
var wrap=document.createElement('div');wrap.className='stagewrap';wrap.appendChild(cv);
var ql=document.createElement('a');ql.href='https://claude.ai/artifact/WNpkLe5pgus5hYc5qxMksN';ql.target='_blank';ql.rel='noopener';ql.className='qrlink';ql.setAttribute('aria-label','See What We Provide');wrap.appendChild(ql);
window.LPMSTAGE=wrap;loop();
})();
