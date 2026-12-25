(function(){
 const root=document.documentElement;
 let turned=false,lastKey='',frame=0,probe=null,settleTimers=[],watch=null;
 function getViewport(){
  // A fixed CSS viewport probe follows Chromium's changing browser chrome and
  // fullscreen viewport even while innerHeight/visualViewport disagree.
  if(!probe&&document.body){
   probe=document.createElement('div');probe.id='fcViewportProbe';probe.setAttribute('aria-hidden','true');
   probe.style.cssText='position:fixed;left:0;top:0;width:100dvw;height:100dvh;visibility:hidden;pointer-events:none;z-index:-1;contain:strict;';
   // Keep this outside the rotated body, so the measured dimensions are physical.
   root.append(probe);
   if(typeof ResizeObserver==='function'){watch=new ResizeObserver(queue);watch.observe(probe);}
  }
  const r=probe?.getBoundingClientRect(),vv=window.visualViewport;
  const keyboard=!!document.activeElement?.matches?.('input:not([type=checkbox]):not([type=radio]),textarea,[contenteditable=true]');
  let w=r?.width||document.documentElement.clientWidth||innerWidth;
  let h=r?.height||document.documentElement.clientHeight||innerHeight;
  if(keyboard&&vv&&vv.height>0&&vv.width>0){w=Math.min(w,vv.width);h=Math.min(h,vv.height);}
  return {w:Math.max(1,Math.round(w)),h:Math.max(1,Math.round(h)),keyboard};
 }
 function measure(){
  const {w,h,keyboard}=getViewport();
  turned=h>w;
  const width=turned?h:w,height=turned?w:h;
  root.classList.toggle('fc-sideways',turned);
  root.classList.toggle('fc-compact',height<=520||width<850);
  root.classList.toggle('fc-tiny',height<=335||width<650);
  root.classList.toggle('fc-short',height<=390);
  root.classList.toggle('fc-ultrashort',height<=275);
  root.classList.toggle('fc-narrow',width<710);
  root.classList.toggle('fc-fullscreen',!!(document.fullscreenElement||document.webkitFullscreenElement));
  // Keep the CSS dimensions live when the browser controls animate. A keyboard
  // is the only case where visualViewport is smaller than the dynamic viewport.
  const dynamic=window.CSS?.supports?.('height','100dvh')&&!keyboard;
  root.style.setProperty('--fc-w',dynamic?(turned?'100dvh':'100dvw'):width+'px');
  root.style.setProperty('--fc-h',dynamic?(turned?'100dvw':'100dvh'):height+'px');
  root.style.setProperty('--fc-physical-w',dynamic?'100dvw':w+'px');
  root.style.setProperty('--fc-viewport-left',keyboard?(window.visualViewport?.offsetLeft||0)+'px':'0px');
  root.style.setProperty('--fc-viewport-top',keyboard?(window.visualViewport?.offsetTop||0)+'px':'0px');
  const key=width+'x'+height+'-'+turned;
  if(key!==lastKey){lastKey=key;window.dispatchEvent(new CustomEvent('fc-viewportchange',{detail:{width,height,rotated:turned}}));}
  return {width,height,rotated:turned};
 }
 function queue(){if(frame)return;frame=requestAnimationFrame(()=>{frame=0;measure();});}
 function stabilize(){queue();for(const t of settleTimers)clearTimeout(t);settleTimers=[50,150,350,700,1100].map(ms=>setTimeout(queue,ms));}
 window.FCLandscape={measure,get rotated(){return turned;},point(x,y,el){const r=el.getBoundingClientRect();return turned?{x:y-r.top,y:r.right-x}:{x:x-r.left,y:y-r.top};}};
 // Game entry does not force fullscreen. The existing menu button is the
 // explicit fullscreen control, and CSS keeps the page landscape either way.
 window.FCEnterLandscape=async function(){
  stabilize();

 };
 measure();
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',stabilize,{once:true});else stabilize();
 window.addEventListener('resize',stabilize);
 window.addEventListener('orientationchange',stabilize);
 window.addEventListener('pageshow',stabilize);
 window.visualViewport?.addEventListener('resize',stabilize);
 window.visualViewport?.addEventListener('scroll',queue);
 document.addEventListener('fullscreenchange',stabilize);
 document.addEventListener('webkitfullscreenchange',stabilize);
})();

(function(){let tried=false;function doc(){try{return window.top.document}catch{return document}}function full(d){return d.fullscreenElement||d.webkitFullscreenElement}window.FCFull187=function(){const d=doc();try{const f=full(d)?(d.exitFullscreen||d.webkitExitFullscreen):(d.documentElement.requestFullscreen||d.documentElement.webkitRequestFullscreen);if(f)Promise.resolve(f.call(full(d)?d:d.documentElement)).catch(()=>{});}catch{} };document.addEventListener('click',e=>{if(tried||!e.isTrusted)return;tried=true;const d=doc();if(full(d)||(window.top.matchMedia('(display-mode: standalone)').matches||window.top.navigator.standalone)||e.target.closest('[data-fc-fullscreen],#fcFull187,input,textarea,select'))return;window.FCFull187();},{capture:true});})();
