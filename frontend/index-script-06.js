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
    function pull(s, rng = Math.random) { s.total++; s.beast++; s.special++; let n = s.beast, k; const r = rng(); if (n >= 80 || (s.locked && n >= 50) || r < .02) {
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
    function hydrateReward(r) { let k = r.kind; return { ...r, src: k === 'up' || k === 'standard' ? petArt(r.id) : k === 'potion' ? wishPotionArt : WISH_ITEMS[k] ? WISH_ITEMS[k].src() : treasureArt(E.T.find(t => t[0] === r.id)) }; }
    let drawing = false, drawError = "";
    function doDraw(n, source = 'coins') {
        if (drawing || ![1, 10].includes(n))
            return;
        drawError = '';
        drawing = true;
        try {
            {
                if (!activeAccount || paidOwner !== activeAccount)
                    throw new Error('請重新登入後抽獎。');
                const receipt = prepareWishDraw(profile, n, source, reward);
                if (!receipt)
                    throw new Error('絨幣或星彩券不足。');
                localStorage.setItem(accountKey(activeAccount), JSON.stringify(receipt.profile));
                profile = receipt.profile;
                saveOK = true;
                results = receipt.results;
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
            window.FCPlayDraw(results, finish);
        }
        catch (e) {
            finish();
        }
    }
    function result(r) { if (['back', 'cardframe'].includes(r.kind))
        return `<div class="gt-result"><small>第${r.n}抽</small><strong>${esc(r.name || '舊版外觀')}</strong><small>歷史紀錄・已下架</small></div>`; r = hydrateReward(r); let rare = r.kind === 'up' || r.kind === 'standard' ? 'gold' : ['back', 'frame', 'cardframe', 'table', 'potion'].includes(r.kind) ? 'purple' : 'common'; return `<div class="gt-result ${rare}"><small>第${r.n}抽</small><img src="${r.src}" alt=""><strong>${esc(r.name)}</strong><small>${esc(r.label)}${r.gain ? '｜' + cashAmount('shards', '+' + r.gain) : ''}</small></div>`; }
    function drawView() { let st = profile.gachaState; return `<div class="gt-banner"><img src="${A.banner}" alt="本期UP 電子兔姬 月兔"></div><div class="gt-actions"><button id="gtShop">前往心願商店</button></div><p class="gt-lock">本機抽獎｜${cashAmount('coins', profile.coins)}｜${cashAmount('tickets', profile.tickets)}｜${cashAmount('shards', profile.shards)}</p><div class="gt-stats"><div>魔獸保底 <b>${st.beast}/80</b><progress value="${st.beast}" max="80"></progress></div><div>特殊保底 <b>${st.special}/10</b><progress value="${st.special}" max="10"></progress></div></div><p class="gt-lock">${st.locked ? 'UP鎖定中｜下次魔獸必為月兔' : '普通狀態｜UP與常駐各50%（魔獸出現時）'}<br>累計 ${st.total} 抽・UP ${st.up}・常駐 ${st.standard}</p><div class="gt-actions"><button id="gtOne" ${profile.coins < 30 ? 'disabled' : ''}>${cashAmount('coins', 30)}・單抽</button><button id="gtTen" class="gt-primary" ${profile.coins < 270 ? 'disabled' : ''}>${cashAmount('coins', 270)}・十連抽</button><button id="gtTicket" ${profile.tickets < 1 ? 'disabled' : ''}>${cashAmount('tickets', 1)}・券十連抽</button></div><div id="gtResults">${results.length ? `<h3>本次結果 · ${results.length} 抽</h3><div class="gt-grid">${results.map(result).join('')}</div>` : '<p class="gt-muted">點擊十連抽開始。</p>'}</div><button id="gtHistory">抽獎紀錄（${profile.gachaHistory.length}）</button>${drawError ? `<p class="gt-lock" role="alert">${esc(drawError)}</p>` : ''}${profile.coins < 30 && !profile.gift ? '<button id="gtGift">前往活動領取初見禮</button>' : ''}<details><summary>機率及保底規則</summary><p>基礎：UP 1%、常駐1%、頭像框4%、牌桌4%、換心藥水5%、珍寶85%（4分7%、3分13%、2分22%、1分43%）。</p><p>80抽必出魔獸；常駐後50抽內必UP。每10抽保證特殊物品或魔獸。單抽30絨幣，十連270絨幣；星彩券1張可十連。重複外觀＋2碎片、重複牌組＋10。絨幣抽獎與星彩券共用保底。</p></details>`; }
    function preview() { return `<div class="gt-preview-head"><img src="${A.pet}" alt="電子兔姬"><div><h3>電子兔姬・月兔</h3><p>10種牌・40張｜抽中後永久解鎖</p></div></div><div class="gt-actions"><button id="gtEco" aria-pressed="${!over}" class="${!over ? 'gt-blue' : ''}">節能模式</button><button id="gtOver" aria-pressed="${over}" class="${over ? 'gt-pink' : ''}">超頻模式</button></div><label class="gt-awake"><input type="checkbox" id="gtAwake" ${awake ? 'checked' : ''}> 覺醒後數值預覽</label><p class="gt-mode ${over ? 'over' : ''}">${over ? `每次出牌耗1電能，額外出價＋${awake ? 4 : 3}` : `出牌消耗－1（最低1），電能＋${awake ? 2 : 1}`}｜電能上限 ${awake ? 10 : 6}</p><div class="gt-cards">${cards.map((c, i) => { let isAwake = i === 9, txt = over ? c[6] : c[5], cost = over || isAwake ? c[1] : Math.max(1, c[1] - 1), bid = c[2] + (over && !isAwake ? (awake ? 4 : 3) + c[7] : 0); return `<article class="gt-card ${over ? 'over' : ''}"><div class="gt-card-art"><img src="${A.cards[i]}" alt="${c[0]}"><div class="gt-effect ${txt.length > 25 ? 'long' : ''}">${txt}</div></div><div class="gt-meta">${cost}費｜${bid}價｜${c[3]}｜×${c[4]}</div></article>`; }).join('')}</div><p class="gt-muted">抽中電子兔姬後，可在牌組選單裝備並參加對戰。</p>`; }
    function render() { root.querySelector('.gt-head h2').textContent = '絨之邂逅'; root.querySelector('.gt-head small').textContent = '絨幣或星彩券｜獎品入庫・共用保底'; qs('gtDrawTab').classList.toggle('gt-active', tab === 'draw'); qs('gtCardTab').classList.toggle('gt-active', tab === 'cards'); qs('gtBody').innerHTML = tab === 'draw' ? drawView() : tab === 'cards' ? preview() : `<button id="gtBack">返回卡池</button><h3>抽獎紀錄</h3><div class="gt-grid">${profile.gachaHistory.slice().reverse().map(result).join('')}</div>`; if (tab === 'draw') {
        if (qs('gtOne'))
            qs('gtOne').onclick = () => doDraw(1);
        qs('gtTen').onclick = () => doDraw(10);
        if (qs('gtTicket'))
            qs('gtTicket').onclick = () => doDraw(10, 'ticket');
        qs('gtHistory').onclick = () => { tab = 'history'; render(); };
        if (qs('gtShop'))
            qs('gtShop').onclick = () => { if (drawing)
                return; root.classList.add('hidden'); shopHub('wish', true); };
        if (qs('gtGift'))
            qs('gtGift').onclick = () => { if (drawing)
                return; root.classList.add('hidden'); eventsHub(); };
    }
    else if (tab === 'cards') {
        qs('gtEco').onclick = () => { over = false; render(); };
        qs('gtOver').onclick = () => { over = true; render(); };
        qs('gtAwake').onchange = e => { awake = e.target.checked; render(); };
    }
    else
        qs('gtBack').onclick = () => { tab = 'draw'; render(); }; }
    function open() { if (drawing || !activeAccount)
        return; paidOwner = activeAccount; results = []; drawError = ''; tab = 'draw'; root.classList.remove('hidden'); render(); root.querySelector('.gt-scroll').scrollTop = 0; }
    window.openWishGacha = open;
    qs('hubGacha').onclick = open;
    qs('gtClose').onclick = () => { if (drawing)
        return; root.classList.add('hidden'); };
    qs('gtDrawTab').onclick = () => { if (drawing)
        return; tab = 'draw'; render(); };
    qs('gtCardTab').onclick = () => { if (drawing)
        return; tab = 'cards'; render(); };
})();
