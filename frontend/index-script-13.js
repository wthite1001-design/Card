function fcDiff(before, after) {
    const ops = [], same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
    function walk(a, b, path) {
        if (same(a, b))
            return;
        if (a && b && typeof a === 'object' && typeof b === 'object' && !Array.isArray(a) && !Array.isArray(b)) {
            for (const k of Object.keys(a))
                if (!Object.prototype.hasOwnProperty.call(b, k))
                    ops.push(['del', [...path, k]]);
            for (const k of Object.keys(b))
                walk(a[k], b[k], [...path, k]);
            return;
        }
        if (Array.isArray(a) && Array.isArray(b)) {
            if (b.length > a.length && a.every((x, i) => same(x, b[i]))) {
                ops.push(['append', path, b.slice(a.length)]);
                return;
            }
            if (path.at(-1) === 'players' && a.length === b.length) {
                for (let i = 0; i < a.length; i++)
                    walk(a[i], b[i], [...path, i]);
                return;
            }
            if (path.at(-1) === 'events' && a.length === b.length && a.length > 0 && a.slice(1).every((x, i) => same(x, b[i]))) {
                ops.push(['shift', path, b.at(-1)]);
                return;
            }
        }
        ops.push(['set', path, b]);
    }
    walk(before, after, []);
    return { id: after.id, base: before.revision, revision: after.revision, ops };
}
function fcApplyDelta(before, d) {
    if (!before || d.id !== before.id || d.base !== before.revision || !Array.isArray(d.ops))
        return null;
    const value = JSON.parse(JSON.stringify(before));
    for (const [op, path, x] of d.ops) {
        if (!Array.isArray(path) || !path.length || path.some(k => typeof k !== 'number' && ['__proto__', 'prototype', 'constructor'].includes(k)))
            return null;
        let target = value;
        for (const k of path.slice(0, -1)) {
            if (!target || !Object.prototype.hasOwnProperty.call(target, k))
                return null;
            target = target[k];
        }
        const k = path.at(-1);
        if (op === 'set')
            target[k] = x;
        else if (op === 'del')
            delete target[k];
        else if (op === 'append' && Array.isArray(target[k]))
            target[k].push(...x);
        else if (op === 'shift' && Array.isArray(target[k])) {
            target[k].shift();
            target[k].push(x);
        }
        else
            return null;
    }
    return value.id === d.id && value.revision === d.revision ? value : null;
}
(function () {
    const oldAct = act, oldResolve = resolveEffect, oldSchedule = schedule, oldSettle = settleUI, oldFinish = finish, oldBuff = buffUI, oldHome = home, oldTurn = isTurn, oldShow = showTurn, oldSeat = seat;
    let room = null, channel = null, channelClient = null, busy = false, watcher = null, refreshAt = 0, tickAt = 0, opened = false, session = 0, subStatus = '連線中', roomDeck = null, lobbyIntent = 'menu', pendingQueue = false, matchIntroTimer = null, successShown = false, subEpoch = 0, successArt = null, rankInfo = null, rankOwner = null, rankRequest = 0, rankReadError = '', lobbyNotice = '', lastLobbyHTML = '', missingRoomCount = 0, lastSendError = '';
    window.FCUpdateRoomBusy = () => busy || pendingQueue || !!(room && ['waiting', 'playing'].includes(room.status));
    window.FCBattleRoomId = () => room?.id || null;
    const db = () => window.FCOnlineDB?.(), online = () => !!window.FCOnlineActive;
    const SEASON = { number: 'S1', name: '暖雪之約', art: 'assets/season-s1-wide.png', welcome: '帶著你的魔獸，在雪林相遇。' };
    function showSeasonCover() { return open(); }
    function seasonPage(content) { return '<div id="fcSeasonLobby"><header class="fc-s1-top"><div id="fcSeasonTitle"></div><div class="fc-s1-heading"><span>' + SEASON.number + ' 賽季</span><h1>' + SEASON.name + '</h1></div><div id="fcSeasonExit"></div></header><div class="fc-s1-main"><img class="fc-s1-art" src="' + SEASON.art + '" alt="雪林聖誕五夥伴"><div class="fc-s1-right"><main class="fc-s1-room">' + content + '</main><footer id="fcRoomFooter"></footer></div></div></div>'; }
    function seasonModal(title, content) {
        const existing = $('fcSeasonLobby'), dialog = $('dialog'), pos = existing ? (dialog.querySelector('.fc-s1-room')?.scrollTop || 0) : 0;
        hubModal(title, seasonPage(content));
        const h = dialog.querySelector(':scope > h2'), exit = $('closeModal'), action = dialog.querySelector('.fc-match-action');
        if (h)
            $('fcSeasonTitle').append(h);
        if (exit)
            $('fcSeasonExit').append(exit);
        if (action)
            $('fcRoomFooter').append(action);
        const scroller = dialog.querySelector('.fc-s1-room');
        if (scroller)
            scroller.scrollTop = pos;
        dialog.scrollTop = 0;
    }
    const codeOk = c => /^[A-F0-9]{8}$/.test(c), escName = n => esc(String(n || '旅人'));
    const params = () => ({ deck: roomDeck || profile.equipped || 'slime', talent: E.TALENTS[profile.talent] ? profile.talent : 'rest', name: profile.name });
    const rankNames = ['初芽', '青銅', '銀枝', '金葉', '紫晶', '月耀鑽石', '星輝宗師'];
    const rankTier = p => p >= 1200 ? 6 : p >= 800 ? 5 : p >= 500 ? 4 : p >= 300 ? 3 : p >= 150 ? 2 : p >= 50 ? 1 : 0;
    const rankLabel = p => rankNames[rankTier(Number(p) || 0)];
    const rankRate = p => [10, 12, 14, 16, 18, 20, 25][rankTier(Number(p) || 0)];
    const ownRank = () => rankOwner === activeAccount && rankInfo ? Number(rankInfo.points) || 0 : 0;
    const sign = n => Number(n) >= 0 ? '＋' + Number(n) : '−' + Math.abs(Number(n));
    async function readRank(id = null, quiet = false, rerender = false) {
        const client = db(), owner = activeAccount;
        if (!client || !owner)
            return null;
        const seq = ++rankRequest;
        try {
            const { data, error } = await client.rpc('fluffy_rank_status', { p_room: id });
            if (error)
                throw error;
            if (!data || !Number.isSafeInteger(Number(data.wallet_net)))
                throw Error('排名資料尚未建立');
            if (owner !== activeAccount || client !== db())
                return null;
            if (seq !== rankRequest)
                return data;
            rankOwner = owner;
            rankInfo = data;
            rankReadError = '';
            const serverNet = Number(data.wallet_net), localNet = Number(profile._fcRankWalletNet) || 0;
            if (serverNet !== localNet) {
                profile.coins = (Number(profile.coins) || 0) + serverNet - localNet;
                profile._fcRankWalletNet = serverNet;
                saveProfile();
            }
            else
                refreshHub();
            if (rerender && opened && modalType === 'hub' && (!room || room.status === 'waiting') && lobbyIntent === 'match')
                lobby();
            return data;
        }
        catch (e) {
            if (owner === activeAccount && seq === rankRequest)
                rankReadError = String(e?.message || '排名資料讀取失敗');
            if (!quiet)
                toast('無法讀取排位資料，請確認新版 SQL 已執行', 3500);
            return null;
        }
    }
    window.FCRefreshRank = () => readRank(null, true, false);
    window.FCRankInfo = () => rankOwner === activeAccount ? rankInfo : null;
    const oldRankHub = refreshHub;
    refreshHub = function () { oldRankHub(); const el = $('playerRank'); if (el && db() && rankOwner === activeAccount && rankInfo)
        el.textContent = rankLabel(rankInfo.points) + ' · ' + rankInfo.points + '點（排位）'; };
    async function prepareRank() {
        const info = await readRank(room?.id || null, true, false);
        if (!info) {
            lobbyNotice = '排位資料讀取失敗：' + (rankReadError || '請確認排位 SQL 與登入狀態');
            return false;
        }
        if (typeof window.FCCloudFlush === 'function' && !await window.FCCloudFlush()) {
            lobbyNotice = '雲端存檔尚未同步：' + (window.FCCloudSyncError?.() || '請稍候重試');
            if (/permission denied for table fluffy_saves/i.test(lobbyNotice))
                lobbyNotice = '雲端存檔資料表權限不足，請管理者執行 4I SQL。';
            return false;
        }
        if ((Number(profile.coins) || 0) < rankRate(Number(info.points) || 0)) {
            lobbyNotice = '絨幣不足，可先到森林活動領取首次登入100絨幣';
            return false;
        }
        return true;
    }
    function stopWatch() { opened = false; session++; subEpoch++; busy = false; pendingQueue = false; lobbyNotice = ''; lastLobbyHTML = ''; missingRoomCount = 0; lastSendError = ''; clearTimeout(matchIntroTimer); matchIntroTimer = null; clearInterval(watcher); watcher = null; if (channel) {
        channelClient?.removeChannel(channel);
        channel = null;
        channelClient = null;
    } }
    function releaseRoom() { stopWatch(); room = null; roomDeck = null; lobbyIntent = 'menu'; successShown = false; window.FCOnlineActive = false; $('fcOnlineClock')?.classList.add('hidden'); }
    function resetModal() { modalType = ''; selected = null; $('modal').classList.add('hidden'); }
    async function api(op, extra = {}) {
        const client = db();
        if (!client)
            throw Error('請先使用 Google 帳號登入');
        const { data, error } = await client.functions.invoke('fluffy-online', { body: { op, clientVersion: 9, ...(room ? { roomId: room.id, revision: room.revision } : {}), ...extra } });
        if (error) {
            let x;
            try {
                x = await error.context?.json?.();
            }
            catch { }
            ;
            if (x?.room)
                return x;
            const status = error.context?.status;
            throw Error(x?.error || x?.message || (status === 401 ? '登入驗證失敗（401），請重新 Google 登入並確認 Edge Function 驗證設定' : status === 404 ? '找不到 fluffy-online（404），請確認 Edge Function 已部署' : '連線服務無法取得回應' + (status ? '（HTTP ' + status + '）' : '') + '：' + (error.message || '請確認網路與 Edge Function')));
        }
        if (!data || typeof data !== 'object')
            throw Error('無效的伺服器回應');
        if (!data.ok && !data.room)
            throw Error(data.error || '操作失敗');
        return data;
    }
    async function subscribe(id) {
        const mySub = ++subEpoch, mySession = session;
        const oldChannel = channel, oldClient = channelClient;
        channel = null;
        channelClient = null;
        if (oldChannel)
            await oldClient?.removeChannel(oldChannel);
        const client = db();
        if (!client || !opened || mySub !== subEpoch || room?.id !== id)
            return;
        const { data, error } = await client.auth.getSession();
        if (error || !data?.session || mySession !== session || mySub !== subEpoch || room?.id !== id)
            return;
        const uid = data.session.user.id;
        await client.realtime.setAuth(data.session.access_token);
        if (mySession !== session || mySub !== subEpoch || room?.id !== id)
            return;
        channelClient = client;
        channel = client.channel('fluffy-player:' + id + ':' + uid, { config: { private: true } })
            .on('broadcast', { event: 'state' }, x => { if (opened && room?.id === id && mySession === session)
            receive(x.payload); })
            .subscribe(status => {
            if (!opened || mySession !== session || mySub !== subEpoch || room?.id !== id)
                return;
            subStatus = status === 'SUBSCRIBED' ? '即時連線中' : status === 'CHANNEL_ERROR' || status === 'TIMED_OUT' ? '重連中・定時補同步' : '連線中';
            refreshAt = 0;
            if (room?.status === 'waiting' && modalType === 'hub' && lobbyIntent === 'match')
                lobby();
            if (status === 'SUBSCRIBED')
                refresh();
        });
    }
    function paintQueue() {
        if (!room || room.status !== 'waiting' || room.mode !== 'queue')
            return;
        const status = $('fcQueueStatus'), practice = $('fcQueuePractice');
        if (!status)
            return;
        const n = room.members.length, t = Date.now();
        const seconds = stamp => { const ms = Date.parse(stamp || ''); return Number.isFinite(ms) ? Math.max(0, Math.ceil((ms - t) / 1000)) : null; };
        if (n === 3)
            status.textContent = '三位旅人已就緒，正在確認入場費…';
        else if (n === 2) {
            const left = seconds(room.duoAt);
            status.textContent = left === null ? '等待第三位旅人' : left > 0 ? '再等 ' + left + ' 秒；若無第三位，將開啟雙人排位。' : '正在確認雙人排位…';
        }
        else {
            const left = seconds(room.practiceAt);
            status.textContent = left === null ? '正在尋找旅人…' : left > 0 ? '正在尋找旅人，' + left + ' 秒後可選擇人機練習。' : '目前只有你，可繼續等待或轉入人機練習。';
        }
        if (practice) {
            practice.hidden = !(n === 1 && seconds(room.practiceAt) === 0);
            practice.disabled = busy || pendingQueue;
        }
    }
    function ensureWatch() {
        if (!watcher)
            watcher = setInterval(async () => {
                if (!opened || !room || !db()) {
                    if (!db() && opened)
                        releaseRoom();
                    return;
                }
                if (document.hidden)
                    return;
                if (online() && g) {
                    const ms = Date.parse(room.deadline || '') - Date.now();
                    myTime = Math.max(0, Number.isFinite(ms) ? ms : 0);
                    showTurn();
                    if (room.status === 'playing' && ms <= 0 && !busy && Date.now() - tickAt > 4000) {
                        tickAt = Date.now();
                        await send('tick');
                        return;
                    }
                }
                if (room.status === 'waiting' && room.mode === 'queue')
                    paintQueue();
                if (Date.now() - refreshAt > (room.status === 'waiting' ? (room.mode === 'queue' ? 5000 : 7000) : 20000) && !busy)
                    refresh();
            }, 1000);
    }
    async function refresh() { if (!opened || busy || pendingQueue || !room)
        return; refreshAt = Date.now(); await send(room.status === 'waiting' ? 'find' : 'view', room.status === 'waiting' ? { roomId: null } : {}, true); }
    async function send(op, payload = {}, silent = false) {
        if (busy)
            return false;
        busy = true;
        lastSendError = '';
        const s = session;
        let good = false;
        if (online() && g?.phase === 'play')
            showTurn();
        try {
            const result = await api(op, payload);
            if (s !== session)
                return false;
            good = result.ok === true;
            if (result.delta) {
                receive({ delta: result.delta });
            }
            else if (result.room) {
                missingRoomCount = 0;
                apply(result.room);
            }
            else if (result.ok) {
                if (op === 'find' && room && ++missingRoomCount < 2) {
                    subStatus = '確認配對房間中・將重試';
                    if (modalType === 'hub' && lobbyIntent === 'match')
                        lobby();
                    return true;
                }
                if (op !== 'leave' && op !== 'find')
                    throw Error('伺服器尚未確認配對房間');
                const priorIntent = lobbyIntent, priorDeck = roomDeck, notice = op === 'find' ? '配對房間已不存在，請重新開始配對。' : '';
                releaseRoom();
                resetModal();
                roomDeck = priorDeck || initialDeck();
                lobbyNotice = notice;
                menu(false);
            }
            if (!good && !silent) {
                lastSendError = result.error || '已更新，請再操作一次';
                toast(lastSendError, 3000);
            }
        }
        catch (e) {
            if (!silent) {
                lastSendError = String(e.message || '連線失敗');
                if (/permission denied for table fluffy_saves/i.test(lastSendError))
                    lastSendError = '雲端存檔資料表權限不足，請管理者執行 4I SQL。';
                toast(lastSendError, 3500);
            }
            else
                subStatus = '同步失敗・將重試';
        }
        finally {
            if (s === session)
                busy = false;
            if (online() && g?.phase === 'play')
                showTurn();
        }
        return good;
    }
    function receive(x) { if (x?.delta) {
        const d = x.delta;
        if (room && d.id === room.id && d.revision <= room.revision)
            return;
        const v = fcApplyDelta(room, d);
        if (v)
            apply(v);
        else {
            refreshAt = 0;
            if (!busy)
                refresh();
        }
    }
    else
        apply(x); }
    function apply(next) {
        if (!opened || !next?.id)
            return;
        if (room && next.id === room.id && Number(next.revision) < Number(room.revision))
            return;
        const prior = room, changed = !prior || prior.id !== next.id || next.revision !== prior.revision;
        room = next;
        refreshAt = Date.now();
        if (!prior || prior.id !== next.id)
            subscribe(next.id).catch(() => { subStatus = '即時連線失敗・定時補同步'; refreshAt = 0; });
        ensureWatch();
        if (next.status === 'waiting') {
            const me = next.members?.find(m => m.self);
            if (me?.deck)
                roomDeck = me.deck;
            if (next.mode === 'queue')
                lobbyNotice = '';
            if (changed)
                readRank(next.id, true, true);
        }
        if (!changed && (online() || (next.status === 'waiting' && modalType === 'hub')))
            return;
        if (matchIntroTimer !== null && !online())
            return;
        if (next.game && next.status !== 'waiting') {
            if (!online()) {
                if (!successShown && next.status === 'playing' && (prior?.status === 'waiting' || lobbyIntent !== 'menu')) {
                    successShown = true;
                    pendingQueue = false;
                    const currentSession = session;
                    openModal('onlineIntro', '<div class="fc-match-success"><img id="fcMatchSuccessArt" src="assets/match-success.gif" alt="配對成功"><h2>配對成功</h2><p>' + next.game.players.length + ' 位旅人已就緒，即將進入競珍對局</p></div>');
                    let done = false;
                    const advance = () => { if (done)
                        return; done = true; clearTimeout(matchIntroTimer); matchIntroTimer = null; if (opened && session === currentSession && room?.game) {
                        resetModal();
                        apply(room);
                    } };
                    matchIntroTimer = setTimeout(advance, 6500);
                    const art = $('fcMatchSuccessArt'), ready = () => { if (done || !opened || session !== currentSession)
                        return; clearTimeout(matchIntroTimer); matchIntroTimer = setTimeout(advance, 2300); };
                    if (!art || art.complete || typeof art.addEventListener !== 'function')
                        ready();
                    else {
                        art.addEventListener('load', ready, { once: true });
                        art.addEventListener('error', ready, { once: true });
                    }
                    return;
                }
                window.FCOnlineActive = true;
                readRank(next.id, true, false);
                window.FCTraining = null;
                window.FCTrial = null;
                epoch++;
                clearTimeout(aiTimer);
                clearTimeout(awTimer);
                clearTimeout(toastTimer);
                resetModal();
                g = next.game;
                choice = g.players[0].r;
                recorded = true;
                collectionSaved = true;
                paused = false;
                aiBusy = false;
                lastRound = 0;
                myTime = 100000;
                g.players[0].adultForm = profileAdult(choice);
                $('fcLesson')?.classList.add('hidden');
                $('awakening').classList.add('hidden');
                mountBattle();
                startPetTalk();
            }
            else {
                const last = g?.history?.length || 0, oldRound = g?.round, oldPhase = g?.phase, oldActions = g?.actions, oldAwake = g?.players.map(p => p.awake) || [];
                g = next.game;
                g.players[0].adultForm = profileAdult(g.players[0].r);
                if (g.history.length > last) {
                    const h = g.history.at(-1);
                    toast(h.win === -1 ? '本輪無人得標' : (h.win === 0 ? '你' : seat(h.win)) + '取得 ' + h.t, 2200);
                }
                if (oldRound !== g.round || oldPhase !== g.phase || ['buff', 'trim', 'roundend', 'effectChoice', 'onlineWait', 'result', 'card', 'bid', 'reason'].includes(modalType))
                    resetModal();
                render();
                if (g.actions !== oldActions && g.lastAction?.c)
                    window.FluffyAudio?.effect('play', 120);
                const awakened = g.players.findIndex((p, i) => p.awake && !oldAwake[i]);
                if (awakened >= 0 && g.phase === 'play' && !paused)
                    animateAwake(awakened);
            }
            myTime = Math.max(0, Date.parse(next.deadline || '') - Date.now()) || 0;
            refreshBattle();
        }
        else if (next.status === 'waiting') {
            if (lobbyIntent !== 'friends' || !$('fcFriendsBody'))
                lobby();
        }
    }
    async function open() {
        if (!db())
            return seasonModal('連線競珍', '<section class="fc-s1-join"><h2>歡迎來到雪林</h2><p>訪客暫時無法進行線上對戰，請先使用 Google 帳號登入。</p></section>');
        if (!profile.talent || profile.starterPending || ['name', 'basic', 'skill'].includes(profile.forestIntro))
            return seasonModal('連線競珍', '<section class="fc-s1-join"><h2>先與森林女神相遇吧</h2><p>請先完成森林女神教學，解鎖你的牌組及心契。</p></section>');
        if (opened && room) {
            if (room.game)
                apply(room);
            else
                lobby();
            return;
        }
        opened = true;
        session++;
        roomDeck = initialDeck();
        lobbyIntent = 'menu';
        successShown = false;
        window.FCOnlineActive = false;
        menu(true);
        const s = session;
        try {
            const x = await api('find');
            if (s === session && x.room && !room && !busy && !pendingQueue) {
                if (x.room.status === 'playing')
                    successShown = true;
                apply(x.room);
            }
        }
        catch (e) {
            if (s === session)
                toast(e.message, 3500);
        }
    }
    function menu(show = true) {
        if (!db())
            return hubModal('連線對戰', '<p>請使用 Google 帳號登入。</p>');
        if (!opened) {
            opened = true;
            session++;
            roomDeck = initialDeck();
        }
        setupLobby();
        readRank(room?.id || null, true, true);
    }
    function friend() {
        preloadMatchArt();
        lobbyIntent = 'invite';
        seasonModal('加入邀請房間', '<section class="fc-s1-join"><h2>一起在雪林相聚</h2><p>輸入房主分享的 8 位房間碼。</p><label>房間碼<input id="fcJoinCode" maxlength="8" autocomplete="off" autocapitalize="characters" placeholder="8 位房間碼"></label><button id="fcJoinRoom" class="primary">加入房間</button></section>');
        $('closeModal').textContent = '返回連線';
        $('fcJoinRoom').onclick = () => { const code = $('fcJoinCode').value.trim().toUpperCase(); if (!codeOk(code))
            return toast('請輸入8位英數房間碼'); lobbyIntent = 'match'; send('join', { ...params(), code }); };
        $('closeModal').onclick = setupLobby;
    }
    function initialDeck() { const owned = (profile.ownedDecks || Object.keys(M)).filter(r => M[r]); return owned.includes(profile.equipped) ? profile.equipped : owned[0] || 'slime'; }
    function preloadMatchArt() { if (!successArt && typeof Image === 'function') {
        successArt = new Image();
        successArt.src = 'assets/match-success.gif';
    } }
    function setupLobby() { preloadMatchArt(); lobbyIntent = 'match'; roomDeck = roomDeck || initialDeck(); lobby(); }
    async function queueParty() {
        if (busy || pendingQueue)
            return;
        const s = session;
        lobbyIntent = 'match';
        pendingQueue = true;
        lobbyNotice = '';
        lobby();
        try {
            if (!await prepareRank() || s !== session)
                return;
            const ok = await send('queue', params());
            if (s !== session)
                return;
            if (!ok) {
                lobbyNotice = lastSendError || '配對未成功，請稍候再試';
                try {
                    const x = await api('find', { roomId: null });
                    if (s === session && x.room)
                        apply(x.room);
                }
                catch (e) { }
            }
        }
        catch (e) {
            if (s === session)
                lobbyNotice = String(e?.message || '配對檢查失敗');
        }
        finally {
            if (s === session) {
                pendingQueue = false;
                if (opened && (!room || room.status === 'waiting'))
                    lobby();
            }
        }
    }
    function lobby() {
        if (room && room.status !== 'waiting')
            return;
        const q = room, local = !q, me = q?.members.find(m => m.self), queue = q?.mode === 'queue', searching = queue, preparing = pendingQueue && !queue;
        const members = q?.members || [{ seat: 1, name: profile.name, deck: roomDeck || initialDeck(), ready: false, self: true, host: true }], host = local || q.host;
        const othersReady = members.every(m => m.self || m.ready);
        if (queue)
            lobbyIntent = 'match';
        const owned = (profile.ownedDecks || Object.keys(M)).filter(r => M[r]), r = roomDeck || initialDeck(), currentRate = rankRate(ownRank());
        const ranks = rankInfo?.room_id === q?.id ? rankInfo?.members || [] : [];
        const slots = [1, 2, 3].map(i => {
            const m = members.find(m => m.seat === i);
            const pts = m?.self ? ownRank() : ranks.find(x => x.seat === i)?.points;
            return m ? '<div class="fc-match-slot' + (m.self ? ' self' : '') + '"><div class="fc-slot-portrait"><img src="' + petArt(m.deck) + '" alt="' + esc(M[m.deck].name) + '"></div><div class="fc-slot-info"><span class="fc-slot-role">' + (m.host ? '房主' : m.self ? '你' : '隊員') + '</span><strong>' + escName(m.name) + (m.self ? '（你）' : '') + '</strong><small>' + esc(M[m.deck].name) + '</small><span class="fc-slot-rank">' + (pts == null ? '讀取段位…' : rankLabel(pts)) + '</span><span class="fc-slot-tag' + (m.ready || searching ? ' ready' : '') + '">' + (searching ? '配對中' : m.host ? '等待開始' : m.ready ? '已準備' : '未準備') + '</span></div></div>' : '<div class="fc-match-slot empty"><div class="fc-slot-empty-icon">＋</div><div class="fc-slot-info"><strong>空位</strong><small>' + (searching ? '尋找旅人中…' : '等待好友或配對') + '</small></div></div>';
        }).join('');
        const decks = Object.keys(M).map(k => '<button data-fc-deck="' + k + '" class="fc-deck-choice' + (k === r ? ' selected' : '') + '" ' + (!owned.includes(k) || searching || preparing ? 'disabled' : '') + '><img src="' + petArt(k) + '" alt=""><span>' + esc(M[k].nick) + '</span><small>' + (!owned.includes(k) ? '未解鎖' : k === r ? '已選擇' : esc(M[k].style)) + '</small></button>').join('');
        let right = searching ? '<div class="fc-match-search"><img src="assets/forest-loading.gif" alt="森林載入中"><strong>' + (members.length === 3 ? '三位旅人已就緒' : '正在尋找旅人') + '</strong><p id="fcQueueStatus" aria-live="polite">目前 ' + members.length + ' / 3 人</p><button id="fcQueuePractice" hidden>轉入人機練習</button></div>' : '<div class="fc-deck-head"><h3>魔獸選擇</h3><small>本局選擇不影響大廳裝備</small></div><div class="fc-deck-grid">' + decks + '</div><p class="fc-deck-current">' + esc(M[r].name) + ' · ' + esc(M[r].style) + '</p>';
        if (!searching && !preparing && q)
            right += '<div class="fc-room-invite"><span>邀請碼 <b>' + esc(q.code) + '</b></span><button id="fcCopyRoom">複製</button></div>' + ((host && members.length < 3) ? '<button id="fcLobbyFriends">邀請線上好友</button>' : '');
        if (!searching && !preparing && !q)
            right += '<div class="fc-match-invites"><button id="fcInviteParty">建立邀請房</button><button id="fcJoinParty">加入房間</button></div>';
        const label = preparing ? '正在確認配對資格…' : searching ? '取消配對' : host ? '開始配對' : me?.ready ? '取消準備' : '準備完成';
        const disabled = pendingQueue || (!searching && host && !othersReady);
        const tip = preparing ? '正在確認排位、絨幣與雲端存檔，請稍候' : searching ? '兩位以上真人可開始排位' : host && !othersReady ? '等待其餘隊員準備' : host ? '優先配對三人，亦可雙人排位' : me?.ready ? '等待房主開始' : '確認牌組後按準備';
        if (lobbyNotice)
            right += '<div class="fc-match-error" role="alert"><strong>配對提示</strong><p>' + esc(lobbyNotice) + '</p></div>';
        right += '<div class="fc-match-action"><small>' + tip + '</small><button class="primary fc-match-start" id="fcLobbyAction" ' + (disabled ? 'disabled' : '') + '>' + label + '</button></div>';
        const body = '<div class="fc-match-summary"><div><small>目前段位</small><strong>' + rankLabel(ownRank()) + ' · ' + ownRank() + ' 點</strong></div><div><small>入場費／倍率</small><strong>' + currentRate + ' 絨幣／×' + currentRate + '</strong></div></div><details class="fc-s1-rules"><summary>排位計分方式</summary><p>三人：第一 ＋20、第二 ＋5、第三 −15 點。雙人：第一 ＋15、第二 −15 點；平手 0 點。</p></details><div class="fc-match-layout"><section class="fc-match-seats"><div class="fc-match-count"><h3>' + (q ? (queue ? '雪林配對' : '聖誕邀請房') : '旅人隊伍') + '</h3><strong>' + members.length + ' / 3</strong></div>' + slots + '<small class="fc-match-net">' + (q ? esc(subStatus) : '尚未開始配對') + ' · 段位最多相差兩階</small></section><section class="fc-match-side">' + right + '</section></div>';
        if (body === lastLobbyHTML && modalType === 'hub' && $('fcLobbyAction')) {
            paintQueue();
            return;
        }
        lastLobbyHTML = body;
        seasonModal('連線競珍', body);
        if ($('fcQueuePractice'))
            $('fcQueuePractice').onclick = async () => {
                if (busy || pendingQueue || room?.status !== 'waiting' || room.mode !== 'queue' || room.members.length !== 1 || !(Date.parse(room.practiceAt) <= Date.now()))
                    return;
                $('fcQueuePractice').disabled = true;
                const ok = await send('leave');
                if (ok && !room && !online()) {
                    releaseRoom();
                    resetModal();
                    showMatch();
                }
                else if (opened && room?.status === 'waiting') {
                    paintQueue();
                    refresh();
                }
            };
        paintQueue();
        document.querySelectorAll('[data-fc-deck]').forEach(b => b.onclick = async () => { const k = b.dataset.fcDeck; if (busy || pendingQueue || searching || !owned.includes(k))
            return; roomDeck = k; if (q) {
            const ok = await send('ready', { ...params(), ready: false });
            if (!ok && opened && room?.status === 'waiting') {
                roomDeck = room.members.find(m => m.self)?.deck || initialDeck();
                lobby();
            }
        }
        else
            lobby(); });
        if ($('fcCopyRoom'))
            $('fcCopyRoom').onclick = async () => { try {
                await navigator.clipboard.writeText(q.code);
                toast('已複製邀請碼');
            }
            catch {
                await window.FCDialog.prompt('複製邀請碼', q.code,{readonly:true});
            } };
        if ($('fcInviteParty'))
            $('fcInviteParty').onclick = () => send('create', params());
        if ($('fcJoinParty'))
            $('fcJoinParty').onclick = friend;
        if ($('fcLobbyFriends'))
            $('fcLobbyFriends').onclick = () => { lobbyIntent = 'friends'; window.FCOpenFriends?.(true); };
        $('fcLobbyAction').onclick = async () => {
            if (busy || pendingQueue)
                return;
            if (searching) {
                await send('leave');
                return;
            }
            if (host) {
                await queueParty();
                return;
            }
            if (!me?.ready) {
                lobbyNotice = '';
                if (!await prepareRank()) {
                    lobby();
                    return;
                }
            }
            await send('ready', { ...params(), ready: !me?.ready });
        };
        if (preparing) {
            $('closeModal').textContent = '正在確認配對資格…';
            $('closeModal').disabled = true;
            $('closeModal').onclick = () => { };
        }
        else if (searching) {
            $('closeModal').textContent = '取消配對';
            $('closeModal').onclick = () => { if (!pendingQueue)
                send('leave'); };
        }
        else if (q) {
            $('closeModal').textContent = '離開房間';
            $('closeModal').onclick = () => send('leave');
        }
        else {
            $('closeModal').textContent = '返回大廳';
            $('closeModal').onclick = () => closeModal();
        }
    }
    function socialEligible() { if (!db()) {
        toast('請先使用 Google 帳號登入');
        return false;
    } if (!profile.talent || profile.starterPending || ['name', 'basic', 'skill'].includes(profile.forestIntro)) {
        toast('請先完成森林女神教學');
        return false;
    } if (online()) {
        toast('請先結束目前的對戰');
        return false;
    } return true; }
    function socialLobbyStart() { if (!opened) {
        opened = true;
        session++;
        roomDeck = initialDeck();
        successShown = false;
        window.FCOnlineActive = false;
    } lobbyIntent = 'match'; preloadMatchArt(); }
    window.FCInviteSocialFriend = async (id) => {
        if (busy || pendingQueue || !socialEligible())
            return false;
        socialLobbyStart();
        if (!room && !await send('create', params()))
            return false;
        if (!room || room.status !== 'waiting' || room.mode !== 'friend' || !room.host || room.members.length >= 3) {
            toast('請在有空位的邀請房由房主發送邀請');
            return false;
        }
        try {
            await window.FCSocialSendInvite(id, room.id);
            toast('好友邀請已送出');
            if (modalType === 'hub')
                lobby();
            return true;
        }
        catch (e) {
            toast(e.message || '邀請失敗');
            return false;
        }
    };
    window.FCJoinSocialInvite = async (inv) => {
        if (busy || pendingQueue || !socialEligible() || !codeOk(inv.code))
            return false;
        if (room && room.id !== inv.room) {
            toast('你已在房間，請先離開後再加入好友');
            return false;
        }
        socialLobbyStart();
        if (room?.id === inv.room) {
            lobby();
            return true;
        }
        const ok = await send('join', { ...params(), code: inv.code });
        return !!(ok && room?.id === inv.room);
    };
    window.FCBackToMatchLobby = () => { if (opened && room?.status === 'waiting') {
        lobbyIntent = 'match';
        lobby();
        return true;
    } return false; };
    function refreshBattle() {
        if (!g || !online())
            return;
        paintDeadline();
        if (g.phase === 'choice') {
            effectChoiceUI();
            return;
        }
        if (g.phase === 'waiting-choice') {
            showTurn();
            return;
        }
        if (g.phase === 'buff') {
            buffUI();
            return;
        }
        if (g.phase === 'trim') {
            onlineTrim();
            return;
        }
        if (g.phase === 'done') {
            finish();
            return;
        }
        showTurn();
    }
    function onlineTrim() {
        const p = g.players[0], n = Math.max(0, p.hand.length - 8);
        if (!n) {
            openModal('onlineWait', '<h2>等待其他玩家整理手牌</h2><p>全部完成後自動開始下一輪。</p>');
            return;
        }
        trimIds.clear();
        openModal('trim', '<h2>整理手牌・捨棄 ' + n + ' 張</h2><p>保留最多8張，不觸發捨牌被動。</p><div class="trimgrid">' + p.hand.map(c => '<button class="effect-choice" data-otrim="' + c.id + '">' + choiceCard(c) + '</button>').join('') + '</div><button id="fcTrimOnline" class="primary" disabled>確認捨棄</button><button id="fcAutoTrimOnline">自動整理</button>');
        document.querySelectorAll('[data-otrim]').forEach(b => b.onclick = () => { const id = +b.dataset.otrim; if (trimIds.has(id))
            trimIds.delete(id);
        else if (trimIds.size < n)
            trimIds.add(id); b.classList.toggle('selected', trimIds.has(id)); $('fcTrimOnline').disabled = trimIds.size !== n; $('fcTrimOnline').textContent = '確認捨棄（' + trimIds.size + '/' + n + '）'; });
        $('fcTrimOnline').onclick = () => send('trim', { ids: [...trimIds] });
        $('fcAutoTrimOnline').onclick = () => send('trim', { auto: true });
    }
    $('hubOnline').onclick = showSeasonCover;
    $('hubOnline').querySelector('small').textContent = '排位配對・可邀請好友';
    const priorGameMenu = gameMenu;
    gameMenu = function () { priorGameMenu(); if ($('pvpMode')) {
        $('pvpMode').disabled = !db();
        $('pvpMode').querySelector('small').textContent = db() ? '排位配對・可邀請好友' : '訪客不可連線';
        $('pvpMode').onclick = showSeasonCover;
    } };
    seat = function (i) { if (online() && g?.players[i])
        return i === 0 ? '你' : escName(g.players[i].onlineName); return oldSeat(i); };
    isTurn = function () { return oldTurn() && (!online() || !busy); };
    act = function (i, a) { if (!online())
        return oldAct(i, a); if (i !== 0 || !isTurn())
        return false; send('act', { action: a }); return true; };
    resolveEffect = function (id) { if (!online())
        return oldResolve(id); if (!busy && g?.phase === 'choice')
        send('choice', { id }); };
    schedule = function () { if (!online())
        return oldSchedule(); if (g)
        showTurn(); };
    settleUI = function () { if (!online())
        return oldSettle(); refreshBattle(); };
    buffUI = function () {
        if (!online())
            return oldBuff();
        if (g?.phase !== 'buff')
            return;
        const p = g.players[0];
        if (p.buffChoices[g.round] !== undefined) {
            openModal('onlineWait', '<h2>等待其他旅人選擇增益</h2><p>所有人完成後繼續。</p>');
            return;
        }
        openModal('buff', '<h2>第' + g.round + '輪・選擇增益</h2><p>每位旅人自行選擇，逾時由伺服器代選。</p><div class="buffgrid">' + E.buffOptions(p, g.round).map((b, j) => '<button class="buffchoice" data-obuff="' + j + '"><strong>' + esc(b.name) + '</strong><p>' + esc(b.desc) + '</p></button>').join('') + '</div>');
        document.querySelectorAll('[data-obuff]').forEach(b => b.onclick = () => send('buff', { index: +b.dataset.obuff }));
    };
    function paintDeadline() {
        if (!online() || !g || !room)
            return;
        const secs = Math.max(0, Math.ceil((Date.parse(room.deadline || '') - Date.now()) / 1000)) || 0;
        const phases = { choice: '效果選擇', 'waiting-choice': '對手選擇效果', buff: '回合增益', trim: '整理手牌', play: '行動' };
        const time = $('fcOnlineClock');
        if (time) {
            time.classList.toggle('hidden', g.phase === 'done');
            time.textContent = (phases[g.phase] || '結算') + ' · ' + secs + '秒';
            time.classList.toggle('urgent', secs <= 10);
        }
        const dialog = $('dialog');
        if (dialog && !$('modal').classList.contains('hidden') && ['choice', 'waiting-choice', 'buff', 'trim', 'play'].includes(g.phase) && modalType !== 'result') {
            let clock = $('fcOnlineModalClock');
            if (!clock) {
                clock = document.createElement('div');
                clock.id = 'fcOnlineModalClock';
                clock.className = 'fc-online-modal-clock';
                dialog.prepend(clock);
            }
            clock.textContent = (phases[g.phase] || '行動') + '剩餘 ' + secs + ' 秒';
            clock.classList.toggle('urgent', secs <= 10);
        }
    }
    const oldOpenOnlineModal = openModal;
    openModal = function (t, h) { oldOpenOnlineModal(t, h); if (online())
        paintDeadline(); };
    showTurn = function () { oldShow(); if (online() && g) {
        $('round').textContent = (g.players.length === 2 ? '雙人排位' : '三人排位') + '・第 ' + g.round + ' 輪';
        if (g.phase === 'waiting-choice')
            $('turn').textContent = seat(g.turn) + '選擇卡牌效果中';
        else if (busy && g.phase === 'play')
            $('turn').textContent = '同步伺服器中…';
        paintDeadline();
    } };
    finish = function () {
        if (!online())
            return oldFinish();
        if (!g)
            return;
        stopPetTalk();
        const matchId = room?.id;
        if (!matchId)
            return;
        if (modalType === 'result' && $('fcRankReceipt'))
            return;
        stopWatch();
        recorded = true;
        openModal('result', '<h2 class="center">' + (g.result === 0 ? '競珍成功！' : g.result === -1 && g.winners?.includes(0) ? '並列第一' : g.result === -1 ? '對手並列第一' : seat(g.result) + '獲勝') + '</h2><div class="resultpoints">' + g.players.map((p, i) => '<div>' + seat(i) + '・' + M[p.r].nick + '<br><b>' + p.score + '</b></div>').join('') + '</div><p>完成 ' + g.round + ' 輪。</p><div id="fcRankReceipt" class="fc-rank-receipt"><p>正在讀取伺服器結算…</p></div><div id="fcPostFriends"></div><button id="fcOnlineFinish">返回大廳</button>');
        $('fcOnlineFinish').onclick = () => home();
        window.FCPostFriends?.(matchId);
        async function load() {
            const info = await readRank(matchId, true, false), el = $('fcRankReceipt');
            if (!el || room?.id !== matchId || modalType !== 'result')
                return;
            const rec = info?.receipt;
            if (!info) {
                el.innerHTML = '<p>結算暫未同步，進度會在下次登入補回。</p><button id="fcRankRetry">重新同步</button>';
                $('fcRankRetry').onclick = load;
                return;
            }
            if (!rec || !rec.settled_at) {
                el.innerHTML = '<p>此局尚無排位結算紀錄，請稍候或重新同步。</p><button id="fcRankRetry">重新同步</button>';
                $('fcRankRetry').onclick = load;
                return;
            }
            el.innerHTML = '<div class="fc-result-rank"><span>' + rankLabel(rec.points_before) + ' ' + rec.points_before + ' 點</span><strong>' + sign(rec.points_delta) + ' 點</strong><span>' + rankLabel(rec.points_after) + ' ' + rec.points_after + ' 點</span></div><div class="fc-receipt-line"><span>名次</span><b>第 ' + rec.placement + ' 名' + (rec.tied > 1 ? '（並列）' : '') + '</b></div><div class="fc-receipt-line"><span>' + rec.score + ' 積分 × ' + rec.rate + '</span><b>＋' + (rec.score * rec.rate) + '</b></div><div class="fc-receipt-line"><span>名次獎勵</span><b>＋' + rec.bonus + '</b></div><div class="fc-receipt-line"><span>入場費</span><b>−' + rec.fee + '</b></div><div class="fc-receipt-line total"><span>絨幣淨收益</span><b>' + sign(rec.gross - rec.fee) + '</b></div>';
        }
        load();
    };
    home = function () { if (online()) {
        releaseRoom();
        g = null;
        resetModal();
        return oldHome();
    } if (opened)
        releaseRoom(); return oldHome(); };
    const oldMenu = $('menu').onclick;
    $('menu').onclick = () => { if (!online())
        return oldMenu(); if (g?.phase === 'choice')
        return; openModal('menu', '<h2>連線對局</h2><button id="fcOnlineKeep" class="primary">繼續對戰</button><p>排位對戰即時進行，不能暫停或暫存。關閉畫面或斷線時倒數仍會繼續；請回到對局完成比賽。</p><button id="fcOnlineRules">玩法說明</button>'); $('fcOnlineKeep').onclick = () => { resetModal(); refreshBattle(); }; $('fcOnlineRules').onclick = () => window.FCQuickRules?.(); };
    const oldClose = closeModal;
    closeModal = function () { oldClose(); if (opened && !online() && modalType === '') {
        releaseRoom();
    } };
    const oldLogin = showLogin;
    showLogin = function () { if (opened)
        releaseRoom(); rankRequest++; rankInfo = null; rankOwner = null; return oldLogin(); };
    window.addEventListener('online', () => { if (opened && room)
        refresh(); });
    document.addEventListener('visibilitychange', () => { if (!document.hidden && opened && room)
        refresh(); });
})();
