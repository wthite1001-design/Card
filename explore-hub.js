(function () {
    "use strict";
    const role = { fox: "戰鬥型", rabbit: "探索型", cat: "探索型", slime: "輔助型", deer: "輔助型",snow:"探索型" };
    const species = { fox: "九尾幻狐", cat: "月影幻貓", slime: "夢境史萊姆", rabbit: "電子兔姬", deer: "森冠聖鹿",snow:"雪精靈" };
    const supply = {"attack":["赤焰戰符",40,"開局攻擊力 +1",0],"defense":["鐵壁護腕",40,"開局防禦力 +1",1],"charm":["守護護符",40,"生命上限與生命 +5",2],"moon":["月光墜飾",35,"魔力上限與魔力 +10",3],"barrier":["聖盾寶珠",35,"首次受負面狀態時抵抗一次",4],"spark":["雷光護符",35,"第1輪行動能量 +1",5],"deckpack":["旅人卡袋",30,"開局額外抽1張卡",6],"boots":["飛羽靴",40,"首次行動骰額外 +2 步",7],"wreath":["森葉花環",30,"前2輪額外回復5 MP",8],"luck":["幸運草吊墜",35,"開局額外獲得10局內絨幣",9],"scroll":["旅人卷軸",30,"開局額外抽1張卡牌",10],"compass":["暖雪指南針",35,"額外取得一條約略線索",11],"potion":["暖心藥水",25,"額外攜帶一瓶暖心藥水",0]};
    const adultPaths = { fox: "assets/explore-adult-fox.png", cat: "assets/explore-adult-cat.png", slime: "assets/explore-adult-slime.png", deer: "assets/explore-adult-deer.png", rabbit: "assets/explore-adult-rabbit.png",snow:"assets/christmas193/snow-adult.webp" };
    const reasonNames = { rest: "疲憊之心", quiet: "紛擾之心", warm: "牽絆之心", restart: "迷途之心", release: "烈焰之心", free: "自由之心" };
    const growthWords = { fox: "旅人，我的九尾終於能化作人形了。往後，也請讓我陪在你身旁。", cat: "這段旅程裡的月光與溫柔，我都記得。現在，換我守護你。", slime: "原來長大是這樣的感覺！我還是最喜歡你的摸摸。", rabbit: "形態同步完成。新的旅程啟動！請繼續與我同行。", deer: "森林見證了我們的誓約。我的新形態，願為你守護每一段旅途。",snow:"我會把每一條雪徑都記在心裡。" };
    const itemIcon=i=>'<span class="fc178-sprite entry" style="--sx:'+((i%4)*100/3)+'%;--sy:'+(Math.floor(i/4)*50)+'%"></span>';
    const e = s => esc(String(s ?? "")), db = () => window.FCOnlineDB?.();
    let room = null, active = false, busy = false, pollBusy=false, cancelBusy=false, cancelPending=false, mutation=null, attempt=null, deckOpen=false, watch = null, boot = null, lastInfo = null, lastInfoOwner = null, infoSeq = 0, checked = new Set(), petChoice = null, seats = 3, mode = "queue", errorText = "", serial = 0, owner = null, growthQueue = [];
    const el = document.createElement("section");
    el.id = "exLobby";
    el.hidden = true;
    document.body.append(el);
    const frameWrap = document.createElement("section");
    frameWrap.id = "exGame";
    frameWrap.hidden = true;
    document.body.append(frameWrap);
    const growEl = document.createElement("section");
    growEl.id = "exGrow";
    growEl.hidden = true;
    document.body.append(growEl);
    const art = r => petArt(r);
    const adult = r => (Number(profile.mastery?.[r] || 0) >= 3000 || profile.adultUnlocked?.[r]) && profile.forms?.[r] === "adult";
    function skillLevel() { return currentReasonTree().nodes.length; }
    function fallback(img) { img.onerror = () => { img.onerror = null; img.src = art(img.dataset.pet || profile.equipped); }; }
    async function api(op, extra = {}) {
        const client = db();
        if (!client)
            throw Error("請先 Google 登入");
        const { data, error } = await client.functions.invoke("fluffy-explore", { body: { version: 1, op, ...extra } });
        if (error) {
            let x;
            try {
                x = await error.context?.json();
            }
            catch { }
            ;
            throw Error(x?.error || error.message || "請確認祕境 Edge Function 已部署");
        }
        if (!data)
            throw Error("伺服器未回傳資料");
        return data;
    }
    let dailyPending=null, dailyDone="";
    async function dailyBlessing(){
        const client=db(), who=activeAccount;
        if(!client||!who)return;
        const day=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Taipei",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
        const key=String(who)+":"+day;
        if(dailyDone===key)return;
        if(dailyPending){await dailyPending; if(who!==activeAccount)return; if(dailyDone===key)return;}
        const task=(async()=>{
            if(await window.FCCloudFlush?.()===false)throw Error("雲端存檔尚未同步");
            if(who!==activeAccount||client!==db())return;
            const {data,error}=await client.rpc("fc_daily183_claim");
            if(error)throw Error(error.message);
            if(who!==activeAccount||client!==db())return;
            await window.FCRefreshRank?.();
            dailyDone=key;window.FCDaily191?.confirm(who,day,data?.awarded===100);
            if(data?.awarded===100){toast("森林女神的每日祝福：獲得 100 絨幣",5000);}
        })();
        dailyPending=task;
        try{await task;}finally{if(dailyPending===task)dailyPending=null;}
    }
    function showErr(text) { errorText = String(text || ""); const n = el.querySelector("#exError"); if (n)
        n.textContent = errorText;
    else
        toast(errorText); }
    async function readInfo(merge = true) {
        const who = activeAccount, client = db(), seq = ++infoSeq;
        if (!client)
            return null;
        const x = await api("info");
        if (!x.ok)
            throw Error(x.error);
        if (who !== activeAccount || db() !== client || seq !== infoSeq)
            return null;
        lastInfo = x.info;
        lastInfoOwner = who;
        if (x.info?.tree?.reason === profile.talent)
            profile.sharedTree = { points: x.info.tree.points, nodes: [...x.info.tree.nodes] };
        if (merge) {
            let changed = false;
            profile.fcExploreMasterySeen = profile.fcExploreMasterySeen || {};
            profile.mastery = profile.mastery || {};
            profile.forms = profile.forms || {};
            profile.adultUnlocked = profile.adultUnlocked || {};
            for (const [r, total0] of Object.entries(x.info.mastery || {})) {
                const total = Number(total0) || 0, prev = Number(profile.fcExploreMasterySeen[r] || 0), before = Number(profile.mastery[r] || 0);
                if (before >= 3000 && !profile.adultUnlocked[r]) {
                    profile.adultUnlocked[r] = true;
                    changed = true;
                }
                if (total !== prev) {
                    profile.mastery[r] = Math.max(0, before + total - prev);
                    profile.fcExploreMasterySeen[r] = total;
                    changed = true;
                    if (!profile.adultUnlocked[r] && profile.mastery[r] >= 3000) {
                        profile.adultUnlocked[r] = true;
                        profile.forms[r] = "adult";
                        growthQueue.push(r);
                    }
                }
            }
            if (changed)
                saveProfile();
            await window.FCRefreshRank?.();
            if (!frameWrap.hidden)
                return x.info;
            showGrowthQueue();
        }
        return x.info;
    }
    function showGrowthQueue() { if (!growEl.hidden || !growthQueue.length || !frameWrap.hidden)
        return; grow(growthQueue.shift()); }
    function grow(r) {
        growEl.hidden = false;
        growEl.innerHTML = '<div class="ex-grow-light"></div><img class="ex-young" src="' + e(art(r)) + '"><img class="ex-adult" data-pet="' + r + '" src="' + e(adultPaths[r] || art(r)) + '"><div class="ex-growth-caption"><small>永恆之絆・成年形態解鎖</small><h2>' + species[r] + '</h2><p>' + growthWords[r] + '</p><button id="exGrowDone">牽起你的手</button></div>';
        fallback(growEl.querySelector(".ex-adult"));
        growEl.querySelector("#exGrowDone").onclick = () => { growEl.hidden = true; growEl.innerHTML = ""; showGrowthQueue(); };
        window.FluffyAudio?.effect?.("win");
    }
    function addLocalMastery(r, value) { const was = Number(profile.mastery?.[r] || 0); profile.mastery = profile.mastery || {}; profile.forms = profile.forms || {}; profile.adultUnlocked = profile.adultUnlocked || {}; if (was >= 3000)
        profile.adultUnlocked[r] = true; profile.mastery[r] = Math.max(0, was + value); if (!profile.adultUnlocked[r] && profile.mastery[r] >= 3000) {
        profile.adultUnlocked[r] = true;
        profile.forms[r] = "adult";
        growthQueue.push(r);
    } saveProfile(); }
    function validProfile() { if (!activeAccount)
        return false; if (!profile.talent || profile.starterPending || profile.forestIntro === "name") {
        window.FCResumeIntro();
        return false;
    } return true; }
    function makeConfig(m, n, r) {
        const equipped = profile.equippedDecor?.['牌桌'];
        const tableSkin = profile.ownedDecor?.includes(equipped) && ['electronicTable', 'goddessTable'].includes(equipped) ? equipped : 'wood';
        const event=cat=>wishItemList.find(d=>d.event&&d.cat===cat&&profile.ownedDecor?.includes(d.id)&&profile.equippedDecor?.[cat]===d.id);const custom=event('牌桌')||window.FCMastery191?.equipped('牌桌');const dice=event('骰子')||window.FCMastery191?.equipped('骰子');const title=event('稱號')||window.FCMastery191?.equipped('稱號');
        const tableArt = custom?custom.src():tableSkin === 'electronicTable' ? window.WISH_ART?.table : tableSkin === 'goddessTable' ? 'assets/goddess-table.gif' : null;
        return { mode: m, n, pet: r, adult: adult(r), reason: profile.talent || "free", reasonLevel: skillLevel(), reasonNodes: currentReasonTree().nodes, name: profile.name, avatar: profile.avatar, frame: profile.equippedDecor?.["頭像框"], tableSkin:custom?custom.id:tableSkin, tableArt, diceSkin:dice?.event?dice.id:dice?.masteryPet||"obsidian",title:title?.id||null,avatarPet:profile.avatarPet };
    }
    const saveKey=()=> "fc-practice188:"+String(activeAccount);
    const rankKey=()=> "fc-ranked188:"+String(activeAccount);
    function readPractice(){try{const x=JSON.parse(localStorage.getItem(saveKey())||"null");return x?.schema===1&&x.config?.mode==="practice"&&x.game?.players?.length===x.config.n&&Array.isArray(x.game.tiles)&&!x.game.finished?x:null;}catch{return null;}}
    function removePractice(){try{localStorage.removeItem(saveKey());}catch{}updateResume();}
    function updateResume(){const b=$("hubGame"),x=activeAccount&&readPractice();if(!b)return;
        b.querySelector("strong").textContent=x?"接續戰鬥":"電腦探索";
        b.querySelector("small").textContent=x?"電腦對局 · 第"+x.game.round+"大輪":"雙人／三人 · 祕境練習";
        b.setAttribute("data-has-resume",x?"true":"false");
    }
    function storePractice(state){if(boot?.mode!=="practice"||boot.owner!==activeAccount||!state?.game)return false;
        if(state.game.finished){removePractice();return true;}
        const {resume,room,owner,...config}=boot;try{localStorage.setItem(saveKey(),JSON.stringify({schema:1,config,...state}));return true;}catch(err){console.warn("practice save",err);return false;}}
    function rememberRank(id){try{id?localStorage.setItem(rankKey(),id):localStorage.removeItem(rankKey());}catch{}}
    function rememberedRank(){try{return localStorage.getItem(rankKey());}catch{return null;}}
    function launch(m, n, r, serverRoom = null, saved=null) {
        window.FCEnterLandscape?.();
        stopWatch();
        el.hidden = true;
        closeModal();
        boot = { ...(saved?.config||makeConfig(m,n,r)), room:serverRoom, resume:saved, owner:activeAccount };
        if(m==="online"&&serverRoom?.id)rememberRank(serverRoom.id);
        if(m==="practice"&&!saved)removePractice();
        frameWrap.hidden = false;
        window.FCLoad?.startMatch(m === "online");
        window.FluffyAudio?.setExploreScene?.('explore');
        frameWrap.innerHTML = '<iframe id="exFrame" title="絨語祕境・永夜祕境對局" src="explore.html?v=' + encodeURIComponent(document.querySelector('meta[name="fc-version"]')?.content || '0.18.2') + '" allow="fullscreen"></iframe>';
        frameWrap.dataset.mode = m;boot.loading=true;
        try {
            window.FluffyAudio?.effect?.("click");
        }
        catch { }
    }
    window.FCExploreBridge = {
        boot: () => boot,
        travelerFrameAssets: frame => frame==="xmasFrame"?[new URL("assets/christmas193/frame.gif",document.baseURI).href]:/^mastery191-frame-(fox|cat|slime|rabbit|deer)$/.test(frame||"")?[new URL("assets/mastery191/frame-"+frame.split("-").at(-1)+".png",document.baseURI).href]:frame==="goddessAvatar"?[new URL("assets/goddess-avatar.webp",document.baseURI).href]:frame==="electronicAvatar"?(window.WISH_ART?.avatars||[]).filter(x=>typeof x==="string").map(x=>new URL(x,document.baseURI).href):[],
        savePractice: storePractice,
        localTraveler: ()=>{const r=window.FCRankInfo?.();return {name:profile.name,avatar:profile.avatar,avatarPet:profile.avatarPet,title:profile.ownedDecor?.includes(profile.equippedDecor?.["稱號"])?profile.equippedDecor["稱號"]:null,frame:profile.equippedDecor?.["頭像框"],travelerId:$("fcTravelerID")?.textContent?.match(/\b\d{6}\b/)?.[0],rank:db()?(r?rankReward(r.points||0).name:"段位同步中"):"訪客（不計排位）",matches:r?.matches??null,wins:r?.wins??null,favorites:[]};},
        travelerInfo: async i=>{const c=db();if(!c)return i===0?window.FCExploreBridge.localTraveler():null;const {data,error}=await c.rpc('fc_traveler184',{p_room:boot?.mode==='online'?(boot?.room?.id||room?.id):null,p_index:i});if(error)throw Error(error.message);return {...data,rank:rankReward(data.points||0).name};},
        assetsReady: async () => { if(boot)boot.loading=false;await window.FCLoad?.matchReady(); },
        assetProgress: (n,total)=>window.FCLoad?.progress(n,total),
        assetsFailed: msg=>window.FCLoad?.matchFailed?.("祕境載入失敗："+msg),
        reload: async ()=>{
            if(!boot)return;
            window.FCLoad?.startMatch(false);boot.loading=true;
            try{if(boot.mode==="practice"){boot.resume=readPractice();}if(boot.mode==="online"&&room){const res=await api("view",{roomId:room.id});if(!res.ok||!res.room)throw Error(res.error||"無法重連對局");room=res.room;boot.room=room;}
                const frame=frameWrap.querySelector("iframe");if(frame)frame.src="explore.html?v="+encodeURIComponent(document.querySelector('meta[name="fc-version"]')?.content||"0.18.2")+"&retry="+Date.now();
            }catch(err){window.FCLoad?.matchFailed?.(niceError(err));}
        },
        action: async (revision, action, payload) => { if (!room)
            throw Error("沒有房間"); const id = room.id, res = await api("action", { roomId: id, revision, action, payload }); if (room?.id === id && res.room && res.room.revision >= room.revision)
            room = res.room; return res; },
        view: async (revision) => { if (!room)
            return null; const id = room.id, res = await api("view", { roomId: id, knownRevision: revision }); if (room?.id === id && res.room && res.room.revision >= room.revision)
            room = res.room; return res; },
        quit: async () => { if (!room || boot?.mode !== "online")
            throw Error("沒有排位房間"); const id = room.id, res = await api("quit", { roomId: id }); if (room?.id === id && res.room)
            room = res.room; return res; },
        receipt: () => room?.receipt || null,
        sendFriend: async id=>{if(room?.status!=="finished"||!/^\d{6}$/.test(id))throw Error("對局尚未結束");const c=db();if(!c)throw Error("請登入");const {error}=await c.rpc("fluffy_social_action",{p_action:"request",p_id:id});if(error)throw Error(error.message);},
        chatRoom:()=>boot?.mode==="online"&&room?.status==="playing"?room.id:null,
        chatUnread:()=>!!window.FCChat?.unread("room",room?.id),
        openChat: () => { if (boot?.mode === "online" && room?.id)
            window.FCChat?.open("room", null, room.id); },
        sound: k => k === "pet" ? window.FluffyAudio?.pet?.(boot?.pet) : window.FluffyAudio?.effect?.(k, 100),
        scene: s => window.FluffyAudio?.setExploreScene?.(s),
        audioConfig: () => ({ ...window.FluffyAudio?.config }),
        audioSet: (k, v) => window.FluffyAudio?.setConfig?.(k, v),
        tutorialComplete:()=>{if(boot?.mode==="tutorial")boot.tutorialCompleted=true;},
        tutorialStarted: () => { if (boot?.mode === "tutorial")
            boot.didPractice = true; },
        finished: async (award) => { if (boot?.mode === "online") {
            try {
                await readInfo();
                await window.FCCloudFlush?.();
            }
            catch (e) {
                console.warn("rank sync", e.message);
            }
        }
        else if (boot?.mode === "practice" && award) {
            removePractice(); addLocalMastery(boot.pet, Math.min(15, Math.max(0, Number(award.mastery) || 0)));
        }
        else if (boot?.mode === "tutorial" && boot.tutorialCompleted) {
            profile.forestIntro = "done";
            profile.exploreTutorial = true;
            saveProfile();
        } },
        exit: (receipt = null) => { if (boot?.mode === "online" && room?.status !== "finished" && !room?.selfQuit)
            return; const completed = boot?.mode === "tutorial" && !!boot.tutorialCompleted; window.FCChat?.close(); frameWrap.innerHTML = ""; frameWrap.hidden = true; window.FluffyAudio?.setExploreScene?.(null); boot = null; window.FCLoad?.hide(); if (completed) {
            profile.forestIntro = "done";
            profile.exploreTutorial = true;
            saveProfile();
        } if (room?.status === "finished" || room?.selfQuit){rememberRank(null);room = null;} refreshHub(); showGrowthQueue(); if (db())
            readInfo().catch(() => { }); if (receipt)
            toast("排位結算：第" + receipt.placement + "名 · 段位 " + (receipt.rank_delta >= 0 ? "+" : "") + receipt.rank_delta + " · 獲得 " + receipt.gross + " 絨幣 · 熟練度 " + (receipt.mastery >= 0 ? "+" : "") + receipt.mastery, 5000); }
    };
    let reconnecting=false;
    async function autoReconnect(){
        if(reconnecting||window.FCLoad?.isReady?.()===false||!db()||!activeAccount||boot||active||cancelPending||rememberedCancel()||!document.getElementById("home")||$("home").classList.contains("hidden"))return;
        const who=activeAccount;reconnecting=true;
        try{
            let x=null;const id=rememberedRank();
            if(id){try{x=await api("view",{roomId:id});if(!x.ok)x=null;}catch(err){if(/房間不存在|不是房間成員/.test(String(err.message)))rememberRank(null);else throw err;}}
            if(!x)x=await api("find");
            if(who!==activeAccount||boot||active)return;
            if(x?.room?.status==="playing"&&!x.room.selfQuit){acceptRoom(x.room);return;}
            if(x?.room?.selfQuit||x?.room?.status==="finished"){rememberRank(null);if(x.room.receipt){toast("上場排位結算：第"+x.room.receipt.placement+"名",5000);readInfo().catch(()=>{});}}
        }catch(err){console.warn("排位重連",err.message);}finally{reconnecting=false;}
    }
    window.addEventListener("online",autoReconnect);
    window.addEventListener("focus",autoReconnect);
    setInterval(()=>{if(!document.hidden)autoReconnect();},8000);
    let loadingPulse=false;
    setInterval(async()=>{if(loadingPulse||boot?.mode!=="online"||!boot.loading||!room?.id)return;loadingPulse=true;const id=room.id;
      try{const r=await api("view",{roomId:id});if(room?.id!==id||!r?.room)return;if(r.room.revision>=room.revision){room=r.room;if(boot.loading)boot.room=room;}if(room.selfQuit&&room.receipt)window.FCExploreBridge.exit(room.receipt);}
      catch(err){console.warn("排位載入重連",err.message);}finally{loadingPulse=false;}
    },4000);
    function practice(tutorialMode = false) {
        if (!validProfile())
            return;
        closeModal();
        const beasts = (profile.ownedDecks || []).filter(k => species[k]);
        hubModal(tutorialMode ? "森林女神・探索實戰" : "電腦探索", '<p>' + (tutorialMode ? "在森林女神引導下完成兩大輪指定操作，不影響排位、絨幣或電腦存檔。" : "選擇魔獸及人數，與電腦旅人競爭碎片。練習不扣排位分與入場費。") + '</p><div class="ex-practice-select"><label>魔獸<select id="exPracticePet">' + beasts.map(k => '<option value="' + k + '" ' + (k === profile.equipped ? 'selected' : '') + '>' + species[k] + '・' + role[k] + '</option>').join("") + '</select></label>' + (tutorialMode?'':'<label>旅人數<select id="exPracticeN"><option value="2">雙人</option><option value="3" selected>三人</option></select></label>') + '</div><button id="exPracticeStart" class="primary">開始祕境探索</button>');
        $("exPracticeStart").onclick = async () => { const r = $("exPracticePet").value, n = tutorialMode?2:+$("exPracticeN").value; if(!tutorialMode&&readPractice()&&!await window.FCDialog.confirm("開始新電腦對局會取代未完成的戰鬥，確定嗎？"))return;launch(tutorialMode?"tutorial":"practice",n,r); };
    }
    function showOnboard() {
        if (!activeAccount)
            return;
        if (profile.forestIntro === "name") {
            hubModal("森林女神・初次相遇", '<p>歡迎來到暖雪祕境，旅人。你希望我怎麼稱呼你？</p><input id="exName" maxlength="16" value="' + e(profile.name) + '"><button class="primary" id="exNameOk">繼續</button>');
            $("exNameOk").onclick = () => { const v = $("exName").value.trim(); if (!v)
                return; profile.name = v; profile.forestIntro = "basic"; saveProfile(); showOnboard(); };
            return;
        }
        if (!profile.talent) {
            closeModal();
            firstQuiz();
            return;
        }
        if (profile.starterPending) {
            closeModal();
            starterSelect();
            return;
        }
        practice(true);
    }
    window.FCNameIntro = showOnboard;
    window.FCResumeIntro = showOnboard;
    window.FCTutorialArea = () => practice(true);
    window.FCLaunch = () => practice(true);
    tutorial = () => practice(true);
    roleTutorial = () => practice(true);
    function stopWatch() { clearInterval(watch); watch = null; }
    function startWatch() {
        stopWatch();
        watch = setInterval(() => { if (active && !busy && !pollBusy && !cancelPending && !cancelBusy && !el.hidden) refreshRoom(); }, 2200);
    }
    const cancelKey = () => "fc-explore-cancel180:" + activeAccount;
    function rememberedCancel() { try { return JSON.parse(localStorage.getItem(cancelKey()) || "null"); } catch { return null; } }
    function rememberCancel() { try { localStorage.setItem(cancelKey(), JSON.stringify({attempt:attempt || rememberedCancel()?.attempt || null})); } catch {} }
    function clearCancel() { try { localStorage.removeItem(cancelKey()); } catch {} cancelPending=false; attempt=null; }
    function niceError(err) {
        const t=String(err?.message || err || "連線未完成");
        return /Failed to send|Failed to fetch|Load failed|NetworkError|timeout|AbortError/i.test(t) ? "連線伺服器暫時無法回應，請檢查網路或重試。" : t;
    }
    async function refreshRoom() {
        if (!active || busy || pollBusy || cancelBusy || cancelPending || !db()) return;
        const epoch=serial, id=room?.id;
        pollBusy=true;
        try {
            const res=await api(id ? "view":"find", id ? {roomId:id}:{});
            if(epoch!==serial || !active || cancelPending || cancelBusy) return;
            if(!res.ok) {
                if (/房間不存在|不是房間成員|房間已失效|配對已取消/.test(res.error||"")) { room=null; showErr("房間已結束，請重新配對"); renderLobby(); return; }
                throw Error(res.error);
            }
            if(res.room) {
                const changed=!room || res.room.id!==room.id || res.room.revision!==room.revision || !!errorText;
                if(changed){errorText="";acceptRoom(res.room,true);if(!el.hidden)renderLobby();}
            } else if(room && !res.unchanged){room=null;renderLobby();}
        } catch(err){if(epoch===serial && active && !cancelPending)showErr(niceError(err));}
        finally{pollBusy=false;}
    }
    function acceptRoom(r,preserve=false){
        if(!r){room=null;return;}
        if(r.selfQuit){rememberRank(null);room=null;showErr("本場已退出並結算");if(r.receipt)toast("排位結算：第"+r.receipt.placement+"名",5000);readInfo().catch(()=>{});return;}
        const same=room?.id===r.id;
        room=r; seats=r.seats;
        const own=r.members.find(m=>m.self);
        if(own && (!preserve||!same||own.ready||r.status!=="waiting")){petChoice=own.pet;checked=new Set(own.items||[]);}
        if(r.status==="playing"){
            if(cancelPending || cancelBusy)return;
            active=false;serial++;stopWatch();
            launch("online",r.seats,own?.pet||petChoice,r);window.FCRefreshRank?.();
        } else if(r.status==="finished"||r.status==="closed"){showErr("房間已結束");room=null;readInfo().catch(()=>{});}
    }
    async function lobbyAction(op,extra={}){
        if(op==="leave")return cancelLobby(false);
        if(busy||cancelBusy||cancelPending)return;
        busy=true;errorText="";const epoch=++serial;
        attempt=crypto.randomUUID?.() || 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,c=>{const n=crypto.getRandomValues(new Uint8Array(1))[0]&15;return(c==='x'?n:(n&3)|8).toString(16);});
        const myAttempt=attempt;
        renderLobby();
        const run=(async()=>{
            try{
                if(["queue","create","join","ready","start"].includes(op)){
                    await dailyBlessing();
                    await window.FCRefreshRank?.();
                    const flushed=await window.FCCloudFlush?.();
                    if(flushed===false)throw Error("雲端存檔尚未同步，請稍後重試");
                    await readInfo(false);
                }
                if(epoch!==serial||cancelPending)return;
                const res=await api(op,{...(room?{roomId:room.id}:{}),pet:petChoice||profile.equipped,items:[...checked],seats,attempt:myAttempt,...extra});
                if(epoch!==serial||cancelPending)return;
                if(!res.ok)throw Error(res.error);
                acceptRoom(res.room);
            }catch(err){if(epoch===serial && active && !cancelPending){showErr(niceError(err));if(/Failed to send|Failed to fetch|Load failed|NetworkError|timeout|AbortError/i.test(String(err?.message||err))){cancelPending=true;rememberCancel();errorText="操作結果尚未確認，請先取消或重試取消："+niceError(err);}}}
            finally{if(epoch===serial){busy=false;if(!el.hidden)renderLobby();}}
        })();
        mutation=run;
        try{await run;}finally{if(mutation===run)mutation=null;}
    }
    async function cancelLobby(goHome=false){
        if(cancelBusy)return;
        const who=activeAccount, client=db();
        cancelPending=true;cancelBusy=true;rememberCancel();++serial;stopWatch();errorText="正在確認取消，尚未扣除入場費…";renderLobby();
        try{
            if(!client)throw Error("登入已失效，請重新登入後確認取消");
            // The authenticated database operation records the in-flight attempt even when
            // a delayed Edge request has not reached the database yet.
            let reply;
            const {data,error}=await client.rpc("fc_explore_cancel_waiting180",{p_attempt:attempt||rememberedCancel()?.attempt||null});
            if(error)throw Error(error.message||"無法確認取消");
            reply=data;
            if(who!==activeAccount)return;
            if(reply?.state==="playing"){
                clearCancel();cancelBusy=false;errorText="配對已成功，已開始的對局不能取消。正在接回對局…";
                const res=await api("view",{roomId:reply.roomId});if(!res.ok||!res.room)throw Error(res.error||"無法接回已開始的對局");
                acceptRoom(res.room);return;
            }
            if(reply?.state!=="cancelled")throw Error("伺服器尚未確認取消");
            clearCancel();busy=false;mutation=null;room=null;errorText="已取消配對，未扣入場費。";deckOpen=false;
            if(goHome){active=false;el.hidden=true;stopWatch();toast("已離開房間");}
            else {active=true;startWatch();}
        }catch(err){
            if(who===activeAccount){cancelPending=true;rememberCancel();errorText="尚未確認取消："+niceError(err)+" 可重試取消，或暫回大廳；下次進房會先核對。";}
        }finally{
            cancelBusy=false;
            if(!el.hidden)renderLobby();
        }
    }
    async function openRank(){
        if(!validProfile())return;
        if(!db()){hubModal("連線排位",'<p>請先使用 Google 帳號登入，訪客只能電腦探索。</p>');return;}
        closeModal();active=true;serial++;busy=false;owner=activeAccount;room=null;errorText="";petChoice=profile.equipped;checked=new Set();deckOpen=false;el.hidden=false;
        const pending=rememberedCancel();cancelPending=!!pending;attempt=pending?.attempt||null;
        renderLobby();
        // A failed info request must not stop matchmaking or the cancellation operation.
        readInfo().then(()=>{if(active && owner===activeAccount&&!el.hidden)renderLobby();}).catch(err=>{if(active && owner===activeAccount)showErr(niceError(err));});
        if(pending){await cancelLobby(false);return;}
        await refreshRoom();if(active&&!el.hidden)startWatch();
    }
    async function closeLobby(){
        if(cancelBusy)return;
        if(room||busy||mutation||cancelPending||attempt){await cancelLobby(true);return;}
        active=false;serial++;stopWatch();el.hidden=true;room=null;
    }
    window.addEventListener("online",()=>{if(active&&cancelPending&&!cancelBusy)cancelLobby(false);});
    function renderLobby(){
        if(el.hidden)return;
        const previousScroll=el.querySelector(".ex-room-scroll")?.scrollTop||0;
        const own=room?.members.find(m=>m.self),ready=!!own?.ready,rank=window.FCRankInfo?.(),fee=rankReward(rank?.points??profile.rank).rate, locked=ready||busy||cancelBusy||cancelPending;
        const slots=room?.members?.map(m=>m.self&&!ready?{...m,pet:petChoice,adult:adult(petChoice)}:m)||[{name:profile.name,pet:petChoice,self:true,ready:false,adult:adult(petChoice),role:role[petChoice]}];
        const cards=Array.from({length:seats},(_,i)=>{const m=slots[i];return m?'<div class="ex-seat '+(m.self?'me':'')+'"><img data-pet="'+m.pet+'" src="'+e(m.adult?adultPaths[m.pet]||art(m.pet):art(m.pet))+'" alt=""><b>'+e(m.name)+(m.self?'（你）':'')+'</b><small>'+role[m.pet]+' · '+(m.ready?'已準備':'未準備')+'</small></div>':'<div class="ex-seat vacant"><span>＋</span><b>等待旅人</b></div>';}).join("");
        const owned=(profile.ownedDecks||[]).filter(k=>species[k]);
        const petButtons=Object.keys(species).map(k=>'<button class="ex-pet '+(petChoice===k?"chosen":"")+'" data-pet="'+k+'" '+(locked||!owned.includes(k)?'disabled':'')+'><img src="'+e(art(k))+'" alt=""><small>'+species[k]+'</small><small>'+(owned.includes(k)?role[k]:'未解鎖')+'</small></button>').join("");
        const itemButtons=Object.entries(supply).map(([k,[label,price,desc,icon]])=>{const quantity=Number(lastInfo?.items?.[k]||0);return '<label class="ex-item"><input type="checkbox" data-item="'+k+'" '+(checked.has(k)?"checked":"")+' '+(!quantity||locked?'disabled':'')+'>'+ (icon>=0?itemIcon(icon):'')+'<span>'+label+' <small>×'+quantity+'</small></span></label>';}).join("");
        const waiting=room?.mode==="queue", pending=cancelPending||cancelBusy;
        const actions= pending?'<button id="exCancel" '+(cancelBusy?'disabled':'')+'>'+(cancelBusy?'確認取消中…':'重試取消')+'</button>'+(cancelBusy?'':'<button id="exDetach">暫回大廳</button>') :
            waiting?'<small class="ex-match-status"><img src="assets/forest-loading.gif" alt="">配對中 · '+slots.length+'/'+seats+(seats===3&&slots.length===2?' · 等待第三人，25秒後可雙人開始':'')+'</small><button id="exCancel" class="primary">取消配對</button>':
            room?'<button id="exLeave">離開房間</button><button id="exReady" '+(busy?'disabled':'')+'>'+(ready?'取消準備':'準備完成')+'</button>'+(room.mode==="invite"&&room.host?'<button id="exStart" class="primary" '+(busy||slots.length!==seats||slots.some(m=>!m.ready)?'disabled':'')+'>開始探索</button>':''):
            busy?'<small class="ex-match-status"><img src="assets/forest-loading.gif" alt="">聯絡伺服器中…</small><button id="exCancel">取消操作</button>':
            '<button id="exCreate">建立邀請房</button><button id="exJoin">加入房間</button><button class="primary" id="exQueue">開始配對</button>';
        el.innerHTML='<header class="ex-rank-header"><div><b>絨語祕境</b><small>S1 · 暖雪之約</small></div><button id="exBack" '+(cancelBusy?'disabled':'')+'>返回大廳</button></header><div class="ex-rank-body"><div class="ex-season-title"><span>S1 賽季</span><h1>暖雪之約</h1><p>永夜祕境・旅人集結</p><button type="button" class="fc-season-commission" onclick="window.FCChat?.announcement(true)">🏆 賽季前三名 · 專屬魔獸委託</button></div><div class="ex-room-panel"><div class="ex-room-title"><div><h2>排位探索</h2><small>'+rankReward(rank?.points??profile.rank).name+' · 入場 '+fee+' 絨幣'+(lastInfoOwner===activeAccount&&lastInfo?.funds!=null?' · 可用 '+Number(lastInfo.funds):'')+'</small></div>'+(room?'<span class="ex-code">'+(waiting?'隨機配對':e(room.code))+'</span>':'<button id="exSeats" '+(locked?'disabled':'')+'>'+(seats===2?'雙人':'三人優先')+' ⇄</button>')+'</div><div class="ex-deck-row"><img src="'+e(art(petChoice))+'" alt=""><div><strong>'+e(species[petChoice]||"請選擇魔獸")+'</strong><small>40 張專屬牌組</small></div><button id="exDeck" '+(locked?'disabled':'')+'>更換牌組</button></div><div class="ex-room-scroll">'+(deckOpen&&!locked?'<div class="ex-pet-grid">'+petButtons+'</div>':'')+'<div class="ex-seats">'+cards+'</div><div class="ex-section-title">入場道具（最多4種）</div><div class="ex-items">'+itemButtons+'</div></div><footer class="ex-room-footer"><div id="exError" role="status">'+e(errorText)+'</div><div class="ex-room-actions">'+actions+'</div></footer></div></div>';
        const scroller=el.querySelector(".ex-room-scroll");if(scroller)scroller.scrollTop=previousScroll;
        el.querySelectorAll(".ex-seat img").forEach(fallback);
        el.querySelectorAll(".ex-pet").forEach(b=>b.onclick=()=>{if(locked||!owned.includes(b.dataset.pet))return;petChoice=b.dataset.pet;deckOpen=false;renderLobby();});
        el.querySelectorAll("[data-item]").forEach(b=>b.onchange=()=>{if(b.checked&&checked.size>=4){b.checked=false;toast("最多選4種入場道具");return;}if(b.checked)checked.add(b.dataset.item);else checked.delete(b.dataset.item);});
        const bind=(id,f)=>{const b=el.querySelector("#"+id);if(b)b.onclick=f;};
        bind("exBack",closeLobby);bind("exDeck",()=>{deckOpen=!deckOpen;renderLobby();});
        bind("exSeats",()=>{seats=seats===2?3:2;renderLobby();});
        bind("exCreate",()=>lobbyAction("create"));bind("exQueue",()=>lobbyAction("queue"));
        bind("exJoin",async()=>{const code=(await window.FCDialog.prompt("輸入 8 位房間碼","",{maxLength:8}))?.trim().toUpperCase();if(code&&/^[A-Z0-9]{8}$/.test(code))lobbyAction("join",{code});});
        bind("exLeave",()=>cancelLobby(false));bind("exCancel",()=>cancelLobby(false));
        bind("exDetach",()=>{active=false;serial++;stopWatch();el.hidden=true;room=null;toast("尚未確認取消；再次進房會先檢查");});
        bind("exReady",()=>lobbyAction("ready",{ready:!ready}));bind("exStart",()=>lobbyAction("start"));
    }
    async function shopSupplies() {
        if (!db()) {
            hubModal("祕境行囊", "<p>登入 Google 後，即可購買排位入場道具。</p>");
            return;
        }
        hubModal("祕境行囊", "<p>正在讀取...</p>");
        try {
            const info = await readInfo(false);
            hubModal("祕境行囊", '<p>每種入場道具可帶一個，開局才扣除庫存。</p>' + Object.entries(supply).map(([k, [label, price, desc, icon]]) => '<div class="shopline fc178-shopline">' + itemIcon(icon) + '<div><strong>' + label + '</strong><small>' + desc + ' · 持有 ' + Number(info.items?.[k] || 0) + '</small></div><button data-buy="' + k + '" ' + (Number(info.funds) < price ? 'disabled' : '') + '>' + price + ' 絨幣</button></div>').join(""));
            document.querySelectorAll("[data-buy]").forEach(b => b.onclick = async () => { b.disabled = true; try {
                await window.FCCloudFlush?.();
                const x = await api("buy", { key: b.dataset.buy });
                if (!x.ok)
                    throw Error(x.error);
                await readInfo();
                shopSupplies();
            }
            catch (e) {
                toast(e.message);
                b.disabled = false;
            } });
        }
        catch (err) {
            hubModal("祕境行囊", '<p>' + e(err.message || err) + '</p>');
        }
    }
    let treeBusy = false, treeEpoch = 0;
    const treeSpec = window.FCReasonTreeSpec;
    const reasonBase = { rest: ['此刻歇息', '回復40 MP'], quiet: ['無聲領域', '抵銷2次虛弱，下次攻擊+3'], warm: ['未盡溫柔', '抽2張牌，回復20 MP'], restart: ['重新啟程', '抽3張牌'], release: ['情緒解放', '下次攻擊+8'], free: ['無拘幻想', '隨機發動其他四種理由技能'] };
    function localTree(reason = profile.talent) {
        const raw = profile.sharedTree || {}, points = Math.max(0, Math.min(4, Math.floor(Number(raw.points) || 0)));
        const ids = new Set((treeSpec[reason] || []).flatMap(b => b.nodes.map(n => n.id)));
        return { reason, points, nodes: [...new Set(Array.isArray(raw.nodes) ? raw.nodes.filter(n => ids.has(n)) : [])].slice(0, points) };
    }
    function currentReasonTree() {
        const t = lastInfoOwner === activeAccount ? lastInfo?.tree : null;
        return t?.reason === profile.talent ? { reason: t.reason, points: Math.min(4, Math.max(0, Number(t.points) || 0)), nodes: Array.isArray(t.nodes) ? t.nodes.slice(0, 4) : [] } : localTree();
    }
    window.FCExploreRefresh191=()=>readInfo();
    window.FCExploreAdoptLoot192=(owner,receipt)=>{
       if(owner!==activeAccount||lastInfoOwner!==owner||!lastInfo||!Number.isSafeInteger(Number(receipt?.materials))||receipt?.materials==null)return;
       lastInfo={...lastInfo,materials:Number(receipt.materials)};
    };
    window.FCExploreLootCount = () => lastInfoOwner === activeAccount && lastInfo ? Number(lastInfo.materials) || 0 : null;
    function reasonTreeReady() { return !!(db() && lastInfoOwner === activeAccount && lastInfo?.tree?.reason === profile.talent); }
    function applyLocalTree(t) {
        profile.sharedTree = { points: t.points, nodes: t.nodes.slice() };
        saveProfile();
    }
    async function performTree(op) {
        if (treeBusy)
            return;
        const who = activeAccount, heart = profile.talent, client = db();
        treeBusy = true;
        try {
            if (client) {
                if (!reasonTreeReady())
                    throw Error("請先執行新版心契樹 SQL，然後重新讀取");
                if (await window.FCCloudFlush?.() === false)
                    throw Error("雲端存檔尚未同步");
                const x = await api("upgrade", { key: op });
                if (!x.ok)
                    throw Error(x.error);
                if (who !== activeAccount || heart !== profile.talent || client !== db())
                    return;
                lastInfo = x.info;
                lastInfoOwner = who;
                if (x.info?.tree?.reason === heart)
                    profile.sharedTree = { points: x.info.tree.points, nodes: [...x.info.tree.nodes] };
                await window.FCRefreshRank?.();
                if (who !== activeAccount || heart !== profile.talent || client !== db())
                    return;
                saveProfile();
            }
            else {
                const t = localTree();
                if (op === "reset")
                    t.nodes = [];
                else if (op.startsWith("node:")) {
                    const id = op.slice(5);
                    if (t.nodes.includes(id) || t.nodes.length >= t.points || !treeSpec[heart].some(b => b.nodes.some(n => n.id === id)))
                        return;
                    t.nodes.push(id);
                }
                else
                    throw Error("排位戰利品需登入 Google 才能取得");
                applyLocalTree(t);
            }
        }
        catch (err) {
            toast(err.message || "心契操作失敗");
        }
        finally {
            treeBusy = false;
            if (who === activeAccount && heart === profile.talent && $("fcReasonTreePage") && modalType === "hub")
                renderReasonTree();
        }
    }
    function renderReasonTree() {
        const k = profile.talent;
        if (!treeSpec[k]) {
            firstQuiz();
            return;
        }
        const t = currentReasonTree(), avail = t.points - t.nodes.length, ready = reasonTreeReady(), mat = ready ? Number(lastInfo.materials) || 0 : 0, funds = ready ? Number(lastInfo.funds) || 0 : Number(profile.coins) || 0;
        const canBuy = ready && !treeBusy && t.points < 4 && mat >= 1 && funds >= 60;
        const nodes = treeSpec[k].map(b => '<section class="fc-reason-branch"><h3>' + e(b.title) + '</h3><div class="fc-reason-nodes">' + b.nodes.map(n => {
            const lit = t.nodes.includes(n.id), can = !lit && avail > 0 && !treeBusy && (!db() || ready);
            return '<button type="button" class="fc-rnode ' + (lit ? 'lit' : can ? 'ready' : 'locked') + '" data-reason-node="' + e(n.id) + '" ' + (can ? '' : 'disabled') + '><strong>' + e(n.title) + '</strong><small>' + e(n.desc) + '</small><span>' + (lit ? '✓ 已點亮' : can ? '＋ 1 點' : '未分配') + '</span></button>';
        }).join("") + '</div></section>').join("");
        hubModal("心契・理由技能樹", '<div id="fcReasonTreePage"><div class="fc-reason-summary"><div class="fc-reason-identity"><img src="assets/reason-' + e(k) + '.webp" alt="' + e(reasonNames[k]) + '"><div><h3>' + e(reasonNames[k]) + '・' + e(reasonBase[k][0]) + '</h3><p>' + e(reasonBase[k][1]) + '（每局一次）</p></div></div><div class="fc-reason-num"><strong>' + avail + '</strong><small>可分配點數</small></div><div class="fc-reason-num"><strong>' + t.points + '/4</strong><small>已取得</small></div><div class="fc-reason-num"><strong>' + t.nodes.length + '/4</strong><small>技能強化</small></div></div><div class="fc-reason-branches">' + nodes + '</div><div class="fc-reason-actions"><div class="fc-reason-cost"><b>怪物戰利品 ' + (ready ? mat : '—') + '</b><span>絨幣 ' + funds + '</span><small>' + (db() ? (ready ? '每點 60 絨幣＋1 件戰利品' : '請先執行新版心契樹 SQL，再重新讀取') : '訪客可分配原有點數；新戰利品來自連線排位') + '</small></div><button id="fcBuyReasonPoint" class="primary" ' + (canBuy ? '' : 'disabled') + '>' + (t.points >= 4 ? '點數已滿' : '兌換 1 點') + '</button><button id="fcResetReason" ' + (!t.nodes.length || treeBusy || db() && !ready ? 'disabled' : '') + '>重置分配</button><button id="fcChangeHeart">換心（' + Number(profile.potions || 0) + '）</button></div><p class="tiny fc-reason-note">五個分支可自由選擇。每個節點消耗1點，理由技能發動時生效；重置或換心返還全部已分配點數，不返還兌換材料。虛弱抵抗最多4次。</p></div>');
        document.querySelectorAll("[data-reason-node]").forEach(b => b.onclick = () => { if (treeBusy)
            return; const id = b.dataset.reasonNode; performTree("node:" + id); });
        $("fcBuyReasonPoint").onclick = async () => { if (!canBuy || treeBusy)
            return; if (await window.FCDialog.confirm("消耗60絨幣與1件怪物戰利品，兌換1點心契點數？"))
            performTree("point:" + t.points); };
        $("fcResetReason").onclick = async () => { if (!treeBusy && await window.FCDialog.confirm("重置心契分配？原有點數全部保留。"))
            performTree("reset"); };
        $("fcChangeHeart").onclick = potionHub;
    }
    async function reasonUpgrade() {
        if (!profile.talent) {
            firstQuiz();
            return;
        }
        const who = activeAccount, epoch = ++treeEpoch;
        if (!db()) {
            renderReasonTree();
            return;
        }
        hubModal("心契・理由技能樹", '<p id="fcReasonLoading">正在讀取心契與怪物戰利品…</p>');
        try {
            if (await window.FCCloudFlush?.() === false)
                throw Error("雲端存檔尚未同步");
            await readInfo(false);
        }
        catch (err) {
            if (who === activeAccount && epoch === treeEpoch && $("fcReasonLoading"))
                toast(err.message);
        }
        if (who === activeAccount && epoch === treeEpoch && modalType === "hub" && $("fcReasonLoading"))
            renderReasonTree();
    }
    function changeHeart() {
        if (!profile.talent) {
            firstQuiz();
            return;
        }
        const who = activeAccount, k0 = profile.talent, available = Number(profile.potions) || 0, points = currentReasonTree().points;
        hubModal("換心藥水", '<p>持有 ' + cashAmount("potions", available) + ' 瓶。更換理由技能消耗1瓶，保留 ' + points + ' 點心契點數，分配全部返還。</p>' + Object.entries(reasonBase).map(([k, v]) => '<button class="hub-mode" data-new-heart="' + k + '" ' + (!available || k === k0 ? 'disabled' : '') + '><strong>' + e(reasonNames[k]) + (k === k0 ? '（目前）' : '') + '</strong><small>' + e(v[0]) + ' · ' + e(v[1]) + '</small></button>').join("") + '<div class="row"><button id="fcHeartBack">返回心契樹</button><button id="fcHeartShop">前往商店</button></div>');
        $("fcHeartBack").onclick = reasonUpgrade;
        $("fcHeartShop").onclick = () => shopHub();
        document.querySelectorAll("[data-new-heart]").forEach(b => b.onclick = async () => {
            const k = b.dataset.newHeart;
            if (treeBusy || who !== activeAccount || profile.talent !== k0 || profile.potions < 1 || k === k0)
                return;
            if (!await window.FCDialog.confirm("消耗1瓶換心藥水，改為" + reasonNames[k] + "？原有心契點數保留。"))
                return;
            if(treeBusy||who!==activeAccount||profile.talent!==k0||profile.potions<1)return;treeBusy = true;
            try {
                if (db()) {
                    if (await window.FCCloudFlush?.() === false)
                        throw Error("雲端存檔尚未同步");
                    await readInfo(false);
                    if (!reasonTreeReady())
                        throw Error("請先執行新版心契樹 SQL");
                }
                if (who !== activeAccount || profile.talent !== k0 || profile.potions < 1)
                    return;
                const pt = currentReasonTree().points;
                profile.potions--;
                profile.talent = k;
                profile.sharedTree = { points: pt, nodes: [] };
                saveProfile();
                lastInfo = null;
                lastInfoOwner = null;
                if (db()) {
                    if (await window.FCCloudFlush?.() === false)
                        throw Error("換心資料尚未同步，請稍後再開啟心契樹");
                    await readInfo(false);
                }
            }
            catch (err) {
                toast(err.message);
            }
            finally {
                treeBusy = false;
                if (who === activeAccount)
                    reasonUpgrade();
            }
        });
    }
    const legacyShop = shopHub;
    shopHub = function (...args) { hubModal("森林商店", '<button class="hub-mode" id="exGoods"><strong>祕境入場道具</strong><small>戰前增益道具・每種可帶1個</small></button><button class="hub-mode" id="exOldGoods"><strong>原有商店</strong><small>心願碎片、換心藥水及外觀商品</small></button>'); $("exGoods").onclick = shopSupplies; $("exOldGoods").onclick = () => legacyShop(...args); };
    talentHub = reasonUpgrade;
    potionHub = changeHeart;
    if ($("hubTalentBtn"))
        $("hubTalentBtn").onclick = reasonUpgrade;
    $("hubShop").onclick = () => shopHub();
    $("hubGame").onclick = () => {const saved=readPractice();if(!saved)return practice(false);hubModal("未完成的電腦對局",'<p>第 '+saved.game.round+' 大輪 · '+e(species[saved.config.pet]||"魔獸")+'</p><button class="hub-mode primary" id="fcResume188">接續戰鬥</button><button class="hub-mode" id="fcNew188">開始新電腦對局</button>');$("fcResume188").onclick=()=>{const x=readPractice();if(x)launch("practice",x.config.n,x.config.pet,null,x);else practice(false);};$("fcNew188").onclick=()=>practice(false);};
    $("hubOnline").onclick = () => { window.FCEnterLandscape?.(); openRank(); };
    $("hubGame").querySelector("strong").textContent = "電腦探索";
    $("hubGame").querySelector("small").textContent = "雙人／三人 · 祕境練習";
    $("hubOnline").querySelector("strong").textContent = "連線排位";
    $("hubOnline").querySelector("small").textContent = "永夜祕境・雙人／三人";
    window.FCInviteSocialFriend = async () => { await openRank(); if (!active)
        return false; if (!room)
        await lobbyAction("create"); if (room?.mode === "invite" && room.status === "waiting") {
        showErr("將房間碼 " + room.code + " 傳給好友，對方可在新版連線房間加入。");
        return true;
    } showErr("請先建立邀請房"); return false; };
    window.FCJoinSocialInvite = async () => { await openRank(); showErr("這是舊版邀請，請請好友使用新版祕境房間碼。"); return false; };
    window.FCBackToMatchLobby = () => { openRank(); return true; };
    if ($("fcTrialButton")) {
        $("fcTrialButton").hidden = true;
        $("fcTrialButton").style.setProperty("display", "none", "important");
        $("fcTrialButton").onclick = null;
    }
    $("fcTutorialNav")?.addEventListener("click", ev => { ev.stopImmediatePropagation(); practice(true); }, true);
    if ($("fcTutorialNav"))
        $("fcTutorialNav").onclick = () => practice(true);
    const oldRefresh = refreshHub;
    refreshHub = function () { oldRefresh(); if (activeAccount) {
        const b = $("hubOnline");
        if (b)
            b.querySelector("small").textContent = db() ? "永夜祕境・雙人／三人" : "Google 登入後開放";
        updateResume();
        const note = $("hubNotice");
        if (note && saveOK)
            note.textContent = "電腦練習不發絨幣 · 排位戰利品可強化心契";
        const hero = $("hubTalent");
        if (hero && profile.talent)
            hero.innerHTML = '<img class="ex-home-heart" src="assets/reason-' + e(profile.talent) + '.webp" onerror="this.hidden=true"> ' + e(reasonNames[profile.talent] || "心契") + ' · 心契 ' + skillLevel() + '/4';
        const pet = $("equippedName");
        if (pet && role[profile.equipped])
            pet.textContent = species[profile.equipped] + ' · ' + role[profile.equipped];
    } };
    gameMenu = () => practice(false);
    showMatch = () => practice(false);
    const oldStart = start;
    start = function () { return practice(false); };
    if ($("hubTalent"))
        $("hubTalent").onclick = reasonUpgrade;
    const reasonNav = document.getElementById("hubTalentTree");
    if (reasonNav)
        reasonNav.onclick = reasonUpgrade;
    const oldActivate = activateAccount;
    activateAccount = async function (...args) { const v = await oldActivate(...args); setTimeout(() => { if (db() && activeAccount)
        {autoReconnect();dailyBlessing().then(()=>readInfo()).catch(err=>console.warn("每日祝福",err));} }, 1200); return v; };
    const oldLogin = showLogin;
    showLogin = function () { stopWatch(); active = false; serial++; cancelPending=false;cancelBusy=false;room = null; lastInfo = null; lastInfoOwner = null; treeEpoch++; growthQueue = []; el.hidden = true; window.FCChat?.close(); frameWrap.hidden = true; frameWrap.innerHTML = ""; boot = null; window.FluffyAudio?.setExploreScene?.(null); return oldLogin(); };
    document.querySelectorAll(".lobby-brand small,.login-art small").forEach(x => x.textContent = "永夜祕境 · V" + (document.querySelector('meta[name="fc-version"]')?.content || "0.18.2"));
    document.title = "絨語祕境｜永夜祕境";
    document.querySelectorAll("button").forEach(b => { if (/殘局挑戰/.test(b.textContent) && b.id !== "fcTrialButton")
        b.hidden = true; });
    window.addEventListener("focus", () => { if (db() && activeAccount && !boot)
        dailyBlessing().then(()=>readInfo()).catch(err=>console.warn("每日祝福",err)); });
    if (activeAccount && db()){autoReconnect();}
    if (activeAccount && db())
        dailyBlessing().then(()=>readInfo()).catch(err=>console.warn("每日祝福",err));
})();
