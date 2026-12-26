(function(){
 const old=refreshHub;FC_LOGIN_ADULTS.rabbit='assets/explore-adult-rabbit.png';
 refreshHub=function(...args){FC191Sync(profile);const result=old(...args);const a=$('playerAvatar'),wrap=a?.parentElement,btn=$('profileBtn');
 if(!wrap||!btn)return result;const frame=FC191Equipped('頭像框');
 wrap.classList.toggle('fcMasterFrame191',!!frame);let art=wrap.querySelector('.fcMasterArt191');
 if(frame){wrap.dataset.pet191=frame.masteryPet;if(!art){art=document.createElement('img');art.className='fcMasterArt191';art.alt='';wrap.append(art);}art.src=frame.src();}else{delete wrap.dataset.pet191;art?.remove();}
 const title=FC191Equipped('稱號');let el=$('fcTitleBadge191');if(title){if(!el){el=document.createElement('span');el.id='fcTitleBadge191';el.className='fcMasterTitle191';$('playerName')?.after(el);}el.style.setProperty('--title191','url('+title.src()+')');el.textContent=FC191Titles[title.masteryPet];}else el?.remove();
 return result;};
 $('hubMastery').onclick=()=>masteryHub();
 if(activeAccount)refreshHub();
})();
