
(function(){
'use strict';
const by=id=>document.getElementById(id),slide=by('fcEventSlide'),dots=by('fcEventDots'),root=by('fcEventCarousel');
const seasonArt='assets/banner-season-s1.png',forestArt='assets/banner-forest-notice.png',rabbitArt='assets/banner-rabbit.png',christmasArt='assets/banner-christmas.png';
const entries=[
 {title:'S1・暖雪之約',desc:'進入連線探索',art:seasonArt,action:()=>by('hubOnline').click()},
 {title:'絨之邂逅・月兔',desc:'前往抽獎',art:rabbitArt,action:()=>by('hubGacha').click()},
 {title:'聖誕活動',desc:'活動籌備中',art:christmasArt,action:()=>hubModal('聖誕活動','<p>雪林的聖誕活動正在籌備中，詳細內容將於森林公告公開。</p><button id="fcChristmasNotice">前往森林公告</button>')},
 {title:'森林公告',desc:'查看最新消息與活動通知',art:forestArt,action:()=>by('fcMailBtn').click()},
 {title:'森林女神・祈願賜福',desc:'20絨幣・每日5次',art:window.FC_GODDESS,action:()=>window.FCOpenBlessing?.()}
];
let index=0,holding=false,focused=false;
function display(i){index=(i+entries.length)%entries.length;const item=entries[index];slide.dataset.blessing=String(index===4);slide.querySelector('img').src=item.art;slide.querySelector('strong').textContent=item.title;slide.querySelector('small').textContent=item.desc;slide.setAttribute('aria-label',item.title+'，'+item.desc);for(const [i,b] of [...dots.children].entries())b.setAttribute('aria-current',String(i===index))}
entries.forEach((e,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',e.title);b.onclick=()=>display(i);dots.appendChild(b)});
by('fcEventPrev').onclick=()=>display(index-1);by('fcEventNext').onclick=()=>display(index+1);
slide.onclick=()=>{const item=entries[index];item.action();if(index===2&&by('fcChristmasNotice'))by('fcChristmasNotice').onclick=()=>by('fcMailBtn').click()};
root.addEventListener('mouseenter',()=>holding=true);root.addEventListener('mouseleave',()=>holding=false);
root.addEventListener('focusin',()=>focused=true);root.addEventListener('focusout',ev=>{focused=root.contains(ev.relatedTarget)});
setInterval(()=>{if(!document.hidden&&!holding&&!focused&&root.getClientRects().length&&by('modal').classList.contains('hidden')&&by('gachaOverlay').classList.contains('hidden')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)display(index+1)},5500);
display(0);
async function landscape(){
 const el=document.documentElement;
 try{
  if(!document.fullscreenElement&&!document.webkitFullscreenElement){
   const enter=el.requestFullscreen||el.webkitRequestFullscreen;
   if(enter)await enter.call(el);
  }
  if(screen.orientation?.lock)await screen.orientation.lock('landscape');
  if(!matchMedia('(orientation:landscape)').matches)rotationHelp();
 }catch(e){rotationHelp()}
}
function rotationHelp(){if(!by('home').classList.contains('hidden')){const b=by('fcLandscapeHome');b.textContent='請開啟自動旋轉並轉向';setTimeout(()=>b.textContent='橫向遊玩 ↻',3500)}else toast('請將手機轉成橫向；瀏覽器可能不支援自動旋轉。',3000)}
by('fcLandscapeHome').onclick=landscape;by('fcLandscapeBattle').onclick=landscape;
for(const evt of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(evt,()=>{if((document.fullscreenElement||document.webkitFullscreenElement)&&matchMedia('(orientation:portrait)').matches&&screen.orientation?.lock)screen.orientation.lock('landscape').catch(()=>{})});
})();
