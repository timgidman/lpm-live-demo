/* opening: the Bible on the church lectern, pages flip, Psalm 118:8 grows, whoosh to Contents */
var PIC='lectern.jpg';
function intro(){return document.getElementById('intro')}
function dropIntro(){var x=intro();if(x&&!x.classList.contains('leaving'))x.remove()}
function coverDraw(){
  var old=intro();if(old)old.remove();P.innerHTML='';
  var x=document.createElement('div');x.id='intro';x.dataset.open='front';
  x.innerHTML='<div class="shade" style="background-image:url('+PIC+')"></div><img class="photo" alt="Holy Bible, King James Version, open on a church lectern" src="'+PIC+'"><div class="plate"><b>The King James Version</b><span>Red Letter Edition</span></div><div class="ampb">Amp+</div><div class="ver">'+document.title.split(' ').pop()+'</div>';
  document.body.appendChild(x);later(openBook,3000)}
function openBook(){var x=intro();if(!x||x.dataset.open!=='front')return;stopOpening();x.dataset.open='1';
  var ps=B[18].c;
  function vv(c,a,z){var h='';for(var v=a;v<=z;v++)h+='<p><sup>'+v+'</sup>'+fmt(ps[c][v-1])+'</p>';return h}
  var l='<h4>Psalm 117</h4>'+vv(116,1,2)+'<h4>Psalm 118</h4>'+vv(117,1,14),r='<h4>Psalm 118</h4>'+vv(117,5,22);
  var h='<div class="bk"><div class="pgL">'+l+'</div><div class="pgR">'+r+'<div class="key"><span>“'+esc(plain(ps[117][7]))+'”</span><small>Psalm 118:8</small></div></div>';
  for(var k=4;k>=0;k--)h+='<div class="leaf" style="animation-delay:'+(.15+k*.24)+'s"><div class="f">'+(k%2?l:r)+'</div><div class="f back">'+l+'</div></div>';
  x.insertAdjacentHTML('beforeend',h+'</div>');
  x.classList.add('book');
  [0,1,2,3,4].forEach(function(k){later(swish,150+k*240)});
  /* pages have landed: bring the right page up to the full screen */
  later(function(){x.querySelectorAll('.leaf').forEach(function(z){z.remove()});x.querySelector('.bk').classList.add('near');swish()},1800);
  later(function(){var g=x.querySelector('.key'),f=120;g.style.fontSize=f+'px';
    while(f>14&&(g.scrollHeight>g.clientHeight||g.scrollWidth>g.clientWidth))g.style.fontSize=(--f)+'px';
    g.classList.add('show');swish();later(finish,5600)},2700)}
function finish(){var x=intro();if(!x||x.classList.contains('leaving'))return;stopOpening();x.classList.add('leaving');swish();
  now={i:1};save();draw(true);x.getBoundingClientRect();x.classList.add('out');setTimeout(function(){x.remove()},800)}
