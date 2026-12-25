/* Retain original currency artwork when available. Decorative image failure is never a boot error. */
(function(){
  function replaceCoin(img){
    if(!img?.matches?.('img.currency-coins, #lobbyFunds img[alt="絨幣"], #lobbyFunds img[title="絨幣"]'))return;
    if(!img.dataset.fcCoinAlternate){
      const raw=img.getAttribute("src")||"";
      img.dataset.fcCoinAlternate="1";
      if(raw.includes("cf5831080bffaece0ce5.webp")){img.src="assets/image-cf5831080bffaece.webp";return;}
      if(raw.startsWith("assets/")&&!raw.startsWith("assets/assets/")){img.src="assets/"+raw;return;}
    }
    const coin=document.createElement("span");
    coin.className="currency-icon currency-coins fcCoinFallback";
    coin.setAttribute("role","img");coin.setAttribute("aria-label","絨幣");coin.title="絨幣";img.replaceWith(coin);
  }
  document.addEventListener("error",ev=>{if(ev.target?.tagName==="IMG")replaceCoin(ev.target);},true);
  function check(){for(const img of document.querySelectorAll("img.currency-coins"))if(img.complete&&!img.naturalWidth&&img.getAttribute("src"))replaceCoin(img);}
  document.addEventListener("DOMContentLoaded",()=>{check();new MutationObserver(check).observe(document.body,{childList:true,subtree:true});});
  window.addEventListener("pageshow",check);
  // An installed app may not deliver a load event promptly. Always leave a recovery action visible.
  if(matchMedia("(display-mode: standalone)").matches||navigator.standalone){
    setTimeout(()=>{const loader=document.querySelector('#fcLoadScreen:not([hidden])');if(!loader)return;const retry=document.getElementById("fcLoadRetry");if(retry&&!retry.onclick){retry.hidden=false;retry.onclick=()=>location.reload();}},35000);
  }
})();
