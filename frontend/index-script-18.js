(function () {
    const CURRENT = document.querySelector('meta[name="fc-version"]')?.content || '0.17.1', PERIOD = 120000, THROTTLE = 15000;
    let latest = null, checking = false, checkedAt = 0, dismissedVersion = '', refreshing = false;
    try {
        dismissedVersion = localStorage.getItem('fc-update-dismissed-version') || '';
    }
    catch { }
    const node = document.getElementById('fcUpdateBanner');
    const headline = document.getElementById('fcUpdateHeadline');
    const message = document.getElementById('fcUpdateMessage');
    const reload = document.getElementById('fcUpdateReload');
    const later = document.getElementById('fcUpdateLater');
    if (!node || !reload || !later)
        return;
    function parse(v) {
        if (typeof v !== 'string' || !/^\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(v))
            return null;
        return v.split('.').map(Number);
    }
    function newer(a, b) {
        const x = parse(a), y = parse(b);
        if (!x || !y)
            return false;
        for (let i = 0; i < 3; i++)
            if (x[i] !== y[i])
                return x[i] > y[i];
        return false;
    }
    function protectedNow() {
        return (typeof g !== 'undefined' && !!g) ||
            !!window.FCOnlineActive || !!window.FCUpdateRoomBusy?.() ||
            !!window.FCUpdateAuthBusy?.() ||
            (typeof modalType !== 'undefined' && !!modalType) ||
            !!document.querySelector('.fc-goddess-reveal') || !!document.querySelector('#exGame:not([hidden]),#exLobby:not([hidden]),#exGrow:not([hidden]),#gachaOverlay:not(.hidden)');
    }
    function render() {
        const show = !!latest && !document.hidden &&
            !protectedNow() && (!dismissedVersion || newer(latest.version, dismissedVersion));
        node.hidden = !show;
        reload.disabled = refreshing;
        if (!show)
            return;
        const title = 'V' + latest.version + ' 新版本已上線';
        if (headline.textContent !== title)
            headline.textContent = title;
        if (!refreshing && !message.textContent)
            message.textContent = latest.message || '請重新整理遊戲以取得最新內容。';
    }
    async function check() {
        if (document.hidden || checking || navigator.onLine === false ||
            (checkedAt && Date.now() - checkedAt < THROTTLE))
            return;
        checking = true;
        checkedAt = Date.now();
        const ctrl = new AbortController(), timeout = setTimeout(() => ctrl.abort(), 8000);
        try {
            const u = new URL('./version.json', location.href);
            u.searchParams.set('_fc', String(Date.now()));
            const res = await fetch(u.href, { cache: 'no-store', signal: ctrl.signal });
            if (!res.ok)
                return;
            const data = await res.json();
            if (!data || !parse(data.version))
                return;
            if (!newer(data.version, CURRENT)) {
                return;
            }
            if (!latest || newer(data.version, latest.version)) {
                latest = { version: data.version, message: typeof data.message === 'string' ?
                        data.message.slice(0, 160) : '' };
                message.textContent = latest.message || '請重新整理遊戲以取得最新內容。';
            }
            render();
        }
        catch {
        }
        finally {
            clearTimeout(timeout);
            checking = false;
        }
    }
    later.onclick = () => {
        if (latest) {
            dismissedVersion = latest.version;
            try {
                localStorage.setItem('fc-update-dismissed-version', dismissedVersion);
            }
            catch { }
        }
        node.hidden = true;
    };
    reload.onclick = async () => {
        if (!latest || refreshing || protectedNow())
            return;
        refreshing = true;
        reload.disabled = true;
        later.disabled = true;
        message.textContent = '正在確認存檔…';
        try {
            const owner = typeof activeAccount !== 'undefined' ? activeAccount : null;
            if (owner && typeof saveProfile === 'function' && !saveProfile())
                throw Error('本機存檔失敗，請勿重新整理。');
            if (owner && window.FCOnlineDB?.()) {
                if (!await window.FCCloudFlush?.())
                    throw Error('雲端尚未同步完成，請稍後再試。');
            }
            if (protectedNow() || (typeof activeAccount !== 'undefined' && owner !== activeAccount))
                throw Error('請先結束目前操作再重新整理。');
            const u = new URL(location.href);
            u.searchParams.set('fcv', latest.version);
            u.searchParams.set('_fcReload', String(Date.now()));
            location.replace(u.href);
            return;
        }
        catch (e) {
            message.textContent = e.message || '暫時無法更新，請稍後再試。';
            refreshing = false;
            reload.disabled = false;
            later.disabled = false;
            render();
        }
    };
    document.addEventListener('visibilitychange', () => { render(); if (!document.hidden)
        void check(); });
    window.addEventListener('focus', () => { render(); void check(); });
    window.addEventListener('online', () => void check());
    setInterval(() => { if (!document.hidden)
        void check(); }, PERIOD);
    setInterval(() => { if (latest)
        render(); }, 1000);
    void check();
})();
