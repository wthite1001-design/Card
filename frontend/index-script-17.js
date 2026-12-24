(function () {
    const db = () => window.FCOnlineDB?.();
    const own = (k) => k === 'deck:deer' ? profile.ownedDecks?.includes('deer') : profile.ownedDecor?.includes(k.split(':')[1]);
    const rare = [['deck:deer', '森冠聖鹿', 'assets/deer-idle.webp', '0.05%'], ['decor:goddessAvatar', '森林女神動態頭像框', 'assets/goddess-avatar.webp', '0.19%'], ['decor:goddessTable', '森林女神動態牌桌', 'assets/goddess-table.gif', '0.01%']];
    const rewards = { thanks: '女神的感謝', shards: '心願碎片', coins: '絨幣', tickets: '星彩抽獎券', potions: '換心藥水', ...Object.fromEntries(rare.map(x => [x[0], x[1]])) };
    let status = null, statusOwner = null, busy = false, view = 'tip', achCat = '全部', fromResult = false, reveal = null, navEpoch = 0;
    const revealMemory = new Map();
    const token = () => crypto.randomUUID?.() || 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { let v = crypto.getRandomValues(new Uint8Array(1))[0] & 15; return (c === 'x' ? v : (v & 3) | 8).toString(16); });
    function nav(id, icon, title, small, open) { const n = document.createElement('button'); n.id = id; n.className = 'hub-nav'; n.innerHTML = '<span aria-hidden="true">' + icon + '</span><span class="menu-text"><strong>' + title + '</strong><small>' + small + '</small></span>'; $('hubGacha').after(n); n.onclick = () => { if (!activeAccount)
        return; document.querySelector('#lobbyDrawer')?.classList.add('hidden'); document.querySelector('#lobbyScrim')?.classList.add('hidden'); open(); }; }
    nav('fcGoddessTip', '✧', '女神賜福', '20絨幣・每日5次', () => open('tip'));
    window.FCOpenBlessing = () => open('tip');
    nav('fcAchievements', '◆', '成就', '森林旅人紀錄', () => open('ach'));
    async function rpc(name, args = {}) { const c = db(), owner = activeAccount; if (!c || !owner)
        throw Error('請先使用 Google 帳號登入'); const { data, error } = await c.rpc(name, args); if (error)
        throw Error(error.message || '暫時無法連線'); if (owner !== activeAccount || db() !== c)
        throw Error('帳號已切換'); return data; }
    function syncStatus(x) { if (!x || typeof x !== 'object')
        return; status = x; statusOwner = activeAccount; window.FCApplyMailTotals?.(x.items); }
    function footer() { return '<div class="row"><button id="fcTipTab" class="' + (view === 'tip' ? 'primary' : '') + '">祈願賜福</button><button id="fcAchTab" class="' + (view === 'ach' ? 'primary' : '') + '">成就</button><button id="fcGoddessBack">返回</button></div>'; }
    function shell(html) { openModal('fcGoddess', view === 'tip' ? '<div id="fcBlessingPage">' + footer() + html + '</div>' : footer() + html); $('fcTipTab').onclick = () => open('tip', fromResult); $('fcAchTab').onclick = () => open('ach', fromResult); $('fcGoddessBack').onclick = back; }
    function back() { navEpoch++; if (fromResult && g?.phase === 'done') {
        fromResult = false;
        finish();
    }
    else {
        fromResult = false;
        closeModal();
    } }
    async function open(which, result = false) {
        view = which;
        fromResult = result;
        const seq = ++navEpoch;
        if (!db()) {
            shell('<h2>森林女神</h2><p>Google 登入後，才能向森林女神祈願、解鎖限定獎品及領取成就獎勵。訪客仍可遊玩單機探索。</p>');
            return;
        }
        shell('<div class="fc-tip-head"><img src="assets/assets/exploration/supplies/goddess.png"><p>女神正在整理你的旅人紀錄……</p></div>');
        try {
            const x = await rpc('fluffy_goddess_status');
            if (seq !== navEpoch || modalType !== 'fcGoddess')
                return;
            syncStatus(x);
            render();
        }
        catch (e) {
            if (seq === navEpoch && modalType === 'fcGoddess')
                shell('<h2>森林女神</h2><p>' + esc(blessText(e.message)) + '</p><p class="tiny">請確認已執行 SQL 4F-1、4F-2。</p><button id="fcGodRetry">重新讀取</button>');
            if ($('fcGodRetry'))
                $('fcGodRetry').onclick = () => open(which, result);
        }
    }
    function render() {
        if (modalType !== 'fcGoddess' || statusOwner !== activeAccount || !status)
            return;
        if (view === 'tip') {
            const used = Number(status.today) || 0, pending = !!localStorage.getItem(pendingKey(activeAccount));
            shell('<div class="fc178-goddess"><div class="fc-bless-grid"><div class="fc-tip-head"><img src="' + 'assets/assets/exploration/supplies/goddess.png' + '" alt="森林女神"><div><h2>森林女神・祈願賜福</h2><p>願你在森林的旅途中，遇見溫柔的奇蹟。</p></div></div><div class="fc-bless-panel"><div class="fc-tip-meta"><strong>' + cashAmount('coins', profile.coins) + '</strong><span>今日 ' + used + '/5 次｜累計 ' + status.total + ' 次</span></div><div class="fc-goddess-preview">' + rare.map(([k, n, img, p]) => '<div class="fc-goddess-prize"><img src="' + img + '" alt=""><strong>' + n + '</strong><small>' + (own(k) ? '已取得・不重複發放' : p) + '</small></div>').join('') + '</div><button class="primary" id="fcTipPay" ' + ((!pending && (used >= 5 || profile.coins < 20)) || busy ? 'disabled' : '') + '>' + (pending ? '確認上次祈願交易' : used >= 5 ? '今日已達上限' : profile.coins < 20 ? '絨幣不足' : '祈願賜福・20絨幣') + '</button><details><summary>查看完整賜福機率</summary><table class="fc-goddess-prob">' + [['女神的感謝（無道具）', '49.95%'], ['心願碎片 ×1', '25%'], ['心願碎片 ×3', '15%'], ['絨幣 ×50', '9%'], ['換心藥水 ×1', '0.6%'], ['星彩抽獎券 ×1', '0.2%'], ['動態頭像框', '0.19%'], ['森冠聖鹿', '0.05%'], ['動態牌桌', '0.01%']].map(([n, p]) => '<tr><td>' + n + '</td><td>' + p + '</td></tr>').join('') + '</table><p class="tiny">每次獨立抽取；已持有限定獎品時，該結果改為感謝，不重新抽取。台灣時間每日重置5次。</p></details><p class="tiny">賜福不影響對戰。累計1000次可透過成就領取聖鹿；若已擁有則改領50心願碎片。</p></div></div></div>');
            $('fcTipPay').onclick = () => tip(false);
        }
        else {
            const list = status.achievements || [], cats = ['全部', ...new Set(list.map(x => x.category))];
            shell('<h2>森林成就</h2><p>已解鎖 ' + list.filter(x => x.unlocked).length + ' / ' + list.length + '｜已領取 ' + list.filter(x => x.claimed).length + '</p><div class="wish-tabs">' + cats.map(c => '<button data-acat="' + esc(c) + '" class="' + (c === achCat ? 'primary' : '') + '">' + esc(blessText(c)) + '</button>').join('') + '</div>' + list.filter(x => achCat === '全部' || x.category === achCat).map(x => '<article class="fc-ach-row ' + (x.claimed ? 'claimed' : '') + '"><div><strong>' + esc(blessText(x.title)) + '</strong><small>' + esc(metricLabel(x.metric)) + ' ' + (x.unlocked ? x.target : Math.min(x.progress, x.target)) + ' / ' + x.target + '</small><progress max="' + x.target + '" value="' + (x.unlocked ? x.target : Math.min(x.progress, x.target)) + '"></progress><small>獎勵：' + esc(rewards[x.reward]) + (x.reward.includes(':') ? '' : ' ×' + x.amount) + '</small></div><button data-acclaim="' + esc(x.id) + '" ' + (!x.unlocked || x.claimed || busy ? 'disabled' : '') + '>' + (x.claimed ? '已領取' : x.unlocked ? '領取' : '未達成') + '</button></article>').join(''));
            document.querySelectorAll('[data-acat]').forEach(b => b.onclick = () => { achCat = b.dataset.acat; render(); });
            document.querySelectorAll('[data-acclaim]').forEach(b => b.onclick = () => claim(b.dataset.acclaim));
        }
    }
    function blessText(v) { return String(v ?? '').replace(/小費/g, '賜福').replace(/贈送/g, '祈願'); }
    function metricLabel(k) { return ({ tips: '累計賜福', avatar: '獲得限定頭像框', table: '獲得限定牌桌', deer: '解鎖聖鹿', rare: '限定收藏', matches: '完成排位', wins: '排位第一名', points: '段位點數', friends: '好友數量', deer_matches: '聖鹿排位完成場次', deer_wins: '聖鹿排位第一名' })[k] || '進度'; }
    function pendingKey(owner) { return 'fc-goddess-pending-' + owner; }
    async function tip(inBattle = false) {
        if (busy || !db())
            return;
        const retry = !!localStorage.getItem(pendingKey(activeAccount));
        if (!retry && (profile.coins < 20 || (statusOwner === activeAccount && (status?.today || 0) >= 5)))
            return toast('絨幣不足或今日已達賜福上限');
        if (inBattle && !canBattleTip())
            return;
        if (!inBattle && g && g.phase !== 'done' && !fromResult)
            return;
        const owner = activeAccount, key = pendingKey(owner);
        busy = true;
        clearArm();
        render();
        paintBattleTip();
        try {
            if (!await window.FCCloudFlush?.())
                throw Error('雲端存檔未同步，請稍候再試');
            let req = localStorage.getItem(key);
            if (!req) {
                req = token();
                localStorage.setItem(key, req);
            }
            let data;
            try {
                data = await rpc('fluffy_goddess_tip', { p_request: req });
            }
            catch (e) {
                if (/絨幣不足|今日5次|等待房間|缺少小費識別碼/.test(e.message))
                    localStorage.removeItem(key);
                throw e;
            }
            localStorage.removeItem(key);
            await receive(data, owner, inBattle);
        }
        catch (e) {
            toast(e.message ? blessText(e.message) : '祈願未完成，可再次確認原交易', 3500);
        }
        finally {
            busy = false;
            if (owner === activeAccount && modalType === 'fcGoddess')
                render();
            paintBattleTip();
        }
    }
    async function claim(id) { if (busy || !db())
        return; busy = true; render(); const owner = activeAccount; try {
        if (!await window.FCCloudFlush?.())
            throw Error('請先同步存檔');
        const data = await rpc('fluffy_achievement_claim', { p_id: id });
        await receive(data, owner);
    }
    catch (e) {
        toast(e.message, 3500);
    }
    finally {
        busy = false;
        if (owner === activeAccount && modalType === 'fcGoddess')
            render();
    } }
    function canBattleTip() { return false; }
    function clearArm() { }
    function paintBattleTip() { $('fcBattleTip')?.remove(); $('fcResultTip')?.remove(); }
    function revealState(owner) {
        if (revealMemory.has(owner))
            return revealMemory.get(owner);
        let x = { pending: [], shown: [] };
        try {
            const raw = JSON.parse(localStorage.getItem('fc-goddess-reveals-' + owner) || 'null');
            if (raw && Array.isArray(raw.pending) && Array.isArray(raw.shown))
                x = raw;
        }
        catch { }
        x.pending = [...new Set(x.pending)].filter(k => rare.some(r => r[0] === k) && !x.shown.includes(k));
        revealMemory.set(owner, x);
        return x;
    }
    function writeReveal(owner, x) { try {
        localStorage.setItem('fc-goddess-reveals-' + owner, JSON.stringify(x));
    }
    catch { } }
    function queueReveal(k, owner) { const x = revealState(owner); if (!x.pending.includes(k) && !x.shown.includes(k)) {
        x.pending.push(k);
        writeReveal(owner, x);
    } }
    function completeReveal(k, owner) { const x = revealState(owner); x.pending = x.pending.filter(a => a !== k); if (!x.shown.includes(k))
        x.shown.push(k); writeReveal(owner, x); }
    function tryReveal(allowGoddess = false) {
        if (!activeAccount || !db() || reveal || document.hidden)
            return;
        if (g && g.phase !== 'done')
            return;
        if (modalType && modalType !== 'result' && !(allowGoddess && modalType === 'fcGoddess'))
            return;
        const k = revealState(activeAccount).pending[0];
        if (k)
            showReveal(k, activeAccount);
    }
    async function receive(data, owner, inBattle = false) {
        if (owner !== activeAccount)
            return;
        syncStatus(data.status);
        const k = data.reward, n = data.amount;
        if (rare.some(x => x[0] === k)) {
            queueReveal(k, owner);
            if (inBattle && g?.phase !== 'done')
                toast('獲得 ' + rewards[k] + '！對戰結束後播放動畫', 3500);
        }
        await window.FCRefreshRank?.();
        if (owner !== activeAccount)
            return;
        await window.FCCloudFlush?.();
        if (owner !== activeAccount)
            return;
        render();
        if (rare.some(x => x[0] === k)) {
            tryReveal(!inBattle);
        }
        else if (k === 'thanks')
            showThanks(owner, Number(data.status?.total) || 0);
        else
            toast('獲得 ' + rewards[k] + ' ×' + n, 3500);
    }
    const blessingLines = [
        '旅人，願你今天走過的每一步，都有森林的微光陪伴。',
        '即使此刻沒有帶走珍寶，也請記得，你已經值得被溫柔以待。',
        '雪花落下時，不妨停下來喘口氣。森林會等你。',
        '願你的魔獸陪伴你，在漫長的旅途中找到屬於自己的安寧。',
        '有些好事需要一點時間發芽。願你保持期待，也照顧好自己。',
        '今晚的星光會替你照亮小路，願你平安歸來。',
        '旅途並不總是順利，但你已經走得很遠了。辛苦了，旅人。',
        '我沒有珍寶要交給你，卻能為你留下一份祝願：願你心中永遠有溫暖。',
        '在森林裡，休息也是一種勇氣。願你擁有一個自在的今天。',
        '願你下一次踏入祕境時，遇見出乎意料的美麗風景。',
        '請把這一刻的安靜帶走吧。願你身邊一直有值得珍惜的陪伴。',
        '無論前方通往何處，願你保有自己的步調，也保有笑容。'
    ];
    function showThanks(owner, number) {
        if (owner !== activeAccount || reveal) return;
        const el = document.createElement('div');
        el.className = 'fc-goddess-reveal fc179-thanks';
        el.setAttribute('role','dialog');
        el.setAttribute('aria-modal','true');
        el.setAttribute('aria-label','森林女神的祝福');
        const line = blessingLines[Math.max(0, Math.floor(number)-1) % blessingLines.length];
        el.innerHTML = '<div class="fc179-thanks-art"><img src="assets/assets/exploration/supplies/goddess.png" alt="森林女神"></div><div class="fc179-thanks-copy"><h2>森林女神</h2><p>「' + esc(line) + '」</p><small>女神的祝福・本次沒有獲得道具</small><button type="button">收下祝福</button></div>';
        document.body.append(el);
        reveal = el;
        const button = el.querySelector('button');
        button.onclick = () => { el.remove(); if (reveal === el) reveal = null; tryReveal(true); };
        button.focus();
    }
    function showReveal(k, owner) {
        const item = rare.find(x => x[0] === k);
        if (!item || reveal)
            return;
        let el = document.createElement('div');
        el.className = 'fc-goddess-reveal';
        el.setAttribute('role', 'dialog');
        el.setAttribute('aria-modal', 'true');
        el.innerHTML = '<small>女神的恩典・限定收藏</small><h2>' + item[1] + '</h2>' + (k === 'deck:deer' ? '<video src="assets/deer-reveal.mp4" autoplay muted playsinline preload="auto" poster="assets/deer-idle.webp"></video>' : '<img src="' + item[2] + '" alt="' + item[1] + '">') + '<p>已永久收入背包，限定獎勵不會重複獲得。</p><button id="fcRevealClose">收下女神的恩賜</button>';
        document.body.append(el);
        reveal = el;
        let video = el.querySelector('video');
        if (video) {
            video.play().catch(() => { });
            video.onerror = () => { video.outerHTML = '<img src="assets/deer-idle.webp" alt="森冠聖鹿">'; };
        }
        el.querySelector('button').onclick = () => { video?.pause(); completeReveal(k, owner); el.remove(); if (reveal === el)
            reveal = null; tryReveal(true); };
    }
    const prevTurn = showTurn;
    showTurn = function (...args) { const result = prevTurn(...args); paintBattleTip(); return result; };
    setInterval(() => { if (!document.hidden) {
        if (g)
            paintBattleTip();
        tryReveal();
    } }, 500);
    const prevHub = refreshHub;
    refreshHub = function () { prevHub(); if (!activeAccount)
        return; let wrap = $('playerAvatar')?.parentElement; if (!wrap)
        return; let frame = wrap.querySelector('.fc-goddess-frame-preview'); if (profile.equippedDecor?.['頭像框'] === 'goddessAvatar' && profile.ownedDecor?.includes('goddessAvatar')) {
        wrap.classList.add('wish-avatar-on');
        if (!frame) {
            frame = document.createElement('img');
            frame.className = 'fc-goddess-frame-preview';
            frame.src = 'assets/goddess-avatar.webp';
            frame.alt = '森林女神動態頭像框';
            wrap.append(frame);
        }
    }
    else
        frame?.remove(); };
    const prevSeats = renderSeats;
    renderSeats = function () { prevSeats(); let board = document.querySelector('#battle .playboard'); if (board && profile.equippedDecor?.['牌桌'] === 'goddessTable' && profile.ownedDecor?.includes('goddessTable')) {
        board.style.backgroundImage = 'url("assets/goddess-table.gif")';
        board.classList.add('wish-table');
    } for (const b of document.querySelectorAll('[data-seat]')) {
        let p = g.players[Number(b.dataset.seat)];
        if (p?.r === 'deer') {
            const x = document.createElement('small');
            x.className = 'fc-deer-vow';
            x.textContent = fcVowText(p);
            b.querySelector('.fc-seat-stats')?.append(x);
        }
    } };
    const prevLogin = showLogin;
    showLogin = function () { navEpoch++; status = null; statusOwner = null; fromResult = false; clearArm(); reveal?.remove(); reveal = null; return prevLogin(); };
})();
