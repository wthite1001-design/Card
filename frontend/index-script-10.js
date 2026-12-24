(function () {
    const prefix = 'fluffy-match-v1:';
    const type = () => window.FCTrial ? 'trial' : window.FCTraining ? 'training' : 'normal';
    const key = (slot) => prefix + activeAccount + ':' + slot;
    function read(slot) { if (!activeAccount)
        return null; try {
        let x = JSON.parse(localStorage.getItem(key(slot)) || 'null');
        return x?.version === 1 && x.owner === activeAccount && x.game?.state?.players?.length >= 2 ? x : null;
    }
    catch {
        return null;
    } }
    function remove(slot) { if (activeAccount)
        try {
            localStorage.removeItem(key(slot));
            window.FCCloudDirty?.();
        }
        catch { } }
    function save() {
        if (!g || !activeAccount || window.FCTrial || window.FCOnlineActive)
            return true;
        let slot = type();
        if (slot === 'training' && recorded || slot === 'normal' && g.phase === 'done' && recorded && collectionSaved) {
            remove(slot);
            return true;
        }
        try {
            localStorage.setItem(key(slot), JSON.stringify({ version: 1, owner: activeAccount, time: Date.now(), game: E.snapshot(g), training: window.FCTraining || null, remaining: myTime, difficulty: matchDifficulty, recorded: slot === 'normal' && !collectionSaved ? false : recorded, collectionSaved }));
            window.FCCloudDirty?.();
            return true;
        }
        catch {
            return false;
        }
    }
    window.FCSaveMatch = save;
    function resume(slot) {
        let x = read(slot);
        if (!x)
            return false;
        if (!x.training && !profile.ownedDecks?.includes(x.game.state.players[0].r)) {
            hubModal('未解鎖此牌組', '<p>此舊對局使用尚未持有的魔獸。你可以取得牌組後接續，或放棄舊局。</p><button id="fcLockedBack">返回大廳</button><button id="fcLockedDiscard">放棄舊局</button>');
            $('fcLockedBack').onclick = () => { closeModal(); showHub(); };
            $('fcLockedDiscard').onclick = async () => { if (await window.FCDialog.confirm('確定放棄舊局？不發放獎勵。')) {
                remove(slot);
                closeModal();
                showHub();
            } };
            return false;
        }
        let restored;
        try {
            restored = E.restore(x.game);
            if (!restored || !['play', 'choice', 'trim', 'buff', 'done'].includes(restored.phase))
                throw Error('invalid');
        }
        catch (e) {
            hubModal('無法接續對局', '<p>此存檔無法讀取，尚未刪除。可返回大廳或另開新局。</p>');
            return false;
        }
        closeModal();
        window.FCTraining = x.training;
        if (!x.training)
            $('fcLesson')?.classList.add('hidden');
        g = restored;
        choice = g.players[0].r;
        matchDifficulty = x.difficulty || 'normal';
        recorded = !!x.recorded;
        collectionSaved = !!x.collectionSaved;
        paused = false;
        aiBusy = false;
        myTime = Math.max(0, Math.min(100000, Number(x.remaining) || 0));
        lastRound = g.round;
        lastTick = performance.now();
        epoch++;
        clearTimeout(aiTimer);
        clearTimeout(awTimer);
        clearTimeout(toastTimer);
        $('awakening').classList.add('hidden');
        $('toast').classList.add('hidden');
        mountBattle();
        if (g.phase === 'choice') {
            committedAwake = !!x.game.pending?.base.players[0].awake;
            effectChoiceUI();
        }
        else if (g.phase === 'buff')
            buffUI();
        else if (g.phase === 'trim')
            settleUI();
        else if (g.phase === 'done')
            finish();
        else
            schedule();
        startPetTalk();
        return true;
    }
    window.FCResumeSaved = resume;
    window.FCReadMatch = read;
    window.FCDiscardMatch = remove;
    const nav = document.createElement('div');
    nav.id = 'fcResumeBox';
    nav.className = 'hidden';
    $('hubGame').before(nav);
    const update = () => { nav.classList.add('hidden'); nav.replaceChildren(); };
    const prevRefresh = refreshHub;
    refreshHub = function () { prevRefresh(); update(); };
    const oldShowMatch = showMatch;
    showMatch = function () { return oldShowMatch(); };
    $('hubGame').onclick = showMatch;
    const prevHome = home;
    home = function () {
        if (g && !save()) {
            toast('無法儲存對局，請確認瀏覽器儲存空間', 4000);
            return false;
        }
        prevHome();
        update();
        return true;
    };
    const prevRender = render;
    render = function () { prevRender(); save(); };
    const prevOpen = openModal;
    openModal = function (t, html) {
        prevOpen(t, html);
        if (g && !window.FCOnlineActive && !window.FCTrial && ['effectChoice', 'buff', 'trim', 'roundend'].includes(t) && modalType === t) {
            let b = document.createElement('button');
            b.className = 'fc-save-exit';
            b.textContent = '暫存並返回大廳';
            b.onclick = () => home();
            $('dialog').append(b);
            save();
        }
    };
    $('menu').onclick = () => { if (!g || paused || g.phase === 'choice')
        return; openModal('menu', '<h2>對局選單</h2><button id="resume" class="primary">繼續對局</button><button id="leave">暫存並返回大廳</button><button id="ruleHelp">競珍規則</button><button id="fcAbandon">放棄本局</button>'); $('resume').onclick = closeModal; $('leave').onclick = () => home(); $('ruleHelp').onclick = rules; $('fcAbandon').onclick = async () => { if (!await window.FCDialog.confirm('確定放棄？本局進度與獎勵都不保留。'))
        return; remove(type()); g = null; window.FCTrial = null; prevHome(); update(); }; };
    const prevReward = rewardMatch;
    rewardMatch = function () {
        if (!g || g.phase !== 'done' || recorded)
            return;
        if (profile.lastMatchReceipt?.id === g.matchId) {
            g.reward = profile.lastMatchReceipt.reward;
            recorded = true;
            collectionSaved = saveProfile();
            if (collectionSaved)
                remove('normal');
            return;
        }
        prevReward();
        if (recorded) {
            if (profile.lastMatchReceipt?.id !== g.matchId) {
                profile.lastMatchReceipt = { id: g.matchId, reward: g.reward };
                collectionSaved = saveProfile();
            }
            if (collectionSaved)
                remove('normal');
            else
                save();
        }
    };
    const prevSettle = settleUI;
    settleUI = function () { prevSettle(); save(); };
    const prevStart = start;
    start = function (...args) { if (!window.FCTraining && read('normal')) {
        showMatch();
        return;
    } const v = prevStart(...args); if (g) {
        if (!g.matchId)
            g.matchId = crypto.randomUUID?.() || Date.now() + '-' + Math.random();
        save();
    } return v; };
    window.addEventListener('pagehide', save);
    document.addEventListener('visibilitychange', () => { if (window.FCOnlineActive)
        return; if (document.hidden) {
        save();
        clearTimeout(aiTimer);
    }
    else if (g && !paused) {
        lastTick = performance.now();
        if (g.phase === 'play')
            schedule();
        else if (g.phase === 'trim' && !['trim', 'roundend', 'fcResult'].includes(modalType))
            settleUI();
        else if (g.phase === 'done' && modalType !== 'result')
            finish();
    } });
    setInterval(() => { if (g && !document.hidden)
        save(); }, 5000);
    update();
})();
