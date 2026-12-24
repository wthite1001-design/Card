(function(){
  let drag=null;
  const target=e=>e.target.closest?.("#lobbyDrawer .drawer-scroll,#exLobby .ex-room-scroll,#dialog,.gt-scroll");
  document.addEventListener("touchstart",e=>{
    if(!window.FCLandscape?.rotated||e.touches.length!==1)return;
    const el=target(e);if(!el||el.scrollHeight<=el.clientHeight)return;
    const t=e.touches[0];drag={el,x:t.clientX,y:t.clientY,top:el.scrollTop,moved:false};
  },{passive:true});
  document.addEventListener("touchmove",e=>{
    if(!drag||e.touches.length!==1)return;
    const t=e.touches[0],dx=t.clientX-drag.x,dy=t.clientY-drag.y;
    if(!drag.moved&&Math.abs(dx)<7&&Math.abs(dy)<7)return;
    if(!drag.moved&&Math.abs(dy)>Math.abs(dx)*1.3){drag=null;return;}
    drag.moved=true;drag.el.scrollTop=drag.top+dx;
    if(e.cancelable)e.preventDefault();
  },{passive:false});
  function end(){drag=null}
  document.addEventListener("touchend",end,{passive:true});document.addEventListener("touchcancel",end,{passive:true});
})();
