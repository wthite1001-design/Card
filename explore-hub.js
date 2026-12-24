/* v0.17.0 — exploration hub integration; legacy cloud login, wallet and cosmetics retained. */
(function(){
"use strict";
const role={fox:"戰鬥型",rabbit:"探索型",cat:"探索型",slime:"輔助型",deer:"輔助型"};
const species={fox:"九尾幻狐",cat:"月影幻貓",slime:"夢境史萊姆",rabbit:"電子兔姬",deer:"森冠聖鹿"};
const supply={compass:["暖雪指南針",35,"額外取得一條約略線索"],potion:["暖心藥水",25,"額外攜帶一瓶回復藥水"],scroll:["旅人卷軸",30,"額外抽一張卡牌"],charm:["守護護符",40,"生命上限及生命+5"]};
const adultPaths={fox:"assets/explore-adult-fox.png",cat:"assets/explore-adult-cat.png",slime:"assets/explore-adult-slime.png",deer:"assets/explore-adult-deer.png",rabbit:"assets/explore-adult-rabbit.png"};
const reasonNames={rest:"疲憊之心",quiet:"紛擾之心",warm:"牽絆之心",restart:"迷途之心",release:"烈焰之心",free:"自由之心"};
const growthWords={fox:"旅人，我的九尾終於能化作人形了。往後，也請讓我陪在你身旁。",cat:"這段旅程裡的月光與溫柔，我都記得。現在，換我守護你。",slime:"原來長大是這樣的感覺！我還是最喜歡你的摸摸。",rabbit:"形態同步完成。新的旅程啟動！請繼續與我同行。",deer:"森林見證了我們的誓約。我的新形態，願為你守護每一段旅途。"};
const e=s=>esc(String(s??"")), db=()=>window.FCOnlineDB?.();
let room=null,active=false,busy=false,watch=null,boot=null,lastInfo=null,checked=new Set(),petChoice=null,seats=3,mode="queue",errorText="",serial=0,owner=null,growthQueue=[];
const el=document.createElement("section");el.id="exLobby";el.hidden=true;document.body.append(el);
const frameWrap=document.createElement("section");frameWrap.id="exGame";frameWrap.hidden=true;document.body.append(frameWrap);
const growEl=document.createElement("section");growEl.id="exGrow";growEl.hidden=true;document.body.append(growEl);
const art=r=>petArt(r);
const adult=r=>Number(profile.mastery?.[r]||0)>=3000&&profile.forms?.[r]==="adult";
function skillLevel(){return Math.max(Math.min(3,Math.floor((profile.sharedTree?.nodes?.length||0)/3)),Number(lastInfo?.reasonLevels?.[profile.talent]||0));}
function fallback(img){img.onerror=()=>{img.onerror=null;img.src=art(img.dataset.pet||profile.equipped);};}
async function api(op,extra={}){
 const client=db();if(!client)throw Error("請先 Google 登入");
 const {data,error}=await client.functions.invoke("fluffy-explore",{body:{version:1,op,...extra}});
 if(error){let x;try{x=await error.context?.json()}catch{};throw Error(x?.error||error.message||"請確認祕境 Edge Function 已部署");}
 if(!data)throw Error("伺服器未回傳資料");return data;
}
function showErr(text){errorText=String(text||"");const n=el.querySelector("#exError");if(n)n.textContent=errorText;else toast(errorText);}
async function readInfo(merge=true){
 const who=activeAccount,client=db();if(!client)return null;
 const x=await api("info");if(!x.ok)throw Error(x.error);if(who!==activeAccount||db()!==client)return null;
 lastInfo=x.info;
 if(merge){let changed=false;profile.fcExploreMasterySeen=profile.fcExploreMasterySeen||{};profile.mastery=profile.mastery||{};profile.forms=profile.forms||{};
  for(const [r,total0] of Object.entries(x.info.mastery||{})){const total=Number(total0)||0,prev=Number(profile.fcExploreMasterySeen[r]||0),before=Number(profile.mastery[r]||0);if(total>prev){profile.mastery[r]=before+total-prev;profile.fcExploreMasterySeen[r]=total;changed=true;if(before<3000&&profile.mastery[r]>=3000){profile.forms[r]="adult";growthQueue.push(r);}}}
  if(changed)saveProfile();await window.FCRefreshRank?.();if(!frameWrap.hidden)return x.info;showGrowthQueue();
 }
 return x.info;
}
function showGrowthQueue(){if(!growEl.hidden||!growthQueue.length||!frameWrap.hidden)return;grow(growthQueue.shift());}
function grow(r){
 growEl.hidden=false;growEl.innerHTML='<div class="ex-grow-light"></div><img class="ex-young" src="'+e(art(r))+'"><img class="ex-adult" data-pet="'+r+'" src="'+e(adultPaths[r]||art(r))+'"><div class="ex-growth-caption"><small>永恆之絆・成年形態解鎖</small><h2>'+species[r]+'</h2><p>'+growthWords[r]+'</p><button id="exGrowDone">牽起你的手</button></div>';
 fallback(growEl.querySelector(".ex-adult"));growEl.querySelector("#exGrowDone").onclick=()=>{growEl.hidden=true;growEl.innerHTML="";showGrowthQueue();};
 window.FluffyAudio?.effect?.("win");
}
function addLocalMastery(r,value){const was=Number(profile.mastery?.[r]||0);profile.mastery=profile.mastery||{};profile.forms=profile.forms||{};profile.mastery[r]=was+value;if(was<3000&&profile.mastery[r]>=3000){profile.forms[r]="adult";growthQueue.push(r);}saveProfile();}
function validProfile(){if(!activeAccount)return false;if(!profile.talent||profile.starterPending||profile.forestIntro==="name"){window.FCResumeIntro();return false;}return true;}
function makeConfig(m,n,r){
 const equipped=profile.equippedDecor?.['牌桌'];
 const tableSkin=profile.ownedDecor?.includes(equipped)&&['electronicTable','goddessTable'].includes(equipped)?equipped:'wood';
 const tableArt=tableSkin==='electronicTable'?window.WISH_ART?.table:tableSkin==='goddessTable'?'assets/goddess-table.gif':null;
 return {mode:m,n,pet:r,adult:adult(r),reason:profile.talent||"free",reasonLevel:skillLevel(),name:profile.name,tableSkin,tableArt};
}
function launch(m,n,r,serverRoom=null){
 window.FCEnterLandscape?.();
 stopWatch();el.hidden=true;closeModal();boot={...makeConfig(m,n,r),room:serverRoom};
 frameWrap.hidden=false;frameWrap.innerHTML='<iframe id="exFrame" title="絨語牌・永夜祕境對局" src="explore.html?v=0.17.1" allow="fullscreen"></iframe>';
 frameWrap.dataset.mode=m;try{window.FluffyAudio?.effect?.("click");}catch{}
}
window.FCExploreBridge={
 boot:()=>boot,
 action:async(revision,action,payload)=>{if(!room)throw Error("沒有房間");const res=await api("action",{roomId:room.id,revision,action,payload});if(res.room&&res.room.revision>=room.revision)room=res.room;return res;},
 view:async(revision)=>{if(!room)return null;const res=await api("view",{roomId:room.id,knownRevision:revision});if(res.room&&res.room.revision>=room.revision)room=res.room;return res;},
 receipt:()=>room?.receipt||null,
 sound:k=>k==="pet"?window.FluffyAudio?.pet?.(boot?.pet):window.FluffyAudio?.effect?.(k),
 finished:async award=>{if(boot?.mode==="online"){try{await readInfo();await window.FCCloudFlush?.()}catch(e){console.warn("rank sync",e.message);}}else if(boot?.mode==="practice"&&award){addLocalMastery(boot.pet,Math.min(30,award.mastery||10));}else if(boot?.mode==="tutorial"){profile.forestIntro="done";profile.exploreTutorial=true;saveProfile();}},
 exit:()=>{const completed=boot?.mode==="tutorial";frameWrap.innerHTML="";frameWrap.hidden=true;boot=null;if(completed){profile.forestIntro="done";profile.exploreTutorial=true;saveProfile();}if(room?.status==="finished")room=null;refreshHub();showGrowthQueue();if(db())readInfo().catch(()=>{});}
};
function practice(tutorialMode=false){
 if(!validProfile())return;
 closeModal();
 const beasts=(profile.ownedDecks||[]).filter(k=>species[k]);
 hubModal(tutorialMode?"森林女神・探索實戰":"電腦探索",'<p>'+(tutorialMode?"由女神介紹探索、卡牌戰鬥與祭壇目標，進入實戰。":"選擇魔獸及人數，與電腦旅人競爭碎片。練習不扣排位分與入場費。")+'</p><div class="ex-practice-select"><label>魔獸<select id="exPracticePet">'+beasts.map(k=>'<option value="'+k+'" '+(k===profile.equipped?'selected':'')+'>'+species[k]+'・'+role[k]+'</option>').join("")+'</select></label><label>旅人數<select id="exPracticeN"><option value="2">雙人</option><option value="3" '+(tutorialMode?"":"selected")+'>三人</option></select></label></div><button id="exPracticeStart" class="primary">開始祕境探索</button>');
 $("exPracticeStart").onclick=()=>{const r=$("exPracticePet").value,n=+$("exPracticeN").value;launch(tutorialMode?"tutorial":"practice",n,r);};
}
function showOnboard(){
 if(!activeAccount)return;
 if(profile.forestIntro==="name"){hubModal("森林女神・初次相遇",'<p>歡迎來到暖雪祕境，旅人。你希望我怎麼稱呼你？</p><input id="exName" maxlength="16" value="'+e(profile.name)+'"><button class="primary" id="exNameOk">繼續</button>');$("exNameOk").onclick=()=>{const v=$("exName").value.trim();if(!v)return;profile.name=v;profile.forestIntro="basic";saveProfile();showOnboard();};return;}
 if(!profile.talent){closeModal();firstQuiz();return;}
 if(profile.starterPending){closeModal();starterSelect();return;}
 practice(true);
}
window.FCNameIntro=showOnboard;window.FCResumeIntro=showOnboard;window.FCTutorialArea=()=>practice(true);window.FCLaunch=()=>practice(true);tutorial=()=>practice(true);roleTutorial=()=>practice(true);
function stopWatch(){clearInterval(watch);watch=null;}
function startWatch(){stopWatch();watch=setInterval(()=>{if(active&&!busy&&!el.hidden)refreshRoom()},2200);}
async function refreshRoom(){
 if(!active||busy||!db())return;const epoch=serial;busy=true;
 try{const res=await api(room?"view":"find",room?{roomId:room.id}:{});if(epoch!==serial)return;if(!res.ok)throw Error(res.error);if(res.room){const changed=!room||res.room.revision!==room.revision;if(changed)acceptRoom(res.room,true);if(changed&&el.hidden===false)renderLobby();}else if(room){room=null;renderLobby();}}
 catch(e){showErr(e.message);}finally{busy=false;}
}
function acceptRoom(r,preserve=false){
 if(!r){room=null;return;}const same=room?.id===r.id;room=r;seats=r.seats;const own=r.members.find(m=>m.self);if(own&&(!preserve||!same||own.ready||r.status!=="waiting")){petChoice=own.pet;checked=new Set(own.items||[]);}if(r.status==="playing"){const rr=room;active=false;launch("online",rr.seats,petChoice,rr);window.FCRefreshRank?.();}else if(r.status==="finished"){showErr("上場已結算");readInfo().catch(()=>{});room=null;}
}
async function lobbyAction(op,extra={}){
 if(busy)return;busy=true;errorText="";const epoch=serial;
 try{if(["queue","create","join","ready","start"].includes(op)){const flushed=await window.FCCloudFlush?.();if(flushed===false)throw Error("雲端存檔尚未同步，請稍後重試");}
  const res=await api(op,{...(room?{roomId:room.id}:{}),pet:petChoice||profile.equipped,items:[...checked],seats,...extra});
  if(epoch!==serial)return;if(!res.ok)throw Error(res.error);acceptRoom(res.room);if(!el.hidden)renderLobby();
 }catch(e){showErr(e.message);}finally{busy=false;}
}
async function openRank(){
 if(!validProfile())return;
 if(!db()){hubModal("連線排位",'<p>請先使用 Google 帳號登入，訪客只能電腦探索。</p>');return;}
 closeModal();active=true;serial++;owner=activeAccount;room=null;errorText="";petChoice=profile.equipped;checked=new Set();el.hidden=false;renderLobby();
 try{await readInfo();if(!active||owner!==activeAccount)return;renderLobby();await refreshRoom();}catch(e){showErr(e.message);}startWatch();
}
async function closeLobby(){if(busy)return;if(room?.status==="waiting"){await lobbyAction("leave");if(room)return;}active=false;serial++;stopWatch();el.hidden=true;room=null;}
function renderLobby(){
 if(el.hidden)return;
 const own=room?.members.find(m=>m.self),ready=own?.ready,rank=window.FCRankInfo?.(),fee=rankReward(rank?.points??profile.rank).rate;
 const slots=room?.members||[{name:profile.name,pet:petChoice,self:true,ready:false,adult:adult(petChoice),role:role[petChoice]}];
 const cards=Array.from({length:seats},(_,i)=>{const m=slots[i];return m?'<div class="ex-seat '+(m.self?'me':'')+'"><img data-pet="'+m.pet+'" src="'+e(m.adult?adultPaths[m.pet]||art(m.pet):art(m.pet))+'"><b>'+e(m.name)+(m.self?'（你）':'')+'</b><small>'+role[m.pet]+' · '+(m.ready?'已準備':'未準備')+'</small></div>':'<div class="ex-seat vacant"><span>＋</span><b>等待旅人</b></div>';}).join("");
 const owned=(profile.ownedDecks||[]).filter(k=>species[k]);
 const petButtons=owned.map(k=>'<button class="ex-pet '+(petChoice===k?"chosen":"")+'" data-pet="'+k+'" '+(ready?'disabled':'')+'><img src="'+e(art(k))+'"><small>'+species[k]+'</small><small>'+role[k]+'</small></button>').join("");
 const itemButtons=Object.entries(supply).map(([k,[label,price,desc]])=>{const quantity=Number(lastInfo?.items?.[k]||0);return '<label class="ex-item"><input type="checkbox" data-item="'+k+'" '+(checked.has(k)?"checked":"")+' '+(!quantity||ready?'disabled':'')+'><span>'+label+' <small>×'+quantity+'</small></span></label>';}).join("");
 el.innerHTML='<header class="ex-rank-header"><div><b>絨語牌</b><small>S1 · 暖雪之約</small></div><button id="exBack">返回大廳</button></header><div class="ex-rank-body"><div class="ex-season-title"><span>S1 賽季</span><h1>暖雪之約</h1><p>永夜祕境・旅人集結</p></div><div class="ex-room-panel"><div class="ex-room-title"><div><h2>排位探索</h2><small>'+rankReward(rank?.points??profile.rank).name+' · 入場 '+fee+' 絨幣</small></div>'+(room?'<span class="ex-code">'+e(room.code)+'</span>':'<select id="exSeats"><option value="2" '+(seats===2?'selected':'')+'>雙人</option><option value="3" '+(seats===3?'selected':'')+'>三人</option></select>')+'</div><div class="ex-seats">'+cards+'</div><div class="ex-section-title">魔獸與入場道具</div><div class="ex-pet-grid">'+petButtons+'</div><div class="ex-items">'+itemButtons+'</div><div id="exError" role="status">'+e(errorText)+'</div><div class="ex-room-actions">'+(room?'<button id="exLeave">離開房間</button><button id="exReady">'+(ready?'取消準備':'準備完成')+'</button>'+(room.mode==="invite"&&room.host?'<button id="exStart" class="primary" '+(slots.length!==seats||slots.some(m=>!m.ready)?'disabled':'')+'>開始探索</button>':room.mode==="queue"?'<small>配對中 · '+slots.length+'/'+seats+'</small>':''):'<button id="exCreate">建立邀請房</button><button id="exJoin">加入房間</button><button class="primary" id="exQueue">開始配對</button>')+'</div></div></div>';
 el.querySelectorAll(".ex-seat img").forEach(fallback);
 el.querySelectorAll(".ex-pet").forEach(b=>b.onclick=()=>{petChoice=b.dataset.pet;renderLobby();});
 el.querySelectorAll("[data-item]").forEach(b=>b.onchange=()=>{if(b.checked)checked.add(b.dataset.item);else checked.delete(b.dataset.item);});
 el.querySelector("#exBack").onclick=closeLobby;
 const sel=el.querySelector("#exSeats");if(sel)sel.onchange=()=>{seats=+sel.value;renderLobby();};
 const bind=(id,f)=>{const b=el.querySelector("#"+id);if(b)b.onclick=f;};
 bind("exCreate",()=>lobbyAction("create"));bind("exQueue",()=>lobbyAction("queue"));bind("exJoin",()=>{const code=prompt("輸入 8 位房間碼")?.trim().toUpperCase();if(code&&/^[A-Z0-9]{8}$/.test(code))lobbyAction("join",{code});});
 bind("exLeave",()=>lobbyAction("leave"));bind("exReady",()=>lobbyAction("ready",{ready:!ready}));bind("exStart",()=>lobbyAction("start"));
}
async function shopSupplies(){
 if(!db()){hubModal("祕境行囊","<p>登入 Google 後，即可購買排位入場道具。</p>");return;}
 hubModal("祕境行囊","<p>正在讀取...</p>");
 try{const info=await readInfo(false);hubModal("祕境行囊",'<p>每種入場道具可帶一個，開局才扣除庫存。</p>'+Object.entries(supply).map(([k,[label,price,desc]])=>'<div class="shopline"><div><strong>'+label+'</strong><small>'+desc+' · 持有 '+Number(info.items?.[k]||0)+'</small></div><button data-buy="'+k+'" '+(Number(info.funds)<price?'disabled':'')+'>'+price+' 絨幣</button></div>').join(""));
 document.querySelectorAll("[data-buy]").forEach(b=>b.onclick=async()=>{b.disabled=true;try{await window.FCCloudFlush?.();const x=await api("buy",{key:b.dataset.buy});if(!x.ok)throw Error(x.error);await readInfo();shopSupplies();}catch(e){toast(e.message);b.disabled=false;}});
 }catch(err){hubModal("祕境行囊",'<p>'+e(err.message||err)+'</p>');}
}
async function reasonUpgrade(){
 if(!db()){hubModal("理由技能強化","<p>排位怪物戰利品需在 Google 帳號的伺服器背包中使用。</p>");return;}
 try{await readInfo(false);const lv=skillLevel(),price=(lv+1)*3,mat=lastInfo?.materials||0;hubModal("心契・理由技能",'<div class="ex-reason-hero"><img src="assets/reason-'+e(profile.talent)+'.webp" onerror="this.hidden=true"><h3>'+e(reasonNames[profile.talent])+'</h3></div><p>探索強化 Lv.'+lv+'/3 · 怪物戰利品 '+mat+'</p><p>保留原有心契樹，將擊敗魔物得到的戰利品用於提升回魔、抽牌或攻擊效果。</p><button class="primary" id="exUpgrade" '+(lv>=3||mat<price?'disabled':'')+'>'+(lv>=3?'已滿級':'消耗 '+price+' 戰利品強化')+'</button><button id="exOldTree">原有心契樹</button>');$("exOldTree").onclick=legacyTalent;$("exUpgrade").onclick=async()=>{try{await window.FCCloudFlush?.();const x=await api("upgrade",{key:profile.talent});if(!x.ok)throw Error(x.error);await readInfo(false);reasonUpgrade();}catch(e){toast(e.message);}};}catch(err){toast(err.message);}
}
const legacyShop=shopHub,legacyTalent=talentHub;
shopHub=function(...args){hubModal("森林商店",'<button class="hub-mode" id="exGoods"><strong>祕境入場道具</strong><small>指南針・藥水・卷軸・護符</small></button><button class="hub-mode" id="exOldGoods"><strong>原有商店</strong><small>心願碎片、換心藥水及外觀商品</small></button>');$("exGoods").onclick=shopSupplies;$("exOldGoods").onclick=()=>legacyShop(...args);};
talentHub=reasonUpgrade;
$("hubShop").onclick=()=>shopHub();
$("hubGame").onclick=()=>practice(false);
$("hubOnline").onclick=()=>{window.FCEnterLandscape?.();openRank()};
$("hubGame").querySelector("strong").textContent="電腦探索";
$("hubGame").querySelector("small").textContent="雙人／三人 · 祕境練習";
$("hubOnline").querySelector("strong").textContent="連線排位";
$("hubOnline").querySelector("small").textContent="永夜祕境・雙人／三人";
window.FCInviteSocialFriend=async()=>{await openRank();if(!active)return false;if(!room)await lobbyAction("create");if(room?.mode==="invite"&&room.status==="waiting"){showErr("將房間碼 "+room.code+" 傳給好友，對方可在新版連線房間加入。");return true;}showErr("請先建立邀請房");return false;};
window.FCJoinSocialInvite=async()=>{await openRank();showErr("這是舊版邀請，請請好友使用新版祕境房間碼。");return false;};
window.FCBackToMatchLobby=()=>{openRank();return true;};
if($("fcTrialButton")){$("fcTrialButton").hidden=true;$("fcTrialButton").style.setProperty("display","none","important");$("fcTrialButton").onclick=null;}
$("fcTutorialNav")?.addEventListener("click",ev=>{ev.stopImmediatePropagation();practice(true)},true);
if($("fcTutorialNav"))$("fcTutorialNav").onclick=()=>practice(true);
const oldRefresh=refreshHub;refreshHub=function(){oldRefresh();if(activeAccount){const b=$("hubOnline");if(b)b.querySelector("small").textContent=db()?"永夜祕境・雙人／三人":"Google 登入後開放";const hero=$("hubTalent");if(hero&&profile.talent)hero.innerHTML='<img class="ex-home-heart" src="assets/reason-'+e(profile.talent)+'.webp" onerror="this.hidden=true"> '+e(reasonNames[profile.talent]||"心契")+' · '+role[profile.equipped];const pet=$("equippedName");if(pet&&role[profile.equipped])pet.textContent=species[profile.equipped]+' · '+role[profile.equipped];}};
gameMenu=()=>practice(false);showMatch=()=>practice(false);
const oldStart=start;start=function(){return practice(false);};
// Old quiz/starter functions call FCLaunch dynamically; route them to new tutorial.
if($("hubTalent"))$("hubTalent").onclick=reasonUpgrade;
const reasonNav=document.getElementById("hubTalentTree");if(reasonNav)reasonNav.onclick=reasonUpgrade;
const oldActivate=activateAccount;activateAccount=async function(...args){const v=await oldActivate(...args);setTimeout(()=>{if(db()&&activeAccount)readInfo().catch(()=>{});},1200);return v;};
const oldLogin=showLogin;showLogin=function(){stopWatch();active=false;room=null;lastInfo=null;growthQueue=[];el.hidden=true;frameWrap.hidden=true;frameWrap.innerHTML="";return oldLogin();};
document.querySelectorAll(".lobby-brand small,.login-art small").forEach(x=>x.textContent="永夜祕境 · V0.17.1");
document.title="絨語牌｜永夜祕境";
document.querySelectorAll("button").forEach(b=>{if(/殘局挑戰/.test(b.textContent)&&b.id!=="fcTrialButton")b.hidden=true;});
// Profile reconciliation also occurs on returns from offline and app focus.
window.addEventListener("focus",()=>{if(db()&&activeAccount&&!boot)readInfo().catch(()=>{});});
if(activeAccount&&db())readInfo().catch(()=>{});
})();
