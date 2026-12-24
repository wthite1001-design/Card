(function () {
    'use strict';
    const casual = () => g?.rulesVersion >= 9, baseShow = showTurn, baseRender = render, baseStat = stat, baseInfo = info, baseInspect = inspect, baseRules = window.FCQuickRules, baseSpecial = $('special').onclick;
    const tiers = [['fcBidLow', '小幅', 2], ['fcBidMid', '中幅', 5], ['fcBidHigh', '大幅', 8]];
    const dock = $('fcActionDock'), row = dock.querySelector('.fc-bid-actions');
    for (const [id, label, n] of tiers) {
        let b = document.createElement('button');
        b.id = id;
        b.type = 'button';
        b.className = 'fc-tier';
        b.innerHTML = '<b>' + label + ' ' + n + ' 枚</b>';
        row.insertBefore(b, $('pass'));
        b.onclick = () => { if (!casual() || !isTurn())
            return; const choices = E.easyTiers(g, g.players[0]), amount = id === 'fcBidLow' && choices.length === 1 ? 1 : n; if (choices.includes(amount))
            act(0, { special: 'bid', amount }); };
    }
    function ruleModal() {
        if (!casual())
            return baseRules();
        openModal('rules', '<h2>輕鬆競珍</h2><div class="fc-quick-rules"><div><b>① 看珍寶</b><p>中間珍寶值幾分，得標就拿幾分。10輪後積分最高的人獲勝。</p></div><div><b>② 選一張牌（可跳過）</b><p>每次出價前最多出一張，牌上寫著會增加多少出價。魔獸特色技能可自由使用，也可跳過。</p></div><div><b>③ 小、中、大出價</b><p>投入 2、5、8 枚競標幣，也能繼續追價。不想爭就放棄，只有得標者扣幣。</p></div></div><p>每輪補8競標幣與4出牌資源。覺醒與第5輪心契自動生效。每隻魔獸的特色技能都可以不操作。</p>' + closeBtn);
        bindClose();
    }
    window.FCQuickRules = ruleModal;
    $('fcHow').onclick = ruleModal;
    function skillStatus(p) {
        switch (p.r) {
            case 'slime': return '複製：' + (p.copyUsed ? '本輪已用' : '本輪可用1次');
            case 'cat': return '捨牌：' + (p.manual ? '本輪已用' : '本輪可用1次');
            case 'fox': return '幻力 ' + (p.stack || 0) + '/3・怒焰自動消耗';
            case 'rabbit': return (p.mode === 'over' ? '超頻' : '節能') + '模式・電能 ' + (p.energy || 0) + '/4';
            case 'deer': return (p.deerForm === 'crown' ? '聖冠' : '森靈') + '・誓約：' + (E.VOWS[p.vow] || '豐饒') + (p.vowDone ? '（已觸發）' : '');
            default: return '魔獸特色技能';
        }
    }
    function skillLabel(p) {
        return ({ slime: p.copyUsed ? '本輪已複製' : '選擇一張牌複製（可選）', cat: p.manual ? '本輪已捨牌' : '捨一張牌換新牌（可選）', rabbit: '切換模式・' + (p.mode === 'over' ? '超頻' : '節能'), deer: (p.deerForm === 'crown' ? '聖冠' : '森靈') + '・切換／誓約' })[p.r] || '幻力';
    }
    function skillMenu() {
        if (!casual())
            return baseSpecial?.();
        if (!isTurn())
            return;
        const p = g.players[0], kind = ({ cat: 'drop', slime: 'copy', rabbit: 'switch', deer: 'vow' })[p.r], acts = E.legal(g, 0).filter(a => a.special === kind);
        if (kind === 'vow')
            acts.push(...E.legal(g, 0).filter(a => a.special === 'deerForm'));
        if (!acts.length)
            return;
        let heading = '', desc = '', html = '', options = [];
        const option = (a, title, detail) => { const i = options.push(a) - 1; html += '<button type="button" class="fc-skill-choice" id="fcSkillChoice' + i + '"><strong>' + esc(title) + '</strong><small>' + esc(detail) + '</small></button>'; };
        if (kind === 'vow') {
            heading = '選擇森林誓約';
            desc = '每輪選一次；不選就是豐饒。';
            const descriptions = { harvest: '得標後，補回2出牌資源。', mercy: '有出價但沒得標，補回2競標幣。', glory: '第一次投入8枚，實際出價＋10。' };
            acts.forEach(a => a.special === 'deerForm' ? option(a, '切換至' + (p.deerForm === 'crown' ? '森靈' : '聖冠'), p.deerForm === 'crown' ? '出牌消耗−1（最低1）' : '每張牌出價＋1') : option(a, E.VOWS[a.vow] + (a.vow === p.vow ? '（目前）' : ''), descriptions[a.vow]));
        }
        else if (kind === 'switch') {
            heading = '月兔・模式切換';
            desc = '目前 ' + skillStatus(p) + '。每輪可切換一次，出牌後本輪不再切換。';
            option(acts[0], p.mode === 'over' ? '切換到節能模式' : '切換到超頻模式', p.mode === 'over' ? '少花1資源（最低1），每打1張牌儲存電能。' : '打牌多＋2出價，消耗1電能；耗盡自動回節能。');
        }
        else {
            heading = kind === 'copy' ? '複製一張手牌' : '捨一張手牌';
            desc = kind === 'copy' ? '複製一次，不消耗原牌、不佔出牌次數。' : '捨掉一張普通牌，抽一張新牌，再獲得1競標幣。不佔出牌次數。';
            const choices = acts.map(a => ({ a, c: p.hand.find(c => c.id === a.target) })).filter(x => x.c);
            const recommended = choices.slice().sort((x, y) => (E.viewDef(x.c, p).b - E.viewDef(y.c, p).b) * (kind === 'copy' ? -1 : 1))[0];
            for (const { a, c } of choices) {
                const d = E.viewDef(c, p);
                option(a, d.n + (c.copy ? '・複製' : '') + (recommended?.a.target === a.target ? '（建議）' : ''), '出價＋' + d.b + '｜消耗' + d.c + '資源');
            }
        }
        openModal('casualSkill', '<h2>' + heading + '</h2><p>' + esc(desc) + '</p><div class="fc-skill-options">' + html + '</div>' + closeBtn);
        bindClose();
        options.forEach((a, i) => { $('fcSkillChoice' + i).onclick = () => { if (!isTurn() || !E.legal(g, 0).some(x => JSON.stringify(x) === JSON.stringify(a)))
            return; closeModal(); act(0, a); }; });
    }
    $('special').onclick = skillMenu;
    showTurn = function () {
        baseShow();
        if (!g)
            return;
        const v = casual(), basic = !!window.FCTraining && window.FCTraining.kind === 'basic', p = g.players[0];
        $('battle').classList.toggle('fc-casual', v);
        $('battle').classList.toggle('fc-casual-basic', v && basic);
        for (const [id, label, n] of tiers) {
            const b = $(id), choices = v ? E.easyTiers(g, p) : [], amount = id === 'fcBidLow' && choices.length === 1 ? 1 : n;
            b.hidden = !v || !!window.FCTraining;
            b.disabled = !v || !isTurn() || !choices.includes(amount);
            b.innerHTML = '<b>' + label + ' ' + amount + ' 枚</b><small>出價 +' + (amount + (v && p.r === 'deer' && p.vow === 'glory' && !p.vowDone && amount >= 8 ? 2 : 0)) + '</small>';
        }
        $('battle').classList.toggle('fc-casual-skill', v && !basic && p.r !== 'fox');
        if (!v)
            return;
        $('bidButton').classList.toggle('fc-target', !!window.FCTraining && window.FCTraining.steps[window.FCTraining.index]?.special === 'bid');
        $('bidAdd').classList.toggle('hidden', basic || !!window.FCTraining);
        $('bidAdd').disabled = !isTurn() || !E.easyTiers(g, p).length;
        $('reason').disabled = true;
        const kind = ({ cat: 'drop', slime: 'copy', rabbit: 'switch', deer: 'vow' })[p.r], sp = $('special');
        sp.classList.toggle('hidden', !kind || basic);
        sp.disabled = !isTurn() || !E.legal(g, 0).some(a => a.special === kind || (kind === 'vow' && a.special === 'deerForm'));
        sp.textContent = skillLabel(p);
        const y = isTurn(), acts = E.legal(g, 0), rec = window.FCRecommendedBid?.();
        if (y && rec && !basic) {
            const chosen = tiers.find(([id, l, n]) => (id === 'fcBidLow' && E.easyTiers(g, p).length === 1 ? 1 : n) === rec.amount);
            for (const [id] of tiers)
                $(id).classList.toggle('fc-suggest-tier', chosen?.[0] === id);
        }
        $('pass').textContent = '放棄本輪';
        if (!window.FCTraining) {
            $('turn').textContent = g.phase === 'done' ? '對局結束' : g.phase === 'trim' ? '本輪結算' : g.stop[0] ? '本輪已放棄' : !y ? (E.leader(g) === 0 ? '你領先，等待對手' : '等待對手行動') : p.cardSinceBid ? '已出牌，選擇出價或放棄' : acts.some(a => a.card !== undefined) ? '輪到你：可出一張牌，或直接出價' : '輪到你：選擇出價或放棄';
        }
        $('fcHandCount').textContent = p.cardSinceBid ? '已出牌・請出價' : '出價前可打1張・牌庫 ' + p.deck.length + ' 張';
    };
    stat = function (i) {
        if (!casual() || i !== 0)
            return baseStat(i);
        const p = g.players[i], metric = (name, n, caption) => '<div class="fc-metric"><span>' + name + '</span><b>' + n + '</b><small>' + caption + '</small></div>';
        return '<div class="fc-metrics">' + metric('我的出價', p.bid, '競標用') + metric('競標幣', E.availableCoins(p), '用來出價') + metric('出牌資源', p.fund, '用來打牌') + metric('總積分', p.score, '決定勝負') + '</div><div class="fc-my-extra"><span>' + esc(skillStatus(p)) + (p.awake ? '・已覺醒' : '') + '</span><button data-info="0">技能說明</button></div>';
    };
    info = function (i) {
        if (!casual())
            return baseInfo(i);
        const p = g.players[i];
        openModal('info', '<h2>' + esc(M[p.r].name) + '</h2><p>' + esc(E.EASY_TRAITS[p.r]) + '</p><p>覺醒：永久讓普通牌出價＋1。<br>心契：第5輪自動發動，與覺醒獨立。</p><p>每次出價前最多打1張牌。特色技能不佔出牌次數，也可完全跳過。</p>' + closeBtn);
        bindClose();
    };
    inspect = function (id) {
        if (!casual())
            return baseInspect(id);
        if (!g || paused)
            return;
        const p = g.players[0], c = p.hand.find(x => x.id === id);
        if (!c)
            return;
        const d = E.viewDef(c, p), legal = E.legal(g, 0).some(a => a.card === id);
        selected = id;
        openModal('card', '<h2>' + esc(d.n) + '</h2><div class="detail-layout">' + fullCard(c) + '<div class="detail-meta"><div class="tag">出價 <b>＋' + d.b + '</b></div><div class="tag">消耗 ' + E.price(g, p, c) + ' 資源</div><p class="effect-detail">' + esc(d.desc) + '</p><p id="why">' + (legal ? '可使用・本次出價前最多一張' : p.cardSinceBid ? '本次已經出牌' : !isTurn() ? '尚未輪到你' : '出牌資源或競標幣不足') + '</p></div></div><button class="primary" id="play" ' + (legal ? '' : 'disabled') + '>使用這張牌</button>' + closeBtn);
        bindClose();
        $('play').onclick = () => { if (isTurn() && E.legal(g, 0).some(a => a.card === id)) {
            closeModal();
            act(0, { card: id });
        } };
    };
    render = function () { baseRender(); if (casual()) {
        const t = $('treasure')?.querySelector('small');
        if (t) {
            t.textContent = '得標獲得 ' + g.t[1] + ' 分';
            t.classList.remove('fc-no-extra');
        }
        document.querySelectorAll('.fc-deer-vow').forEach(e => e.remove());
        const label = $('priority').querySelector('.fc-goddess-text');
        if (label)
            label.textContent = '森林女神・出價最高者取得珍寶';
    } };
})();
