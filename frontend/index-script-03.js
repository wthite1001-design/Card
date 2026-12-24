(function (root) {
    'use strict';
    const C = (n, c, b, d, op, desc) => ({ n, c, b, d, op, desc });
    const M = {
        slime: { name: '夢境史萊姆', nick: '露姆', style: '複製增幅', trait: '每輪可免費複製手中或上一張原始牌2次。複製牌數值效果×1.5，基礎出價不變。', buffs: ['每輪第一張複製牌消耗−1', '每輪額外保留1張複製牌', '每輪主動複製次數＋1', '每輪第一張複製牌數值額外＋50%'], cards: [
                C('柔眠膠體', 1, 2, 'any', 'keep', '複製手中1張原始牌，輪末額外保留2張複製牌。'), C('彈跳增幅', 2, 3, 'even', 'amp', '抽1張牌，下一張複製牌效果額外＋50%。'), C('星光凝聚', 1, 2, 'any', 'copyHand', '選擇一張原始手牌複製。'), C('黏液治癒', 2, 3, 'low', 'heal', '返還1資源、抽1張牌，並獲得1競標幣。'), C('晶膜守護', 1, 2, 'any', 'guard', '獲得1次防護，抵銷對手下一次施加的減益。'), C('水滴爆發', 3, 5, 'high', 'burst', '累計每使用1張複製牌儲存3出價（最多9）；打出此牌時取出。'), C('幻影分身', 3, 4, 'odd', 'copyEnemy', '複製對手上一張普通原始牌。'), C('核心覺醒', 5, 3, 'any', 'awake', '本局複製效果提升至200%；每輪首張複製牌消耗−1，立即複製一張手牌。'), C('元素吞噬', 1, 2, 'any', 'eat', '消耗一張手中複製牌，獲得3資源。'), C('再生重構', 2, 3, 'any', 'copyDiscard', '選擇棄牌堆一張普通原始牌複製。')
            ] },
        cat: { name: '月影幻貓', nick: '貓貓', style: '捨棄增益', trait: '每輪可主動捨棄1張手牌並抽1張；主動捨牌另獲2競標幣；每次主動或技能捨牌使下一張牌消耗−1，每輪最多2次。', buffs: ['每輪首次捨牌時抽1張', '每輪捨牌被動上限＋1', '每輪首次捨牌額外獲得2資源', '被動觸發時額外出價2'], cards: [
                C('月眠安撫', 1, 2, 'any', 'sleepInvest', '捨棄1張牌，抽1張，下輪額外獲得3資源。'), C('月華沐浴', 2, 3, 'even', 'discardBid', '本輪每捨棄1張牌，額外出價3（最多12）。'), C('幻貓戲心', 1, 2, 'any', 'discardDraw', '捨棄1張牌，抽3張。'), C('織夢捕獵', 2, 3, 'low', 'recover', '捨棄1張牌，取回棄牌堆另一張牌，再抽1張。'), C('影縛禁錮', 2, 3, 'odd', 'tax', '捨棄1張牌，對手下一張牌消耗＋2。'), C('靈動預知', 1, 2, 'any', 'peek', '查看牌庫頂端3張，選擇1張，再抽1張。'), C('親和結緣', 1, 2, 'any', 'bypass', '捨棄1張牌，下一張牌必定獲得骰點加價＋2。'), C('月影覺醒', 5, 3, 'any', 'awake', '本局被動捨牌額外回復1資源；每輪首次再抽1張，折扣最多3點可跨輪保留。'), C('幻蝶引導', 2, 3, 'high', 'discardFund', '捨棄1～2張牌，每張獲得2資源，最後抽1張。'), C('月護結界', 1, 2, 'any', 'discardGuard', '捨棄1張牌，獲得2次減益防護。')
            ] },
        fox: { name: '九尾幻狐', nick: '幻璃', style: '效果疊加', trait: '每輪出牌獲得1層幻力，上限9層；未出牌的輪次減1層。', buffs: ['每輪開始獲得1層幻力', '幻力上限＋2', '即使本輪未出牌也不減少幻力', '每輪開始額外獲得2層幻力'], cards: [
                C('九尾幻舞', 1, 2, 'any', 'stack', '額外獲得2層幻力。'), C('月影之夢', 2, 2, 'even', 'stackInvest', '獲得1競標幣；每3層幻力，下輪額外獲得2資源（最多4）。'), C('狐之嬉戲', 2, 3, 'any', 'stackDraw', '抽1張，每3層幻力額外抽1張（最多3張）。'), C('靈狐之憩', 1, 2, 'any', 'preserve', '額外獲得1層幻力。'), C('狐影魅惑', 2, 3, 'odd', 'stackWeak', '每3層幻力使對手下一張出價−2（最多6）。'), C('九尾怒焰', 4, 3, 'high', 'stackBurst', '消耗全部幻力，每層額外出價2。'), C('狐之眷戀', 2, 2, 'mid', 'stackBoost', '下一張牌出價＋1，可跨輪保留。'), C('靈狐覺醒', 5, 3, 'any', 'awake', '本局每次出牌獲得2層幻力，不再自然減少，上限12。'), C('狐之驚嘆', 1, 2, 'low', 'stackDiscount', '幻力達5層時，下一張牌消耗−2。'), C('月華之護', 1, 2, 'any', 'stackGuard', '每3層幻力獲得1次減益防護，最多2次。')
            ] }
    };
    M.rabbit = { name: '電子兔姬', nick: '月兔', style: '雙頻切換', trait: '節能：卡牌消耗−1（最低1），每次出牌電能＋1。超頻：每次出牌消耗1電能，額外出價＋3。電能用盡回節能；每輪主動切換1次，電能可跨輪保留。', buffs: ['電能上限＋2', '每輪開始電能＋2', '每輪主動切換次數＋1', '每輪首張超頻卡額外出價＋3'], cards: [
            C('電子脈衝', 1, 2, 'any', 'rbPulse', '額外獲得2電能。'), C('兔躍指令', 2, 3, 'any', 'rbJump', '抽2張牌。'), C('數據回流', 2, 3, 'even', 'rbFlow', '返還2資源。'), C('頻率重構', 1, 2, 'any', 'rbSwitch', '切換模式並抽1張。'), C('量子屏障', 1, 2, 'any', 'rbShield', '獲得2次減益防護。'), C('訊號干擾', 2, 3, 'odd', 'rbJam', '指定對手下張牌消耗＋2。'), C('能源回收', 2, 3, 'low', 'rbRecover', '獲得2資源、1電能及1競標幣。'), C('終端覺醒', 5, 3, 'any', 'awake', '永久：電能上限10；節能充能＋2；超頻額外出價＋4；主動切換2次。'), C('極速運算', 3, 4, 'mid', 'rbCompute', '抽3張牌。'), C('過載電擊', 4, 5, 'high', 'rbBlast', '獲得3電能。')
        ] };
    M.deer = { name: '森冠聖鹿', nick: '翡翠', style: '森林誓約', trait: '每輪開始可選擇豐饒、慈悲、榮耀誓約。未選時預設豐饒；首個其他行動後鎖定。豐饒得標下輪＋2資源；慈悲投入至少5枚且未得標，下輪抽1；榮耀單筆投入至少8枚立即＋3出價。每輪只觸發一次。', buffs: ['誓約獎勵額外＋1（資源／抽牌／出價）', '上輪完成誓約，本輪開始獲得1次防護', '每輪首張牌出價＋2', '完成誓約時額外獲得1競標幣'], cards: [
            C('翠葉萌生', 1, 4, 'any', 'deerDraw', '抽1張牌。'),
            C('靈泉沐浴', 2, 4, 'even', 'deerFlow', '回復2資源。'),
            C('森林共鳴', 2, 4, 'low', 'deerEcho', '額外出價＋2；已完成榮耀誓約時改為＋4。'),
            C('荊棘反噬', 2, 4, 'odd', 'deerThorn', '指定對手有效出價−3（可被防護抵銷）。'),
            C('聖鹿庇佑', 1, 3, 'any', 'guard', '獲得1次減益防護。'),
            C('萬物滋養', 3, 5, 'high', 'deerGrow', '回復3資源。'),
            C('靈藤束縛', 2, 4, 'odd', 'deerBind', '指定對手下一張牌消耗＋2（可被防護抵銷）。'),
            C('女神恩賜', 5, 3, 'any', 'awake', '永久覺醒：豐饒獎勵＋1資源、慈悲＋1張牌、榮耀＋2出價；與天賦獨立疊加。'),
            C('翡翠屏障', 2, 4, 'even', 'deerShield', '獲得2次減益防護（每輪最多抵銷2次）。'),
            C('生命輪轉', 2, 4, 'mid', 'deerReturn', '選擇棄牌堆1張原始非覺醒牌取回手中。')
        ] };
    const VOWS = { harvest: '豐饒', mercy: '慈悲', glory: '榮耀' };
    const RB_OVER = { rbPulse: '額外出價＋2。', rbJump: '抽1張牌，額外出價＋2。', rbFlow: '額外出價＋3。', rbSwitch: '切換至節能模式，抽1張。', rbShield: '獲得1次防護，額外出價＋2。', rbJam: '指定對手目前出價−3（不減少投入幣）。', rbRecover: '獲得2電能。', rbCompute: '額外出價＋4，抽1張牌。', rbBlast: '額外消耗2電能，額外出價＋7。' };
    function energyCap(p) { return (p.awake ? 10 : 6) + (hasBuff(p, 3) ? 2 : 0); }
    function charge(p, n) { if (p.r === 'rabbit')
        p.energy = clamp(p.energy + n, 0, energyCap(p)); }
    function switchLimit(p) { return (p.awake ? 2 : 1) + (hasBuff(p, 9) ? 1 : 0); }
    function baseBid(g, c) { return g.rulesVersion >= 8 ? def(c).b : g.rulesVersion >= 7 ? V7_BIDS[c.r][c.i] : g.rulesVersion >= 6 ? V6_BIDS[c.r][c.i] : LEGACY_BIDS[c.r][c.i]; }
    function viewDef(c, p) { if (p?.rulesVersion >= 9)
        return easyDef(c, p); let d = def(c); if (p && p.rulesVersion === 7)
        d = { ...d, b: V7_BIDS[c.r][c.i] }; if (p && p.rulesVersion < 7)
        d = { ...d, b: p.rulesVersion >= 6 ? V6_BIDS[c.r][c.i] : LEGACY_BIDS[c.r][c.i], desc: p.rulesVersion >= 6 ? V6_DESCS[c.r][c.i] : LEGACY_DESCS[c.r][c.i] }; if (c.r !== 'rabbit' || d.op === 'awake')
        return d; let over = c.usedMode ? c.usedMode === 'over' : p?.r === 'rabbit' && p.mode === 'over'; return { ...d, desc: over ? RB_OVER[d.op] : d.desc, b: d.b + (over ? (c.usedAwake ?? p?.awake ? 4 : 3) + ({ rbPulse: 2, rbJump: 2, rbFlow: 3, rbShield: 2, rbCompute: 4, rbBlast: 7 }[d.op] || 0) : 0) }; }
    function offer(g, p) { return p.bid + (g.t?.[3] === 'save' ? Math.min(3, Math.floor(p.fund / 3)) : 0); }
    function qualified(g, i) { let p = g.players[i]; return !g.stop[i] && p.paid > 0 && offer(g, p) >= (g.rulesVersion >= 9 ? 1 : g.t[1] * 2); }
    function leader(g) { let a = g.players.map((p, i) => i).filter(i => qualified(g, i)).sort((a, b) => offer(g, g.players[b]) - offer(g, g.players[a])); return a.length && (!a[1] && a[1] !== 0 || offer(g, g.players[a[0]]) > offer(g, g.players[a[1]])) ? a[0] : -1; }
    function availableCoins(p) { return Math.max(0, p.bidCoins - p.paid); }
    function minBid(g, p) { if (g.rulesVersion >= 9)
        return easyTiers(g, p)[0] ?? 2; return g.rulesVersion >= 7 ? Math.min(5, g.t[1] + 1 + (p.bidCount || 0)) : 1; }
    function bidBonus(g, n) { if (g.rulesVersion >= 9)
        return 0; return g.rulesVersion >= 7 ? (n >= 11 ? 3 : n >= 8 ? 2 : n >= 5 ? 1 : 0) : 0; }
    function bidNeed(g, p, target) { if (g.rulesVersion >= 9)
        return easyTiers(g, p).find(n => offer(g, p) + n + (p.r === "deer" && p.vow === "glory" && !p.vowDone && n >= 8 ? 2 : 0) >= target) ?? availableCoins(p) + 1; const min = minBid(g, p), cash = availableCoins(p), gap = target - offer(g, p); for (let n = min; n <= cash; n++)
        if (n + bidBonus(g, n) + (p.r === 'deer' && p.vow === 'glory' && !p.vowDone && n >= 8 ? 3 + (p.awake ? 2 : 0) + Number(hasBuff(p, 3)) : 0) >= gap)
            return n; return Math.max(cash + 1, min); }
    function bidLoss(g, n) { if (g.rulesVersion >= 9)
        return 0; return g.rulesVersion >= 7 ? Math.ceil(Math.max(0, n) / 4) : 0; }
    function defaultBid(g, p, target) { if (g.rulesVersion >= 9) {
        const a = easyTiers(g, p);
        return a.find(n => offer(g, p) + n + (p.r === "deer" && p.vow === "glory" && !p.vowDone && n >= 8 ? 2 : 0) >= target) ?? a.at(-1) ?? 0;
    } const cash = availableCoins(p), min = minBid(g, p); if (cash < min)
        return 0; return Math.max(min, Math.min(cash, bidNeed(g, p, target))); }
    for (const c of M.cat.cards)
        if (c.op !== 'awake')
            c.b += 1;
    for (const i of [0, 3, 6, 8])
        M.fox.cards[i].b += 1;
    for (const i of [9])
        M.cat.cards[i].b++;
    M.fox.cards[3].b--;
    M.cat.cards[0].b += 0;
    M.fox.cards[2].b++;
    M.fox.cards[6].b++;
    for (const [r, delta] of Object.entries({ slime: 2, cat: -2, fox: 3 }))
        for (const c of M[r].cards)
            if (c.op !== 'awake')
                c.b = Math.max(1, c.b + delta);
    const LEGACY_DESCS = Object.fromEntries(Object.entries(M).map(([r, m]) => [r, m.cards.map(c => c.desc)]));
    const LEGACY_BIDS = Object.fromEntries(Object.entries(M).map(([r, m]) => [r, m.cards.map(c => c.b)]));
    for (const [r, delta] of Object.entries({ slime: -2, cat: 1, fox: -1, rabbit: -1 }))
        for (const c of M[r].cards)
            if (c.op !== 'awake')
                c.b = Math.max(1, c.b + delta);
    M.fox.trait = '每輪前3張牌各獲得1層幻力（怒焰不增加）。上限9層，未出牌時減1層。';
    M.fox.buffs[2] = '每輪開始幻力＋1；未出牌也不衰減（與覺醒疊加）';
    M.fox.cards[4].desc = '每3層幻力使對手下一張出價−2（最多4）。';
    M.fox.cards[5].desc = '不觸發被動，消耗全部幻力，每層轉換1.5出價（向下取整）。';
    M.fox.cards[7].desc = '本局每輪前3張牌各獲得2層幻力（怒焰除外），不衰減；上限12，可與上限天賦疊加至14。';
    M.slime.cards[7].desc = '本局複製效果提升至200%；每輪首張複製牌消耗−1，可與專屬強化疊加至−2；立即複製一張手牌。';
    const V6_BIDS = Object.fromEntries(Object.entries(M).map(([r, m]) => [r, m.cards.map(c => c.b)]));
    const V6_DESCS = Object.fromEntries(Object.entries(M).map(([r, m]) => [r, m.cards.map(c => c.desc)]));
    const V7_TUNE = { slime: 2, cat: 3, fox: 0, rabbit: 0, deer: 3 };
    for (const [r, n] of Object.entries(V7_TUNE))
        for (const c of M[r].cards)
            if (c.op !== 'awake')
                c.b = Math.max(1, c.b + n);
    for (const i of [0, 2, 5])
        M.deer.cards[i].b++;
    M.slime.cards[3].desc = M.slime.cards[3].desc.replace('1競標幣', '2競標幣');
    M.fox.cards[1].desc = M.fox.cards[1].desc.replace('1競標幣', '2競標幣');
    M.rabbit.cards[6].desc = M.rabbit.cards[6].desc.replace('1競標幣', '2競標幣');
    const V7_BIDS = Object.fromEntries(Object.entries(M).map(([r, m]) => [r, m.cards.map(c => c.b)]));
    for (const i of [0, 1, 2, 3, 4, 5, 6, 8, 9])
        M.rabbit.cards[i].b++;
    const staples = { slime: [0, 2, 4], cat: [0, 2, 5], fox: [0, 2, 3], rabbit: [0, 1, 3], deer: [0, 1, 4] };
    const T = [["時光懷錶", 3, "每位玩家觸發骰點加成時額外出價＋3；全員每張牌消耗＋1", "variety", 0, "tax"], ["星舞寶匣", 2, "每位玩家首張牌出價＋2", "first", 1], ["星城水晶球", 3, "本輪骰點≤3時，每位玩家首張牌出價＋3；全員每張牌基本出價＋1", "low", 2, "bidUp"], ["晨曦羽筆", 2, "結算時每剩餘3資源出價＋1（最多3）", "save", 3], ["流光沙漏", 2, "每位玩家首次成功抵銷對手減益時出價＋3", "guard", 4], ["花印信箋", 1, "每位玩家首張牌出價＋3", "first3", 5], ["旋律留聲機", 2, "每位玩家首次連續使用同名牌出價＋3", "repeat", 6], ["金葉鑰匙", 2, "結算時每剩餘3資源出價＋1（最多3）", "save", 7], ["秘法之書", 3, "每位玩家觸發骰點加成時額外出價＋3；全員每張牌基本出價－1（最低0）", "variety", 8, "bidDown"], ["幻星提燈", 2, "每位玩家首次連續使用同名牌出價＋3", "repeat", 9], ["幻蝶金籠", 2, "每位玩家首次抽牌效果出價＋2", "draw", 10], ["王者冠冕", 4, "全員每張牌基本出價＋1", "plain", 11, "bidUp"], ["星輝茶盞", 2, "每位玩家首次觸發專屬被動時出價＋3", "trait", 12], ["星露香瓶", 2, "每位玩家首張牌出價＋2", "first", 13], ["星環儀", 3, "每位玩家首次觸發專屬被動時出價＋3；全員每張牌消耗－1（最低1）", "trait", 14, "discount"], ["幻夢手鏡", 2, "每位玩家首次成功抵銷對手減益時出價＋3", "guard", 15], ["月華摺扇", 2, "每位玩家首張牌出價＋2", "third", 16], ["獨角獸雕像", 1, "無額外規則", "plain", 17], ["金弦提琴", 2, "每位玩家首次抽牌效果出價＋2", "draw", 18], ["夢幻城堡", 4, "全員本輪開始額外獲得2資源", "plain", 19, "fund"], ["絢光蝶飾", 3, "本輪骰點≤3時，每位玩家首張牌出價＋3；全員本輪開始額外抽1張牌", "low", 20, "draw"], ["極光水晶", 3, "每位玩家觸發骰點加成時額外出價＋3；全員每張牌消耗＋1", "variety", 21, "tax"], ["晨光晶蓮", 3, "每位玩家首次觸發專屬被動時出價＋3；全員每張牌消耗－1（最低1）", "trait", 22, "discount"], ["月影星盞", 2, "每位玩家首張牌出價＋2", "first", 23], ["月影吊飾", 2, "每位玩家首張牌出價＋2", "third", 24], ["流光膠卷", 2, "每位玩家首次抽牌效果出價＋2", "draw", 25], ["幻夢面具", 2, "每位玩家首次成功抵銷對手減益時出價＋3", "guard", 26], ["森林契卷", 2, "每位玩家首張牌出價＋2", "third", 27], ["絨語鈴結", 2, "每位玩家首張牌出價＋2", "first", 28], ["星眠捕夢網", 2, "每位玩家首次連續使用同名牌出價＋3", "repeat", 29]];
    const TALENTS = {
        rest: { name: '疲憊之心', skill: '此刻歇息', desc: '每局一次，獲得4點資源。' },
        quiet: { name: '紛擾之心', skill: '無聲領域', desc: '每局一次，獲得2次減益防護，並增加3點出價。' },
        warm: { name: '牽絆之心', skill: '未盡溫柔', desc: '每局一次，抽2張牌並獲得2點資源。' },
        restart: { name: '迷途之心', skill: '重新啟程', desc: '每局一次，抽3張牌。' },
        release: { name: '烈焰之心', skill: '情緒解放', desc: '每局一次，增加8點出價。' },
        free: { name: '自由之心', skill: '無拘幻想', desc: '每局一次，隨機獲得4資源、抽3張牌、增加8出價，或獲得2次減益防護並增加3出價。' }
    };
    const talentIds = Object.keys(TALENTS);
    const DICE = { any: '不限', even: '偶數', odd: '奇數', low: '1～5', high: '6～10', mid: '4～7' };
    const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
    function rand(g) { g.seed = (Math.imul(g.seed, 1664525) + 1013904223) >>> 0; return g.seed / 4294967296; }
    function shuffle(g, a) { for (let i = a.length - 1; i > 0; i--) {
        let j = Math.floor(rand(g) * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    } return a; }
    function card(g, r, i, copy = false) { return { r, i, id: ++g.uid, copy }; }
    const def = c => M[c.r].cards[c.i];
    function deck(g, r) { let a = []; for (let i = 0; i < 10; i++)
        for (let j = 0; j < (i === 7 ? 1 : staples[r].includes(i) ? 5 : 4); j++)
            a.push(card(g, r, i)); return shuffle(g, a); }
    function player(g, r, talent) { return { r, talent, rulesVersion: g.rulesVersion, ...(r === 'deer' ? { vow: null, vowDone: false, vowLocked: false, vowDraw: 0, vowPrevious: false } : {}), reasonUsed: false, buffChoices: {}, buffOffers: {}, traitRewarded: false, fund: 10, bidCoins: g.rulesVersion >= 7 ? 24 : 20, paid: 0, ...(g.rulesVersion >= 7 ? { bidCount: 0 } : {}), energy: 0, mode: "eco", switchUsed: 0, overUsed: false, lastIncome: null, hand: [], deck: deck(g, r), discard: [], score: 0, tieCoins: 0, won: [], bid: 0, stack: 0, awake: false, discount: 0, guard: 0, guardUsed: 0, tax: 0, weak: 0, bypass: 0, future: 0, boost: 0, preserve: false, keep: 0, amp: 0, copyUsed: 0, copyPlayed: 0, copyMade: 0, discardCount: 0, discardTriggers: 0, manual: false, last: null, lastOriginal: null, played: 0, types: [], bonus: false, copyDiscount: false, copyBonus: false, log: [] }; }
    function note(g, i, s) { g.events.push({ i, s }); if (g.events.length > 100)
        g.events.shift(); }
    const BASE_INCOME = 4, FUND_CAP = 20;
    function interest(fund) { return Math.min(3, Math.floor(Math.max(0, fund) / 5)); }
    function income(p) { if (p.rulesVersion >= 9)
        return { base: 4, interest: 0, extra: 0, total: 4, actual: Math.min(4, 20 - p.fund) }; const base = BASE_INCOME, bonus = interest(p.fund), extra = p.future + (Object.values(p.buffChoices).includes('reserve') ? 1 : 0); return { base, interest: bonus, extra, total: base + bonus + extra, actual: Math.min(FUND_CAP - p.fund, base + bonus + extra) }; }
    function gain(p, n) { p.fund = clamp(p.fund + n, 0, 20); }
    function draw(g, p, n) { let drawn = 0; while (n-- && p.hand.length < 12) {
        if (!p.deck.length) {
            p.deck = shuffle(g, p.discard.splice(0).filter(c => !c.copy && c.i !== 7));
        }
        if (!p.deck.length)
            break;
        p.hand.push(p.deck.pop());
        drawn++;
    } return drawn; }
    function start(a, b, seed = Date.now(), ta = "rest", tb = "rest", rulesVersion = 8) { let g = { seed: seed >>> 0, uid: 0, round: 0, rulesVersion, dice: 1, t: null, players: [], turn: 0, first: 0, stop: [false, false], phase: 'play', events: [], history: [], playedCards: [], result: null, actions: 0, treasures: [] }; g.players = [player(g, a, TALENTS[ta] ? ta : "rest"), ...(Array.isArray(b) ? b : [b]).map((r, i) => player(g, r, TALENTS[Array.isArray(tb) ? tb[i] : tb] ? (Array.isArray(tb) ? tb[i] : tb) : "rest"))]; g.first = Math.floor(rand(g) * g.players.length); for (const p of g.players) {
        draw(g, p, 5);
    } begin(g); return g; }
    const MILESTONES = [3, 6, 9, 12];
    function hasBuff(p, n) { return Object.values(p.buffChoices).includes('s' + n); }
    function buffPool(p, n) { const trigger = { slime: '每輪首次使用複製牌', cat: '每輪首次主動或技能捨牌', fox: '每輪首次出牌', rabbit: '每輪首次出牌', deer: '每輪首張牌' }[p.r]; return [...MILESTONES.filter(k => k <= n || k === 6 && n === 3).map(k => ({ id: 's' + k, name: ['專屬強化', '專屬進階', '專屬精通', '專屬共鳴'][MILESTONES.indexOf(k)], desc: p.r === 'fox' && k === 9 && !(p.rulesVersion >= 6) ? '即使本輪未出牌也不減少幻力' : M[p.r].buffs[MILESTONES.indexOf(k)] })), { id: 'fund', name: '資源回流', desc: trigger + '時獲得1資源' }, { id: 'draw', name: '靈巧調度', desc: trigger + '時抽1張牌' }, { id: 'bid', name: '競珍增幅', desc: trigger + '時額外出價＋2' }, { id: 'reserve', name: '森林饋贈', desc: '每輪開始額外獲得1資源（選擇時立即獲得1資源）' }, { id: 'opening', name: '先聲奪人', desc: '每輪首張牌額外出價＋2' }].filter(b => !Object.values(p.buffChoices).includes(b.id)); }
    function makeOffers(g, p) { let pool = buffPool(p, g.round), special = pool.filter(b => b.id.startsWith('s')); let first = special.length ? special[Math.floor(rand(g) * special.length)] : pool[Math.floor(rand(g) * pool.length)]; p.buffOffers[g.round] = shuffle(g, [first, ...shuffle(g, pool.filter(b => b.id !== first.id)).slice(0, 2)]); }
    function buffOptions(p, n) { return p.buffOffers[n] || []; }
    function traitReward(g, p) { if (p.traitRewarded)
        return; p.traitRewarded = true; const choices = Object.values(p.buffChoices); if (choices.includes('fund'))
        gain(p, 1); if (choices.includes('draw') && draw(g, p, 1))
        bonus(g, p, 'draw', 2); if (choices.includes('bid'))
        p.bid += 2; }
    function startRoundTrait(g, p) { if (p.r === 'deer' && p.vowPrevious && hasBuff(p, 6))
        addGuard(p, 1); if (p.r === 'rabbit' && hasBuff(p, 6))
        charge(p, 2); if (p.r === 'fox')
        stacks(g, p, (hasBuff(p, 3) ? 1 : 0) + (hasBuff(p, 12) ? 2 : 0) + (g.rulesVersion >= 6 && hasBuff(p, 9) ? 1 : 0)); }
    function chooseBuff(g, i, k) { if (g.phase !== 'buff' || ![0, 1, 2].includes(k) || !MILESTONES.includes(g.round) || g.players[i].buffChoices[g.round] !== undefined)
        return false; let p = g.players[i], b = buffOptions(p, g.round)[k]; if (!b)
        return false; p.buffChoices[g.round] = b.id; if (b.id === 'reserve')
        gain(p, 1); note(g, i, '回合增益：' + b.desc); if (g.players.every(a => a.buffChoices[g.round] !== undefined)) {
        for (const a of g.players)
            startRoundTrait(g, a);
        g.phase = 'play';
    } return true; }
    function aiBuff(g, i) { return Math.floor(rand(g) * 3); }
    function cap(g, p) { return g.rulesVersion >= 6 ? (p.awake ? 12 : 9) + (hasBuff(p, 6) ? 2 : 0) : p.awake ? 12 : 9 + (hasBuff(p, 6) ? 2 : 0); }
    function foxGain(g, p, c) { return g.rulesVersion >= 6 ? (p.played < 3 && def(c).op !== 'stackBurst' ? (p.awake ? 2 : 1) : 0) : p.awake ? 2 : 1; }
    function foxBurst(g, n) { return g.rulesVersion >= 6 ? Math.floor(n * 1.5) : n * 2; }
    function stacks(g, p, n) { p.stack = clamp(p.stack + n, 0, cap(g, p)); }
    function begin(g) { if (g.rulesVersion >= 9)
        return easyBegin(g); g.round++; g.phase = 'play'; g.stop = g.players.map(() => false); g.turn = g.priority = (g.first + g.round - 1) % g.players.length; g.actions = 0; g.lastAction = null; g.dice = 1 + Math.floor(rand(g) * 10); if (!g.treasures.length)
        g.treasures = shuffle(g, T.map((_, i) => i)); g.t = T[g.treasures.pop()]; for (let i = 0; i < g.players.length; i++) {
        let p = g.players[i];
        if (g.round > 1) {
            p.bidCoins += g.rulesVersion >= 7 ? 8 : 5;
            p.lastIncome = income(p);
            gain(p, p.lastIncome.total);
            note(g, i, `收入：基本＋${p.lastIncome.base}｜利息＋${p.lastIncome.interest}${p.lastIncome.extra ? '｜額外＋' + p.lastIncome.extra : ''}｜實際入帳＋${p.lastIncome.actual}`);
            p.future = 0;
            draw(g, p, g.rulesVersion >= 2 ? 2 : 3);
            if (p.r === 'deer' && p.vowDraw) {
                draw(g, p, p.vowDraw);
                p.vowDraw = 0;
            }
        }
        if (p.r === 'deer') {
            p.vow = null;
            p.vowDone = false;
            p.vowLocked = false;
        }
        p.bid = 0;
        p.paid = 0;
        if (g.rulesVersion >= 7)
            p.bidCount = 0;
        p.switchUsed = 0;
        p.overUsed = false;
        p.guard = 0;
        p.guardUsed = 0;
        if (!(g.rulesVersion >= 2)) {
            p.tax = 0;
            p.weak = 0;
            p.bypass = 0;
            p.discount = p.awake && p.r === 'cat' ? Math.min(3, p.discount) : 0;
            p.boost = 0;
            p.amp = 0;
        }
        p.preserve = false;
        p.keep = 0;
        p.copyUsed = 0;
        p.copyPlayed = 0;
        p.copyMade = 0;
        p.discardCount = 0;
        p.discardTriggers = 0;
        p.manual = false;
        if (!(g.rulesVersion >= 2)) {
            p.last = null;
            p.lastOriginal = null;
        }
        p.played = 0;
        if (g.rulesVersion >= 3)
            p.cardSinceBid = false;
        p.types = [];
        p.bonus = false;
        p.copyDiscount = false;
        p.copyBonus = false;
        p.traitRewarded = false;
        if (g.t[5] === 'fund')
            gain(p, 2);
        if (g.t[5] === 'draw')
            draw(g, p, 1);
    } if (MILESTONES.includes(g.round)) {
        g.phase = 'buff';
        for (const p of g.players)
            makeOffers(g, p);
    }
    else
        for (const p of g.players)
            startRoundTrait(g, p); note(g, -1, `第${g.round}輪：${g.t[0]}（${g.t[1]}分）・骰點${g.dice}`); }
    function deerReward(g, p, kind) {
        if (p.r !== 'deer' || p.vowDone || p.vow !== kind)
            return false;
        p.vowDone = true;
        let extra = Number(hasBuff(p, 3)), i = g.players.indexOf(p);
        if (kind === 'harvest')
            p.future = Math.min(10, p.future + 2 + Number(p.awake) + extra);
        if (kind === 'mercy')
            p.vowDraw = 1 + Number(p.awake) + extra;
        if (kind === 'glory')
            p.bid += 3 + (p.awake ? 2 : 0) + extra;
        if (hasBuff(p, 12))
            p.bidCoins++;
        note(g, i, '森林誓約・' + VOWS[kind] + '完成');
        return true;
    }
    function diceOK(g, c) { let d = g.dice, k = def(c).d; return k === 'any' || k === 'even' && d % 2 === 0 || k === 'odd' && d % 2 === 1 || k === 'low' && d <= 5 || k === 'high' && d >= 6 || k === 'mid' && d >= 4 && d <= 7; }
    function diceBonus(g, p, c) { if (g.rulesVersion >= 9)
        return 0; return g.rulesVersion >= 2 ? (p.bypass ? 2 : def(c).d !== 'any' && diceOK(g, c) ? 1 : 0) : 0; }
    function mustOpen(g, i) { if (g.rulesVersion >= 9)
        return false; let p = g.players[i]; return g.rulesVersion >= 4 && g.priority === i && !p.paid && availableCoins(p) >= minBid(g, p); }
    function canPlayCard(g, p) { if (g.rulesVersion >= 9)
        return !p.cardSinceBid && availableCoins(p) > 0; return g.rulesVersion >= 3 ? !p.cardSinceBid && availableCoins(p) >= minBid(g, p) : g.rulesVersion === 2 ? p.played < 1 : true; }
    function worldBid(g) { return g.t[5] === 'bidUp' ? 1 : g.t[5] === 'bidDown' ? -1 : 0; }
    function price(g, p, c) { if (g.rulesVersion >= 9)
        return easyDef(c, p).c; let off = (p.r === 'rabbit' && p.mode === 'eco' && def(c).op !== 'awake' ? 1 : 0) + p.discount + (c.copy && p.r === 'slime' && !p.copyDiscount && (hasBuff(p, 3) || p.awake) ? (g.rulesVersion >= 6 ? Number(hasBuff(p, 3)) + Number(p.awake) : 1) : 0); return Math.max(1, def(c).c - off + (g.t[5] === 'tax' ? 1 : g.t[5] === 'discount' ? -1 : 0)) + p.tax; }
    function eligible(c) { return c && !c.copy && c.i !== 7; }
    const DROP_OPS = ['sleepInvest', 'discardDraw', 'recover', 'tax', 'bypass', 'discardFund', 'discardGuard'];
    function targets(g, i, c) {
        const p = g.players[i], op = def(c).op, others = p.hand.filter(x => x.id !== c.id), orig = others.filter(eligible);
        let a = [{ card: c.id }];
        if (op === 'copyHand' || op === 'keep' || op === 'awake' && p.r === 'slime' && !p.awake && !c.copy) {
            a = orig.map(x => ({ card: c.id, target: x.id }));
            if (op === 'awake' && !a.length)
                a = [{ card: c.id }];
        }
        if (op === 'copyDiscard')
            a = p.discard.filter(eligible).map(x => ({ card: c.id, target: x.id }));
        if (op === 'eat')
            a = others.filter(x => x.copy).map(x => ({ card: c.id, target: x.id }));
        if (DROP_OPS.includes(op)) {
            a = orig.map(x => ({ card: c.id, drop: [x.id] }));
            if (op === 'discardFund')
                for (let j = 0; j < orig.length; j++)
                    for (let k = j + 1; k < orig.length; k++)
                        a.push({ card: c.id, drop: [orig[j].id, orig[k].id] });
            if (op === 'recover') {
                let old = p.discard.filter(eligible);
                if (old.length)
                    a = a.flatMap(x => old.map(y => ({ ...x, target: y.id })));
                else
                    return [];
            }
        }
        if (op === 'peek') {
            a = p.deck.slice(-3).reverse().map(x => ({ card: c.id, target: x.id }));
            if (!a.length && p.discard.some(eligible))
                a = [{ card: c.id }];
        }
        if (op === 'deerReturn')
            a = p.discard.filter(eligible).map(x => ({ card: c.id, target: x.id }));
        if (['tax', 'stackWeak', 'copyEnemy', 'rbJam', 'deerThorn', 'deerBind'].includes(op)) {
            let foes = g.players.map((q, j) => j).filter(j => j !== i && (op !== 'copyEnemy' || eligible(g.players[j].lastOriginal)));
            a = a.flatMap(x => foes.map(foe => ({ ...x, foe })));
        }
        return a;
    }
    function legal(g, i) { if (g.rulesVersion >= 9)
        return easyLegal(g, i); if (g.phase !== 'play' || g.turn !== i || g.stop[i])
        return []; const p = g.players[i], a = []; if (canPlayCard(g, p))
        for (const c of p.hand) {
            if (price(g, p, c) > p.fund || (!(g.rulesVersion >= 2) && !diceOK(g, c) && !p.bypass) || p.r === 'rabbit' && p.mode === 'over' && def(c).op === 'rbBlast' && p.energy < 3)
                continue;
            a.push(...targets(g, i, c));
        } if (p.r === 'slime' && p.copyUsed < (hasBuff(p, 9) ? 3 : 2) && p.copyMade < 4 && p.hand.length < 12) {
        for (const c of [...p.hand.filter(eligible), ...(eligible(p.lastOriginal) ? [p.lastOriginal] : [])])
            a.push({ special: 'copy', target: c.id });
    } if (p.r === 'cat' && !p.manual)
        for (const c of p.hand.filter(eligible))
            a.push({ special: 'drop', target: c.id }); if (p.r === 'rabbit' && p.switchUsed < switchLimit(p) && (p.mode === 'over' || p.energy > 0))
        a.push({ special: 'switch' }); if (p.r === 'deer' && !p.vowLocked && !p.vow)
        for (const vow of Object.keys(VOWS))
            a.push({ special: 'vow', vow }); if (!p.reasonUsed)
        a.push({ special: 'reason' }); for (let n = minBid(g, p); n <= availableCoins(p); n++)
        a.push({ special: 'bid', amount: n }); if (!mustOpen(g, i))
        a.push({ special: 'stop' }); return a; }
    function bonus(g, p, k, n) { if (!p.bonus && g.t[3] === k) {
        p.bid += n;
        p.bonus = true;
    } }
    function discardCard(p, c) { if (c && !c.copy && c.i !== 7)
        p.discard.push(c); }
    function remove(p, id) { let k = p.hand.findIndex(c => c.id === id); return k < 0 ? null : p.hand.splice(k, 1)[0]; }
    function sacrifice(g, p, id) { let c = p.hand.find(x => x.id === id); if (!eligible(c))
        return false; remove(p, id); discardCard(p, c); p.discardCount++; if (p.r === 'cat')
        traitReward(g, p); if (p.r === 'cat' && p.discardTriggers < (hasBuff(p, 6) ? 3 : 2)) {
        p.discardTriggers++;
        p.discount = Math.min(3, p.discount + 1);
        bonus(g, p, 'trait', 3);
        if (p.discardTriggers === 1) {
            if (hasBuff(p, 3))
                draw(g, p, 1);
            if (hasBuff(p, 9))
                gain(p, 2);
            if (p.awake)
                draw(g, p, 1);
        }
        if (p.awake)
            gain(p, 1);
        if (hasBuff(p, 12))
            p.bid += 2;
    } return true; }
    function copy(g, p, c) { if (!eligible(c) || p.copyMade >= 4 || p.hand.length >= 12)
        return false; p.hand.push(card(g, c.r, c.i, true)); p.copyMade++; bonus(g, p, 'trait', 3); return true; }
    const BLOCK_CAP = 2;
    function addGuard(p, n) { p.guard = Math.min(BLOCK_CAP - p.guardUsed, p.guard + Math.max(0, n)); }
    function interfere(g, p, e, k, n) { if (n <= 0)
        return false; let after = Math.min(k === 'tax' ? 3 : 8, e[k] + n); if (after <= e[k])
        return false; if (e.guard > 0 && e.guardUsed < BLOCK_CAP) {
        e.guard--;
        e.guardUsed++;
        bonus(g, e, 'guard', 3);
        note(g, g.players.indexOf(e), '抵銷對手減益：' + (k === 'tax' ? '消耗增加' : '出價降低') + '（本輪 ' + e.guardUsed + '/2）');
        return true;
    } e[k] = after; return false; }
    function reduceBid(g, e, n) { if (e.guard > 0 && e.guardUsed < BLOCK_CAP) {
        e.guard--;
        e.guardUsed++;
        bonus(g, e, 'guard', 3);
        note(g, g.players.indexOf(e), '抵銷出價減益');
        return true;
    } e.bid = Math.max(0, e.bid - n); return false; }
    function* perform(g, i, a, interactive = false) {
        if (g.phase !== 'play' || g.turn !== i || g.stop[i])
            return false;
        let p = g.players[i], e = g.players[a.foe ?? g.players.findIndex((q, j) => j !== i)], before = p.bid, oldFund = p.fund, oldHand = p.hand.length, oldGuard = p.guard, oldCoins = p.bidCoins, oldDiscount = p.discount, oldBoost = p.boost, oldFuture = p.future, oldTax = p.tax, oldWeak = p.weak;
        let label = '', playedCard = null, blocked = false, blocker = null, reasonOutcome = null;
        const acts = legal(g, i);
        if (!acts.some(x => JSON.stringify(x) === JSON.stringify(a)))
            return false;
        if (interactive && a.special === 'copy') {
            const choices = [...p.hand.filter(eligible), ...(eligible(p.lastOriginal) ? [p.lastOriginal] : [])];
            a = { ...a, target: yield { kind: 'copy', cards: choices, played: null, lastId: p.lastOriginal?.id } };
        }
        if (interactive && a.special === 'drop') {
            a = { ...a, target: yield { kind: 'drop', cards: p.hand.filter(eligible), played: null } };
        }
        if (p.r === 'deer' && a.special !== 'vow') {
            if (!p.vow)
                p.vow = 'harvest';
            p.vowLocked = true;
        }
        if (a.special === 'vow') {
            p.vow = a.vow;
            p.vowLocked = true;
            label = '森林誓約・' + VOWS[a.vow];
        }
        else if (a.special === 'stop') {
            g.stop[i] = true;
            label = '放棄本輪競標';
        }
        else if (a.special === 'bid') {
            p.paid += a.amount;
            let premium = bidBonus(g, a.amount);
            p.bid += a.amount + premium;
            if (p.r === 'deer' && a.amount >= 8)
                deerReward(g, p, 'glory');
            if (g.rulesVersion >= 7)
                p.bidCount = (p.bidCount || 0) + 1;
            if (g.rulesVersion >= 3)
                p.cardSinceBid = false;
            label = '投入競標幣 ' + a.amount + ' 枚（累計 ' + p.paid + '）' + (premium ? '・大額加成＋' + premium : '');
        }
        else if (a.special === 'switch') {
            p.mode = p.mode === 'eco' ? 'over' : 'eco';
            p.switchUsed++;
            label = '切換至' + (p.mode === 'eco' ? '節能' : '超頻') + '模式';
        }
        else if (a.special === 'reason') {
            p.reasonUsed = true;
            let high = Math.max(0, ...g.players.filter(q => q !== p).map(q => offer(g, q))), behind = offer(g, p) < high;
            let k = p.talent;
            label = '理由技能・' + TALENTS[k].skill;
            if (k === 'free') {
                k = ['rest', 'restart', 'release', 'quiet'][Math.floor(rand(g) * 4)];
                label += '（' + TALENTS[k].skill + '）';
            }
            if (k === 'rest')
                gain(p, 4);
            else if (k === 'quiet') {
                addGuard(p, 2);
                p.bid += 3;
            }
            else if (k === 'warm') {
                draw(g, p, 2);
                gain(p, 2);
            }
            else if (k === 'restart')
                draw(g, p, 3);
            else if (k === 'release')
                p.bid += 8;
            let tree = [...new Set(p.talentTree || [])].slice(0, 4);
            for (const id of tree) {
                switch (id) {
                    case "bid1":
                        p.bid += 1;
                        break;
                    case "bid2":
                        p.bid += 1 + (behind ? 1 : 0);
                        break;
                    case "bid3":
                        if (before === 0 && g.players.every(q => q === p || q.bid === 0))
                            p.bid += 2;
                        break;
                    case "bid4":
                        if (p.paid >= 3)
                            p.bid += 2;
                        break;
                    case "fund1":
                        gain(p, 1);
                        break;
                    case "fund2":
                        gain(p, 1 + (oldFund <= 5 ? 1 : 0));
                        break;
                    case "coin1":
                        p.bidCoins += 1;
                        break;
                    case "future1":
                        p.future = Math.min(10, p.future + 2);
                        break;
                    case "draw1":
                        draw(g, p, 1);
                        break;
                    case "draw2":
                        draw(g, p, 1 + (oldHand <= 3 ? 1 : 0));
                        break;
                    case "discount1":
                        p.discount = Math.min(3, p.discount + 1);
                        break;
                    case "thin1":
                        if (oldHand <= 2)
                            draw(g, p, 2);
                        break;
                    case "guard1":
                        addGuard(p, 1);
                        break;
                    case "boost1":
                        p.boost = Math.min(3, p.boost + 1);
                        break;
                    case "tax1":
                        p.tax = 0;
                        break;
                    case "weak1":
                        p.weak = 0;
                        break;
                    case "rest1":
                        if (oldFund <= 4)
                            gain(p, 2);
                        break;
                    case "rest2":
                        if (oldFund >= 10)
                            draw(g, p, 1);
                        break;
                    case "rest3":
                        if (oldCoins >= 8)
                            p.discount = Math.min(3, p.discount + 1);
                        break;
                    case "rest4":
                        if (oldHand <= 3)
                            p.bid += 2;
                        break;
                    case "quiet1":
                        if (oldGuard === 0)
                            p.bid += 1;
                        break;
                    case "quiet2":
                        if (oldGuard > 0)
                            draw(g, p, 1);
                        break;
                    case "quiet3":
                        if (oldFund <= 5)
                            gain(p, 2);
                        break;
                    case "quiet4":
                        if (p.guardUsed > 0)
                            p.bidCoins += 2;
                        break;
                    case "warm1":
                        if (oldHand <= 4)
                            gain(p, 1);
                        break;
                    case "warm2":
                        if (oldFund <= 6)
                            draw(g, p, 1);
                        break;
                    case "warm3":
                        if (behind)
                            p.bid += 2;
                        break;
                    case "warm4":
                        p.future = Math.min(10, p.future + 1);
                        p.bidCoins += 1;
                        break;
                    case "restart1":
                        if (oldHand <= 3)
                            draw(g, p, 1);
                        break;
                    case "restart2":
                        if (oldFund <= 5)
                            p.discount = Math.min(3, p.discount + 2);
                        break;
                    case "restart3":
                        if (p.played > 0)
                            p.bid += 2;
                        break;
                    case "restart4":
                        if (g.round >= 6)
                            gain(p, 2);
                        break;
                    case "release1":
                        if (behind)
                            p.bid += 2;
                        break;
                    case "release2":
                        if (oldFund <= 4)
                            gain(p, 2);
                        break;
                    case "release3":
                        if (oldHand <= 3)
                            draw(g, p, 1);
                        break;
                    case "release4":
                        if (p.paid >= 5)
                            p.bidCoins += 2;
                        break;
                    case "free1":
                        if (k === "rest")
                            gain(p, 2);
                        break;
                    case "free2":
                        if (k === "restart")
                            draw(g, p, 1);
                        break;
                    case "free3":
                        if (k === "release")
                            p.bid += 2;
                        break;
                    case "free4":
                        if (k === "quiet")
                            p.bidCoins += 2;
                        break;
                }
            }
            if (tree.length)
                note(g, i, '心契強化已結算（依各節點條件及上限）');
            let changes = { bid: p.bid - before, fund: p.fund - oldFund, draw: p.hand.length - oldHand, guard: p.guard - oldGuard, coins: p.bidCoins - oldCoins }, parts = [];
            if (changes.bid)
                parts.push('出價＋' + changes.bid);
            if (changes.fund)
                parts.push('資源＋' + changes.fund);
            if (changes.draw)
                parts.push('抽牌＋' + changes.draw);
            if (changes.guard)
                parts.push('防護＋' + changes.guard);
            if (changes.coins)
                parts.push('競標幣＋' + changes.coins);
            if (p.discount > oldDiscount)
                parts.push('下張牌消耗−' + (p.discount - oldDiscount));
            if (p.boost > oldBoost)
                parts.push('下張牌出價＋' + (p.boost - oldBoost));
            if (p.future > oldFuture)
                parts.push('下輪資源＋' + (p.future - oldFuture));
            if (p.tax < oldTax)
                parts.push('已清除額外消耗');
            if (p.weak < oldWeak)
                parts.push('已清除出價減益');
            if (!parts.length)
                parts.push('技能已結算；延後或條件效果以心契設定為準');
            reasonOutcome = { name: TALENTS[p.talent].skill, rolled: k, ...changes, summary: parts.join('｜') };
            p.reasonOutcome = reasonOutcome;
        }
        else if (a.special === 'copy') {
            let c = p.hand.find(x => x.id === a.target) || (p.lastOriginal?.id === a.target ? p.lastOriginal : null);
            if (copy(g, p, c)) {
                p.copyUsed++;
                label = '主動複製：' + def(c).n;
            }
        }
        else if (a.special === 'drop') {
            p.manual = true;
            let c = p.hand.find(x => x.id === a.target);
            label = '主動捨棄：' + def(c).n;
            sacrifice(g, p, a.target);
            draw(g, p, 1);
            p.bidCoins += g.rulesVersion >= 7 ? 2 : 1;
        }
        else {
            let c = p.hand.find(x => x.id === a.card), d = def(c), cost = price(g, p, c), multi = c.copy ? (p.awake && p.r === 'slime' ? 2 : 1.5) + p.amp + (hasBuff(p, 12) && p.r === 'slime' && !p.copyBonus ? .5 : 0) : 1;
            let amp = n => Math.ceil(n * multi), rollBonus = diceBonus(g, p, c);
            if (p.bypass)
                p.bypass = 0;
            p.fund -= cost;
            p.discount = 0;
            p.tax = 0;
            if (c.copy) {
                if (p.r === 'slime')
                    traitReward(g, p);
                p.copyPlayed++;
                if (g.rulesVersion >= 2)
                    p.copyBank = Math.min(3, (p.copyBank || 0) + 1);
                p.amp = 0;
                p.copyDiscount = true;
                p.copyBonus = true;
            }
            remove(p, c.id);
            let rbOver = p.r === 'rabbit' && p.mode === 'over' && p.energy > 0, rbOwn = p.r === 'rabbit' && c.r === 'rabbit';
            if (c.r === 'rabbit') {
                c.usedMode = rbOver ? 'over' : 'eco';
                c.usedAwake = p.awake;
            }
            if (p.r === 'rabbit' && d.op !== 'awake') {
                traitReward(g, p);
                bonus(g, p, 'trait', 3);
                if (rbOver) {
                    charge(p, -1);
                    p.bid += p.awake ? 4 : 3;
                    if (!p.overUsed && hasBuff(p, 12))
                        p.bid += 3;
                    p.overUsed = true;
                }
                else
                    charge(p, p.awake ? 2 : 1);
            }
            p.bid += Math.max(0, baseBid(g, c) + worldBid(g) + p.boost - p.weak) + rollBonus;
            if (g.rulesVersion >= 2) {
                p.boost = 0;
                if (rollBonus) {
                    note(g, i, '骰點加成：出價＋' + rollBonus);
                    bonus(g, p, 'variety', 3);
                }
            }
            if (!c.copy && p.r === c.r && c.i !== 7 && p.deckUpgrades?.includes(c.i) && !p.upgradeUsed.includes(c.i)) {
                p.upgradeUsed.push(c.i);
                p.bid++;
                note(g, i, '織絨強化：' + d.n + ' 額外出價＋1');
            }
            p.weak = 0;
            if (p.r === 'fox') {
                traitReward(g, p);
                stacks(g, p, foxGain(g, p, c));
                bonus(g, p, 'trait', 3);
            }
            if (p.r === 'deer' && !p.played) {
                traitReward(g, p);
                if (hasBuff(p, 9))
                    p.bid += 2;
            }
            p.played++;
            if (g.rulesVersion >= 3)
                p.cardSinceBid = true;
            if (p.played === 1) {
                if (Object.values(p.buffChoices).includes('opening'))
                    p.bid += 2;
                bonus(g, p, 'first', 2);
                bonus(g, p, 'first3', 3);
                if (g.dice <= 3)
                    bonus(g, p, 'low', 3);
            }
            if (g.rulesVersion >= 2 && p.played === 1)
                bonus(g, p, 'third', 2);
            else if (p.played === 3)
                bonus(g, p, 'third', 3);
            if (!p.types.includes(d.n))
                p.types.push(d.n);
            if (p.types.length >= 3)
                bonus(g, p, 'variety', 4);
            if (p.last && def(p.last).n === d.n)
                bonus(g, p, 'repeat', 3);
            if (interactive) {
                let pick, choices;
                const op = d.op;
                if (DROP_OPS.includes(op)) {
                    choices = p.hand.filter(eligible);
                    if (choices.length) {
                        pick = yield { kind: 'drop', cards: choices, played: c };
                        a = { ...a, drop: [pick] };
                        if (op === 'discardFund') {
                            choices = choices.filter(x => x.id !== pick);
                            if (choices.length) {
                                let second = yield { kind: 'drop', cards: choices, played: c, optional: true, chosen: 1 };
                                if (second !== null)
                                    a.drop.push(second);
                            }
                        }
                    }
                    else
                        a = { ...a, drop: [] };
                }
                if (op === 'copyHand' || op === 'keep' || op === 'awake' && p.r === 'slime' && !p.awake && !c.copy) {
                    choices = p.hand.filter(eligible);
                    a = { ...a, target: choices.length ? (yield { kind: 'copy', cards: choices, played: c }) : undefined };
                }
                if (op === 'copyDiscard') {
                    choices = p.discard.filter(eligible);
                    a = { ...a, target: choices.length ? (yield { kind: 'copyDiscard', cards: choices, played: c }) : undefined };
                }
                if (op === 'eat') {
                    choices = p.hand.filter(x => x.copy);
                    a = { ...a, target: choices.length ? (yield { kind: 'eat', cards: choices, played: c }) : undefined };
                }
                if (op === 'copyEnemy') {
                    let foes = g.players.map((q, j) => j).filter(j => j !== i && eligible(g.players[j].lastOriginal));
                    if (foes.length) {
                        let picked = yield { kind: 'copyEnemy', foes, cards: foes.map(j => g.players[j].lastOriginal), played: c };
                        a = { ...a, foe: picked };
                        e = g.players[picked];
                    }
                }
                if (op === 'deerReturn') {
                    choices = p.discard.filter(eligible);
                    if (choices.length)
                        a = { ...a, target: yield { kind: 'recover', cards: choices, played: c } };
                }
                if (op === 'tax' || op === 'stackWeak' || op === 'rbJam' || op === 'deerThorn' || op === 'deerBind') {
                    let foes = g.players.map((q, j) => j).filter(j => j !== i);
                    if (foes.length) {
                        let picked = yield { kind: 'foe', foes, played: c };
                        a = { ...a, foe: picked };
                        e = g.players[picked];
                    }
                }
            }
            if (d.op === 'recover' && interactive && a.drop?.length) {
                let choices = p.discard.filter(eligible);
                if (choices.length) {
                    let id = yield { kind: 'recover', cards: choices, played: c };
                    let k = p.discard.findIndex(x => x.id === id);
                    if (k >= 0 && p.hand.length < 12)
                        p.hand.push(p.discard.splice(k, 1)[0]);
                    a = { ...a, target: undefined };
                }
            }
            let drops = (a.drop || []).filter(id => sacrifice(g, p, id)).length;
            if (d.op === 'peek') {
                if (!p.deck.length)
                    p.deck = shuffle(g, p.discard.splice(0).filter(eligible));
                let choices = p.deck.slice(-3).reverse();
                if (interactive)
                    a = { ...a, target: choices.length ? (yield { kind: 'peek', cards: choices, played: c }) : undefined };
                else if (!choices.some(x => x.id === a.target))
                    a = { ...a, target: choices[0]?.id };
            }
            let spentStack = 0, spentCopy = false;
            if (d.op === 'stackBurst') {
                spentStack = p.stack;
                p.stack = 0;
            }
            if (d.op === 'eat') {
                let t = p.hand.find(x => x.id === a.target);
                if (t?.copy) {
                    remove(p, t.id);
                    spentCopy = true;
                }
            }
            let doDraw = n => { if (draw(g, p, n))
                bonus(g, p, 'draw', 2); };
            switch (d.op) {
                case 'keep':
                    p.keep = Math.max(p.keep, 2);
                    copy(g, p, p.hand.find(x => x.id === a.target));
                    break;
                case 'amp':
                    doDraw(amp(1));
                    p.amp = Math.min(1, p.amp + .5);
                    break;
                case 'copyHand':
                    copy(g, p, p.hand.find(x => x.id === a.target));
                    break;
                case 'heal':
                    gain(p, amp(1));
                    doDraw(amp(1));
                    p.bidCoins += g.rulesVersion >= 7 ? 2 : 1;
                    break;
                case 'guard':
                    addGuard(p, amp(1));
                    break;
                case 'burst':
                    p.bid += amp(Math.min(9, (g.rulesVersion >= 2 ? (p.copyBank || 0) : p.copyPlayed) * 3));
                    if (g.rulesVersion >= 2)
                        p.copyBank = 0;
                    break;
                case 'copyEnemy':
                    copy(g, p, e.lastOriginal);
                    break;
                case 'eat':
                    if (spentCopy)
                        gain(p, amp(3));
                    break;
                case 'copyDiscard':
                    copy(g, p, p.discard.find(x => x.id === a.target));
                    break;
                case 'sleepInvest':
                    if (drops) {
                        p.future = Math.min(10, p.future + amp(3));
                        doDraw(amp(1));
                    }
                    break;
                case 'discardBid':
                    p.bid += amp(Math.min(12, p.discardCount * 3));
                    break;
                case 'discardDraw':
                    if (drops)
                        doDraw(amp(3));
                    break;
                case 'recover':
                    if (drops) {
                        let k = p.discard.findIndex(x => x.id === a.target);
                        if (k >= 0 && p.hand.length < 12)
                            p.hand.push(p.discard.splice(k, 1)[0]);
                        doDraw(amp(1));
                    }
                    break;
                case 'tax':
                    if (drops)
                        blocked = interfere(g, p, e, 'tax', amp(2));
                    break;
                case 'peek': {
                    let k = p.deck.findIndex(x => x.id === a.target);
                    if (k >= 0 && p.hand.length < 12) {
                        p.hand.push(p.deck.splice(k, 1)[0]);
                        bonus(g, p, 'draw', 2);
                        doDraw(amp(1));
                    }
                    break;
                }
                case 'bypass':
                    if (drops)
                        p.bypass = 1;
                    break;
                case 'discardFund':
                    gain(p, amp(drops * 2));
                    if (drops)
                        doDraw(amp(1));
                    break;
                case 'discardGuard':
                    if (drops)
                        addGuard(p, amp(2));
                    break;
                case 'stack':
                    stacks(g, p, amp(2));
                    break;
                case 'stackInvest':
                    p.bidCoins += g.rulesVersion >= 7 ? 2 : 1;
                    p.future = Math.min(10, p.future + amp(Math.min(4, Math.floor(p.stack / 3) * 2)));
                    break;
                case 'stackDraw':
                    doDraw(amp(Math.min(3, 1 + Math.floor(p.stack / 3))));
                    break;
                case 'preserve':
                    p.preserve = true;
                    if (g.rulesVersion >= 2)
                        stacks(g, p, amp(1));
                    break;
                case 'stackWeak':
                    blocked = interfere(g, p, e, 'weak', amp(Math.min(g.rulesVersion >= 6 ? 4 : 6, Math.floor(p.stack / 3) * 2)));
                    break;
                case 'stackBurst':
                    p.bid += amp(foxBurst(g, spentStack));
                    break;
                case 'stackBoost':
                    p.boost = Math.min(3, p.boost + amp(1));
                    break;
                case 'stackDiscount':
                    if (p.stack >= 5)
                        p.discount = Math.min(3, p.discount + amp(2));
                    break;
                case 'stackGuard':
                    addGuard(p, amp(Math.min(2, Math.floor(p.stack / 3))));
                    break;
                case 'rbPulse':
                    if (rbOver)
                        p.bid += 2;
                    else
                        charge(p, amp(2));
                    break;
                case 'rbJump':
                    doDraw(amp(rbOver ? 1 : 2));
                    if (rbOver)
                        p.bid += 2;
                    break;
                case 'rbFlow':
                    if (rbOver)
                        p.bid += 3;
                    else
                        gain(p, amp(2));
                    break;
                case 'rbSwitch':
                    if (rbOwn)
                        p.mode = rbOver ? 'eco' : p.energy > 0 ? 'over' : 'eco';
                    doDraw(amp(1));
                    break;
                case 'rbShield':
                    addGuard(p, amp(rbOver ? 1 : 2));
                    if (rbOver)
                        p.bid += 2;
                    break;
                case 'rbJam':
                    blocked = rbOver ? reduceBid(g, e, 3) : interfere(g, p, e, 'tax', amp(2));
                    break;
                case 'rbRecover':
                    if (rbOver)
                        charge(p, 2);
                    else {
                        gain(p, amp(2));
                        charge(p, 1);
                        p.bidCoins += g.rulesVersion >= 7 ? 2 : 1;
                    }
                    break;
                case 'rbCompute':
                    doDraw(amp(rbOver ? 1 : 3));
                    if (rbOver)
                        p.bid += 4;
                    break;
                case 'rbBlast':
                    if (rbOver) {
                        charge(p, -2);
                        p.bid += 7;
                    }
                    else
                        charge(p, 3);
                    break;
                case 'deerDraw':
                    doDraw(amp(1));
                    break;
                case 'deerFlow':
                    gain(p, amp(2));
                    break;
                case 'deerEcho':
                    p.bid += amp(p.r === 'deer' && p.vowDone && p.vow === 'glory' ? 4 : 2);
                    break;
                case 'deerThorn':
                    blocked = reduceBid(g, e, amp(3));
                    break;
                case 'deerGrow':
                    gain(p, amp(3));
                    break;
                case 'deerBind':
                    blocked = interfere(g, p, e, 'tax', amp(2));
                    break;
                case 'deerShield':
                    addGuard(p, amp(2));
                    break;
                case 'deerReturn': {
                    let k = p.discard.findIndex(x => x.id === a.target);
                    if (k >= 0 && p.hand.length < 12)
                        p.hand.push(p.discard.splice(k, 1)[0]);
                    break;
                }
                case 'awake':
                    if (!p.awake && c.r === p.r && !c.copy) {
                        p.awake = true;
                        if (p.r === 'slime')
                            copy(g, p, p.hand.find(x => x.id === a.target));
                        note(g, i, '覺醒！' + d.n);
                    }
                    break;
            }
            if (p.r === 'rabbit' && p.energy === 0)
                p.mode = 'eco';
            if (blocked)
                blocker = g.players.indexOf(e);
            p.last = c;
            if (!c.copy)
                p.lastOriginal = c;
            playedCard = { ...c };
            if (g.rulesVersion >= 4)
                playedCard.usedAdult = !!(p.adultForm || (g.rulesVersion === 4 && p.awake));
            delete c.usedMode;
            delete c.usedAwake;
            discardCard(p, c);
            label = (c.copy ? '複製・' : '') + d.n + (blocked ? '（減益遭抵銷）' : '');
        }
        g.lastAction = { i, label, c: playedCard, delta: p.bid - before, fund: p.fund - oldFund, round: g.round, blocked, blocker, reasonOutcome };
        if (playedCard)
            g.playedCards.push({ ...g.lastAction });
        note(g, i, reasonOutcome ? label + '｜' + reasonOutcome.summary : label + (p.bid !== before ? `｜出價＋${p.bid - before}` : '') + (p.fund !== oldFund ? `｜資源${p.fund - oldFund > 0 ? '+' : ''}${p.fund - oldFund}` : ''));
        g.actions++;
        if (g.rulesVersion >= 3 && a.special !== 'bid' && a.special !== 'stop' && g.actions < g.players.length * 60)
            return true;
        let lead = leader(g);
        let active = g.players.map((q, j) => j).filter(j => !g.stop[j]);
        if (g.actions >= g.players.length * 60 || !active.length || active.length === 1 && lead === active[0])
            settle(g);
        else {
            for (let n = 1; n <= g.players.length; n++) {
                let j = (i + n) % g.players.length;
                if (!g.stop[j] && j !== lead) {
                    g.turn = j;
                    break;
                }
            }
        }
        return true;
    }
    const pendingEffects = new WeakMap(), pendingJournal = new WeakMap();
    const clone = x => JSON.parse(JSON.stringify(x));
    function play(g, i, a) { if (g.rulesVersion >= 9)
        return easyPlay(g, i, a); if (g.phase !== 'play')
        return false; let gen = perform(g, i, a, false), r = gen.next(); if (!r.done)
        throw Error('unexpected interactive effect'); return r.value; }
    function progressChoice(g, gen, r) { if (r.done) {
        pendingEffects.delete(g);
        pendingJournal.delete(g);
        delete g.pendingChoice;
        return !!r.value;
    } pendingEffects.set(g, gen); g.pendingChoice = r.value; g.phase = 'choice'; return true; }
    function commit(g, i, request) { if (g.rulesVersion >= 9)
        return easyPlay(g, i, request); if (g.phase !== 'play' || g.turn !== i || g.stop[i] || pendingEffects.has(g))
        return false; let a = legal(g, i).find(x => request.card !== undefined ? x.card === request.card : request.special && x.special === request.special && (request.special !== 'bid' || x.amount === request.amount) && (request.special !== 'vow' || x.vow === request.vow)); if (!a)
        return false; let base = clone(g), gen = perform(g, i, a, true), ok = progressChoice(g, gen, gen.next()); if (ok && g.phase === 'choice')
        pendingJournal.set(g, { base, i, request: clone(request), choices: [] }); return ok; }
    function resolveChoice(g, i, id) { if (g.phase !== 'choice' || g.turn !== i || !pendingEffects.has(g))
        return false; let step = g.pendingChoice, allowed = step.foes || step.cards.map(c => c.id); if (!(id === null && step.optional) && !allowed.includes(id))
        return false; let gen = pendingEffects.get(g), j = pendingJournal.get(g); if (j)
        j.choices.push(id); g.phase = 'play'; return progressChoice(g, gen, gen.next(id)); }
    function settle(g) { if (g.phase !== 'play')
        return; if (g.t[3] === 'save')
        for (const a of g.players)
            a.bid += Math.min(3, Math.floor(a.fund / 3)); let valid = g.players.map((p, i) => i).filter(i => !g.stop[i] && g.players[i].paid > 0 && g.players[i].bid >= g.t[1] * 2), max = valid.length ? Math.max(...valid.map(i => g.players[i].bid)) : 0, ties = valid.filter(i => g.players[i].bid === max), win = ties.length === 1 ? ties[0] : -1, val = g.t[1], coins = 0; if (win < 0) {
        if (max > 0)
            for (const i of ties)
                g.players[i].tieCoins += coins;
        else
            coins = 0;
    }
    else {
        g.players[win].bidCoins -= g.players[win].paid;
        g.players[win].score += val;
        g.players[win].won.push({ name: g.t[0], value: val });
    } for (let j = 0; j < g.players.length; j++) {
        let p = g.players[j];
        if (p.r === 'deer') {
            if (j === win)
                deerReward(g, p, 'harvest');
            else if (p.paid >= 5)
                deerReward(g, p, 'mercy');
            p.vowPrevious = p.vowDone;
        }
    } let spentBy; if (g.rulesVersion >= 7) {
        spentBy = g.players.map((p, i) => i === win ? p.paid : bidLoss(g, p.paid));
        g.players.forEach((p, i) => { if (i !== win)
            p.bidCoins -= spentBy[i]; });
    } g.history.push({ round: g.round, t: g.t[0], value: val, tieCoins: coins, ties, bids: g.players.map(p => p.bid), paid: g.players.map(p => p.paid), spent: win < 0 ? 0 : g.players[win].paid, ...(spentBy ? { spentBy } : {}), balances: g.players.map(p => p.bidCoins), win, scores: g.players.map(p => p.score) }); for (const p of g.players)
        p.paid = 0; note(g, -1, win < 0 ? '本輪無人取得珍寶或積分（電腦對戰不發絨幣）' : '玩家' + (win + 1) + '取得' + g.t[0]); for (const a of g.players) {
        a.guard = 0;
        let keep = g.rulesVersion >= 2 ? 2 + a.keep + (a.r === 'slime' && hasBuff(a, 6) ? 1 : 0) : Math.max(a.keep, a.r === 'slime' && hasBuff(a, 6) ? 1 : 0);
        a.hand = a.hand.filter(c => !c.copy || keep-- > 0);
        if (a.r === 'fox' && !a.awake && !a.preserve && !hasBuff(a, 9) && (!(g.rulesVersion >= 2) || !a.played))
            stacks(g, a, g.rulesVersion >= 2 ? -1 : -2);
    } let top = Math.max(...g.players.map(p => p.score)), leaders = g.players.map((p, i) => i).filter(i => g.players[i].score === top); if (g.round >= 10 && (leaders.length === 1 || g.round === 15)) {
        g.phase = 'done';
        g.winners = leaders;
        g.result = leaders.length === 1 ? leaders[0] : -1;
    }
    else
        g.phase = 'trim'; }
    function trim(g, i, ids) { if (g.phase !== 'trim')
        return false; let p = g.players[i], n = Math.max(0, p.hand.length - 8); if (ids.length !== n || new Set(ids).size !== n || ids.some(id => !p.hand.some(c => c.id === id)))
        return false; for (let id of ids)
        discardCard(p, remove(p, id)); return true; }
    function next(g) { if (g.phase === 'trim' && g.players.every(p => p.hand.length <= 8)) {
        begin(g);
        return true;
    } return false; }
    const value = c => !c ? 0 : c.i === 7 ? 12 : def(c).b + ({ 'stackBurst': 3, 'copyHand': 2, 'copyEnemy': 1, 'discardFund': 2, 'heal': 2, 'awake': 7, 'stack': 2, 'discardDraw': 2, 'peek': 1 }[def(c).op] || 0) - (c.copy ? 0 : 0);
    function autoTrim(g, i) { let p = g.players[i]; return trim(g, i, [...p.hand].sort((a, b) => value(a) - value(b)).slice(0, Math.max(0, p.hand.length - 8)).map(c => c.id)); }
    function ai(g, i, noise = 1) {
        if (g.rulesVersion >= 9)
            return easyAI(g, i, noise);
        let p = g.players[i];
        if (p.r === 'deer' && !p.vowLocked && !p.vow) {
            let cash = availableCoins(p);
            return { special: 'vow', vow: cash >= 15 && g.t[1] >= 2 ? 'glory' : cash >= 7 && g.t[1] === 1 ? 'mercy' : 'harvest' };
        }
        let foe = g.players.map((q, j) => j).filter(j => j !== i).sort((a, b) => g.players[b].bid - g.players[a].bid)[0], e = g.players[foe], acts = legal(g, i).filter(a => a.special !== 'bid'), best = { special: 'stop' }, bestS = -Infinity;
        let rivals = g.players.filter((q, j) => j !== i && !g.stop[j]);
        let highest = Math.max(g.t[1] * 2 - 1, ...rivals.filter(q => q.paid > 0).map(q => offer(g, q)));
        let modern = g.rulesVersion >= 7, min = minBid(g, p), cash = availableCoins(p), need = modern ? bidNeed(g, p, highest + 1) : Math.max(p.paid ? 0 : 1, highest + 1 - offer(g, p)), budget = Math.min(cash, Math.max(modern ? 0 : 1, Math.floor(modern ? (g.t[1] * 3 + 4 + cash * .27 - p.paid + (g.round >= 10 ? 8 : 0)) : g.t[1] * 2 + cash * .22 - p.paid + (g.round >= 10 ? 5 : 0))));
        if (modern) {
            if (cash < min && !p.paid)
                return { special: 'stop' };
            if (cash >= min && (p.cardSinceBid || leader(g) === i)) {
                if (leader(g) === i || need <= budget)
                    return { special: 'bid', amount: Math.max(min, Math.min(cash, need)) };
                if (mustOpen(g, i) || (min <= budget && p.fund >= 2 && p.hand.length > 0 && cash >= min + Math.min(5, min + 1) && highest - offer(g, p) <= p.fund * 2 + 8))
                    return { special: 'bid', amount: min };
                return { special: 'stop' };
            }
            if (cash >= min && need <= budget && (need <= min + 1 || p.fund <= 2 || !p.hand.length || g.round >= 10 && need <= budget))
                return { special: 'bid', amount: need };
        }
        else {
            if (g.rulesVersion >= 3 && cash > 0 && (p.cardSinceBid || leader(g) === i))
                return { special: 'bid', amount: Math.min(cash, Math.max(1, need <= budget ? need : 1)) };
            if (need > 0 && need <= budget && (need <= 2 || (g.rulesVersion === 2 && p.played >= 1) || (!(g.rulesVersion >= 2) && p.played >= 2) || p.fund <= 2 || !p.hand.length || g.round >= 10 && need <= budget))
                return { special: 'bid', amount: need };
            if (!cash && !p.paid)
                return { special: 'stop' };
        }
        let diff = e.bid - p.bid, remain = g.round <= 9 ? 10 - g.round : 15 - g.round, urgency = g.t[1] / 2 + (g.round >= 9 ? .3 : 0);
        let lead = e.bid < p.bid;
        let eDanger = g.players.some((q, j) => j !== i && !g.stop[j] && q.fund > 0 && q.hand.length > 0 && canPlayCard(g, q));
        let threat = eDanger ? (e.r === 'cat' || e.r === 'fox' ? (g.dice % 2 === 1 || e.bypass ? 1 : .18) : .12) : 0;
        for (const a of acts) {
            let s = 0;
            if (a.special === 'stop') {
                s = lead && !eDanger ? 8 : lead && diff < -10 ? 4 : diff > p.fund * 4 + 12 ? 4 : -1;
                if (!lead && !eDanger && diff === 0)
                    s = -.5;
                if (p.fund < 2)
                    s += 1;
                if (g.round < 10 && g.t[1] <= 2)
                    s += interest(p.fund) * .25;
            }
            else if (a.special === 'reason') {
                let k = p.talent;
                s = k === 'rest' ? (p.fund <= 3 && p.hand.length ? 7 : p.fund <= 8 ? 3 : -5) : k === 'restart' ? (p.hand.length <= 2 && p.fund >= 2 ? 8 : p.hand.length <= 4 ? 3 : -6) : k === 'warm' ? (p.hand.length <= 3 && p.fund <= 10 ? 6 : p.fund <= 5 && p.hand.length <= 5 ? 4 : -4) : k === 'release' ? (diff >= 0 && diff < 8 && g.t[1] >= 2 ? 11 : diff >= 0 && diff < 8 ? 5 : -6) : k === 'quiet' ? (diff >= 0 && diff < 3 && g.t[1] >= 2 ? 8 : threat > .5 && g.t[1] >= 3 && p.guard + p.guardUsed < 2 ? 3 : -5) : (p.fund <= 4 || p.hand.length <= 2 || diff >= 0 && diff < 5 && g.t[1] >= 3 ? 6 : -4);
                if (g.round >= 10 && g.round !== 11)
                    s += 2;
            }
            else if (a.special === 'switch')
                s = p.mode === 'eco' && p.energy >= 3 && p.hand.length >= 2 && g.t[1] >= 2 ? 7 : p.mode === 'over' && p.energy <= 1 ? 4 : -4;
            else if (a.special === 'copy')
                s = p.fund >= 2 ? 2.8 + (value(p.hand.find(x => x.id === a.target) || p.lastOriginal) || 0) * .15 : .2;
            else if (a.special === 'drop') {
                let c = p.hand.find(x => x.id === a.target);
                s = (p.fund >= 1 && p.hand.length >= 3 ? 2.3 : -1) + (diceOK(g, c) ? -1 : 1) - value(c) * .25 + (p.awake ? 1 : 0);
            }
            else {
                let c = p.hand.find(x => x.id === a.card), d = def(c), cost = price(g, p, c), b = Math.max(0, baseBid(g, c) + worldBid(g) + p.boost - p.weak) + diceBonus(g, p, c), extra = 0, eco = 0;
                let drops = (a.drop || []).map(id => p.hand.find(c => c.id === id));
                let dropPenalty = drops.reduce((n, x) => n + (diceOK(g, x) ? 1.2 : .45) + value(x) * .12, 0);
                let target = p.hand.find(x => x.id === a.target) || p.discard.find(x => x.id === a.target) || p.deck.find(x => x.id === a.target);
                switch (d.op) {
                    case 'awake':
                        eco = remain > 2 ? 12 : remain * 2;
                        break;
                    case 'copyHand':
                    case 'copyDiscard':
                        eco = target && p.copyMade < 4 ? value(target) * .45 : 0;
                        break;
                    case 'copyEnemy':
                        eco = eligible(e.lastOriginal) ? 2.2 : 0;
                        break;
                    case 'amp':
                        eco = p.hand.some(x => x.copy) ? 2.4 : .2;
                        break;
                    case 'keep':
                        eco = p.hand.filter(x => x.copy).length * .7;
                        break;
                    case 'heal':
                        eco = 1.4 + (p.hand.length < 11 ? 1.35 : 0);
                        break;
                    case 'guard':
                        eco = threat * Math.min(2 - p.guard - p.guardUsed, c.copy ? 2 : 1) * 1.8;
                        break;
                    case 'burst':
                        extra = Math.min(9, (g.rulesVersion >= 2 ? (p.copyBank || 0) : p.copyPlayed) * 3);
                        break;
                    case 'eat':
                        eco = target?.copy ? 4 : 0;
                        break;
                    case 'sleepInvest':
                        eco = drops.length && remain > 0 ? 3.6 : 0;
                        break;
                    case 'discardBid':
                        extra = Math.min(12, p.discardCount * 3);
                        break;
                    case 'discardDraw':
                        eco = drops.length ? 2.7 : 0;
                        break;
                    case 'recover':
                        eco = drops.length && target ? value(target) * .45 : 0;
                        break;
                    case 'tax':
                        eco = drops.length && eDanger && !e.guard ? 2.5 : 0;
                        break;
                    case 'peek':
                        eco = target ? value(target) * .4 : 0;
                        break;
                    case 'bypass':
                        eco = drops.length && p.hand.some(x => !diceOK(g, x)) ? 2.5 : 0;
                        break;
                    case 'discardFund':
                        eco = drops.length * 2.8;
                        break;
                    case 'discardGuard':
                        eco = drops.length ? threat * Math.min(2 - p.guard - p.guardUsed, 2) * 1.8 : 0;
                        break;
                    case 'stack':
                        eco = p.stack < cap(g, p) - 2 ? 2.2 : .1;
                        break;
                    case 'stackInvest':
                        eco = remain > 0 ? Math.min(4, Math.floor((p.stack + foxGain(g, p, c)) / 3) * 2) * 1.1 : 0;
                        break;
                    case 'stackDraw':
                        eco = Math.min(3, 1 + Math.floor((p.stack + foxGain(g, p, c)) / 3)) * 1.4;
                        break;
                    case 'preserve':
                        eco = remain > 0 && !p.awake && !hasBuff(p, 9) && p.stack >= 2 ? 1.5 : 0;
                        break;
                    case 'stackWeak':
                        eco = eDanger && !e.guard ? Math.min(g.rulesVersion >= 6 ? 4 : 6, Math.floor((p.stack + foxGain(g, p, c)) / 3) * 2) * .5 : 0;
                        break;
                    case 'stackBurst':
                        extra = foxBurst(g, Math.min(cap(g, p), p.stack + foxGain(g, p, c)));
                        eco = -Math.min(3, p.stack * .25);
                        break;
                    case 'stackBoost':
                        eco = eDanger && p.fund > cost + 1 ? 1.6 : .3;
                        break;
                    case 'stackDiscount':
                        eco = p.stack >= 4 && p.fund > cost ? 2 : 0;
                        break;
                    case 'rbPulse':
                        eco = p.mode === 'eco' ? 2.5 : 1;
                        break;
                    case 'rbJump':
                        eco = 3;
                        break;
                    case 'rbFlow':
                        eco = p.mode === 'eco' ? 3 : 1;
                        break;
                    case 'rbSwitch':
                        eco = p.mode === 'eco' && p.energy >= 3 ? 3 : 1;
                        break;
                    case 'rbShield':
                        eco = threat * 2;
                        break;
                    case 'rbJam':
                        eco = 2;
                        break;
                    case 'rbRecover':
                        eco = 3;
                        break;
                    case 'rbCompute':
                        eco = 3;
                        break;
                    case 'rbBlast':
                        eco = p.mode === 'eco' ? 3 : 4;
                        break;
                    case 'deerDraw':
                        eco = 1.5;
                        break;
                    case 'deerFlow':
                        eco = 2.8;
                        break;
                    case 'deerEcho':
                        extra = p.r === 'deer' && p.vowDone && p.vow === 'glory' ? 4 : 2;
                        break;
                    case 'deerThorn':
                        extra = e.guard ? 0 : Math.min(3, e.bid);
                        break;
                    case 'deerGrow':
                        eco = 4;
                        break;
                    case 'deerBind':
                        eco = eDanger && !e.guard ? 2.3 : 0;
                        break;
                    case 'deerShield':
                        eco = threat * Math.min(2 - p.guard - p.guardUsed, 2) * 1.8;
                        break;
                    case 'deerReturn':
                        eco = target ? value(target) * .45 : 0;
                        break;
                    case 'stackGuard':
                        eco = threat * Math.min(2 - p.guard - p.guardUsed, Math.floor(Math.min(cap(g, p), p.stack + foxGain(g, p, c)) / 3)) * 1.8;
                        break;
                }
                if (p.r === 'rabbit' && p.mode === 'over' && d.op !== 'awake')
                    extra += viewDef(c, p).b - baseBid(g, c);
                if (c.copy) {
                    extra *= p.awake ? 2 : 1.5;
                    eco *= 1.25;
                }
                if (a.foe !== undefined) {
                    let q = g.players[a.foe];
                    if (q.guard && ['tax', 'stackWeak'].includes(d.op))
                        eco = 0;
                    else if (a.foe === foe)
                        eco += .6;
                    if (d.op === 'copyEnemy')
                        eco = eligible(q.lastOriginal) ? value(q.lastOriginal) * .45 : 0;
                }
                if (drops.length && p.r === 'cat' && p.discardTriggers < (hasBuff(p, 6) ? 3 : 2))
                    eco += 1.4 + (p.awake ? 1 : 0);
                s = (b + extra) * .63 * urgency + eco - cost * (remain > 0 ? 1.02 : .4) - dropPenalty;
                if (lead && !eDanger && d.op !== 'awake')
                    s -= 8;
                if (!lead && b + extra > diff && !eDanger)
                    s += 5;
                if (diff > p.fund * 4 + 14)
                    s -= 3;
                if (p.hand.length >= 8)
                    s += .4;
                if (g.round === 10 || g.round === 15)
                    s += .25 * b;
                if (d.op === 'stackBurst' && extra < 8)
                    s -= 2;
                if (p.fund > 16)
                    s += .7;
                if (g.round !== 10 && g.round !== 15) {
                    let immediate = ['heal', 'eat', 'discardFund'].includes(d.op) ? (d.op === 'heal' ? 1 : d.op === 'eat' && target ? 3 : d.op === 'discardFund' ? drops.length * 2 : 0) : 0;
                    let after = Math.min(20, Math.max(0, p.fund - cost + immediate));
                    s -= .85 * Math.max(0, interest(p.fund) - interest(after));
                }
            }
            if (a.special === 'stop' && need > 0 && need <= budget)
                s -= 4;
            s += (rand(g) - .5) * noise;
            if (s > bestS) {
                bestS = s;
                best = a;
            }
        }
        if (best.special === 'stop' && mustOpen(g, i))
            return { special: 'bid', amount: modern ? defaultBid(g, p, highest + 1) : Math.min(cash, Math.max(1, need)) };
        if (best.special === 'stop' && need > 0 && need <= budget)
            return { special: 'bid', amount: need };
        return best;
    }
    function simulate(a, b, seed, noise = 2, ta = "rest", tb = "rest") { let g = start(a, b, seed, ta, tb), steps = 0; while (g.phase !== 'done' && steps++ < 2000) {
        if (g.phase === 'buff') {
            for (let i = 0; i < g.players.length; i++)
                chooseBuff(g, i, aiBuff(g, i));
        }
        else if (g.phase === 'trim') {
            g.players.forEach((_, i) => autoTrim(g, i));
            next(g);
        }
        else {
            let action = ai(g, g.turn, noise);
            if (!play(g, g.turn, action))
                throw Error('invalid AI action');
        }
    } if (g.phase !== 'done')
        throw Error('unfinished'); return g; }
    function stableJSON(x) { return JSON.stringify(x, (_, v) => v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.keys(v).sort().map(k => [k, v[k]])) : v); }
    function snapshot(g) { let pending = pendingJournal.get(g); if (g.phase === 'choice' && !pending)
        throw Error('missing pending choice journal'); return { state: clone(g), pending: pending ? clone(pending) : null }; }
    function restore(x) { if (!x?.state)
        throw Error('missing state'); if (x.state.phase !== 'choice')
        return clone(x.state); let j = x.pending; if (!j || !j.base || !Array.isArray(j.choices))
        throw Error('invalid pending choice'); let g = clone(j.base); if (!commit(g, j.i, j.request))
        throw Error('cannot replay action'); for (let id of j.choices)
        if (!resolveChoice(g, j.i, id))
            throw Error('cannot replay selection'); if (g.phase !== 'choice' || stableJSON(g) !== stableJSON(x.state))
        throw Error('choice restore mismatch'); return g; }
    const EASY_COST = [1, 2, 1, 1, 2, 3, 2, 3, 1, 2];
    const EASY_BID = [4, 5, 3, 4, 5, 7, 4, 4, 4, 5];
    const EASY_EFFECTS = {
        slime: ['copy', 'draw', 'copy', 'fund', 'coin', 'guard', 'fund', 'awake', 'coin', 'draw'],
        cat: ['fund', 'bid', 'draw', 'draw', 'coin', 'attack', 'fund', 'awake', 'coin', 'draw'],
        fox: ['stack', 'fund', 'draw', 'stack', 'bid', 'burst', 'fund', 'awake', 'coin', 'draw'],
        rabbit: ['charge', 'draw', 'fund', 'charge', 'coin', 'guard', 'fund', 'awake', 'coin', 'draw'],
        deer: ['draw', 'fund', 'bid', 'bid', 'coin', 'guard', 'fund', 'awake', 'coin', 'draw']
    };
    const EASY_TRAITS = {
        slime: '每輪可主動複製1次手中的原始牌；複製牌下次可以使用，不能複製覺醒牌。',
        cat: '每輪可捨棄1張普通牌、抽1張並獲得1競標幣；每打2張牌自動多抽1張。',
        fox: '每打1張牌，累積1幻力（最多3）；怒焰消耗幻力增加出價。',
        rabbit: '節能：出牌少花1資源（最低1），儲存1電能。超頻：出牌消耗1電能、額外出價＋2。每輪可切換1次，電能不足自動節能。',
        deer: '每輪可選1個誓約：豐饒（得標補2資源）、慈悲（曾出價但未得標補2競標幣）、榮耀（首次投入8枚額外出價＋2）。不選預設豐饒。'
    };
    function easyDef(c, p) {
        const effect = EASY_EFFECTS[c.r][c.i], base = EASY_BID[c.i] + (c.r === 'slime' ? 1 : c.r === 'fox' && [0, 3, 5].includes(c.i) ? 1 : c.r === 'cat' && [1, 7].includes(c.i) ? -1 : 0), over = c.r === 'rabbit' && p?.mode === 'over' && p.energy > 0;
        let b = base + (p?.awake && c.i !== 7 ? 1 : 0) + (over ? 2 : 0) + (effect === 'bid' ? 2 : 0) + (effect === 'burst' ? Math.min(3, p?.stack || 0) : 0);
        if (!c.copy && c.i !== 7 && p?.deckUpgrades?.includes(c.i) && !p.upgradeUsed?.includes(c.i))
            b++;
        if (c.r === 'deer' && p?.deerForm === 'crown')
            b++;
        if (Number.isFinite(c.easyBid))
            b = c.easyBid;
        let desc = ({ copy: '複製這張牌，下輪可以再用。', draw: '抽1張牌。', fund: '回復2資源。', coin: '獲得2競標幣。', bid: '額外出價＋2（已計入）。', plain: '直接增加出價。', guard: '抵擋下一次出價減益，每輪最多抵擋2次。', attack: '使目前最高出價的對手出價減2。', awake: '覺醒：之後每張普通牌額外出價＋1。', stack: '額外累積1幻力。', burst: '消耗最多3幻力，每層額外出價＋1。', charge: '節能模式額外儲存1電能。' })[effect];
        if (c.copy && effect === 'copy')
            desc = '複製牌不再複製自己。';
        if (c.r === 'rabbit' && p)
            desc += (over ? ' 超頻：消耗1電能，出價＋2（已計入）。' : ' 節能：儲存1電能，資源消耗−1（最低1）。');
        if (c.r === 'deer' && p)
            desc += p.deerForm === 'crown' ? ' 聖冠：出價＋1（已計入）。' : ' 森靈：消耗−1（最低1）。';
        return { ...def(c), c: Math.max(1, EASY_COST[c.i] - (c.r === 'rabbit' && p && !over ? 1 : 0) - (c.r === 'deer' && p && p.deerForm !== 'crown' ? 1 : 0)), b, d: 'any', desc, op: effect };
    }
    function easyTiers(g, p) { let cash = availableCoins(p); return Array.from({ length: Math.max(0, cash) }, (_, i) => i + 1); }
    function easyBegin(g) {
        g.round++;
        g.phase = 'play';
        g.stop = g.players.map(() => false);
        g.turn = g.priority = (g.first + g.round - 1) % g.players.length;
        g.actions = 0;
        g.lastAction = null;
        g.dice = 1;
        if (!g.treasures.length)
            g.treasures = shuffle(g, T.map((_, i) => i));
        const t = T[g.treasures.pop()];
        g.t = [t[0], t[1], '得標可獲得 ' + t[1] + ' 分', 'plain', t[4]];
        for (const p of g.players) {
            if (g.round > 1) {
                p.bidCoins += 8;
                p.lastIncome = { base: 4, interest: 0, extra: 0, total: 4, actual: Math.min(4, 20 - p.fund) };
                gain(p, 4);
                draw(g, p, 2);
            }
            Object.assign(p, { bid: 0, paid: 0, bidCount: 0, played: 0, cardSinceBid: false, guard: 0, guardUsed: 0, tax: 0, weak: 0, discount: 0, boost: 0, amp: 0, future: 0, manual: false, copyUsed: 0, switchUsed: 0, vowLocked: false, vowDone: false });
            if (p.r === 'deer') {
                p.vow = 'harvest';
                p.deerForm = p.deerForm || 'grove';
            }
            if (p.r === 'rabbit' && !(p.energy > 0))
                p.mode = 'eco';
            if (g.round === 5 && !p.reasonUsed) {
                p.reasonUsed = true;
                let talent = p.talent;
                if (talent === 'free')
                    talent = ['rest', 'quiet', 'warm', 'restart', 'release'][Math.floor(rand(g) * 5)];
                if (talent === 'rest')
                    gain(p, 4);
                else if (talent === 'quiet')
                    p.bid += 3;
                else if (talent === 'warm') {
                    gain(p, 2);
                    draw(g, p, 1);
                }
                else if (talent === 'restart')
                    draw(g, p, 2);
                else if (talent === 'release')
                    p.bid += 4;
                if (p.talentTree?.length)
                    p.bid += Math.min(2, p.talentTree.length);
                note(g, g.players.indexOf(p), '心契自動發動：' + TALENTS[p.talent].skill);
            }
        }
        note(g, -1, '第' + g.round + '輪：' + t[0] + '（' + t[1] + '分）');
    }
    function easyLegal(g, i) {
        if (g.phase !== 'play' || g.turn !== i || g.stop[i])
            return [];
        const p = g.players[i], a = [];
        if (!p.cardSinceBid && availableCoins(p) > 0)
            for (const c of p.hand)
                if (c && easyDef(c, p).c <= p.fund)
                    a.push({ card: c.id });
        if (p.r === 'slime' && !p.copyUsed && p.hand.length < 12)
            for (const c of p.hand)
                if (c && !c.copy && c.i !== 7)
                    a.push({ special: 'copy', target: c.id });
        if (p.r === 'cat' && !p.manual)
            for (const c of p.hand)
                if (c && c.i !== 7)
                    a.push({ special: 'drop', target: c.id });
        if (p.r === 'rabbit' && !p.switchUsed && (!p.cardSinceBid) && (p.mode === 'over' || p.energy > 0))
            a.push({ special: 'switch' });
        if (p.r === 'deer' && !p.switchUsed && !p.cardSinceBid && !p.paid)
            a.push({ special: 'deerForm' });
        if (p.r === 'deer' && !p.vowLocked && !p.paid)
            for (const vow of ['harvest', 'mercy', 'glory'])
                a.push({ special: 'vow', vow });
        for (const n of easyTiers(g, p))
            a.push({ special: 'bid', amount: n });
        a.push({ special: 'stop' });
        return a;
    }
    function easyPlay(g, i, a) {
        if (!easyLegal(g, i).some(x => x.card !== undefined ? x.card === a.card : x.special === a.special && (x.special !== 'bid' || x.amount === a.amount) && (x.special !== 'vow' || x.vow === a.vow) && (!['copy', 'drop'].includes(x.special) || x.target === a.target)))
            return false;
        const p = g.players[i], old = p.bid, oldFund = p.fund;
        let label = '', c = null;
        if (a.card !== undefined) {
            c = remove(p, a.card);
            const d = easyDef(c, p), effect = d.op;
            p.fund -= d.c;
            p.bid += d.b;
            p.played++;
            p.cardSinceBid = true;
            p.easyCards = (p.easyCards || 0) + 1;
            if (effect === 'guard')
                p.guard = Math.min(2, p.guard + 1);
            if (effect === 'attack') {
                const foes = g.players.map((q, j) => ({ q, j })).filter(x => x.j !== i && !g.stop[x.j] && x.q.bid > 0).sort((a, b) => b.q.bid - a.q.bid);
                if (foes.length)
                    reduceBid(g, foes[0].q, 2);
            }
            if (effect === 'draw')
                draw(g, p, 1);
            if (effect === 'fund')
                gain(p, 2);
            if (effect === 'coin')
                p.bidCoins += 2;
            if (effect === 'copy' && !c.copy && p.hand.length < 8)
                p.hand.push(card(g, c.r, c.i, true));
            if (effect === 'awake')
                p.awake = true;
            if (p.r === 'fox') {
                if (effect === 'burst')
                    p.stack = 0;
                else
                    p.stack = Math.min(3, p.stack + 1 + (effect === 'stack' ? 1 : 0));
            }
            if (p.r === 'cat' && p.easyCards % 2 === 0)
                draw(g, p, 1);
            if (p.r === 'rabbit') {
                if (p.mode === 'over' && p.energy > 0) {
                    p.energy--;
                    if (!p.energy)
                        p.mode = 'eco';
                }
                else {
                    p.energy = Math.min(4, (p.energy || 0) + 1 + (effect === 'charge' ? 1 : 0));
                    p.mode = 'eco';
                }
            }
            if (!c.copy && c.i !== 7 && p.deckUpgrades?.includes(c.i) && !p.upgradeUsed?.includes(c.i)) {
                (p.upgradeUsed ||= []).push(c.i);
            }
            c = { ...c, easyBid: p.bid - old, usedAdult: !!p.adultForm };
            p.last = c;
            if (!c.copy)
                p.lastOriginal = c;
            discardCard(p, { ...c, easyBid: undefined });
            label = d.n + (c.copy ? '・複製' : '');
            g.lastAction = { i, label, c, delta: p.bid - old, fund: p.fund - oldFund, round: g.round, blocked: false, blocker: null };
            g.playedCards.push({ ...g.lastAction });
            note(g, i, label + '｜出價＋' + (p.bid - old));
            g.actions++;
            return true;
        }
        if (['copy', 'drop', 'switch', 'vow', 'deerForm'].includes(a.special)) {
            if (a.special === 'copy') {
                const src = p.hand.find(c => c.id === a.target);
                p.hand.push(card(g, src.r, src.i, true));
                p.copyUsed = 1;
                label = '複製：' + def(src).n;
            }
            if (a.special === 'drop') {
                const src = remove(p, a.target);
                discardCard(p, src);
                draw(g, p, 1);
                p.bidCoins++;
                p.manual = true;
                label = '捨牌：' + def(src).n + '；抽1張、競標幣＋1';
            }
            if (a.special === 'switch') {
                p.mode = p.mode === 'over' ? 'eco' : 'over';
                p.switchUsed = 1;
                label = '切換至' + (p.mode === 'over' ? '超頻' : '節能') + '模式';
            }
            if (a.special === 'vow') {
                p.vow = a.vow;
                p.vowLocked = true;
                label = '選擇誓約：' + VOWS[p.vow];
            }
            if (a.special === 'deerForm') {
                p.deerForm = p.deerForm === 'crown' ? 'grove' : 'crown';
                p.switchUsed = 1;
                label = '切換鹿形態：' + (p.deerForm === 'crown' ? '聖冠' : '森靈');
            }
            g.lastAction = { i, label, c: null, delta: p.bid - old, fund: p.fund - oldFund, round: g.round, blocked: false, blocker: null };
            note(g, i, label);
            g.actions++;
            return true;
        }
        if (a.special === 'bid') {
            p.paid += a.amount;
            p.bid += a.amount;
            p.bidCount++;
            p.cardSinceBid = false;
            label = '投入 ' + a.amount + ' 枚競標幣';
            if (p.r === 'deer') {
                p.vowLocked = true;
                if (p.vow === 'glory' && !p.vowDone && a.amount >= 8) {
                    p.bid += 2;
                    p.vowDone = true;
                    label += '・榮耀出價＋2';
                }
            }
        }
        else {
            g.stop[i] = true;
            label = '放棄本輪';
        }
        g.lastAction = { i, label, c: null, delta: p.bid - old, fund: 0, round: g.round, blocked: false, blocker: null };
        note(g, i, label);
        g.actions++;
        const lead = leader(g), active = g.players.map((_, j) => j).filter(j => !g.stop[j]);
        if (!active.length || active.length === 1 && lead === active[0] || g.actions >= g.players.length * 120) {
            easySettle(g);
            return true;
        }
        for (let n = 1; n <= g.players.length; n++) {
            const j = (i + n) % g.players.length;
            if (!g.stop[j] && j !== lead) {
                g.turn = j;
                break;
            }
        }
        return true;
    }
    function easySettle(g) {
        const valid = g.players.map((_, i) => i).filter(i => qualified(g, i)), max = valid.length ? Math.max(...valid.map(i => g.players[i].bid)) : 0, ties = valid.filter(i => g.players[i].bid === max), win = ties.length === 1 ? ties[0] : -1, val = g.t[1];
        const spentBy = g.players.map((p, i) => i === win ? p.paid : 0);
        if (win >= 0) {
            const p = g.players[win];
            p.bidCoins -= p.paid;
            p.score += val;
            p.won.push({ name: g.t[0], value: val });
        }
        for (let i = 0; i < g.players.length; i++) {
            const p = g.players[i];
            if (p.r === 'deer') {
                if (i === win && p.vow === 'harvest')
                    gain(p, 2);
                else if (i !== win && p.vow === 'mercy' && p.paid > 0)
                    p.bidCoins += 2;
            }
        }
        g.history.push({ round: g.round, t: g.t[0], value: val, tieCoins: 0, ties, bids: g.players.map(p => p.bid), paid: g.players.map(p => p.paid), spent: win < 0 ? 0 : g.players[win].paid, spentBy, balances: g.players.map(p => p.bidCoins), win, scores: g.players.map(p => p.score) });
        for (const p of g.players) {
            p.paid = 0;
            while (p.hand.length > 8)
                discardCard(p, remove(p, p.hand[0].id));
        }
        note(g, -1, win < 0 ? '本輪沒有得標者' : '玩家' + (win + 1) + '取得' + g.t[0]);
        const top = Math.max(...g.players.map(p => p.score)), leaders = g.players.map((p, i) => i).filter(i => g.players[i].score === top);
        if (g.round >= 10 && (leaders.length === 1 || g.round >= 15)) {
            g.phase = 'done';
            g.winners = leaders;
            g.result = leaders.length === 1 ? leaders[0] : -1;
        }
        else
            g.phase = 'trim';
    }
    function easyAI(g, i, noise) {
        const p = g.players[i], acts = easyLegal(g, i), cards = acts.filter(a => a.card !== undefined), bids = acts.filter(a => a.special === 'bid').map(a => a.amount);
        const high = Math.max(0, ...g.players.filter((q, j) => i !== j && qualified(g, j)).map(q => q.bid)), need = Math.max(1, high + 1 - p.bid);
        if (!bids.length)
            return { special: 'stop' };
        const deerSwitch = acts.find(a => a.special === 'deerForm');
        if (deerSwitch && ((p.deerForm !== 'crown' && g.t[1] >= 3 && p.fund >= 4) || (p.deerForm === 'crown' && p.fund < 4)))
            return deerSwitch;
        const opts = acts.filter(a => a.special === 'vow');
        if (opts.length) {
            const vow = p.fund < 4 ? 'harvest' : g.t[1] >= 3 && bids.includes(8) ? 'glory' : 'mercy';
            return opts.find(a => a.vow === vow);
        }
        const switching = acts.find(a => a.special === 'switch');
        if (switching && ((p.mode === 'eco' && p.energy >= 1 && g.t[1] >= 3) || (p.mode === 'over' && g.t[1] <= 2 && p.energy <= 2)))
            return switching;
        const drops = acts.filter(a => a.special === 'drop');
        if (drops.length) {
            return drops.reduce((a, b) => easyDef(p.hand.find(c => c.id === a.target), p).b <= easyDef(p.hand.find(c => c.id === b.target), p).b ? a : b);
        }
        const copies = acts.filter(a => a.special === 'copy');
        if (copies.length && p.hand.length <= 7) {
            return copies.reduce((a, b) => easyDef(p.hand.find(c => c.id === a.target), p).b >= easyDef(p.hand.find(c => c.id === b.target), p).b ? a : b);
        }
        const cash = availableCoins(p), budget = Math.min(cash, Math.max(2, Math.floor(3 + g.t[1] * 4 + cash * .13 + (g.round >= 10 ? 8 : 0) - p.paid)));
        if (cards.length) {
            const ranked = cards.map(a => { const c = p.hand.find(x => x.id === a.card), d = easyDef(c, p); return { a, v: d.b + (c.i === 7 ? 4 : 0) + (['draw', 'copy', 'coin'].includes(d.op) ? 1 : 0) + rand(g) * Math.min(2, noise / 2) }; }).sort((a, b) => b.v - a.v);
            if (!p.paid || need > 2)
                return ranked[0].a;
        }
        const affordable = bids.filter(n => n <= budget);
        if (!affordable.length)
            return { special: 'stop' };
        const sufficient = affordable.find(n => n + (p.r === 'deer' && p.vow === 'glory' && !p.vowDone && n >= 8 ? 2 : 0) >= need);
        if (sufficient !== undefined)
            return { special: 'bid', amount: sufficient };
        if (need <= budget && affordable.at(-1) >= 2)
            return { special: 'bid', amount: affordable.at(-1) };
        return { special: 'stop' };
    }
    const api = { EASY_TRAITS, easyDef, easyTiers, VOWS, snapshot, restore, M, T, offer, leader, qualified, availableCoins, minBid, bidNeed, bidBonus, bidLoss, defaultBid, viewDef, energyCap, switchLimit, DICE, TALENTS, talentIds, def, start, legal, price, diceOK, diceBonus, canPlayCard, mustOpen, play, commit, resolveChoice, trim, autoTrim, next, ai, simulate, cap, eligible, targets, hasBuff, buffOptions, chooseBuff, aiBuff, MILESTONES, interest, income, BASE_INCOME, FUND_CAP };
    if (typeof module !== 'undefined')
        module.exports = api;
    else
        root.Engine = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
