window.FC_GODDESS = "assets/890b75928da028f2821f.webp";
(function () {
    const goddess = window.FC_GODDESS;
    const guide = (message, large = false) => '<div class="fc-goddess ' + (large ? 'large' : '') + '"><img src="' + goddess + '" alt="森林女神"><div><strong>森林女神</strong><p>' + esc(message) + '</p></div></div>';
    const sequence = { deer: [{ special: 'deerForm', hint: '切換至聖冠形態，每張牌額外出價＋1。' }, { special: 'vow', vow: 'glory', hint: '選擇森林誓約・榮耀，單筆至少8枚會觸發加價。' }, { card: 2, hint: '打出森林共鳴；先利用森林共鳴累積優勢，再用大額競標完成誓約。' }],
        slime: [{ special: 'copy', hint: '點魔獸技能，選擇黏液治癒。' }, { copy: true, hint: '打出剛才複製的黏液治癒，體驗複製牌的效果。' }],
        cat: [{ special: 'drop', hint: '點魔獸技能，捨棄一張非月華沐浴的手牌，抽一張並獲得1競標幣。' }, { card: 1, hint: '打出月華沐浴，體驗額外出價。' }],
        fox: [{ card: 5, hint: '女神先為你準備3層幻力。打出九尾怒焰，將幻力轉為出價。' }],
        rabbit: [{ special: 'switch', hint: '女神先為你準備3點電能。點「模式切換」，切換超頻模式。' }, { card: 0, hint: '打出電子脈衝，體驗超頻的額外出價。' }] };
    const basicCard = { slime: 4, cat: 1, fox: 0, rabbit: 0, deer: 4 };
    const hands = { deer: [0, 1, 2, 4, 6], slime: [3, 4, 2, 0, 1], cat: [2, 1, 0, 5, 9], fox: [0, 5, 2, 3, 1], rabbit: [0, 0, 1, 2, 4] };
    const bar = document.createElement('div');
    bar.id = 'fcLesson';
    bar.className = 'hidden';
    $('priority').after(bar);
    const current = () => window.FCTraining;
    const step = () => current()?.steps[current().index];
    function nameIntro() {
        openModal('goddess', guide('歡迎來到絨語森林。旅人，你希望我怎麼稱呼你？', true) + '<label>旅人名字<input id="goddessName" maxlength="16" value="' + esc(profile.name) + '" placeholder="輸入遊戲暱稱"></label><button id="goddessAccept" class="primary">與女神締結初遇</button>');
        $('goddessAccept').onclick = () => { let n = $('goddessName').value.trim(); if (!n) {
            $('goddessName').focus();
            return;
        } profile.name = n; profile.forestIntro = 'basic'; saveProfile(); closeModal(); let lines = ['這座森林的珍寶，承載著旅人留下的心願。', '每位旅人都有自己的競珍理由。你又是為了什麼而來呢？']; let k = 0; function dialogue() { openModal('goddess', guide(lines[k], true) + '<button id="fcStoryNext" class="primary">繼續 ▾</button>'); $('fcStoryNext').onclick = () => { if (++k < lines.length)
            return dialogue(); closeModal(); if (!profile.talent)
            openQuiz();
        else if (profile.starterPending)
            starterSelect();
        else
            launch('basic', profile.equipped, true); }; } dialogue(); };
    }
    window.FCNameIntro = nameIntro;
    window.FCResumeIntro = () => { if (profile.forestIntro === 'name')
        return nameIntro(); if (!profile.talent)
        return firstQuiz(); if (profile.starterPending)
        return starterSelect(); if (['basic', 'skill'].includes(profile.forestIntro))
        launch(profile.forestIntro, profile.equipped, true); };
    function area() {
        if (!activeAccount)
            return;
        hubModal('森林女神・實戰教學', guide('想再練習一次嗎？選擇一場，我會陪你競標。') + '<button id="fcBasic" class="hub-mode"><strong>新手教學</strong><small>競標幣、手牌、得標・實戰一輪</small></button><div class="fc-training-grid">' + Object.keys(sequence).map(r => '<button data-fc-role="' + r + '"><img src="' + petArt(r) + '" alt=""><strong>' + M[r].name + '</strong><small>' + M[r].style + '・特色技能說明</small></button>').join('') + '</div>');
        $('fcBasic').onclick = () => launch('basic', profile.equipped, false);
        document.querySelectorAll('[data-fc-role]').forEach(b => b.onclick = () => launch('skill', b.dataset.fcRole, false));
    }
    window.FCTutorialArea = area;
    const nav = document.createElement('button');
    nav.id = 'fcTutorialNav';
    nav.className = 'drawer-link';
    nav.textContent = '森林女神・實戰教學';
    $('drawerHome').after(nav);
    nav.onclick = area;
    async function launch(kind, r, onboarding) {
        if (kind === 'skill' && !sequence[r]) {
            hubModal('魔獸特色技能・可選', '<h2>' + esc(M[r].name) + '</h2><p>' + esc(E.EASY_TRAITS[r]) + '</p><p>普通對戰每次出價前可打一張牌（或跳過），技能可選擇使用。覺醒後每張普通牌出價＋1，心契第5輪自動發動。</p><button id="fcTeachBack" class="primary">返回教學</button>');
            $('fcTeachBack').onclick = area;
            return;
        }
        let saved = window.FCReadMatch?.('training');
        if (saved) {
            if (saved.training?.lessonVersion === 3 && saved.training?.kind === kind && saved.training?.r === r && (!onboarding || saved.training.onboarding))
                return window.FCResumeSaved('training');
            if (!await window.FCDialog.confirm('已有未完成的教學，是否放棄並開始這場教學？'))
                return;
            window.FCDiscardMatch('training');
        }
        if (!activeAccount || profile.starterPending || !profile.talent)
            return window.FCResumeIntro();
        if (g)
            home();
        let steps = kind === 'basic' ? [{ card: basicCard[r], hint: '先點亮起的手牌，再按使用。每次出價前可打一張牌。' }, { special: 'bid', mode: '出價', amount: 2, hint: '先投入2枚競標幣。' }] : sequence[r].map(x => ({ ...x }));
        window.FCTraining = { kind, r, onboarding, index: 0, steps: [...steps, ...(kind === 'skill' && r === 'deer' ? [{ special: 'bid', mode: '追價', amount: 8, hint: '一次投入8枚，觸發榮耀誓約並取得珍寶。' }] : [{ special: 'bid', mode: '追價', hint: '按金色的建議出價按鈕。出價最高就拿到珍寶；平時也能自訂投入金額！' }])], opponentOpened: false, lessonVersion: 3 };
        closeModal();
        start(12345, profile.talent);
    }
    window.FCLaunch = launch;
    window.FCPrepare = function (match) {
        let t = current();
        if (!t)
            return;
        match.dice = t.r === 'fox' && t.kind === 'skill' ? 8 : 4;
        match.t = E.T.find(x => x[0] === '獨角獸雕像');
        if (match.rulesVersion >= 9)
            match.t = [match.t[0], match.t[1], '得標獲得 ' + match.t[1] + ' 分', 'plain', match.t[4]];
        match.turn = match.first = match.priority = 0;
        let p = match.players[0], pool = [...p.hand, ...p.deck];
        p.hand = hands[t.r].map(i => pool.splice(pool.findIndex(c => c.i === i), 1)[0]);
        p.deck = pool;
        p.fund = 10;
        p.talentTree = [];
        p.deckUpgrades = [];
        if (t.kind === 'skill' && t.r === 'fox')
            p.stack = 3;
        if (t.kind === 'skill' && t.r === 'rabbit')
            p.energy = 3;
        match.events = [];
        match.events.push({ i: -1, s: '森林女神實戰教學・第1輪' });
    };
    function acceptable(a) {
        let s = step();
        if (!s)
            return false;
        if (a.special === 'reason')
            return !g.players[0].reasonUsed && (current().kind !== 'basic' || s.special === 'reason');
        if (s.special === 'bid')
            return a.special === 'bid' && (s.amount != null ? a.amount === s.amount : a.amount >= E.minBid(g, g.players[0]) && E.offer(g, g.players[0]) + a.amount + E.bidBonus(g, a.amount) + fcVowBonus(g.players[0], a.amount) >= Math.max(E.offer(g, g.players[1]) + 1, g.rulesVersion >= 9 ? 1 : g.t[1] * 2));
        if (s.special)
            return a.special === s.special && (s.special !== 'vow' || a.vow === s.vow) && (s.special !== 'copy' || g.players[0].hand.some(c => c.id === a.target && c.i === 3)) && (s.special !== 'drop' || g.players[0].hand.some(c => c.id === a.target && c.i !== 1));
        let c = g.players[0].hand.find(c => c.id === a.card);
        return c && (s.copy ? c.copy : c.i === s.card);
    }
    function hint() {
        let t = current();
        if (!t || !g)
            return;
        $('round').textContent = '教學 ' + (t.kind === 'basic' ? 1 : 2) + ' / 2 輪・' + Math.min(t.index + 1, t.steps.length) + '/' + t.steps.length;
        bar.classList.remove('hidden');
        const s = step();
        let msg = g.phase === 'choice' ? (g.pendingChoice.kind === 'copy' ? '選擇亮起的黏液治癒。' : '選擇一張要捨棄的牌。') : g.phase !== 'play' ? '本輪結算完成。' : g.turn !== 0 ? '先看看對手如何投入競標幣。' : s?.hint || '等待對手決定是否追價。';
        if (g.phase === 'play' && g.lastAction?.i === 0 && g.lastAction.reasonOutcome) {
            msg = g.lastAction.reasonOutcome.summary + '。' + msg;
        }
        if (bar.dataset.msg !== msg) {
            bar.dataset.msg = msg;
            bar.innerHTML = guide(msg);
        }
        document.querySelectorAll('.fc-target').forEach(e => e.classList.remove('fc-target'));
        if (g.phase === 'play' && g.turn === 0 && s) {
            if (s.special)
                $(s.special === 'bid' ? 'bidButton' : s.special === 'reason' ? 'reason' : 'special').classList.add('fc-target');
            else
                [...$('hand').children].forEach((b, i) => { let c = g.players[0].hand[i]; if (c && (s.copy ? c.copy : c.i === s.card))
                    b.classList.add('fc-target'); });
            $('turn').textContent = '實戰提示';
        }
    }
    const oldShowTurn = showTurn;
    showTurn = function () { oldShowTurn(); hint(); };
    const oldAct = act;
    act = function (i, a) {
        let t = current();
        if (t && i === 0 && !acceptable(a)) {
            toast(step()?.hint || '請完成指定操作');
            return false;
        }
        return oldAct(i, a);
    };
    const oldAfter = afterAction;
    afterAction = function (i, p) {
        if (current() && i === 0 && (!g.lastAction?.reasonOutcome || step()?.special === 'reason'))
            current().index++;
        return oldAfter(i, p);
    };
    const oldChoice = effectChoiceUI;
    effectChoiceUI = function () {
        oldChoice();
        if (!current())
            return;
        let q = g.pendingChoice;
        if (current().r === 'slime' && q.kind === 'copy') {
            let target = q.cards.find(c => c.i === 3 && !c.copy);
            document.querySelectorAll('[data-effect-id]').forEach(b => { b.disabled = +b.dataset.effectId !== target?.id; if (!b.disabled)
                b.classList.add('fc-target'); });
        }
        if (current().r === 'cat' && q.kind === 'drop') {
            document.querySelectorAll('[data-effect-id]').forEach(b => { let c = q.cards.find(c => c.id === +b.dataset.effectId); if (c?.i === 1)
                b.disabled = true;
            else
                b.classList.add('fc-target'); });
        }
    };
    const oldSchedule = schedule;
    schedule = function () {
        if (!current())
            return oldSchedule();
        clearTimeout(aiTimer);
        if (!g || document.hidden || g.phase !== 'play' || paused)
            return;
        showTurn();
        if (g.turn !== 0) {
            let session = epoch;
            aiTimer = setTimeout(() => { if (!g || epoch !== session || g.turn === 0 || g.phase !== 'play')
                return; let t = current(); if (!t)
                return; if (!t.opponentOpened && t.kind === 'basic') {
                t.opponentOpened = true;
                act(g.turn, { special: 'bid', amount: 8 });
            }
            else
                act(g.turn, { special: 'stop' }); }, 850);
        }
    };
    const oldSettle = settleUI;
    settleUI = function () {
        let t = current();
        if (!t)
            return oldSettle();
        clearTimeout(aiTimer);
        stopPetTalk();
        let h = g.history.at(-1);
        if (!h)
            return;
        recorded = true;
        if (h.win === 0)
            window.FluffyAudio?.effect('win');
        if (t.onboarding) {
            profile.forestIntro = t.kind === 'basic' ? 'skill' : 'done';
            saveProfile();
        }
        openModal('fcResult', guide(t.kind === 'basic' ? '很好！你已了解競標幣用來出價、出牌資源用來打牌，得標可取得珍寶積分。' : '做得好，你已掌握這副牌組的核心技巧！', true) + '<h2>' + (t.kind === 'basic' ? '新手教學完成' : '牌組技巧教學完成') + '</h2><p>' + esc(h.t) + '・' + (h.win === 0 ? '成功得標 ' + h.value + ' 分' : '本輪結束') + '｜投入 ' + h.spent + ' 枚競標幣</p><p class="tiny">教學不計入背包、絨幣、熟練度或段位。</p><button id="fcResultNext" class="primary">' + (t.onboarding ? (t.kind === 'basic' ? '下一輪・魔獸技巧' : '進入森林') : '返回森林') + '</button>' + (t.kind === 'basic' && !t.onboarding ? '<button id="fcOptionalSkill">查看魔獸特色技能（選修）</button>' : ''));
        $('fcResultNext').onclick = () => { home(); if (t.onboarding && t.kind === 'basic')
            launch('skill', t.r, true);
        else if (!t.onboarding)
            area(); };
        if ($('fcOptionalSkill'))
            $('fcOptionalSkill').onclick = () => { openModal('simpleSkill', '<h2>魔獸特色技能</h2><p>' + esc(E.EASY_TRAITS[t.r]) + '</p><p>魔獸特色操作可自由使用，不使用也能正常競標。心契第5輪自動發動，覺醒後每張普通牌出價＋1。</p><button id="fcSkillDone" class="primary">返回森林</button>'); $('fcSkillDone').onclick = () => { home(); if (!t.onboarding)
                area(); }; };
    };
    const oldHome = home;
    home = function () { window.FCTraining = null; bar.classList.add('hidden'); bar.dataset.msg = ''; document.querySelectorAll('.fc-target').forEach(e => e.classList.remove('fc-target')); return oldHome(); };
    const oldMenu = $('menu').onclick;
    $('menu').onclick = () => {
        if (!current())
            return oldMenu();
        if (g.phase === 'choice')
            return;
        openModal('fcMenu', guide('要繼續練習，還是先回森林？') + '<button id="fcContinue" class="primary">繼續練習</button><button id="fcLeave">離開教學（下次可重練）</button>');
        $('fcContinue').onclick = closeModal;
        $('fcLeave').onclick = () => { home(); area(); };
    };
    tutorial = () => area();
    roleTutorial = r => launch('skill', r, false);
})();
window.FC_DRAW_ART = { "blue": { "gif": "assets/e3ea5e22f103e3671495.gif", "duration": 1260, "width": 414, "height": 411 }, "gold": { "gif": "assets/4fa5a08b512f4948066c.gif", "duration": 1260, "width": 414, "height": 414 }, "purple": { "gif": "assets/537f23538c2a11855f8f.gif", "duration": 1260, "width": 414, "height": 414 } };
window.FCPlayDraw = function (results, done) {
    const quality = results.some(x => ['up', 'standard'].includes(x.kind)) ? 'gold' : results.some(x => ['frame', 'table', 'potion', 'supply'].includes(x.kind)) ? 'purple' : 'blue';
    const item = window.FC_DRAW_ART[quality], fx = document.createElement('div');
    fx.id = 'fcDrawAnimation';
    fx.className = 'fc-draw ' + quality;
    fx.setAttribute('role', 'dialog');
    fx.setAttribute('aria-modal', 'true');
    fx.innerHTML = '<img class="fc-original-door" alt="魔法門開啟動畫"><button id="fcSkipDraw">略過動畫</button>';
    const art = fx.querySelector('img'), skip = fx.querySelector('button');
    const url = item.gif;
    let finished = false, started = false, completeTimer, soundTimer, loadTimer;
    function finish() { if (finished)
        return; finished = true; clearTimeout(completeTimer); clearTimeout(soundTimer); clearTimeout(loadTimer); document.removeEventListener('keydown', key, true); art.removeAttribute('src'); fx.remove(); done(); }
    function key(e) { if (e.key === 'Escape') {
        e.preventDefault();
        e.stopImmediatePropagation();
        finish();
    }
    else if (e.key === 'Tab') {
        e.preventDefault();
        e.stopImmediatePropagation();
        skip.focus();
    } }
    function play() { if (finished || started)
        return; started = true; clearTimeout(loadTimer); window.FluffyAudio?.effect('chest'); soundTimer = setTimeout(() => { if (!finished)
        window.FluffyAudio?.effect(quality); }, Math.round(item.duration * .58)); completeTimer = setTimeout(finish, item.duration + 1000); }
    art.onload = play;
    art.onerror = finish;
    skip.onclick = finish;
    document.addEventListener('keydown', key, true);
    document.body.appendChild(fx);
    skip.focus();
    loadTimer = setTimeout(finish, 6000);
    art.src = url;
};
