(function(){
"use strict";
const old=refreshHub;
refreshHub=function(...a){
 const out=old(...a),owned=profile.ownedDecor||[], eq=profile.equippedDecor||{};
 const have=(cat,id)=>eq[cat]===id&&owned.includes(id);
 const home=document.getElementById('home');
 home?.classList.toggle('fcXHome193',have('首頁背景','xmasHome'));if(home&&have('首頁背景','xmasHome'))home.style.setProperty('--fcXmasHomeArt','url('+window.FCChristmasArt('home.webp')+')');
 const avatar=document.getElementById('playerAvatar'),wrap=avatar?.parentElement;
 if(wrap){const active=have('頭像框','xmasFrame');wrap.classList.toggle('fcXmasFrame',active);let art=wrap.querySelector('.fcXFrame193');if(active){if(!art){art=document.createElement('img');art.className='fcXFrame193';art.alt='';art.src=window.FCChristmasArt('frame.gif');wrap.append(art);}}else art?.remove();}
 const title=wishItemList.find(d=>d.event&&d.cat==='稱號'&&eq['稱號']===d.id&&owned.includes(d.id));
 let el=document.getElementById('fcXTitle193');if(title){if(!el){el=document.createElement('span');el.id='fcXTitle193';el.className='fcXTitle193';document.getElementById('playerName')?.after(el);}el.style.backgroundImage='url('+title.src()+')';el.textContent=title.name;}else el?.remove();
 return out;
};
})();
