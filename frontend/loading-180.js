(function () {
    "use strict";
    const screen = () => document.getElementById("fcLoadScreen");
    const text = () => document.getElementById("fcLoadText");
    const status = () => document.getElementById("fcLoadStatus");
    const pic = () => document.getElementById("fcLoadArt");
    const retry = () => document.getElementById("fcLoadRetry");
    const sleep = ms => new Promise(r => setTimeout(r,ms));
    const files = new Map(), criticalFailures = new Set();
    window.addEventListener("error",event=>{
        const t=event.target;
        if(t?.tagName==="SCRIPT"||t?.tagName==="LINK"&&t.rel==="stylesheet"){
            const u=t.src||t.href;try{if(new URL(u,location.href).origin===location.origin)criticalFailures.add(u.split("/").pop());}catch{}
        }
    },true);
    let matchOnline=false;
    let initial=true, authDone=false, authActive=0, authSignal=null, startupTask=null, matchToken=0, matchUntil=0, matchTimer=null, phase="startup";
    const authPromise = new Promise(r=>authSignal=r);
    function show(label="載入中", detail="正在準備森林資源…", art="assets/forest-loading.gif"){
        const el=screen();if(!el)return;
        el.hidden=false;document.documentElement.classList.add("fc-loading");
        text().textContent=label;status().textContent=detail;
        if(pic().getAttribute("src")!==art)pic().src=art;
        retry().hidden=true;retry().onclick=null;const back=document.getElementById("fcLoadBack");if(back)back.hidden=true;
    }
    function hide(){if(phase==="match"||phase==="match-error"){phase="idle";matchToken++;}const el=screen();if(el)el.hidden=true;document.documentElement.classList.remove("fc-loading");clearTimeout(matchTimer);}
    function error(msg,fn=()=>location.reload(),backFn=null){
        show("載入尚未完成",msg);const b=retry();b.hidden=false;b.onclick=()=>{b.hidden=true;fn();};
        let back=document.getElementById("fcLoadBack");
        if(backFn){if(!back){back=document.createElement("button");back.id="fcLoadBack";back.type="button";back.style.cssText="background:#384a58;color:#f6e6c0;border:1px solid #bdac80;padding:10px 18px;border-radius:10px;min-height:38px;font-size:16px";back.textContent="返回大廳";screen().append(back);}back.hidden=false;back.onclick=backFn;}
    }
    async function loadOne(raw){
        if(!raw)return;
        const url=new URL(raw,location.href).href;
        if(files.has(url))return files.get(url);
        const task=(async()=>{
            const run=()=>new Promise((resolve,reject)=>{
                const img=new Image();let settled=false;
                const finish=(ok)=>{if(settled)return;settled=true;clearTimeout(timer);img.onload=img.onerror=null;ok?resolve(img):reject(Error("資源未載入："+raw.split("/").pop()));};
                const timer=setTimeout(()=>finish(false),22000);
                img.onload=()=>{if(!img.naturalWidth)return finish(false);if(typeof img.decode==="function")img.decode().then(()=>finish(true),()=>finish(true));else finish(true);};
                img.onerror=()=>finish(false);img.src=url;
                if(img.complete&&img.naturalWidth)img.onload();
            });
            try{return await run();}catch(e){await sleep(300);return run();}
        })();
        files.set(url,task);
        try{return await task;}catch(e){files.delete(url);throw e;}
    }
    async function preload(urls,onProgress){
        const todo=[...new Set(urls.filter(Boolean))];let i=0,done=0;const failed=[];
        const workers=Array.from({length:Math.min(todo.length,6)},async()=>{while(i<todo.length){const k=todo[i++];try{await loadOne(k);}catch(e){failed.push(k);}finally{done++;onProgress?.(done,todo.length);}}});
        await Promise.all(workers);if(failed.length)throw Error(failed.length+" 項資源尚未載入："+failed.slice(0,2).map(x=>x.split("/").pop()).join("、"));return true;
    }
    function visibleResources(){
        const base=document.body.dataset.fcAuth==="true"?document.getElementById("home"):document.getElementById("loginScreen");
        if(!base)return [];
        const list=[];
        for(const el of [base,...base.querySelectorAll("*")]){
            if(!el.getClientRects().length)continue;
            if(el.tagName==="IMG"&&el.getAttribute("src"))list.push(el.currentSrc||el.src);
            const bg=getComputedStyle(el).backgroundImage||"";
            for(const m of bg.matchAll(/url\(["']?([^"')]+)["']?\)/g))list.push(m[1]);
        }
        if(document.body.dataset.fcAuth==="true"){
            list.push("assets/banner-season-s1.png","assets/banner-rabbit.png","assets/banner-christmas.png","assets/banner-forest-notice.png","assets/assets/exploration/supplies/goddess.png","assets/season-s1-wide.png","assets/match-success.gif");
            if(typeof profile!=="undefined"&&profile.equippedDecor?.["頭像框"]==="electronicAvatar")list.push(...(window.WISH_ART?.avatars||[]));
        }
        return list;
    }
    async function pageAssets(){
        if(document.readyState!=="complete")await Promise.race([new Promise(r=>window.addEventListener("load",r,{once:true})),sleep(2500)]);
        if(criticalFailures.size)throw Error("程式或樣式載入失敗："+[...criticalFailures].slice(0,3).join("、"));
        await document.fonts?.ready;
        // Wait a frame after the final layout rules and authentication state apply.
        await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
        try{await Promise.race([preload(visibleResources(),(n,total)=>{if(phase==="startup"||phase==="auth")status().textContent="正在準備畫面 "+n+"/"+total;}),sleep(3000)]);}catch(e){console.warn("非必要圖資尚未載入，保留大廳操作",e.message);}
    }
    async function pageReady(){
        if(startupTask)return startupTask;
        startupTask=(async()=>{
            try{
                await Promise.race([authPromise,sleep(40000).then(()=>{throw Error("Google 登入服務仍未完成連線，請重試。");})]);
                while(authActive>0)await sleep(100);
                if(typeof window.FCOnlineDB!=="function"||typeof window.FC178DeckMount!=="function"||typeof window.FCExploreBridge!=="object")throw Error("遊戲程式尚未完整載入，請確認 GitHub 更新檔案。");
                await pageAssets();initial=false;if(phase==="startup"||phase==="auth"){phase="idle";hide();}
            }catch(e){error(e.message);}
        })();
        return startupTask;
    }
    function authReady(){if(!authDone){authDone=true;authSignal();}}
    function beginAuth(){authActive++;phase=initial?"startup":"auth";show("載入中","正在讀取旅人資料…");}
    async function endAuth(){
        authActive=Math.max(0,authActive-1);
        if(initial||authActive)return;
        try{await pageAssets();if(!authActive&&phase==="auth"){phase="idle";hide();}}
        catch(e){error(e.message);}
    }
    function startMatch(online){
        const token=++matchToken;matchOnline=!!online;phase="match";clearTimeout(matchTimer);
        matchUntil=Date.now()+(online?2000:0);
        show(online?"配對成功":"載入中",online?"旅人已集結，正在準備祕境…":"正在準備祕境…",online?"assets/match-success.gif":"assets/forest-loading.gif");
        if(online)setTimeout(()=>{if(token===matchToken&&phase==="match")show("載入中","正在載入地圖、卡牌、魔獸與事件圖資…");},2000);
        armMatchWatchdog();
    }
    async function matchReady(){const token=matchToken;await sleep(Math.max(0,matchUntil-Date.now()));if(token!==matchToken)return;phase="idle";hide();}
    function matchFailed(msg){
        clearTimeout(matchTimer);phase="match-error";error(msg,()=>window.FCExploreBridge?.reload?.(),matchOnline?null:()=>window.FCExploreBridge?.exit?.());
    }
    function armMatchWatchdog(){
        clearTimeout(matchTimer);const token=matchToken;
        matchTimer=setTimeout(()=>{if(token===matchToken&&phase==="match")matchFailed("對局載入沒有進展，請重新載入。");},30000);
    }
    function progress(n,total){if(phase==="match"){armMatchWatchdog();if(Date.now()>=matchUntil)status().textContent="正在載入本場資源 "+n+"/"+total;}}
    window.FCLoad={isReady:()=>!initial&&!authActive,show,hide,error,preload,asset:loadOne,pageReady,authReady,beginAuth,endAuth,startMatch,matchReady,matchFailed,progress};
})();
