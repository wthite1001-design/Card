window.WISH_ART = { "front": "assets/1689953616ac986fe3f2.webp", "edge": "assets/a5b00de21d6489d215b9.webp", "back": "assets/0ca4eed1b1e391fd8f30.webp", "avatars": ["assets/17bbbee50b8a962ec9a3.webp", "assets/89ea5b6e60518dd80185.webp", "assets/826aa47fe27ea08a04ea.webp", "assets/ac65833d2bbebe96c39b.webp", "assets/4af2f17b987b4ab0fbf4.webp", "assets/e557002288199b86cfbe.webp", "assets/0f476f83fa3d3677768f.webp", "assets/9f4a95541f4a419a7263.webp"], "ticket": "assets/b93b4fd29ba39a373579.webp", "table": "assets/9099ca14fd8589fe61d2.webp" };
WISH_ART.ticket = CURRENCY_ART.tickets;
const wishPotionArt = CURRENCY_ART.potions;
const WISH_ITEMS = { frame: { id: 'electronicAvatar', name: '電子月兔動態頭像框', cat: '頭像框', src: () => WISH_ART.avatars[0] }, table: { id: 'electronicTable', name: '電子月兔牌桌', cat: '牌桌', src: () => WISH_ART.table } };
const wishItemList = [...Object.values(WISH_ITEMS), { id: 'goddessAvatar', name: '森林女神動態頭像框', cat: '頭像框', src: () => asset('goddess-avatar.webp') }, { id: 'goddessTable', name: '森林女神動態牌桌', cat: '牌桌', src: () => asset('goddess-table.gif') }], wishInt = x => Math.max(0, Math.min(9999999, Math.floor(Number(x) || 0)));
const FCXmasDecor=[["xmasHome", "雪林聖誕小屋", "首頁背景", "home.webp"], ["xmasFrame", "金雪星輝", "頭像框", "frame.gif"], ["xmasDice", "雪晶骰子", "骰子", "dice.webp"], ["xmasTable", "暖木聖誕牌桌", "牌桌", "table.webp"], ["xmasIceTable", "冰藍霜木牌桌", "牌桌", "ice-table.webp"], ["xmasSnowTitle", "雪宴旅人", "稱號", "snow-title.webp"], ["xmasRank1", "雪宴冠冕", "稱號", "title1.webp"], ["xmasRank2", "霜華主廚", "稱號", "title2.webp"], ["xmasRank3", "暖雪名廚", "稱號", "title3.webp"], ["xmasRank4", "聖夜巧手", "稱號", "title4.webp"]];
for(const [id,name,cat,file] of FCXmasDecor)wishItemList.push({id,name,cat,event:true,src:()=>window.FCChristmasArt(file)});
// Mastery rewards use the supplied individual assets. Only owned beasts with
// the required mastery may equip them; no random drop or paid unlock.
const FC191Pets=['fox','cat','slime','rabbit','deer'];
const FC191Names={fox:'九尾幻狐',cat:'月影幻貓',slime:'夢境史萊姆',rabbit:'電子兔姬',deer:'森冠聖鹿'};
const FC191Titles={fox:'暖焰同行',cat:'月影相伴',slime:'翡翠夢語',rabbit:'星電共鳴',deer:'森冠守誓'};
const FC191Stories={fox:['九尾幻狐將暖焰留在旅人的掌心。從那天起，旅途不再寒冷。','在最暗的森林裡，九尾以每一朵火焰守住你走過的路。'],cat:['月影幻貓踏過靛藍的夜色，把一縷月光藏進你的口袋。','牠將自己最珍貴的月光交予你，約定無論多遠都能找到彼此。'],slime:['史萊姆在清晨的露水中撿到一顆翡翠，開心地把它送給你。','你是牠最喜歡的旅人；每一次相遇，都成為牠夢中閃亮的小星。'],rabbit:['兔姬將一段微弱的訊號存進記憶體，標記為你的聲音。','她在漫長的運算中找到答案：最重要的不是數據，而是與你同行的每一刻。'],deer:['聖鹿引你走過古老橡木下的小徑，借你森林的祝福。','聖鹿立下不變的誓約：無論季節如何交替，都將守護你的旅途。']};
const FC191Kinds={title:['稱號',300,'專屬稱號牌'],dice:['骰子',900,'專屬骰子'],frame:['頭像框',1800,'專屬頭像框'],table:['牌桌',1800,'專屬牌桌']};
const FC191Path=(kind,r)=>'assets/mastery191/'+kind+'-'+r+(kind==='table'?'.webp':'.png');
for(const r of FC191Pets)for(const [k,[cat,xp,label]] of Object.entries(FC191Kinds))wishItemList.push({id:'mastery191-'+k+'-'+r,name:FC191Names[r]+'・'+(k==='title'?FC191Titles[r]:label),cat,masteryPet:r,xp,kind:k,src:()=>FC191Path(k,r)});
function FC191Sync(p){p.ownedDecor=Array.isArray(p.ownedDecor)?p.ownedDecor:[];p.equippedDecor=p.equippedDecor||{};
 for(const d of wishItemList.filter(d=>d.masteryPet)){const allowed=p.ownedDecks?.includes(d.masteryPet)&&Number(p.mastery?.[d.masteryPet]||0)>=d.xp;
 if(allowed&&!p.ownedDecor.includes(d.id))p.ownedDecor.push(d.id);
 if(!allowed){p.ownedDecor=p.ownedDecor.filter(id=>id!==d.id);if(p.equippedDecor[d.cat]===d.id)delete p.equippedDecor[d.cat];}}
 return p;
}
function FC191Equipped(cat,p=profile){const d=wishItemList.find(d=>d.cat===cat&&p.equippedDecor?.[cat]===d.id&&p.ownedDecor?.includes(d.id));return d?.masteryPet&&p.ownedDecks?.includes(d.masteryPet)&&Number(p.mastery?.[d.masteryPet]||0)>=d.xp?d:null;}
window.FCMastery191={equipped:FC191Equipped,asset:FC191Path,refresh:FC191Sync};
function wishInit(p) { p.shards = wishInt(p.shards); p.tickets = wishInt(p.tickets); p.ownedDecor = Array.isArray(p.ownedDecor) ? p.ownedDecor.filter(k => wishItemList.some(d => d.id === k)) : []; p.equippedDecor = p.equippedDecor || {}; delete p.equippedDecor['牌框']; delete p.equippedDecor['牌背']; for (let k of Object.keys(p.equippedDecor))
    if (!p.ownedDecor.includes(p.equippedDecor[k]))
        delete p.equippedDecor[k]; p.ownedDecks = Array.isArray(p.ownedDecks) ? [...new Set(p.ownedDecks.filter(k => [...ids, 'rabbit', 'deer', 'snow'].includes(k)))] : [...ids]; p.gachaState = { total: 0, beast: 0, special: 0, locked: false, up: 0, standard: 0, ...(p.gachaState || {}) }; p.gachaHistory = Array.isArray(p.gachaHistory) ? p.gachaHistory : []; if (!p.starterPending && !p.ownedDecks.length)
    p.ownedDecks = ['slime']; if (!p.ownedDecks.includes(p.equipped))
    p.equipped = p.ownedDecks[0] || 'slime'; if (!p.ownedDecks.includes(p.avatarPet))
    p.avatarPet = p.ownedDecks.includes(p.equipped) ? p.equipped : p.ownedDecks[0] || ''; p.frames = Array.isArray(p.frames) ? p.frames : ['classic']; if (!p.frames.includes('classic'))
    p.frames.unshift('classic'); return FC191Sync(p); }
const oldNormalize = normalizeProfile;
normalizeProfile = function (old) { return wishInit(oldNormalize(old)); };
wishInit(profile);
function exchangeWish(p = profile) { if (p.shards < 50)
    return false; p.shards -= 50; p.tickets++; return true; }
function starterSelect() { if (!profile.starterPending)
    return; openModal('starter', `<h2>選擇初始魔獸</h2><p>天賦已確定，選擇一隻免費永久解鎖，並贈送牠的專屬頭像。其餘加入常駐池。</p><div class="equip-grid">${ids.map(r => `<button class="equip-option" data-starter="${r}"><img src="${petArt(r)}"><strong>${M[r].name}</strong><small>${M[r].style}</small></button>`).join('')}</div>`); document.querySelectorAll('[data-starter]').forEach(b => b.onclick = () => { if (!profile.starterPending)
    return; profile.ownedDecks = [...new Set([...profile.ownedDecks, b.dataset.starter])]; profile.equipped = b.dataset.starter; profile.avatarPet = b.dataset.starter; profile.avatar = ''; profile.starterPending = false; choose(profile.equipped); saveProfile(); closeModal(); showHub(); if (['basic', 'skill'].includes(profile.forestIntro))
    window.FCResumeIntro?.(); }); }
const oldRefresh = refreshHub;
refreshHub = function () { oldRefresh(); let a = $('playerAvatar'), b = $('profileBtn'); if (!a || !b)
    return; let show = profile.equippedDecor?.['頭像框'] === 'electronicAvatar'; let wrap = a.parentElement; if (!wrap.classList.contains('wish-avatar-wrap')) {
    wrap = document.createElement('span');
    wrap.className = 'wish-avatar-wrap';
    a.before(wrap);
    wrap.append(a);
} wrap.classList.toggle('wish-avatar-on', show); let img = wrap.querySelector('.wish-avatar-art'); if (show) {
    if (!img) {
        img = document.createElement('img');
        img.className = 'wish-avatar-art';
        img.alt = '';
        wrap.append(img);
    }
    if (!img.src)
        img.src = WISH_ART.avatars[0];
}
else
    img?.remove(); $('wallet').innerHTML = cashAmount('coins', profile.coins); };
let wishFrameStep = 0;
setInterval(() => { if (document.hidden || !activeAccount || matchMedia('(prefers-reduced-motion: reduce)').matches)
    return; wishFrameStep = (wishFrameStep + 1) % WISH_ART.avatars.length; document.querySelectorAll('.wish-avatar-art,.wish-animate-avatar').forEach(img => img.src = WISH_ART.avatars[wishFrameStep]); }, 230);
function wishBack() { return asset('back.webp'); }
const oldRenderSeats = renderSeats;
renderSeats = function () { oldRenderSeats(); let im = $('drawPile').querySelector('img'); let board = document.querySelector('#battle .playboard'); if (board)
    board.style.backgroundImage = profile.equippedDecor?.['牌桌'] === 'electronicTable' ? `url('${WISH_ART.table}')` : ''; if (board)
    board.classList.toggle('wish-table', profile.equippedDecor?.['牌桌'] === 'electronicTable'); };
const oldEquip = equipMenu;
equipMenu = function (fromSetup = false) { if (profile.starterPending) {
    starterSelect();
    return;
} hubModal('裝備魔獸牌組', `<div class="equip-grid">${[...ids, 'rabbit', 'deer', 'snow'].map(r => `<button class="equip-option ${r === profile.equipped ? 'selected' : ''}" data-equip="${r}" ${profile.ownedDecks.includes(r) ? '' : 'disabled'}><img src="${petArt(r)}"><strong>${M[r].name}</strong><small>${profile.equipped === r ? '裝備中' : profile.ownedDecks.includes(r) ? '點擊裝備' : '尚未解鎖'}</small></button>`).join('')}</div>`); document.querySelectorAll('[data-equip]').forEach(b => b.onclick = () => { if (!profile.ownedDecks.includes(b.dataset.equip))
    return; profile.equipped = b.dataset.equip; choose(profile.equipped); saveProfile(); closeModal(); if (fromSetup)
    showMatch(); }); };
const oldDeck = deckHub;
deckHub = function (mode, r = profile.equipped) { if (r === 'rabbit') {
    hubModal('電子兔姬・牌組', `<p>${profile.ownedDecks.includes(r) ? '已解鎖' : '尚未解鎖'}｜40張牌。雙模式效果可在抽獎頁的兔姬牌組查看。</p><button id="rabbitDeckPreview">前往牌組預覽</button><button id="otherDeck">其他牌組</button>`);
    $('rabbitDeckPreview').onclick = () => { closeModal(); $('hubGacha').click(); $('gtCardTab').click(); };
    $('otherDeck').onclick = () => deckHub(mode, 'slime');
    return;
} if (mode === 'upgrade' && !profile.ownedDecks.includes(r)) {
    hubModal('牌組尚未解鎖', `<p>需先取得此魔獸才能強化。</p><button id="ownedDeckBack">返回已擁有牌組</button>`);
    $('ownedDeckBack').onclick = () => deckHub(mode, profile.equipped);
    return;
} oldDeck(mode, r); };
const oldMaster = masteryHub;
masteryHub = function(r=profile.equipped){
 FC191Sync(profile);if(r==='snow'){let xp=Number(profile.mastery?.snow||0),owned=profile.ownedDecks.includes('snow');hubModal('雪精靈・熟練度','<div class="hub-tabs">'+[...FC191Pets,'snow'].map(k=>'<button data-xmas-master="'+k+'">'+(M[k]?.name||k)+'</button>').join('')+'</div><div class="master-head"><img src="'+petArt('snow')+'"><div><h3>雪精靈</h3><p>'+xp+' / 3000 熟練度</p><p>雪徑尋蹤・探索型</p></div></div><p>3000 熟練度解鎖成年形態。</p><img style="max-height:180px;object-fit:contain" src="'+window.FCChristmasArt('snow-adult.webp')+'"><button id="fcSnowAdult" '+(!owned||xp<3000?'disabled':'')+'>'+(profileAdult('snow')?'切回毛茸茸':'切換成年體')+'</button>');document.querySelectorAll('[data-xmas-master]').forEach(b=>b.onclick=()=>masteryHub(b.dataset.xmasMaster));$('fcSnowAdult').onclick=()=>{if(!owned||xp<3000)return;profile.forms=profile.forms||{};profile.adultUnlocked=profile.adultUnlocked||{};profile.adultArt=profile.adultArt||{};profile.forms.snow=profileAdult('snow')?'pet':'adult';profile.adultUnlocked.snow=true;profile.adultArt.snow='assets/christmas193/snow-adult.webp';saveProfile();refreshHub();masteryHub('snow');};return;}if(!FC191Pets.includes(r))r=FC191Pets[0];const xp=Number(profile.mastery?.[r]||0),owned=profile.ownedDecks.includes(r);
 const allowed=n=>owned&&xp>=n;
 const reward=k=>{const [cat,n,label]=FC191Kinds[k],d=wishItemList.find(x=>x.id==='mastery191-'+k+'-'+r);return '<article class="fcMasterReward191">'+decorPicture(d)+'<strong>'+esc(k==='title'?FC191Titles[r]:label)+'</strong><button data-master191-equip="'+d.id+'" '+(allowed(n)?'':'disabled')+'>'+ (profile.equippedDecor[cat]===d.id?'卸下':allowed(n)?'裝備':'未解鎖')+'</button></article>';};
 const row=(n,title,items)=>'<section class="fcMasterTier191"><h3>'+esc(title)+' · '+n+' <small>'+(allowed(n)?'已解鎖':'未解鎖')+'</small></h3><div class="fcMasterGrid191">'+items+'</div></section>';
 const story=(n,k,label)=>'<button data-master191-story="'+k+'" '+(allowed(n)?'':'disabled')+'>'+label+'</button>';
 hubModal('魔獸熟練度','<div class="hub-tabs">'+[...FC191Pets,'snow'].map(k=>'<button data-master191="'+k+'" class="'+(k===r?'primary':'')+'">'+(FC191Names[k]||'雪精靈')+(profile.ownedDecks.includes(k)?'':'（未取得）')+'</button>').join('')+'</div><div class="master-head"><img src="'+petArt(r)+'"><div><h3>'+FC191Names[r]+'</h3><p>'+xp+' / 3000 熟練度</p><progress max="3000" value="'+Math.min(xp,3000)+'"></progress></div></div>'+
 row(300,'暖心之伴',reward('title')+'<article class="fcMasterReward191"><img src="'+petArt(r)+'"><strong>魔獸頭像</strong><button id="masterAvatar191" '+(allowed(300)?'':'disabled')+'>使用頭像</button></article>')+
 row(900,'共夢之友',reward('dice')+story(900,0,'閱讀魔獸故事'))+
 row(1800,'靈魂之契',reward('frame')+reward('table')+story(1800,1,'閱讀羈絆篇'))+
 row(3000,'永恆之絆','<article class="fcMasterReward191"><img src="assets/explore-adult-'+r+'.png"><strong>成年形態</strong><button id="masterForm191" '+(allowed(3000)||owned&&profile.adultUnlocked?.[r]?'':'disabled')+'>'+(profileAdult(r)?'切回毛茸茸':'切換成年體')+'</button></article>'));
 document.querySelectorAll('[data-master191]').forEach(b=>b.onclick=()=>masteryHub(b.dataset.master191));
 document.querySelectorAll('[data-master191-equip]').forEach(b=>b.onclick=()=>{FC191Sync(profile);const d=wishItemList.find(x=>x.id===b.dataset.master191Equip);if(!d||!profile.ownedDecor.includes(d.id))return;if(profile.equippedDecor[d.cat]===d.id)delete profile.equippedDecor[d.cat];else profile.equippedDecor[d.cat]=d.id;saveProfile();refreshHub();masteryHub(r);});
 document.querySelectorAll('[data-master191-story]').forEach(b=>b.onclick=()=>{const k=Number(b.dataset.master191Story);if(!allowed(k===0?900:1800))return;hubModal(k===0?'魔獸故事':'羈絆篇','<img class="fcMasterStory191" src="'+petArt(r)+'"><p>'+esc(FC191Stories[r][k])+'</p><button id="masterStoryBack191">返回熟練度</button>');$('masterStoryBack191').onclick=()=>masteryHub(r);});
 $('masterAvatar191').onclick=()=>{if(!allowed(300))return;profile.avatar='';profile.avatarPet=r;saveProfile();refreshHub();masteryHub(r);};
 $('masterForm191').onclick=()=>{if(!owned||(!allowed(3000)&&!profile.adultUnlocked?.[r]))return;profile.adultUnlocked[r]=true;profile.adultArt=profile.adultArt||{};profile.adultArt[r]=profile.adultArt[r]||'assets/explore-adult-'+r+'.png';profile.forms[r]=profileAdult(r)?'pet':'adult';saveProfile();refreshHub();masteryHub(r);};
};
function decorPicture(d) { if(d.masteryPet&&d.kind==='frame')return '<span class="wish-sample-avatar fcMasterFrame191" data-pet191="'+d.masteryPet+'"><img src="'+avatarSource()+'" alt=""><img class="fcMasterArt191" src="'+d.src()+'" alt=""></span>';if(d.masteryPet&&d.kind==='title')return '<span class="fcMasterTitle191" style="--title191:url('+d.src()+')">'+FC191Titles[d.masteryPet]+'</span>';if (d.cat === '頭像框')
    return `<span class="wish-sample-avatar"><img src="${avatarSource()}" alt=""><img class="${d.id === 'xmasFrame' ? 'fcXFrame193' : d.id === 'goddessAvatar' ? 'fc-goddess-frame-preview' : 'wish-animate-avatar'}" src="${d.src()}" alt=""></span>`; return `<img class="wish-decor-image" src="${d.src()}" alt="${d.name}">`; }
function inventory(cat = '道具') { if(cat==='珍寶')cat='道具'; FC191Sync(profile);let cats = ['道具', '頭像', '頭像框', '牌桌', '骰子','稱號','首頁背景','魔獸牌組']; let body = `<div class="wish-summary">${cashAmount('coins', profile.coins)}　${cashAmount('shards', profile.shards)}　${cashAmount('tickets', profile.tickets)}</div><div class="wish-tabs">${cats.map(c => `<button data-bag-cat="${c}" class="${c === cat ? 'primary' : ''}">${c}</button>`).join('')}</div>`; if (cat === '道具') {
    body += `<div class="wish-items"><article><img src="assets/assets/exploration/icon/ui-bag.webp" alt="戰利品"><strong><span id="fcLootBalance192">怪物戰利品 ×${window.FCExploreLootCount?.() ?? "讀取中"}</span></strong><small>排位擊敗魔物、探索事件及抽獎獲得・兌換心契點數</small><button id="fcBagReasonTree">前往心契樹</button></article><article><img src="${wishPotionArt}"><strong>換心藥水 ×${profile.potions}</strong><small>更換天賦一次</small><button id="usePotion" ${profile.potions && profile.talent ? '' : 'disabled'}>使用</button></article><article><img src="${WISH_ART.ticket}"><strong>星彩抽獎券 ×${profile.tickets}</strong><small>每張可抽10次</small><button id="bagGacha">前往抽獎</button></article><article><img src="${CURRENCY_ART.shards}" alt="心願碎片"><strong>心願碎片 ×${profile.shards}</strong><small>50碎片兌換1張券</small><button id="bagWishShop">前往兌換</button></article></div>`;
}
else if (cat === '頭像') {
    body += `<div class="wish-items fc-inventory-avatars">${[...ids, 'rabbit', 'deer', 'snow'].map(r => `<article><img src="${petArt(r)}" alt=""><strong>${M[r].name}頭像</strong><small>${profile.ownedDecks.includes(r) ? '已取得' : '取得牌組時贈送'}</small><button data-bag-avatar="${r}" ${!profile.ownedDecks.includes(r) || !profile.avatar && avatarPetChoice() === r ? 'disabled' : ''}>${profile.ownedDecks.includes(r) && !profile.avatar && avatarPetChoice() === r ? '使用中' : '使用'}</button></article>`).join('')}</div>`;
}
else if (cat === '魔獸牌組') {
    body += `<div class="wish-items">${[...ids, 'rabbit', 'deer', 'snow'].map(r => `<article><img src="${petArt(r)}"><strong>${M[r].name}</strong><small>${profile.ownedDecks.includes(r) ? '已解鎖・40張' : '未取得'}</small><button data-bag-deck="${r}" ${!profile.ownedDecks.includes(r) || profile.equipped === r ? 'disabled' : ''}>${profile.equipped === r ? '裝備中' : '裝備'}</button></article>`).join('')}</div>`;
}
else {
    body += `<div class="wish-items">${cat === '牌桌' ? `<article><img src="assets/f064024d5af80ddc4324.webp" alt="森林木樁"><strong>森林木樁</strong><small>預設牌桌・永久可用</small><button id="fcWoodTable" ${!profile.equippedDecor['牌桌'] ? 'disabled' : ''}>${profile.equippedDecor['牌桌'] ? '裝備' : '裝備中'}</button></article>` : ''}${wishItemList.filter(d => d.cat === cat).map(d => `<article>${decorPicture(d)}<strong>${d.name}</strong><small>${profile.ownedDecor.includes(d.id) ? '已取得' : (d.masteryPet?'熟練度 '+d.xp+' 解鎖':'尚未取得・可預覽')}</small><button data-wish-equip="${d.id}" ${profile.ownedDecor.includes(d.id) ? '' : 'disabled'}>${profile.equippedDecor[cat] === d.id ? '卸下' : '裝備'}</button></article>`).join('')}${cat === '頭像框' ? Object.entries(frames).map(([k, f]) => `<article><span class="wish-sample-avatar basic" style="border:4px solid ${f.color}"><img src="${avatarSource()}"></span><strong>${f.name}</strong><small>${profile.frames.includes(k) ? '已取得' : '尚未取得'}</small><button data-basic-frame="${k}" ${profile.frames.includes(k) ? '' : 'disabled'}>${profile.frame === k && !profile.equippedDecor[cat] ? '裝備中' : '裝備'}</button></article>`).join('') : ''}</div><p class="tiny">純外觀，不影響卡牌數值。未取得可查看，但不能裝備。</p>`;
} hubModal('森之藏匣・背包', body); 
if(cat==='道具'&&window.FCOnlineDB?.()){const owner=activeAccount,el=$('fcLootBalance192');Promise.resolve(window.FCExploreRefresh191?.()).then(()=>{if(owner===activeAccount&&el===$('fcLootBalance192')&&el)el.textContent='怪物戰利品 ×'+(window.FCExploreLootCount?.()??'讀取中');}).catch(()=>{if(owner===activeAccount&&el===$('fcLootBalance192')&&el&&window.FCExploreLootCount?.()==null)el.textContent='怪物戰利品・讀取失敗，請重開背包';});}
document.querySelectorAll('[data-bag-cat]').forEach(b => b.onclick = () => inventory(b.dataset.bagCat)); document.querySelectorAll('[data-bag-avatar]').forEach(b => b.onclick = () => { let r = b.dataset.bagAvatar; if (!profile.ownedDecks.includes(r))
    return; profile.avatar = ''; profile.avatarPet = r; saveProfile(); inventory('頭像'); }); document.querySelectorAll('[data-wish-equip]').forEach(b => b.onclick = () => { let d = wishItemList.find(d => d.id === b.dataset.wishEquip); if (!profile.ownedDecor.includes(d.id))
    return; if (profile.equippedDecor[d.cat] === d.id)
    delete profile.equippedDecor[d.cat];
else
    profile.equippedDecor[d.cat] = d.id; saveProfile(); inventory(cat); }); document.querySelectorAll('[data-basic-frame]').forEach(b => b.onclick = () => { if (!profile.frames.includes(b.dataset.basicFrame))
    return; profile.frame = b.dataset.basicFrame; delete profile.equippedDecor['頭像框']; saveProfile(); inventory(cat); }); document.querySelectorAll('[data-bag-deck]').forEach(b => b.onclick = () => { if (!profile.ownedDecks.includes(b.dataset.bagDeck))
    return; profile.equipped = b.dataset.bagDeck; choose(profile.equipped); saveProfile(); inventory(cat); }); if ($('fcWoodTable'))
    $('fcWoodTable').onclick = () => { delete profile.equippedDecor['牌桌']; saveProfile(); inventory('牌桌'); }; if ($('fcBagReasonTree'))
    $('fcBagReasonTree').onclick = () => talentHub(); if ($('usePotion'))
    $('usePotion').onclick = potionHub; if ($('bagGacha'))
    $('bagGacha').onclick = () => { closeModal(); openWishGacha(); }; if ($('bagWishShop'))
    $('bagWishShop').onclick = () => shopHub('wish');  }
const legacyShop = shopHub;
shopHub = function (zone = 'coins', fromGacha = false) { if (zone !== 'wish')
    zone = 'coins'; hubModal('森林商店', `<div class="wish-tabs"><button id="coinShop" class="${zone === 'coins' ? 'primary' : ''}">${cashIcon('coins')} 絨幣區</button><button id="wishShop" class="${zone === 'wish' ? 'primary' : ''}">${cashIcon('shards')} 心願碎片區</button></div><p>${cashAmount('coins', profile.coins)}｜${cashAmount('shards', profile.shards)}｜${cashAmount('tickets', profile.tickets)}</p>${zone === 'wish' ? `<div class="wish-shop-item"><img src="${WISH_ART.ticket}"><div><strong>星彩抽獎券</strong><p>${cashAmount('shards', 50)} → ${cashAmount('tickets', 1)}（可十連抽）</p><button id="exchangeTicket" class="primary" ${profile.shards < 50 ? 'disabled' : ''}>兌換1張</button></div></div><p>重複抽中裝飾 ${cashAmount('shards', '＋2')}；重複魔獸牌組 ${cashAmount('shards', '＋10')}。戰利品及藥水可重複入庫。</p><button id="shopGacha">前往抽獎</button>` : `<div class="wish-shop-item"><img src="${wishPotionArt}"><div><strong>換心藥水</strong><p>持有 ${cashAmount('potions', profile.potions)}｜更換天賦一次</p><button id="buyWishPotion" ${profile.coins < 120 ? 'disabled' : ''}>${cashAmount('coins', 120)}</button></div></div><button id="oldFrameShop">原有頭像框商店</button><button id="shopGacha">前往抽獎</button>`}`); $('coinShop').onclick = () => shopHub('coins', fromGacha); $('wishShop').onclick = () => shopHub('wish', fromGacha); $('shopGacha').onclick = () => { closeModal(); openWishGacha(); }; if ($('exchangeTicket'))
    $('exchangeTicket').onclick = () => { if (exchangeWish()) {
        saveProfile();
        shopHub('wish', fromGacha);
    } }; if ($('buyWishPotion'))
    $('buyWishPotion').onclick = () => { if (profile.coins < 120)
        return; profile.coins -= 120; profile.potions++; saveProfile(); shopHub('coins', fromGacha); }; if ($('oldFrameShop'))
    $('oldFrameShop').onclick = legacyShop; };
function controlPanel(category = '道具') { if(category==='珍寶')category='道具'; let list = category === '道具' ? [['coins', '絨幣', profile.coins], ['shards', '心願碎片', profile.shards], ['tickets', '星彩抽獎券', profile.tickets], ['potions', '換心藥水', profile.potions]] : category === '魔獸牌組' ? [...ids, 'rabbit', 'deer', 'snow'].map(r => ['deck:' + r, M[r].name, profile.ownedDecks.includes(r) ? 1 : 0]) : [...wishItemList.map(d => ['decor:' + d.id, d.name, profile.ownedDecor.includes(d.id) ? 1 : 0]), ...Object.entries(frames).filter(([k]) => k !== 'classic').map(([k, f]) => ['basic:' + k, f.name, profile.frames.includes(k) ? 1 : 0])]; list = list.filter(([k]) => !['deck:deer', 'decor:goddessAvatar', 'decor:goddessTable'].includes(k)); hubModal('開發測試控制台', `<p class="wish-warning">只修改目前登入的本機帳號。不是正式玩家功能。刪除已裝備物品會自動卸下。</p><div class="wish-tabs">${['道具', '外觀', '魔獸牌組'].map(c => `<button data-control-cat="${c}" class="${category === c ? 'primary' : ''}">${c}</button>`).join('')}</div><label>增減數量 <input id="controlAmount" type="number" min="1" max="999999" value="1"></label><div class="wish-control-list">${list.map(([k, n, v]) => `<div class="wish-control-row"><div><strong>${CURRENCY_ART[k] ? cashIcon(k) + ' ' : ''}${esc(n)}</strong><small>目前 ${v}</small></div><button data-control="${esc(k)}" data-delta="1">＋</button><button data-control="${esc(k)}" data-delta="-1" ${v ? '' : 'disabled'}>－</button></div>`).join('')}</div><button id="controlBag">查看背包</button><button id="controlShop">心願商店</button><button id="controlDraw">星彩券抽獎</button>`); document.querySelectorAll('[data-control-cat]').forEach(b => b.onclick = () => controlPanel(b.dataset.controlCat)); document.querySelectorAll('[data-control]').forEach(b => b.onclick = () => { let n = Math.max(1, wishInt($('controlAmount').value)) * Number(b.dataset.delta); controlChange(b.dataset.control, n); saveProfile(); controlPanel(category); }); $('controlBag').onclick = () => inventory(category === '外觀' ? '頭像框' : category); $('controlShop').onclick = () => shopHub('wish'); $('controlDraw').onclick = () => { closeModal(); openWishGacha(); }; }
function controlChange(k, n) { if (!activeAccount)
    return false; if (['coins', 'shards', 'tickets', 'potions'].includes(k)) {
    profile[k] = wishInt(profile[k] + n);
    return true;
} let [type, id] = k.split(':'); if (type === 'treasure')return false; let a = type === 'deck' ? profile.ownedDecks : type === 'decor' ? profile.ownedDecor : type === 'basic' ? profile.frames : null; if (!a)
    return false; if (n > 0) {
    if (!a.includes(id))
        a.push(id);
}
else {
    if (type === 'deck' && a.length === 1 && a.includes(id)) {
        toast('至少保留一套牌組');
        return false;
    }
    let j = a.indexOf(id);
    if (j >= 0)
        a.splice(j, 1);
    if (type === 'deck' && profile.equipped === id) {
        profile.equipped = a[0] || 'slime';
        choose(profile.equipped);
    }
    if (type === 'deck' && profile.avatarPet === id)
        profile.avatarPet = a[0] || '';
    if (type === 'decor')
        for (let c of Object.keys(profile.equippedDecor))
            if (profile.equippedDecor[c] === id)
                delete profile.equippedDecor[c];
    if (type === 'basic' && profile.frame === id)
        profile.frame = 'classic';
} return true; }
$('hubBag').onclick = () => inventory();
$('hubShop').onclick = () => shopHub();
$('hubControl').onclick = () => controlPanel();
$('hubMastery').onclick = () => masteryHub();

// V0.18.12: disable the old collection route; keep old data solely for migration.
collectionHub=function(){inventory('道具');};
if($('hubDex'))$('hubDex').onclick=()=>talentHub();
if($('collection'))$('collection').onclick=()=>inventory('道具');
