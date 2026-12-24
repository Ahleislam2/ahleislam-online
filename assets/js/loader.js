(function(){
  if(window.__ahleLoader)return; window.__ahleLoader=1;
  var css=document.createElement('style');
  css.textContent='#ahle-loader{position:fixed;inset:0;background:#fff;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;transition:opacity .45s ease}'
  +'#ahle-loader img{width:170px;max-width:55vw;height:auto}'
  +'#ahle-loader .bar{width:210px;max-width:65vw;height:5px;background:#e7e7e7;border-radius:99px;overflow:hidden}'
  +'#ahle-loader .bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#FF6C00,#CFD747,#00A9B5);border-radius:99px;animation:ahleLoad 1.1s ease forwards}'
  +'@keyframes ahleLoad{0%{width:0}55%{width:72%}100%{width:100%}}'
  +'#ahle-loader.done{opacity:0;pointer-events:none}';
  document.head.appendChild(css);
  var d=document.createElement('div'); d.id='ahle-loader';
  d.innerHTML='<img src="/assets/logo.png" alt="Ahl-e-Islam"><div class="bar"><i></i></div>';
  function show(){ if(document.body && !document.getElementById('ahle-loader')) document.body.appendChild(d); }
  if(document.body) show(); else document.addEventListener('DOMContentLoaded',show);
  function hide(){ setTimeout(function(){ d.classList.add('done'); setTimeout(function(){ d.remove(); },500); },650); }
  if(document.readyState==='complete') hide(); else window.addEventListener('load',hide);
  setTimeout(hide,2200);
})();
