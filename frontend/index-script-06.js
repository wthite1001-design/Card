const FC178Entry={"attack":{"name":"赤焰戰符","price":40,"desc":"開局攻擊力 +1","icon":0},"defense":{"name":"鐵壁護腕","price":40,"desc":"開局防禦力 +1","icon":1},"charm":{"name":"守護護符","price":40,"desc":"生命上限與生命 +5","icon":2},"moon":{"name":"月光墜飾","price":35,"desc":"魔力上限與魔力 +10","icon":3},"barrier":{"name":"聖盾寶珠","price":35,"desc":"首次受負面狀態時抵抗一次","icon":4},"spark":{"name":"雷光護符","price":35,"desc":"第1輪行動能量 +1","icon":5},"deckpack":{"name":"旅人卡袋","price":30,"desc":"開局額外抽1張卡","icon":6},"boots":{"name":"飛羽靴","price":40,"desc":"首次行動骰額外 +2 步","icon":7},"wreath":{"name":"森葉花環","price":30,"desc":"前2輪額外回復5 MP","icon":8},"luck":{"name":"幸運草吊墜","price":35,"desc":"開局額外獲得10局內絨幣","icon":9},"scroll":{"name":"旅人卷軸","price":30,"desc":"開局額外抽1張卡牌","icon":10},"compass":{"name":"暖雪指南針","price":35,"desc":"額外取得一條約略線索","icon":11}};
function FC178EntryIcon(i){return '<span class="fc178-sprite entry" style="--sx:'+((i%4)*100/3)+'%;--sy:'+(Math.floor(i/4)*50)+'%"></span>';}
window.RABBIT_TEST_ART = { "cards": ["assets/17afa425f0b279469966.webp", "assets/6965b3324b4d1c4e4bf4.webp", "assets/49276e03d14820e9282e.webp", "assets/6cc6499322810af0bb2b.webp", "assets/a351922a5fce9608bc49.webp", "assets/62686955115006cb192a.webp", "assets/7f09daf44dd99e3b00e6.webp", "assets/0d41a2e47b57bd75d446.webp", "assets/e4655246fe7905f9622f.webp", "assets/0a498bd4e78e62ee63c6.webp"], "pet": "assets/bd33da2a846ce3cf548b.webp", "banner": "assets/e7ea5812f4092c354faa.webp" };
'use strict';
const GachaTest = (() => {
    const fresh = () => ({ total: 0, beast: 0, special: 0, locked: false, up: 0, standard: 0 });
    const odds = n => n >= 80 ? 1 : .02;
    const items = [['frame', 4], ['table', 4], ['potion', 5], ['t4', 7], ['t3', 13], ['t2', 22], ['t1', 43]];
    function pick(arr, rng) { let v = rng() * arr.reduce((a, x) => a + x[1], 0); for (const [k, w] of arr) {
        v -= w;
        if (v < 0)
            return k;
    } return arr.at(-1)[0]; }
    function pull(s, rng = Math.random) { s.total++; s.beast++; s.special++; let n = s.beast, k; const r = rng(); if (n >= 80 || (s.locked && n >= 80) || r < .02) {
        k = s.locked || rng() < .5 ? 'up' : 'standard';
        s.locked = k === 'standard';
        s[k]++;
        s.beast = 0;
        s.special = 0;
    }
    else {
        k = pick(s.special >= 10 ? items.slice(0, 3) : items, rng);
        if (['frame', 'table', 'potion'].includes(k))
            s.special = 0;
    } return { kind: k, n: s.total, pity: n, forced: n >= 80, locked: s.locked }; }
    return { fresh, odds, pull };
})();
(() => {
    const A = window.RABBIT_TEST_ART, qs = id => document.getElementById(id), root = qs('gachaOverlay');
    const cards = [['電子脈衝', 1, 2, '不限', 5, '額外獲得2點電能。', '額外出價＋2。', 2], ['兔躍指令', 2, 3, '不限', 5, '抽2張牌。', '抽1張牌，額外出價＋2。', 2], ['數據回流', 2, 3, '偶數', 4, '返還2點資源。', '額外出價＋3。', 3], ['頻率重構', 1, 2, '不限', 5, '切換至超頻模式，抽1張牌。', '切換至節能模式，抽1張牌。', 0], ['量子屏障', 1, 2, '不限', 4, '獲得2次減益防護。', '獲得1次減益防護，額外出價＋2。', 2], ['訊號干擾', 2, 3, '奇數', 4, '指定對手下張牌消耗＋2。', '指定對手出價－3。', 0], ['能源回收', 2, 3, '1～5', 4, '獲得2資源、1點電能及1競標幣。', '獲得2點電能。', 0], ['極速運算', 3, 4, '4～7', 4, '抽3張牌。', '額外出價＋4，抽1張牌。', 4], ['過載電擊', 4, 5, '6～10', 4, '獲得3點電能。', '額外消耗2點電能，額外出價＋7。', 7], ['終端覺醒', 5, 3, '不限', 1, '永久：電能上限10；節能充能＋2；超頻出價＋4；切換2次。', '永久：電能上限10；節能充能＋2；超頻出價＋4；切換2次。', 0]];
    let results = [], tab = 'draw', over = false, awake = false, paidOwner = null;
    const random = a => a[Math.floor(Math.random() * a.length)];
    function reward(x) { let k = x.kind; if (k === 'up')
        return { ...x, id: 'rabbit', name: '電子兔姬・月兔', label: '本期UP・完整牌組' }; if (k === 'standard') {
        let r = random(ids);
        return { ...x, id: r, name: M[r].name, label: '常駐・完整牌組' };
    } if (k === 'potion')
        return { ...x, id: 'potion', name: '換心藥水', label: '特殊道具' }; if (WISH_ITEMS[k])
        return { ...x, id: WISH_ITEMS[k].id, name: WISH_ITEMS[k].name, label: '特殊外觀' }; let t = random(E.T.filter(t => t[1] === +k[1])); return { ...x, id: t[0], name: t[0], label: t[1] + '分珍寶' }; }
    function hydrateReward(r) { let k = r.kind;if(k==='supply')return {...r,src:'assets/assets/exploration/supplies/entry.png'}; return { ...r, src: k === 'up' || k === 'standard' ? petArt(r.id) : k === 'potion' ? wishPotionArt : WISH_ITEMS[k] ? WISH_ITEMS[k].src() : treasureArt(E.T.find(t => t[0] === r.id)||E.T[0]) }; }
    let drawing = false, drawError = "";
    async function doDraw(n, source = 'coins') {
        if (drawing || ![1, 10].includes(n))
            return;
        drawError = '';
        drawing = true;render();
        try {
            {
                if (!activeAccount || paidOwner !== activeAccount)
                    throw new Error('請重新登入後抽獎。');
                const db=window.FCOnlineDB?.();if(!db)throw Error('請先使用 Google 登入，獎品由伺服器發放。');
                const owner=paidOwner;
                const pendingKey='fc178-gacha-pending:'+owner;let pending;try{pending=JSON.parse(localStorage.getItem(pendingKey)||'null')}catch{}
                if(!pending){if(!await window.FCCloudFlush?.())throw Error('存檔尚未同步完成，請稍後重試');pending={request:crypto.randomUUID(),count:n,source};localStorage.setItem(pendingKey,JSON.stringify(pending));}
                const r=await db.functions.invoke('fluffy-explore',{body:{version:1,op:'gacha',...pending}});
                if(r.error||!r.data?.ok){let err=r.data?.error;try{err=err||(await r.error?.context?.json())?.error}catch{}if(err&&/不足|無效/.test(err))localStorage.removeItem(pendingKey);throw Error(err||'連線異常；再次抽獎會先確認上一筆交易。');}
                if(owner!==activeAccount)throw Error('帳號已變更，請重新登入查看結果');
                const receipt=r.data.receipt;if(!Array.isArray(receipt?.results)||!receipt.results.length)throw Error('伺服器未回傳獎品，保留交易以便重試');
                results=receipt.results;window.FCAdoptGacha(receipt,owner);localStorage.removeItem(pendingKey);
                Promise.resolve(window.FCRefreshRank?.()).catch(console.warn);Promise.resolve(window.FCRefreshServer?.()).catch(console.warn);Promise.resolve(window.FCExploreRefresh191?.()).catch(console.warn);
                try {
                    refreshHub();
                }
                catch (e) {
                    console.warn('抽獎已存檔，首頁顯示更新失敗', e);
                }
            }
        }
        catch (e) {
            drawing = false;
            drawError = e.message || '抽獎無法完成，請稍後重試。';
            render();
            return;
        }
        let finished = false;
        const finish = () => { if (finished)
            return; finished = true; drawing = false; render(); qs('gtResults')?.scrollIntoView({ block: 'nearest' }); };
        try {
            if(typeof window.FCPlayDraw==='function')window.FCPlayDraw(results, finish);else finish();
        }
        catch (e) {
            finish();
        }
    }
    function result(r) { if (['back', 'cardframe'].includes(r.kind))
        return `<div class="gt-result"><small>第${r.n}抽</small><strong>${esc(r.name || '舊版外觀')}</strong><small>歷史紀錄・已下架</small></div>`; r = hydrateReward(r); if(r.kind==='supply'){const x=FC178Entry[r.id];return '<div class="gt-result purple"><small>第'+r.n+'抽</small>'+FC178EntryIcon(x?.icon||0)+'<strong>'+esc(r.name)+'</strong><small>入場道具</small></div>';} let rare = r.kind === 'up' || r.kind === 'standard' ? 'gold' : ['back', 'frame', 'cardframe', 'table', 'potion'].includes(r.kind) ? 'purple' : 'common'; return `<div class="gt-result ${rare}"><small>第${r.n}抽</small><img src="${r.src}" alt=""><strong>${esc(r.name)}</strong><small>${esc(r.label)}${r.gain ? '｜' + cashAmount('shards', '+' + r.gain) : ''}</small></div>`; }
    function drawView() { let st = profile.gachaState;let retry=false;try{retry=!!localStorage.getItem('fc178-gacha-pending:'+activeAccount)}catch{}return `<div class="gt-banner"><img src="${A.banner}" alt="本期UP 電子兔姬 月兔"></div><div class="gt-actions"><button id="gtShop">前往心願商店</button></div><p class="gt-lock">伺服器抽獎${retry?'｜有待確認的上一筆交易':''}｜${cashAmount('coins', profile.coins)}｜${cashAmount('tickets', profile.tickets)}｜${cashAmount('shards', profile.shards)}</p><div class="gt-stats"><div>魔獸保底 <b>${st.beast}/80</b><progress value="${st.beast}" max="80"></progress></div><div>特殊保底 <b>${st.special}/10</b><progress value="${st.special}" max="10"></progress></div></div><p class="gt-lock">${st.locked ? 'UP鎖定中｜下次魔獸必為月兔' : '普通狀態｜UP與常駐各50%（魔獸出現時）'}<br>累計 ${st.total} 抽・UP ${st.up}・常駐 ${st.standard}</p><div class="gt-actions"><button id="gtOne" ${drawing||(!retry&&profile.coins < 30) ? 'disabled' : ''}>${cashAmount('coins', 30)}・單抽</button><button id="gtTen" class="gt-primary" ${drawing||(!retry&&profile.coins < 270) ? 'disabled' : ''}>${cashAmount('coins', 270)}・十連抽</button><button id="gtTicket" ${drawing||(!retry&&profile.tickets < 1) ? 'disabled' : ''}>${cashAmount('tickets', 1)}・券十連抽</button></div><div id="gtResults">${drawing?'<p role="status">正在向伺服器確認抽獎…</p>':''}${results.length ? `<h3>本次結果 · ${results.length} 抽</h3><div class="gt-grid">${results.map(result).join('')}</div>` : '<p class="gt-muted">點擊十連抽開始。</p>'}</div><button id="gtHistory">抽獎紀錄（${profile.gachaHistory.length}）</button>${drawError ? `<p class="gt-lock" role="alert">${esc(drawError)}</p>` : ''}${profile.coins < 30 && !profile.gift ? '<button id="gtGift">前往活動領取初見禮</button>' : ''}<details><summary>機率及保底規則</summary><p>基礎：UP 1%、常駐1%、頭像框4%、牌桌4%、換心藥水5%、入場道具12%、珍寶73%（4分7%、3分13%、2分22%、1分31%）。</p><p>80抽必出魔獸；常駐後80抽內必UP。每10抽保證特殊物品或魔獸。單抽30絨幣，十連270絨幣；星彩券1張可十連。重複外觀＋2碎片、重複牌組＋10。絨幣抽獎與星彩券共用保底。</p></details>`; }
    function preview(){return '<div id="fc178RabbitPreview"></div>'; }
    function render() { root.querySelector('.gt-head h2').textContent = '絨之邂逅'; root.querySelector('.gt-head small').textContent = '絨幣或星彩券｜獎品入庫・共用保底'; qs('gtDrawTab').classList.toggle('gt-active', tab === 'draw'); qs('gtCardTab').classList.toggle('gt-active', tab === 'cards'); qs('gtBody').innerHTML = tab === 'draw' ? drawView() : tab === 'cards' ? preview() : `<button id="gtBack">返回卡池</button><h3>抽獎紀錄</h3><div class="gt-grid">${profile.gachaHistory.slice().reverse().map(result).join('')}</div>`; if (tab === 'draw') {
        if (qs('gtOne'))
            qs('gtOne').onclick = () => doDraw(1);
        qs('gtTen').onclick = () => doDraw(10);
        if (qs('gtTicket'))
            qs('gtTicket').onclick = () => doDraw(10, 'ticket');
        qs('gtHistory').onclick = () => { if(drawing)return;tab = 'history'; render(); };
        if (qs('gtShop'))
            qs('gtShop').onclick = () => { if (drawing)
                return; root.classList.add('hidden'); shopHub('wish', true); };
        if (qs('gtGift'))
            qs('gtGift').onclick = () => { if (drawing)
                return; root.classList.add('hidden'); eventsHub(); };
    }
    else if(tab==='cards'){window.FC178DeckMount(qs('fc178RabbitPreview'),'rabbit',true);}
    else
        qs('gtBack').onclick = () => { tab = 'draw'; render(); }; }
    function open() { if (drawing)return;if(!activeAccount){toast('請先登入再抽獎');return;} paidOwner = activeAccount; results = []; drawError = ''; tab = 'draw'; root.classList.remove('hidden'); render(); root.querySelector('.gt-scroll').scrollTop = 0; }
    window.openWishGacha = open;
    qs('hubGacha').onclick = open;
    qs('gtClose').onclick = () => { if (drawing)
        return; root.classList.add('hidden'); };
    qs('gtDrawTab').onclick = () => { if (drawing)
        return; tab = 'draw'; render(); };
    qs('gtCardTab').onclick = () => { if (drawing)
        return; tab = 'cards'; render(); };
})();
