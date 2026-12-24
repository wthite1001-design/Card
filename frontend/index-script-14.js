(function () {
    const database = () => window.FCServerDB?.(), authDb = () => window.FCOnlineDB?.();
    const tier = p => p >= 1200 ? 6 : p >= 800 ? 5 : p >= 500 ? 4 : p >= 300 ? 3 : p >= 150 ? 2 : p >= 50 ? 1 : 0;
    const rank = p => ['初芽', '青銅', '銀枝', '金葉', '紫晶', '月耀鑽石', '星輝宗師'][tier(p)];
    const safe = (n) => Math.max(0, Math.trunc(Number(n) || 0));
    const num = (n) => safe(n).toLocaleString('zh-TW');
    const displayName = (n) => esc(String(n || '森林旅人').slice(0, 16));
    const deck = (k) => Object.prototype.hasOwnProperty.call(M, k) ? k : 'slime';
    let pulseAt = 0, pulseBusy = false, pulseOwner = null, lastBoard = 0, boardBusy = false;
    function count(value, label = '') {
        const el = $('fcServerOnline'), n = $('fcServerNumber');
        if (!el || !n)
            return;
        const good = typeof value === 'number' && Number.isFinite(value) && value >= 0;
        n.textContent = good ? num(value) + ' 人' : label || '連線中…';
        el.classList.toggle('connected', good);
        el.title = good ? '最近90秒有活動的 Google 帳號（每30秒更新）' : '目前無法取得全服在線資料';
        const modalCount = $('fcBoardOnline');
        if (modalCount)
            modalCount.textContent = good ? num(value) + ' 人' : label || '連線中…';
    }
    async function pulse(force = false) {
        const client = database(), owner = activeAccount;
        if (!owner || document.hidden)
            return;
        if (!client) {
            count(null, '連線中…');
            return;
        }
        if (owner !== pulseOwner) {
            pulseOwner = owner;
            pulseAt = 0;
        }
        if (pulseBusy || !force && Date.now() - pulseAt < 25000)
            return;
        pulseBusy = true;
        pulseAt = Date.now();
        try {
            const { data, error } = await client.rpc(authDb() ? 'fluffy_server_pulse' : 'fluffy_server_online_count');
            if (error)
                throw error;
            if (owner !== activeAccount || client !== database())
                return;
            const n = Number(data);
            if (data == null || !Number.isSafeInteger(n) || n < 0)
                throw Error('invalid online count');
            count(n);
        }
        catch (e) {
            if (owner === activeAccount)
                count(null, '暫無資料');
        }
        finally {
            pulseBusy = false;
            if (owner !== activeAccount && activeAccount)
                queueMicrotask(() => pulse(true));
        }
    }
    window.FCRefreshServer = () => pulse(true);
    const previousRefresh = refreshHub;
    refreshHub = function () { previousRefresh(); if (activeAccount && !document.hidden)
        void pulse(); };
    const previousLogin = showLogin;
    showLogin = function () { const r = previousLogin(); pulseOwner = null; pulseAt = 0; count(null, '連線中…'); return r; };
    function row(e, featured = false) {
        const k = deck(e.deck), place = safe(e.position), points = safe(e.points);
        const shortId = /^\d{6}$/.test(String(e.traveler_id || '')) ? ' · ID ' + esc(e.traveler_id) : '';
        const cls = (e.mine ? ' me' : '') + (place <= 3 && place > 0 ? ' place-' + place : '');
        if (featured)
            return '<article class="fc-board-podium' + cls + '"><span class="fc-board-place">第 ' + place + ' 名</span><img src="' + esc(petArt(k)) + '" alt=""><strong>' + displayName(e.name) + (e.mine ? '（你）' : '') + '</strong><small>' + rank(points) + shortId + '</small><b>' + num(points) + ' <small>點</small></b><small>' + num(e.wins) + ' 勝 / ' + num(e.matches) + ' 場</small></article>';
        return '<div class="fc-board-row' + cls + '"><b class="fc-board-position">' + place + '</b><img src="' + esc(petArt(k)) + '" alt=""><div class="fc-board-player"><strong>' + displayName(e.name) + (e.mine ? '（你）' : '') + '</strong><small>' + rank(points) + shortId + ' · ' + num(e.wins) + ' 勝 / ' + num(e.matches) + ' 場</small></div><b class="fc-board-points">' + num(points) + ' 點</b></div>';
    }
    async function loadBoard() {
        const box = $('fcLeaderboardBody'), btn = $('fcBoardRefresh'), client = database(), owner = activeAccount;
        if (!box || boardBusy && btn?.disabled)
            return;
        if (!client) {
            box.innerHTML = '<p class="fc-board-empty">無法連接排行榜，請稍後重新整理。</p>';
            return;
        }
        boardBusy = true;
        lastBoard = Date.now();
        if (btn)
            btn.disabled = true;
        try {
            const { data, error } = await client.rpc('fc_explore_leaderboard');
            if (error || !data || !Array.isArray(data.entries))
                throw error || Error('invalid leaderboard');
            if (box !== $('fcLeaderboardBody') || owner !== activeAccount || client !== database())
                return;
            const rows = data.entries.slice(0, 30), self = data.self;
            const mine = authDb() ? (self?.position != null ? '<div class="fc-board-self"><span>我的全服排名 <b>第 ' + num(self.position) + ' 名</b></span><strong>' + rank(safe(self.points)) + ' · ' + num(self.points) + ' 點</strong></div>' : '<div class="fc-board-self">完成首場排位後即可上榜</div>') : '<div class="fc-board-self">訪客可查看排行榜，Google 登入後才能參加排位。</div>';
            box.innerHTML = mine + '<div class="fc-board-caption">全服 ' + num(data.total) + ' 位排位旅人・前 30 名</div>' +
                (rows.length ? '<div class="fc-board-top">' + rows.slice(0, 3).map(e => row(e, true)).join('') + '</div>' +
                    (rows.length > 3 ? '<div class="fc-board-list">' + rows.slice(3).map(e => row(e)).join('') + '</div>' : '') : '<div class="fc-board-empty">目前還沒有完成排位的旅人。</div>');
            if (pulseAt <= lastBoard && !pulseBusy && data.online != null)
                count(Number(data.online));
        }
        catch (e) {
            if (box === $('fcLeaderboardBody') && owner === activeAccount)
                box.innerHTML = '<p class="fc-board-empty">排行榜暫時無法讀取，請確認祕境排行重置 SQL 已執行，再按重新整理。</p>';
        }
        finally {
            boardBusy = false;
            if (btn === $('fcBoardRefresh'))
                btn.disabled = false;
        }
    }
    function openBoard() {
        hubModal('全服探索排行榜', '<div class="fc-board-header"><span><i></i> 即時在線 <b id="fcBoardOnline">讀取中…</b></span><button id="fcBoardRefresh">重新整理</button></div><div id="fcLeaderboardBody"><p class="fc-board-empty">正在讀取全服排行榜…</p></div>');
        $('fcBoardRefresh').onclick = loadBoard;
        loadBoard();
    }
    $('fcLeaderboardBtn').onclick = openBoard;
    const tick = () => { if (document.hidden || !activeAccount)
        return; void pulse(); if ($('fcLeaderboardBody') && modalType === 'hub' && Date.now() - lastBoard >= 60000)
        void loadBoard(); };
    setInterval(tick, 30000);
    window.addEventListener('online', () => { if (activeAccount)
        void pulse(true); });
    window.addEventListener('offline', () => count(null, '未連線'));
    document.addEventListener('visibilitychange', () => { if (!document.hidden && activeAccount)
        void pulse(true); });
    if (activeAccount)
        void pulse(true);
})();
