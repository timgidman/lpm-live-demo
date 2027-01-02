/* LPM lectern front page v1 - the Bible on the church lectern with the title plate, shown first, then the normal opening. Shared component. */
(function(){
var s=document.currentScript,l1=(s&&s.dataset.line1)||"God\u2019s Word. Our Guide",l2=(s&&s.dataset.line2)||'',pic=(s&&s.dataset.pic)||'lectern.jpg',hold=+((s&&s.dataset.hold)||3200);
var css='#lecternFront{position:fixed;inset:0;z-index:2147483000;background:#1b1008;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;padding:12px 0 24px;box-sizing:border-box;cursor:pointer;transition:opacity .8s ease}'+
'#lecternFront.out{opacity:0;pointer-events:none}'+
'#lecternFront .sh{position:absolute;inset:-30px;background-size:cover;background-position:center;filter:blur(18px) brightness(.45)}'+
'#lecternFront img{position:relative;flex:0 1 auto;min-height:0;max-width:100%;max-height:62vh;object-fit:contain}'+
'#lecternFront .pl{position:relative;flex:none;width:min(90%,980px);box-sizing:border-box;padding:14px 10px 16px;text-align:center;background:linear-gradient(#fffdf5,#f4e9c8);border:3px solid #b8902f;border-radius:14px;box-shadow:0 0 0 3px #1b1008,0 0 0 5px #d9b45a,0 10px 26px rgba(0,0,0,.5);color:#000;font:800 1em/1.2 Georgia,"Times New Roman",serif}'+
'#lecternFront .pl b{display:block;font-size:min(7vw,4.6vh,72px)}'+
'#lecternFront .pl span{display:block;margin-top:4px;font-size:min(6vw,3.6vh,56px);color:#b00000}'+
'#lecternFront .v{position:absolute;left:10px;bottom:8px;color:#ddd;font:13px Arial}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var d=document.createElement('div');d.id='lecternFront';
d.innerHTML='<div class="sh" style="background-image:url('+pic+')"></div><img alt="Holy Bible open on a church lectern" src="'+pic+'"><div class="pl"><b>'+l1+'</b>'+(l2?'<span>'+l2+'</span>':'')+'</div>';
function go(){if(d.classList.contains('out'))return;d.classList.add('out');setTimeout(function(){d.remove()},900)}
d.addEventListener('click',function(e){e.stopPropagation();go()});
function add(){document.body.appendChild(d);setTimeout(go,hold)}
if(document.body)add();else document.addEventListener('DOMContentLoaded',add);
})();
