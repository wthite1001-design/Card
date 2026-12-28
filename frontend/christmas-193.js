(function(){
"use strict";
const art=f=>window.FCChristmasArt(f), $x=id=>document.getElementById(id), h=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const catalog={
 'deck:snow':['雪精靈','snow-pet.webp','「原來你的料理有這麼溫暖的味道……從今以後，我想陪你去探索這片森林。」'],
 'commission':['魔獸委託','commission.webp','「這是給優秀廚師的特別委託！請私訊作者，附上你的旅人 ID 和金色禮物盒領取紀錄。」'],
 'decor:xmasHome':['雪林聖誕小屋・首頁背景','home.webp','「讓雪夜的燈火一直留在你的家裡吧。」'],
 'decor:xmasFrame':['金雪星輝・動態頭像框','frame.gif','「我把飄落的雪花編成一個永不融化的祝福。」'],
 'decor:xmasDice':['雪晶骰子','dice.webp','「每一次擲出的冰晶，都會指引新的旅程。」'],
 'decor:xmasTable':['暖木聖誕牌桌','table.webp','「暖爐旁的牌桌，等你帶著朋友回來。」'],
 'decor:xmasIceTable':['冰藍霜木牌桌','ice-table.webp','「這片冰霜就像月光一樣，請好好收藏。」'],
 'decor:xmasSnowTitle':['雪宴旅人','snow-title.webp','「你已經是雪林認可的廚師了！」'],
 'decor:xmasRank1':['雪宴冠冕','title1.webp','「冠軍的餐桌，是今年冬夜最閃耀的星。」'],
 'decor:xmasRank2':['霜華主廚','title2.webp','「銀色霜華為你的料理而綻放。」'],
 'decor:xmasRank3':['暖雪名廚','title3.webp','「第三名的精緻料理也值得被記住。」'],
 'decor:xmasRank4':['聖夜巧手','title4.webp','「這個稱號，為你在雪夜裡的努力而留。」'],
 'materials':['怪物戰利品','materials.webp','「這些戰利品也許能幫你強化心契，探索時記得帶上勇氣。」']
};
let root=document.createElement('section');root.id='fcChristmas193';root.hidden=true;document.body.append(root);root.style.setProperty('--fcXmasHomeArt','url('+art('home.webp')+')');
let state=null, owner=null, busy=false, run=null, activeFrame=null,clockSkew=0, clockRefresh=false, dailyRefresh=false;
const db=()=>window.FCOnlineDB?.(), key=k=>'fcXmas193:'+String(owner)+':'+k;
const petArt=()=>art((['fox','cat','slime','rabbit','deer','snow'].includes(profile.equipped)?profile.equipped:'slime')+'.webp');
const msg=s=>{let el=$x('fcXmasMsg');if(el)el.textContent=s;};
async function rpc(name,args={}){let c=db();if(!c)throw Error('請使用 Google 帳號登入，訪客只能練習');let account=activeAccount;const {data,error}=await c.rpc(name,args);if(account!==activeAccount||owner!==account)throw Error('帳號已變更');if(error){if(error.code==='PGRST202'||/schema cache|Could not find the function/i.test(error.message||''))throw Error('活動資料庫尚未安裝 SQL 15 或 API 尚未更新。請執行修正版 SQL 15，再重新登入。');throw Error(error.message);}return data;}
function read(k){try{return JSON.parse(localStorage.getItem(key(k))||'null')}catch{return null}}
function write(k,v){try{if(v===null)localStorage.removeItem(key(k));else localStorage.setItem(key(k),JSON.stringify(v))}catch{}}
function icon(f,cls=''){return '<img class="'+cls+'" alt="" src="'+art(f)+'">'}
function list(){const b=state?.board||[];return '<table><thead><tr><th>名次</th><th>旅人</th><th>成功</th><th>成功率</th><th>結算獎勵</th></tr></thead><tbody>'+Array.from({length:10},(_,i)=>{let r=b[i];return '<tr><td>'+(i+1)+'</td><td>'+h(r?.name||'—')+(r?.travelerId?' <small>#'+h(r.travelerId)+'</small>':'')+'</td><td>'+(r?h(r.success):'—')+'</td><td>'+(r?Number(r.rate).toFixed(1)+'%':'—')+'</td><td>'+icon(i<3?'gold.webp':'ordinary.webp','fcXBoxSmall')+'</td></tr>';}).join('')+'</tbody></table>';}
function render(){
 if(root.hidden||activeFrame)return;
 const x=state||{},connected=!!db(),pending=read('run'),drawPending=read('draw'),disabled=busy?' disabled':'';
 root.innerHTML='<div class="fcXmasShell"><header><div><small>絨語祕境・限時活動</small><h1>雪夜聖誕大餐</h1><small id="fcXmasCountdown">'+(x.closed?'活動已截止':!state?'活動狀態讀取中':!x.startsAt?'等待作者開啟活動':'活動倒數讀取中')+'</small></div><div class="fcXmasCurrency">'+icon('snowflake.webp')+'<b>'+h(x.snow??'—')+'</b> 雪花</div><button id="fcXmasMusic">'+(window.FluffyAudio?.config.music>0?'音樂：開':'音樂：關')+'</button><button id="fcXmasExit">返回大廳</button></header><main><section class="fcXmasHero"><div class="fcXmasSnow"><img class="fcXAdult" src="'+art('snow-adult.webp')+'" alt="成年雪精靈"><div class="fcXSpeech" id="fcXmasSpeech">「旅人，雪夜的廚房已為你準備好了。把成功的料理化為雪花，獻給我吧！」</div></div><div class="fcXmasActions"><h2>聖誕料理挑戰</h2><button id="fcXmasPoolTop">查看獎勵與雪精靈</button><p>90 秒單人競賽。料理越難，獲得雪花越多；成功道數越多，出現高級料理的機率越高。</p><div class="fcXmasBest">最佳成績 <b>'+h(x.me?.success??0)+'</b> 道 · '+Number(x.me?.rate||0).toFixed(1)+'%</div><div class="fcXmasBest">今日正式剩餘 <b id="fcXmasRemaining">'+h(x.remainingToday??'—')+'</b> / 30 場 <small>每日台灣時間 00:00 重置</small></div><button class="fcXPrimary" id="fcXmasStart" '+(!connected||!state||(x.closed||x.accepting===false)||busy||pending||x.remainingToday===0?'disabled':'')+'>'+(x.remainingToday===0?'今日正式次數已用完':'開始正式料理')+'</button><button id="fcXmasPractice" '+disabled+'>練習（不限次數・不計獎勵）</button>'+(pending?'<button id="fcXmasRetry" '+disabled+'>重試未同步的料理結算</button><button id="fcXmasDropPending" '+disabled+'>放棄未同步紀錄</button>':'')+'<div class="fcXmasNote">'+(x.closed?'已封榜，仍可領取排名獎勵及使用雪花。':connected?(!x.startsAt?'等待作者開啟 15 天活動。':x.endsAt?'活動截止：'+new Date(x.endsAt).toLocaleString('zh-TW',{timeZone:'Asia/Taipei'})+'（台灣時間）。':'成功料理 1、2、3、5、8 片雪花。'):'訪客模式：請登入 Google 帳號參加正式活動。')+'</div><h2>供奉雪精靈</h2><div class="fcXmasBoxRow">'+icon('ordinary.webp')+'<div><strong>普通聖誕禮物盒</strong><small>10 片雪花 / 每盒</small><button id="fcXmasOffer" '+(!state||x.snow<10||busy||drawPending?'disabled':'')+'>獻上雪花</button><small>排名獎勵持有 '+h(x.ordinary??0)+' 盒</small><button id="fcXmasOrdinary" '+(!x.ordinary||busy||drawPending?'disabled':'')+'>開啟普通禮物盒</button></div></div><div class="fcXmasBoxRow">'+icon('gold.webp')+'<div><strong>金色聖誕禮物盒</strong><small>前三名專屬 · 持有 '+h(x.gold??0)+' 盒</small><button id="fcXmasGold" '+(!x.gold||busy||drawPending?'disabled':'')+'>開啟金色禮物盒</button></div></div>'+(drawPending?'<button id="fcXmasResumeDraw" '+disabled+'>重新讀取禮物盒結果</button>':'')+'<div class="fcXPity">裝飾保底 '+h(x.decorPity??0)+'/10　雪精靈 '+(x.ownedSnow?'已取得':h(x.beastPity??0)+'/30')+'</div><p class="fcXmasNote">普通盒：雪精靈、未取得裝飾、怪物戰利品。每 10 盒必得未取得裝飾；第 30 盒必得雪精靈（未擁有）。裝飾全收集後轉為素材。</p><button id="fcXmasPool">查看獎勵及雪精靈技能</button>'+(x.commission?'<div class="fcXCommission"><strong>已取得魔獸委託</strong><p>請私訊作者並出示旅人 ID、金色禮物盒領取紀錄。</p></div>':'')+'</div></section><section class="fcXmasRank"><h2>聖誕料理排行榜・前十名</h2><p class="fcXmasNote">排行獎勵預覽；15 天活動結束、封榜後才會發放。</p><p>以個人單場最佳成功道數排序；相同道數比較成功率，再以較早達成者優先。</p>'+list()+'<p>前 3 名：金色禮物盒及獨立名次稱號。第 4–10 名：普通盒及聖夜巧手稱號。活動封榜後領取。</p>'+(x.admin&&!x.startsAt?'<button id="fcXmasBegin" '+disabled+'>管理員・開始活動計時（15 天）</button>':'')+'<button id="fcXmasRefresh" '+disabled+'>更新排行榜</button></section></main><footer id="fcXmasMsg" role="status">'+(busy?'正在與森林伺服器同步…':'')+'</footer></div>';
 const bind=(id,fn)=>{const el=$x(id);if(el)el.onclick=fn;};
 bind('fcXmasExit',()=>{if(busy)return;root.hidden=true;state=null;window.FluffyAudio?.setChristmasScene(false);});bind('fcXmasMusic',()=>{let a=window.FluffyAudio;if(!a)return;a.setConfig('music',a.config.music>0?0:0.35);const b=$x('fcXmasMusic');if(b)b.textContent=a.config.music>0?'音樂：開':'音樂：關';});bind('fcXmasRefresh',refresh);bind('fcXmasStart',()=>launch(false));bind('fcXmasPractice',()=>launch(true));
 bind('fcXmasRetry',retryRun);bind('fcXmasDropPending',()=>{if(confirm('放棄此場未同步紀錄？將無法補發該場雪花。')){write('run',null);render();}});bind('fcXmasOffer',()=>draw('offer'));bind('fcXmasOrdinary',()=>draw('ordinary'));bind('fcXmasGold',()=>draw('gold'));bind('fcXmasResumeDraw',()=>draw(drawPending.kind,drawPending.id));
 bind('fcXmasPool',pool);bind('fcXmasPoolTop',pool);bind('fcXmasBegin',async()=>{if(!confirm('確定開始全服活動計時？按下後 15 天倒數，不可重設。'))return;await task(async()=>{await rpc('fc_xmas193_begin');await refreshInner();});});updateClock();
}
async function refreshInner(){state=await rpc('fc_xmas193_status');clockSkew=(Date.parse(state.serverNow)||Date.now())-Date.now();}
function updateClock(){const el=$x('fcXmasCountdown');if(!el||!state?.endsAt)return;if(state.nextDailyReset&&Date.now()+clockSkew>=Date.parse(state.nextDailyReset)&&!dailyRefresh&&!busy&&!activeFrame&&!state.closed){dailyRefresh=true;refresh().finally(()=>dailyRefresh=false);}let ms=Date.parse(state.endsAt)-Date.now()-clockSkew;if(state.closed){el.textContent='活動已截止・排行榜已結算';return;}if(ms<=0){el.textContent='活動截止・成績結算中';if(ms<=-120000&&!clockRefresh&&!busy&&!activeFrame){clockRefresh=true;refresh().finally(()=>clockRefresh=false);}return;}let t=Math.ceil(ms/1000),d=Math.floor(t/86400),hr=Math.floor(t%86400/3600),m=Math.floor(t%3600/60),sec=t%60;el.textContent='剩餘 '+d+' 天 '+[hr,m,sec].map(n=>String(n).padStart(2,'0')).join(':');if(ms<90000&&state.accepting){state.accepting=false;const b=$x('fcXmasStart');if(b)b.disabled=true;}}
setInterval(()=>{if(!root.hidden&&!activeFrame)updateClock()},1000);
async function task(fn){if(busy)return;busy=true;render();let error='';try{await fn();}catch(e){error=e.message||String(e);}finally{busy=false;render();if(error){msg(error);if(!state&&$x('fcXmasCountdown'))$x('fcXmasCountdown').textContent='活動資料未同步';}}}
async function refresh(){if(!db()){render();return;}await task(refreshInner);}
function show(){if(!activeAccount)return;owner=activeAccount;root.hidden=false;state=null;window.FluffyAudio?.setChristmasScene(true);render();refresh();}
function pool(){
 const body='<div class="fcXRewardGrid">'+Object.entries(catalog).map(([k,v])=>'<article>'+icon(v[1])+'<strong>'+h(v[0])+'</strong><small>'+h(k==='commission'||['decor:xmasHome','decor:xmasFrame'].includes(k)?'金色禮物盒':k.startsWith('decor:xmasRank')?'排行榜專屬':'普通禮物盒')+'</small></article>').join('')+'</div><h3>雪精靈・探索型（僅活動取得）</h3><p>雪徑尋蹤：視野半徑 3 格；每大輪踏入 3 個首次到訪地塊，取得一次精確碎片線索。Lv.5 覺醒後視野 4 格，每 2 個新地塊觸發一次，仍為每輪至多一次。探索牌組專屬。</p><p>金色禮物盒保證魔獸委託、首頁背景、動態頭像框；尚未取得雪精靈則額外獲得。前三都有各自的稱號。普通禮物盒隨機抽取未擁有裝飾、雪精靈或素材，兩項保底同時命中時一起發放。</p>';
 dialog('聖誕獎勵一覽',body);
}
function dialog(title,html){let el=document.createElement('section');el.className='fcXmasDialog';el.innerHTML='<div><header><h2>'+h(title)+'</h2><button>關閉</button></header>'+html+'</div>';root.append(el);el.querySelector('button').onclick=()=>el.remove();}
function showReward(r){const rewards=r?.rewards||[];dialog(r.kind==='gold'?'金色禮物盒・獲得獎勵':'普通禮物盒・獲得獎勵','<div class="fcXRewardGrid">'+rewards.map(item=>{let v=catalog[item.item]||[item.item,'ordinary.webp','「希望你喜歡這份禮物！」'];return '<article>'+icon(v[1])+'<strong>'+h(v[0])+' ×'+h(item.qty)+'</strong><p>'+h(v[2])+'</p></article>';}).join('')+'</div>');}
async function draw(kind,id=crypto.randomUUID()){
 if(busy)return;let receipt;
 await task(async()=>{
  if(!await window.FCCloudFlush?.())throw Error('雲端存檔尚未同步，請稍後重試');
  write('draw',{kind,id});
  receipt=await rpc('fc_xmas193_draw',{p_request:id,p_kind:kind});
  try{window.FCAdoptGacha(receipt,owner);}catch(e){msg(e.message);throw e;}
  write('draw',null);try{await window.FCExploreRefresh191?.();}catch{}await refreshInner();
 });
 if(receipt&&!read('draw'))showReward(receipt);
}
async function launch(practice){
 if(busy)return;
 try{
  if(!practice&&(!state?.accepting||!db()))throw Error('活動尚未正式開始或已截止');if(!practice&&state.remainingToday===0)throw Error('今日正式料理 30 場已用完，仍可練習');
  run={ranked:!practice,petArt:petArt()};
  activeFrame=document.createElement('iframe');activeFrame.className='fcXmasGame';activeFrame.title='聖誕料理挑戰';activeFrame.allow='fullscreen; autoplay';activeFrame.setAttribute('allowfullscreen','');activeFrame.src='christmas-cook.html?v=0.18.15';root.append(activeFrame);
 }catch(e){busy=false;render();msg(e.message);}finally{busy=false;}
}
async function settle(id,presses){
 write('run',{id,presses});
 const result=await rpc('fc_xmas193_finish',{p_run:id,p_presses:presses});write('run',null);return result;
}
async function retryRun(){const p=read('run');if(!p)return;await task(async()=>{let r=await settle(p.id,p.presses);await refreshInner();});}
window.FCChristmas={session:()=>run,petArt,async beginRun(){if(!run?.ranked||!activeFrame)throw Error('無效挑戰');if(run.id)return run;if(!await window.FCCloudFlush?.())throw Error('請先同步存檔');const r=await rpc('fc_xmas193_start');Object.assign(run,r);return run;},finish:settle,leave(){activeFrame?.remove();activeFrame=null;run=null;render();refresh();}};
window.FCOpenChristmas=show;
})();
