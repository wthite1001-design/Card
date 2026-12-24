(function () { const old = showTurn, legacyReason = $('reason').onclick; showTurn = function () { old(); if (!g)
    return; const p = g.players[0], b = $('reason'); if (g.rulesVersion < 9) {
    b.onclick = legacyReason;
    return;
} b.disabled = false; b.innerHTML = '<img class=fc-reason-icon src="' + asset('reason-' + p.talent + '.webp') + '" alt="" onerror="this.remove()"> 理由技能 <small>' + (p.reasonUsed ? '已發動' : '第5輪') + '</small>'; b.setAttribute('aria-label', '理由技能 ' + (E.TALENTS[p.talent]?.skill || '心願') + '・' + (p.reasonUsed ? '已發動' : '第5輪自動發動')); b.onclick = () => { const t = E.TALENTS[p.talent]; if (!t)
    return; openModal('reason', '<h2>♡ ' + esc(t.skill) + '</h2><p>' + esc(({ rest: '回復4出牌資源', quiet: '出價＋3', warm: '回復2資源並抽1張', restart: '抽2張', release: '出價＋4', free: '隨機發動一種心願效果' })[p.talent] || t.desc) + '</p><p>第5輪自動發動・' + (p.reasonUsed ? '已發動' : '尚未發動') + '</p>' + closeBtn); bindClose(); }; }; const prev = finish; finish = function (...args) { const v = prev(...args); if (g && modalType === 'result') {
    const rows = document.querySelectorAll('.resultpoints > div');
    rows.forEach((el, i) => { const p = g.players[i]; if (!p || el.querySelector('.fc-place'))
        return; const rank = 1 + g.players.filter(q => q.score > p.score).length; const tag = document.createElement('strong'); tag.className = 'fc-place'; tag.style.display = 'block'; tag.textContent = ['🥇', '🥈', '🥉'][rank - 1] + ' 第' + rank + '名'; const img = new Image(); img.className = 'fc-rank-icon'; img.alt = ''; img.onerror = () => img.remove(); img.src = asset('rank-' + rank + '.webp'); tag.prepend(img); el.prepend(tag); });
} return v; }; })();
