(function () {
    'use strict';
    const battle = $('battle'), isTrial = () => !!window.FCTrial, lesson = () => window.FCTraining, lessonStep = () => lesson()?.steps?.[lesson()?.index];
    const baseStat = stat, baseSeat = renderSeats, baseTurn = showTurn, baseInspect = inspect, baseRender = render;
    const money = n => String(Math.max(0, Number(n) || 0));
    function metric(label, n, explain, cl = '') { return '<div class="fc-metric ' + cl + '"><span>' + label + '</span><b>' + money(n) + '</b><small>' + explain + '</small></div>'; }
    function trait(p) {
        if (p.r === 'fox')
            return '幻力 ' + p.stack + '／' + E.cap(g, p) + '（怒焰可消耗）';
        if (p.r === 'cat')
            return '捨牌 ' + p.discardCount + ' 張・下張減 ' + p.discount + ' 費';
        if (p.r === 'slime')
            return '複製出價加成 ' + Math.min(9, (p.copyBank || 0) * 3);
        if (p.r === 'rabbit')
            return (p.mode === 'eco' ? '節能' : '超頻') + '・電能 ' + p.energy + '／' + E.energyCap(p);
        return p.vow ? E.VOWS[p.vow] + '誓約' + (p.vowDone ? '・已完成' : '') : '尚未選擇誓約';
    }
    function yourStats() {
        let p = g.players[0], q = E.qualified(g, 0), isOld = g.rulesVersion < 2;
        return '<div class="fc-metrics">' + metric('我的出價', E.offer(g, p), q ? '已有效競標' : '尚未有效競標', 'offer') + metric('競標幣', E.availableCoins(p), '用來出價', 'coins') + metric('出牌資源', p.fund, '用來打牌', 'fund') + metric('總積分', p.score, '決定勝負', 'score') + '</div><div class="fc-my-extra"><span class="fc-trait">' + esc(trait(p)) + '</span>' + (p.guard ? ' <span>防護 ' + p.guard + '</span>' : '') + (p.tax ? ' <span class="fc-warn">下張牌多耗 ' + p.tax + '</span>' : '') + (p.weak ? ' <span class="fc-warn">下張牌少 ' + p.weak + ' 出價</span>' : '') + '<button data-info="0" type="button">詳細數值</button></div>';
    }
    stat = function (i) { return i === 0 && g ? yourStats() : baseStat(i); };
    renderSeats = function () {
        baseSeat();
        if (!g)
            return;
        const list = $('opponentSeats'), lead = E.leader(g);
        list.querySelectorAll('[data-seat]').forEach(b => {
            const i = +b.dataset.seat, p = g.players[i], d = b.querySelector('.fc-seat-stats');
            if (!p || !d)
                return;
            let label = g.stop[i] ? '本輪退出' : lead === i ? '領先' : g.turn === i && g.phase === 'play' ? '行動中' : '等待';
            d.innerHTML = '<div class="fc-rival-title"><strong>' + esc(M[p.r].nick) + (p.awake ? '・覺醒' : '') + '</strong><span class="fc-rival-state">' + label + '</span></div><div class="fc-rival-numbers"><span>出價 <b>' + E.offer(g, p) + '</b></span><span>積分 <b>' + p.score + '</b></span></div><small>可用競標幣 ' + E.availableCoins(p) + '</small>';
        });
        $('drawPile').setAttribute('aria-label', '牌庫剩餘 ' + g.players[0].deck.length + ' 張');
    };
    function recommendation() {
        if (!g || g.phase !== 'play')
            return null;
        const p = g.players[0], b = bidState(), actions = E.legal(g, 0).filter(a => a.special === 'bid').map(a => a.amount).sort((a, b) => a - b);
        if (!actions.length)
            return null;
        const first = actions[0], last = actions.at(-1), validRivals = g.players.filter((q, i) => i !== 0 && E.qualified(g, i));
        const threshold = g.rulesVersion >= 9 ? 1 : g.t[1] * 2;
        const high = validRivals.length ? Math.max(...validRivals.map(q => E.offer(g, q))) : threshold - 1;
        const target = Math.max(threshold, high + 1);
        const predicted = n => E.offer(g, p) + n + E.bidBonus(g, n) + fcVowBonus(p, n);
        const guide = lessonStep(), forced = guide?.special === 'bid' && guide.amount != null ? Number(guide.amount) : null;
        const amount = forced != null && actions.includes(forced) ? forced : actions.find(n => predicted(n) >= target) ?? (g.rulesVersion >= 9 ? last : first);
        return { amount, min: first, max: last, target, predicted: predicted(amount), leads: predicted(amount) >= target, total: p.paid + amount, cash: b.cash };
    }
    window.FCRecommendedBid = recommendation;
    function setText(id, txt) { const el = $(id); if (el && el.textContent !== txt)
        el.textContent = txt; }
    showTurn = function () {
        baseTurn();
        if (!g)
            return;
        const p = g.players[0], y = isTurn(), r = recommendation(), tr = isTrial(), guide = lessonStep(), newBasic = lesson()?.kind === 'basic' && lesson()?.lessonVersion === 3, canCard = y && E.legal(g, 0).some(a => a.card !== undefined);
        const bid = $('bidButton'), custom = $('bidAdd'), pass = $('pass');
        custom.classList.toggle('hidden', tr || !!lesson());
        custom.textContent = '自訂金額';
        custom.disabled = !y || !r;
        pass.textContent = E.mustOpen(g, 0) && y ? '須先出價' : '放棄本輪';
        if (guide)
            pass.disabled = true;
        $('fcActionDock').classList.toggle('fc-basic-lesson', newBasic);
        bid.disabled = !y || !r || (!!guide && guide.special !== 'bid');
        if (tr) {
            bid.innerHTML = '<span>出價／加價</span><small>選擇投入枚數</small>';
        }
        else if (!y) {
            bid.innerHTML = '<span>出價</span><small>等待你的回合</small>';
        }
        else if (!r) {
            bid.innerHTML = '<span>競標幣不足</span><small>無法投入最低金額</small>';
        }
        else {
            const verb = p.paid ? (r.leads ? '追價' : '加價') : '出價', result = r.leads ? '預計領先 ' + r.predicted : '預計出價 ' + r.predicted;
            bid.innerHTML = '<span>' + verb + ' ' + r.amount + ' 枚<span class="fc-rec-label">・建議</span></span><small>' + result + '｜若得標共付 ' + r.total + ' 枚</small>';
        }
        let tip;
        if (guide && y) {
            let c = p.hand.find(c => guide.copy ? c.copy : c.i === guide.card);
            tip = guide.special === 'bid' ? '點金色建議出價按鈕。' : c ? '點發亮的「' + E.def(c).n + '」手牌。' : '依照森林女神的提示操作。';
        }
        else if (g.phase === 'choice')
            tip = '選擇卡牌效果的目標';
        else if (g.phase === 'waiting-choice')
            tip = '對手正在選擇卡牌效果';
        else if (paused)
            tip = '請觀看覺醒演出';
        else if (g.phase === 'buff')
            tip = '選擇一個回合增益';
        else if (g.phase === 'trim' || g.phase === 'done')
            tip = '本輪結算';
        else if (g.stop[0])
            tip = '已放棄本輪，等待結算';
        else if (!y)
            tip = g.turn === 0 ? '同步對局中…' : E.leader(g) === 0 ? '你目前領先，等待對手' : '等待 ' + seat(g.turn) + ' 行動';
        else if (!r)
            tip = '競標幣不足，可以放棄本輪。';
        else if (p.cardSinceBid)
            tip = '已使用一張牌，現在投入競標幣。';
        else if (canCard)
            tip = '可以使用一張手牌提高出價，或直接出價。';
        else
            tip = '請投入競標幣，或放棄本輪。';
        if (!tr) {
            $('turn').textContent = (y && !lesson() ? '輪到你・' : '') + tip;
        }
        $('turn').classList.toggle('yours', y);
        $('special').classList.toggle('hidden', p.r === 'fox' && !tr);
        if (p.r === 'cat')
            $('special').textContent = '魔獸技能・捨牌';
        if (p.r === 'slime')
            $('special').textContent = '魔獸技能・複製';
        if (p.r === 'rabbit')
            $('special').textContent = '魔獸技能・切換';
        if (p.r === 'deer')
            $('special').textContent = p.vowLocked ? '誓約：' + (E.VOWS[p.vow] || '豐饒') : '魔獸技能・選誓約';
        $('reason').textContent = p.reasonUsed ? '心契技能（已用）' : '心契技能（本局一次）';
        if (guide) {
            if (!guide.special || ['bid', 'reason'].includes(guide.special))
                $('special').disabled = true;
            if (guide.special !== 'reason')
                $('reason').disabled = true;
        }
        setText('fcHandCount', '手牌 ' + p.hand.length + ' 張' + (p.cardSinceBid ? '・先出價後才能再打牌' : '・點牌可放大'));
        setText('fcDiceEffect', g.rulesVersion >= 2 ? '符合牌上條件，自動加價' : '符合條件才可使用');
        if (guide && y && guide.special === 'bid')
            bid.classList.add('fc-target');
        const clock = $('fcLocalClock');
        if (clock) {
            clock.classList.toggle('hidden', !!window.FCOnlineActive || !!lesson() || tr || g.phase !== 'play');
            clock.textContent = '剩餘 ' + Math.max(0, Math.ceil(myTime / 1000)) + ' 秒';
            clock.classList.toggle('urgent', myTime <= 10000);
        }
    };
    function customBid() {
        if (!isTurn())
            return;
        const r = recommendation();
        if (!r)
            return;
        const p = g.players[0];
        const picks = [r.min, r.amount, 5, 8, 11, r.max].filter((n, i, a) => n >= r.min && n <= r.max && a.indexOf(n) === i).sort((a, b) => a - b);
        openModal('bid', '<h2>投入競標幣</h2><p class="fc-bid-sub">你還有 <b>' + r.cash + '</b> 枚，這次至少投入 ' + r.min + ' 枚。</p><div class="fc-custom-bid"><label for="bidAmount">投入數量</label><div class="fc-stepper"><button id="fcBidMinus" aria-label="少一枚">−</button><output id="fcBidCount">' + r.amount + '</output><button id="fcBidPlus" aria-label="多一枚">＋</button></div><input type="range" id="bidAmount" min="' + r.min + '" max="' + r.max + '" value="' + r.amount + '"><div class="fc-bid-quick">' + picks.map(n => '<button data-fc-quick="' + n + '">' + n + ' 枚' + (n === r.amount ? '・建議' : '') + '</button>').join('') + '</div><div id="bidEstimate" class="fc-bid-preview"></div></div><button id="bidConfirm" class="primary">確認投入</button>' + closeBtn);
        const input = $('bidAmount'), update = () => {
            let n = +input.value, pred = E.offer(g, p) + n + E.bidBonus(g, n) + fcVowBonus(p, n);
            $('fcBidCount').textContent = n + ' 枚';
            $('bidEstimate').innerHTML = '<div>投入後出價 <b>' + pred + '</b></div><div class="' + (pred >= r.target ? 'fc-positive' : 'fc-warn') + '">' + (pred >= r.target ? '預計取得領先' : '仍未超過對手／最低有效價') + '</div><small>得標共付 ' + (p.paid + n) + ' 枚' + (g.rulesVersion >= 7 ? '・未得標付 ' + E.bidLoss(g, p.paid + n) + ' 枚' : '') + '</small>';
            $('bidConfirm').textContent = '投入 ' + n + ' 枚';
            $('fcBidMinus').disabled = n <= r.min;
            $('fcBidPlus').disabled = n >= r.max;
        };
        const change = n => { input.value = Math.max(r.min, Math.min(r.max, n)); update(); };
        input.oninput = update;
        $('fcBidMinus').onclick = () => change(+input.value - 1);
        $('fcBidPlus').onclick = () => change(+input.value + 1);
        document.querySelectorAll('[data-fc-quick]').forEach(b => b.onclick = () => change(+b.dataset.fcQuick));
        update();
        bindClose();
        $('bidConfirm').onclick = () => { let amount = +input.value; if (!isTurn())
            return; closeModal(); act(0, { special: 'bid', amount }); };
    }
    bidDialog = customBid;
    $('bidButton').onclick = () => {
        if (!isTurn())
            return;
        if (isTrial())
            return customBid();
        const r = recommendation();
        if (!r)
            return;
        act(0, { special: 'bid', amount: r.amount });
    };
    $('bidAdd').onclick = customBid;
    renderHand = function () {
        if (!g)
            return;
        const p = g.players[0], h = $('hand'), scroll = h.scrollLeft, n = p.hand.length, desktop = innerWidth >= 880, wide = innerWidth >= 1280;
        const cw = desktop ? Math.min(wide ? 128 : 112, Math.max(94, Math.floor((h.clientWidth || innerWidth) / Math.max(5, Math.min(n, 8)) - 10))) : Math.max(78, Math.min(99, Math.floor(innerWidth / 4.2)));
        h.style.setProperty('--cw', cw + 'px');
        h.style.setProperty('--rows', '1');
        h.style.gridTemplateColumns = 'none';
        h.innerHTML = '';
        if (!n) {
            h.innerHTML = '<div class="handempty">沒有手牌，可以直接出價或放棄。</div>';
            return;
        }
        const legal = E.legal(g, 0), guide = lessonStep();
        const suggested = !guide && !isTrial() && isTurn() ? p.hand.filter(c => legal.some(a => a.card === c.id)).sort((a, b) => {
            const rank = c => (E.viewDef(c, p).b + E.diceBonus(g, p, c)) / Math.max(1, E.price(g, p, c));
            return rank(b) - rank(a);
        })[0]?.id : null;
        for (const c of p.hand) {
            const d = E.viewDef(c, p), price = E.price(g, p, c), bonus = E.diceBonus(g, p, c), usable = legal.some(a => a.card === c.id), b = document.createElement('button');
            b.type = 'button';
            b.className = 'handcard' + (!usable ? ' blocked' : '') + (c.copy ? ' copy' : '') + (c.r === 'rabbit' ? ' rabbit-' + p.mode : '');
            b.dataset.cardId = c.id;
            b.setAttribute('aria-label', d.n + '，消耗' + price + '資源，基礎出價' + d.b + (bonus ? '，骰點額外+' + bonus : '') + '，' + (usable ? '可出牌' : '目前不可出牌'));
            b.innerHTML = cardFace(c) + '<div class="cardtag"><span>耗 ' + price + '　價 +' + d.b + '</span>' + (bonus ? '<span class="fc-dice-bonus">骰點 +' + bonus + '</span>' : '') + (c.copy ? '<span>複製</span>' : '') + (c.id === suggested ? '<span class="fc-card-suggest">建議牌</span>' : '') + '</div>';
            b.onclick = () => { if (guide && !(guide.copy ? c.copy : guide.card === c.i)) {
                toast(guide.hint);
                return;
            } inspect(c.id); };
            h.appendChild(b);
        }
        h.scrollLeft = scroll;
    };
    inspect = function (id) {
        baseInspect(id);
        if (modalType !== 'card' || !g || !$('play'))
            return;
        const p = g.players[0], c = p.hand.find(x => x.id === id);
        if (!c)
            return;
        const d = E.viewDef(c, p), bonus = E.diceBonus(g, p, c), meta = $('dialog').querySelector('.detail-meta');
        if (meta) {
            const tags = meta.querySelectorAll('.tag');
            if (tags[0])
                tags[0].innerHTML = '<b>消耗 ' + E.price(g, p, c) + ' 出牌資源</b>　牌面出價 <b>+' + d.b + '</b>';
            if (tags[1])
                tags[1].textContent = g.rulesVersion >= 2 ? (bonus ? '幸運骰符合：額外 +' + bonus + ' 出價' : '幸運骰未加成（仍可使用）') : '骰點條件：' + E.DICE[d.d];
        }
        $('play').textContent = '使用這張牌';
        const why = $('why');
        if (why && legalFor(c).length)
            why.textContent = '可以使用・出牌後再投入競標幣';
    };
    window.FCQuickRules = function () {
        if (!g || g.phase === 'choice')
            return;
        openModal('rules', '<h2>怎麼玩絨語祕境？</h2><div class="fc-quick-rules"><div><b>1　搶珍寶</b><p>每輪競標，最高的有效出價拿走中央珍寶。10輪後總積分最高獲勝；同分會加賽。</p></div><div><b>2　出牌增加出價</b><p>點手牌看技能，使用會消耗「出牌資源」。每次投入競標幣之間，最多打1張牌。</p></div><div><b>3　出價或放棄</b><p>金色按鈕顯示建議投入量，一按即出價；自訂可自行選擇。如果追不過對手，可以放棄這一輪。</p></div><div><b>結算</b><p>得標者支付已押的競標幣；未得標需支付已押金額的四分之一（進位）。競標幣與出牌資源每輪會補充。</p></div></div><button id="fcFullRules">查看詳細規則</button>' + closeBtn);
        $('fcFullRules').onclick = rules;
        bindClose();
    };
    $('fcHow').onclick = window.FCQuickRules;
    $('fcDiceHelp').onclick = () => {
        if (!g || g.phase === 'choice')
            return;
        const matches = g.players[0].hand.filter(c => E.diceBonus(g, g.players[0], c) > 0);
        openModal('diceHelp', '<h2>幸運骰 ' + g.dice + '</h2><p>' + (g.rulesVersion >= 2 ? '每輪隨機產生一個骰點。符合卡牌骰點條件，出牌時會自動增加出價；不符合仍然可以打牌。' : '這是舊對局，骰點決定可使用卡牌。') + '</p><p>' + (matches.length ? '本輪符合：' + matches.map(c => esc(E.def(c).n)).join('、') : '目前手牌沒有骰點加成。') + '</p><p>珍寶與特定技能可能額外提供加價。</p>' + closeBtn);
        bindClose();
    };
    const baseOpen = openModal;
    openModal = function (t, html) {
        baseOpen(t, html);
        if (!g || modalType !== t || isTrial() || lesson())
            return;
        const dialog = $('dialog'), head = dialog.querySelector('h2');
        if (t === 'trim') {
            const auto = $('fcAutoTrimOnline') || $('autotrim');
            if (auto && head) {
                auto.textContent = '自動整理手牌（建議）';
                auto.classList.add('primary');
                head.after(auto);
            }
        }
        if (t === 'buff' && head) {
            const buttons = [...dialog.querySelectorAll('[data-buff],[data-obuff]')], options = E.buffOptions(g.players[0], g.round);
            if (buttons.length && options.length === buttons.length) {
                const rank = { reserve: 6, fund: 5, opening: 4, bid: 3, draw: 2 };
                const choice = options.map((b, i) => ({ i, value: rank[b.id] || 1 })).sort((a, b) => b.value - a.value)[0].i;
                const b = document.createElement('button');
                b.id = 'fcBuffSuggest';
                b.className = 'primary';
                b.textContent = '使用建議：' + options[choice].name;
                b.onclick = () => buttons[choice].click();
                head.after(b);
            }
        }
    };
    render = function () {
        baseRender();
        if (!g)
            return;
        const tip = $('treasure').querySelector('small');
        if (tip) {
            tip.textContent = g.t[2];
            tip.classList.toggle('fc-no-extra', g.t[3] === 'plain' && !g.t[5]);
        }
        battle.classList.toggle('fc-lesson-active', !!lesson());
    };
})();
