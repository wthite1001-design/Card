(function () {
    const msg = (g) => {
        const p = g.players[0], h = g.history.at(-1), a = g.lastAction;
        if (g.phase === 'done')
            return g.result === 0 ? '恭喜你，旅人！森林見證了你的勝利。' : g.result === -1 ? '這是一場不分軒輊的競珍。' : '恭喜 ' + seat(g.result) + '！下一次的珍寶仍在等你。';
        if (g.phase === 'trim' && h)
            return (h.win < 0 ? '珍寶未能決出歸屬。' : seat(h.win) + ' 得標！') + (h.spentBy ? ' 你支付 ' + h.spentBy[0] + ' 枚競標幣。' : '');
        if (g.phase === 'buff')
            return '森林的祝福降臨，選擇你的增益。';
        if (g.phase === 'choice' || g.phase === 'waiting-choice')
            return '讓我們看看接下來的魔法！';
        if (g.phase === 'play') {
            const time = window.FCOnlineActive ? Number($('fcOnlineClock')?.textContent.match(/(\d+)秒/)?.[1]) : Math.ceil(myTime / 1000);
            if (isTurn() && time <= 10)
                return '時間快到了，旅人！請決定是否繼續競標。';
            if (!g.actions)
                return '第 ' + g.round + ' 輪，競珍開始！這次珍寶值 ' + g.t[1] + ' 分。';
            if (a?.label?.includes('大額加成'))
                return seat(a.i) + ' 大手筆加價！' + (a.label.match(/大額加成＋\d+/)?.[0] || '');
            if (a?.label?.includes('投入競標幣'))
                return seat(a.i) + ' 再次加價，競爭愈來愈激烈！';
            if (a?.label?.includes('放棄'))
                return seat(a.i) + ' 收手了，還有人願意追價嗎？';
            const valid = g.players.filter((q, i) => E.qualified(g, i)), hi = Math.max(0, ...valid.map(q => E.offer(g, q)));
            if (valid.filter(q => E.offer(g, q) === hi).length > 1)
                return '雙方同價！誰願意再往上加？';
        }
        return '珍寶仍在等待它的主人。';
    };
    function dealer() {
        let box = $('priority');
        if (!box || !g)
            return;
        if (window.FCTraining) {
            box.classList.remove('fc-dealer');
            return;
        }
        const message = msg(g), p = g.players[0], meta = g.rulesVersion >= 9 ? '最高出價者得標' : '最低有效出價 ' + g.t[1] * 2;
        const key = message + '|' + meta;
        box.classList.add('fc-dealer');
        if (box.dataset.dealerKey === key && box.querySelector('.fc-dealer-art'))
            return;
        box.dataset.dealerKey = key;
        box.innerHTML = '<img class="fc-dealer-art" src="' + window.FC_GODDESS + '" alt="森林女神"><div class="fc-dealer-copy"><div><b>森林女神</b> <span class="fc-dealer-meta">' + esc(meta) + '</span></div><span class="fc-dealer-voice">' + esc(message) + '</span></div>';
    }
    const prevTurn = showTurn;
    showTurn = function () { const v = prevTurn(); dealer(); return v; };
    const prevFinish = finish;
    finish = function (...a) { const v = prevFinish(...a); if (g && !window.FCTraining && !window.FCTrial && modalType === 'result' && !$('fcDealerResult')) {
        const d = document.createElement('div');
        d.id = 'fcDealerResult';
        d.className = 'fc-dealer fc-dealer-result';
        const spent = g.history.reduce((n, h) => n + (h.spentBy?.[0] ?? (h.win === 0 ? h.spent : 0)), 0);
        d.innerHTML = '<img class="fc-dealer-art" src="' + window.FC_GODDESS + '" alt="森林女神"><div class="fc-dealer-copy"><b>森林女神</b><div>' + esc(msg(g)) + '</div><small>整局競標幣支出 ' + spent + ' 枚（不含局外絨幣）</small></div>';
        $('dialog').querySelector('h2')?.after(d);
    } return v; };
    const prevRound = roundEnd;
    roundEnd = function (...a) { const v = prevRound(...a), h = g?.history.at(-1); if (h?.spentBy && ['trim', 'roundend'].includes(modalType) && !$('fcBidReceipt')) {
        let d = document.createElement('p');
        d.id = 'fcBidReceipt';
        d.className = 'tiny';
        d.textContent = (h.win === 0 ? '得標支出' : '敗標審議費') + ' ' + h.spentBy[0] + ' 枚／已押 ' + h.paid[0] + ' 枚。';
        $('dialog').querySelector('h2')?.after(d);
    } return v; };
})();
