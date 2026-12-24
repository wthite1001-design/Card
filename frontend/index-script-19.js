(function () {
    const appState = window.FCInstallState || { event: null, installed: false };
    const el = id => document.getElementById(id);
    const root = document.documentElement;
    const isFull = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
    const media = q => !!window.matchMedia?.(q).matches;
    const inApp = () => navigator.standalone === true || media('(display-mode: standalone)') || (media('(display-mode: fullscreen)') && !isFull());
    const installed = () => appState.installed || inApp();
    const supported = () => !!(root.requestFullscreen || root.webkitRequestFullscreen);
    let autoArmed = false, installing = false, requesting = false;
    const prefKey = 'fluffy-fullscreen-auto-v1';
    const pref = () => { try {
        return localStorage.getItem(prefKey) !== 'off';
    }
    catch {
        return true;
    } };
    const savePref = v => { try {
        localStorage.setItem(prefKey, v ? 'on' : 'off');
    }
    catch { } };
    const sync = () => {
        const appMode = inApp();
        for (const b of document.querySelectorAll('[data-fc-install]')) {
            b.hidden = installed();
            b.disabled = installing;
        }
        for (const b of document.querySelectorAll('[data-fc-fullscreen]')) {
            b.hidden = !supported();
            b.textContent = isFull() ? '離開全螢幕' : '進入全螢幕';
        }
        const n = el('fcFullscreenNudge');
        if (n)
            n.hidden = !autoArmed || appMode || isFull() || !supported() || document.body.dataset.fcAuth !== 'true';
    };
    function tell(msg) { const n = el('fcAppStatus'); if (n) {
        n.textContent = msg;
        n.hidden = !msg;
    } }
    async function enterFull(manual = false) {
        if (requesting || installing || isFull() || !supported())
            return false;
        requesting = true;
        autoArmed = false;
        try {
            const result = root.requestFullscreen ? root.requestFullscreen() : root.webkitRequestFullscreen();
            if (result && typeof result.then === 'function')
                await result;
            if(media('(pointer:coarse)')){try{await screen.orientation?.lock?.('landscape')}catch{}}
            tell('');
            return true;
        }
        catch (e) {
            if (!manual) {
                autoArmed = true;
            }
            else
                tell('此瀏覽器無法切換全螢幕，可安裝遊戲後從主畫面開啟。');
            return false;
        }
        finally {
            requesting = false;
            sync();
        }
    }
    async function exitFull() {
        if (!isFull())
            return true;
        try {
            const r = document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen?.();
            if (r && typeof r.then === 'function')
                await r;
            if (isFull())
                await new Promise(resolve => {
                    let t;
                    const done = () => { clearTimeout(t); document.removeEventListener('fullscreenchange', done); document.removeEventListener('webkitfullscreenchange', done); resolve(); };
                    document.addEventListener('fullscreenchange', done, { once: true });
                    document.addEventListener('webkitfullscreenchange', done, { once: true });
                    t = setTimeout(done, 800);
                });
            return !isFull();
        }
        catch {
            return false;
        }
    }
    function closePanel() { el('fcInstallPanel').hidden = true; installing = false; sync(); }
    function openPanel(message) {
        const p = el('fcInstallPanel'), go = el('fcInstallContinue');
        el('fcInstallMessage').textContent = message;
        go.hidden = !appState.event;
        p.hidden = false;
        sync();
    }
    function instructions() {
        const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
        return ios ? '在 Safari 點「分享」→「加入主畫面」，之後從主畫面開啟絨語祕境。'
            : '在 Chrome 右上角 ⋮ 選「安裝應用程式」或「加入主畫面」，之後從主畫面開啟絨語祕境。若目前在其他 App 內建瀏覽器，請先用 Chrome 開啟此網站。';
    }
    function promptNow() {
        if (installing)
            return;
        if (installed()) {
            closePanel();
            return;
        }
        if (isFull()) {
            void beginInstall();
            return;
        }
        const pending = appState.event;
        if (!pending) {
            openPanel('瀏覽器尚未提供應用程式安裝視窗。' + instructions() + ' 若顯示無法安裝，請更新 Chrome、確認網路及手機可用空間，稍後重試。');
            return;
        }
        appState.event = null;
        installing = true;
        try {
            const answer = pending.prompt();
            Promise.resolve(answer).then(async (result) => {
                if (!result?.outcome && pending.userChoice)
                    result = await pending.userChoice;
                if (result?.outcome === 'accepted') {
                    closePanel();
                    tell('已接受安裝，請從手機主畫面開啟絨語祕境。');
                }
                else {
                    installing = false;
                    openPanel('已取消安裝。你可以稍後從選單再試。 ' + instructions());
                }
            }).catch(() => { installing = false; openPanel(instructions()); });
        }
        catch {
            installing = false;
            openPanel(instructions());
        }
        sync();
    }
    async function beginInstall() {
        if (installing || installed())
            return;
        autoArmed = false;
        tell('');
        if (isFull()) {
            installing = true;
            sync();
            const exited = await exitFull();
            installing = false;
            if (exited)
                openPanel(appState.event ? '已離開全螢幕，請按「立即安裝」開啟系統安裝視窗。' : instructions());
            else
                openPanel('請先使用手機返回鍵離開全螢幕，再按「立即安裝」或使用 Chrome 選單。');
            return;
        }
        promptNow();
    }
    window.FCFullscreenAfterLogin = () => {
        if (inApp() || !pref() || !supported() || media('(pointer:coarse)'))
            return sync();
        autoArmed = true;
        if (navigator.userActivation?.isActive)
            void enterFull(false);
        sync();
    };
    document.addEventListener('click', e => {
        if (!autoArmed || document.body.dataset.fcAuth !== 'true' || installing || e.defaultPrevented)
            return;
        if (!el('fcInstallPanel').hidden)
            return;
        if (e.target.closest?.('#hubGame,#hubOnline,#hubPets,#hubTalent,#start')) {
            autoArmed = false;
            void enterFull(false);
        }
    }, true);
    document.addEventListener('click', e => {
        const b = e.target.closest?.('[data-fc-install],[data-fc-fullscreen]');
        if (!b)
            return;
        e.preventDefault();
        if (b.hasAttribute('data-fc-install')) {
            void beginInstall();
            return;
        }
        if (isFull()) {
            autoArmed = false;
            savePref(false);
            void exitFull().then(ok => { if (!ok)
                tell('請使用返回鍵離開全螢幕。'); sync(); });
        }
        else {
            savePref(true);
            autoArmed = false;
            void enterFull(true);
        }
    });
    el('fcInstallContinue').addEventListener('click', promptNow);
    el('fcInstallClose').addEventListener('click', closePanel);
    for (const evt of ['fullscreenchange', 'webkitfullscreenchange'])
        document.addEventListener(evt, sync);
    window.addEventListener('beforeinstallprompt', sync);
    window.addEventListener('appinstalled', () => { closePanel(); tell('安裝完成，請從手機主畫面開啟絨語祕境。'); });
    window.addEventListener('pageshow', sync);
    new MutationObserver(records => { if (records.some(r => [...r.addedNodes].some(n => n.nodeType === 1 && (n.matches?.('[data-fc-fullscreen],[data-fc-install]') || n.querySelector?.('[data-fc-fullscreen],[data-fc-install]')))))
        sync(); }).observe(document.body, { childList: true, subtree: true });
    sync();
    if (document.body.dataset.fcAuth === 'true')
        window.FCFullscreenAfterLogin();
    if ('serviceWorker' in navigator && location.protocol === 'https:') {
        navigator.serviceWorker.register('./sw.js', { scope: './', updateViaCache: 'none' }).then(reg => {
            window.FCInstallDiagnostics = { serviceWorker: 'registered', scope: reg.scope };
            return reg.update();
        }).catch(err => { window.FCInstallDiagnostics = { serviceWorker: 'failed', message: String(err) }; });
    }
})();
