'use strict';
const CURRENCY_ART = { "coins": "assets/cf5831080bffaece0ce5.webp", "bid": "assets/d8551c18b2458b346ec7.webp", "shards": "assets/af0735b4c5ceddf6cb74.webp", "tickets": "assets/4122002d4419ef20115d.webp", "potions": "assets/f3c70a84883ee1b7d9b9.webp" };
const CURRENCY_NAME = { coins: '絨幣', bid: '競標幣', shards: '心願碎片', tickets: '星彩抽獎券', potions: '換心藥水' };
function cashIcon(k) { return `<img class="currency-icon currency-${k}" src="${CURRENCY_ART[k]}" alt="${CURRENCY_NAME[k]}" title="${CURRENCY_NAME[k]}" draggable="false">`; }
function cashAmount(k, n) { return `<span class="currency-amount">${cashIcon(k)}<b>${n}</b></span>`; }
const E = Engine, $ = id => document.getElementById(id), M = E.M, ids = ['slime', 'cat', 'fox'];
M.snow={name:'雪精靈',nick:'雪精靈',style:'探索型',trait:"雪徑尋蹤：視野半徑3格，每大輪首次踏入3個新地塊，取得一條精確線索",buffs:[],cards:[{"name": "霜光護佑", "op": "keep", "cost": 8}, {"name": "雪徑穿行", "op": "keep", "cost": 9}, {"name": "冰晶碎擊", "op": "keep", "cost": 12}, {"name": "雪絨微光", "op": "keep", "cost": 9}, {"name": "霜盾", "op": "keep", "cost": 13}, {"name": "雪原回聲", "op": "keep", "cost": 11}, {"name": "晶息凝聚", "op": "keep", "cost": 13}, {"name": "覺醒・冰雪精靈", "op": "keep", "cost": 0}, {"name": "寒星落", "op": "keep", "cost": 15}, {"name": "冬日祝禱", "op": "keep", "cost": 16}]};
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const FC_ADULT_CARDS = { "deer": ["assets/deer-adult-0.webp", "assets/deer-adult-1.webp", "assets/deer-adult-2.webp", "assets/deer-adult-3.webp", "assets/deer-adult-4.webp", "assets/deer-adult-5.webp", "assets/deer-adult-6.webp", "assets/deer-adult-7.webp", "assets/deer-adult-8.webp", "assets/deer-adult-9.webp"], "slime": ["assets/1cc47e6cdc78890dc4dd.webp", "assets/137740b7d132b5f85bb3.webp", "assets/f3984a2505602777869e.webp", "assets/20ec0b015c33a474dba4.webp", "assets/9c15ecac0cfc068687be.webp", "assets/7c5a39c50552a17b0c92.webp", "assets/1b6e2f1c096bb1df37fe.webp", "assets/7bc172a59149f7047c89.webp", "assets/e489c232780290b0ddc1.webp", "assets/5ee5e76b9cfc3c39989b.webp"], "cat": ["assets/b2b90598ae7dade1c234.webp", "assets/0bd77f779fdf2715215d.webp", "assets/138a20b82c9e2d52596c.webp", "assets/52ab8ffaca666912f959.webp", "assets/d74ac7e1c43760ad4a60.webp", "assets/c6d0bf4c0a4e3aa0c5d3.webp", "assets/f573e29fb801c732d85a.webp", "assets/1e9918d9ae01cc316565.webp", "assets/bb4e42cf636828452a54.webp", "assets/bdaa2a35f76caa378a7f.webp"], "fox": ["assets/73a8e4eae67f9a8b0609.webp", "assets/67f14f8ffbfc84bff12b.webp", "assets/a73ce68c8bfb67521470.webp", "assets/cb936a8048b06d35923f.webp", "assets/9c4b24c1d4adf935508a.webp", "assets/674d73e1d8c092901fb3.webp", "assets/ed36077d4a1e277a812d.webp", "assets/2950d99fa274a0840097.webp", "assets/3299b03c5d06667226b8.webp", "assets/536d6f95a40983334781.webp"], "rabbit": ["assets/77cb0aea41282fbdbdf3.webp", "assets/5d4712ff8854514a76db.webp", "assets/4d7764ce90936260515f.webp", "assets/0994a31897766fa46790.webp", "assets/e837dba8eb29f2389fb4.webp", "assets/e6241c213a5cc02d45d0.webp", "assets/c925c76dccf7421b59bb.webp", "assets/5ef74df98f91cbcc10a3.webp", "assets/810b67f85994543418da.webp", "assets/dcc28f6f545d351aab14.webp"] };
const asset = name => window.ASSETS?.[name] || 'assets/' + name;
function profileAdult(r) { return typeof profile !== 'undefined' && profile.forms?.[r] === 'adult' && (tier(r) >= 4 || profile.adultUnlocked?.[r]); }
function formAdult(p) { return !!(p && (p.adultForm ?? (p === g?.players[0] && profileAdult(p.r)))); }
function adultCard(c, p = g?.players[0]) { return p ? formAdult(p) : profileAdult(c.r); }
const cardArt = (c, p = g?.players[0]) => adultCard(c, p) && FC_ADULT_CARDS[c.r]?.[c.i] ? FC_ADULT_CARDS[c.r][c.i] : c.r === 'rabbit' ? window.RABBIT_TEST_ART.cards[[0, 1, 2, 3, 4, 5, 6, 9, 7, 8][c.i]] : asset(c.r + c.i + '.webp');
const petArt = (r, expression = 'idle') => r === 'snow' ? window.FCChristmasArt('snow-'+(expression==='pat'?'pat':'pet')+'.webp') : r === 'deer' ? asset(expression === 'pat' ? 'deer-pat.webp' : 'deer-idle.webp') : r === 'rabbit' ? window.RABBIT_TEST_ART.pet : asset(r + '-' + expression + '.webp');
const treasureArt = t => asset('treasure' + t[4] + '.webp');
let choice = 'slime', g = null, aiTimer = null, toastTimer = null, awTimer = null, epoch = 0, paused = false, modalType = '', myTime = 100000, lastTick = 0, lastRound = 0, drag = null, selected = null, sound = false, recorded = false, collectionSaved = false, trimIds = new Set(), aiBusy = false, matchDifficulty = 'normal';
const PET_WORDS = {snow:{welcome:'雪花帶我回到你的身邊。',ai:['跟著霜痕走吧。'],online:['我會替大家照亮雪徑。'],battle:['這裡有冰晶的氣息。','旅人，往這邊走。']}, deer: { welcome: '旅人，森林歡迎你。', ai: ['選擇今日的誓約吧。', '我會守護這片森林。'], online: ['願森林庇佑大家。', '期待下一次同行。'], battle: ['聽見森林的低語了嗎？', '讓誓約指引我們。', '翡翠會一直陪著你。'] },
    slime: { welcome: '噗嚕～歡迎回來！', ai: ['一起找珍寶吧！', '露姆準備好了！'], online: ['噗嚕～想交新朋友！', '以後一起玩吧！'], battle: ['噗嚕～', '亮晶晶的！', '慢慢來嚕～', '露姆在這裡！', '一起加油！', '軟綿綿～'] },
    cat: { welcome: '喵～歡迎回來！', ai: ['一起搶珍寶喵！', '貓貓準備好了！'], online: ['想跟大家玩喵！', '下次一起玩喵！'], battle: ['喵嗚～', '那個好漂亮！', '慢慢玩喵～', '貓貓陪你！', '加油喵！', '呼嚕嚕～'] },
    fox: { welcome: '歡迎回來～', ai: ['幻璃準備好了！', '一起去競珍吧！'], online: ['想認識新朋友！', '下次一起玩吧！'], battle: ['嗚～', '好漂亮呀！', '不著急～', '幻璃在這裡！', '一起加油！', '尾巴搖搖～'] }
};
let speechTimer = null, speechLoop = null, speechStart = null, welcomePending = false, lastPetLine = '';
function petWords(r = choice) { return PET_WORDS[r] || PET_WORDS.slime; }
function pickPetLine(type, r = choice) { let a = petWords(r)[type]; if (typeof a === 'string')
    return a; let pool = a.filter(x => x !== lastPetLine); return pool[Math.floor(Math.random() * pool.length)] || a[0]; }
function clearPetLine() { clearTimeout(speechTimer); speechTimer = null; document.querySelectorAll('.pet-speech.dynamic').forEach(el => el.remove()); }
function stopPetTalk() { clearInterval(speechLoop); clearTimeout(speechStart); speechLoop = null; speechStart = null; clearPetLine(); lastPetLine = ''; }
function speakPet(where, type, r = choice) { clearPetLine(); let anchor = $(where); if (!anchor || !anchor.getClientRects().length)
    return; let el = document.createElement('div'); el.className = 'pet-speech dynamic ' + (where === 'choices' ? 'setup-speech' : 'floating-speech'); el.setAttribute('aria-live', 'polite'); el.textContent = pickPetLine(type, r); lastPetLine = el.textContent; anchor.appendChild(el); speechTimer = setTimeout(() => { el.remove(); speechTimer = null; }, 3600); }
function startPetTalk() { stopPetTalk(); let match = g; function tick() { if (g !== match || !g || g.phase === 'done') {
    stopPetTalk();
    return;
} if (document.hidden || paused || modalType || window.FCTraining || g.phase !== 'play' || $('battle').classList.contains('hidden'))
    return; speakPet('minePet', 'battle', g.players[0].r); } speechStart = setTimeout(tick, 1400); speechLoop = setInterval(tick, 9000); }
function choose(r) { choice = r; $('choices').innerHTML = `<div class="setup-equipped"><img src="${petArt(r)}" alt="${M[r].nick}"><div><strong>${M[r].name}</strong><small>目前裝備的40張牌組</small></div><button id="setupEquip" type="button">更換魔獸</button></div>`; $('homeinfo').textContent = M[r].trait; $('setupEquip').onclick = () => equipMenu(true); }
choose(choice);
const Q = ['最近哪件事最消耗你的時間或精力？', '今天最想暫時放下什麼？', '如果能休息一會，你最想遠離什麼？', '哪一類事情目前最需要喘息空間？', '你希望此刻優先照顧哪種需求？'];
const opts = [['工作或課業', '人際相處', '感情或重要的人', '未來與選擇', '不愉快的事情', '沒有特別原因'], ['工作責任', '別人的要求', '感情心事', '未決的事情', '令人煩躁的事', '只是想玩'], ['待辦事項', '社交應對', '關係中的煩惱', '對未來的擔心', '今天的火氣', '日常的無聊'], ['休息與恢復', '人際界線', '陪伴與關係', '方向與安排', '情緒釋放', '娛樂與自由'], ['好好休息', '獨處的空間', '溫柔的陪伴', '整理思緒', '揉捏或發洩', '輕鬆遊玩']];
let qa = [], reasonChoice = null;
function openQuiz() { qa = []; quizStep(); }
function quizStep() { let n = qa.length; if (n === 5) {
    let counts = E.talentIds.map((_, j) => qa.filter(x => x === j).length), max = Math.max(...counts), ties = E.talentIds.filter((_, j) => counts[j] === max);
    openModal('quiz', `<h2>你的專屬天賦</h2><p>根據你選擇的遊戲情境，取得以下技能。這只是遊戲配對，不是心理評估。</p>${ties.map(k => `<button class="quizoption" data-reason="${k}"><strong>${E.TALENTS[k].name}・${E.TALENTS[k].skill}</strong><small>${E.TALENTS[k].desc}</small></button>`).join('')}<button id="quizprev">上一題</button><button id="quizcancel">返回主選單</button>`);
    document.querySelectorAll('[data-reason]').forEach(b => b.onclick = () => { reasonChoice = b.dataset.reason; qa = []; if (!profile.talent) {
        profile.talent = reasonChoice;
        profile.levels[reasonChoice] = 1;
        saveProfile();
    } closeModal(); showHub(); if (profile.starterPending)
        starterSelect(); });
}
else {
    openModal('quiz', `<small>舒壓測驗 ${n + 1}/5</small><h2>${Q[n]}</h2><p class="tiny">沒有正確答案，選擇最接近此刻感受的一項即可。</p>${opts[n].map((v, j) => `<button class="quizoption" data-answer="${j}">${v}</button>`).join('')}<button id="quizprev" ${n ? '' : 'disabled'}>上一題</button><button id="quizcancel">返回主選單</button>`);
    document.querySelectorAll('[data-answer]').forEach(b => b.onclick = () => { qa.push(+b.dataset.answer); quizStep(); });
} $('quizprev').onclick = () => { if (qa.length) {
    qa.pop();
    quizStep();
} }; $('quizcancel').onclick = () => { qa = []; home(); }; }
function openModal(type, html) { if (g?.phase === 'choice' && type !== 'effectChoice')
    return; modalType = type; $('dialog').innerHTML = html; $('modal').classList.remove('hidden'); }
function closeModal() { if (g?.phase === 'choice')
    return; modalType = ''; $('modal').classList.add('hidden'); selected = null; }
const closeBtn = '<button id="closeModal">返回</button>';
function bindClose() { let b = $('closeModal'); if (b)
    b.onclick = () => closeModal(); }
function rules() { let old = g && g.rulesVersion < 7; openModal('rules', `<h2>競標幣・遊戲規則</h2><p>${old ? '進行中的舊局：開局20枚，每輪＋5枚；僅得標者支付押金。' : '新版：開局24枚，第2輪起每輪＋8枚，餘額跨輪保留。競標幣與局外絨幣、出牌資源分開。'}</p><p>珍寶最低有效價為積分×2。${old ? '每次至少1枚。' : '每輪首次至少投入珍寶積分＋1枚；同一玩家每次再出價，最低投入＋1（最多5枚）。'}</p>${old ? '' : '<p>單筆投入5～7枚額外出價＋1；8～10枚＋2；11枚以上＋3。得標者支付全部押金，其餘玩家（含放棄或平手）支付押金的25%，無條件進位；未押幣者不扣。</p>'}<p>每次出價前最多打出1張牌，也可以不出牌。出牌需資源，骰點符合條件額外加價；再次輪到你可再出牌。收手等於放棄本輪，領標者等待其他玩家追價。</p><p>先手輪替，有足夠競標幣時必須建立出價才能放棄。資源開局10，每輪補4及利息（上限20）；電腦練習不發局外絨幣。</p>${closeBtn}`); bindClose(); }
function collectionLegacy() { let a = {}; try {
    a = JSON.parse(localStorage.getItem('fluffy-collection-v09') || '{}');
}
catch { } openModal('collection', `<h2>珍寶收藏</h2><p>本機收藏，不提供局外數值優勢。</p><div class="collection">${E.T.map(t => `<div><img src="${treasureArt(t)}" alt=""><br>${t[0]}<br>×${a[t[0]] || 0}</div>`).join('')}</div>${closeBtn}`); bindClose(); }
let tutSeen = false, tutStep = 0, tutStart = false;
try {
    tutSeen = localStorage.getItem('fluffy-tutorial-v096') === '1';
}
catch { }
;
const tutorialPages = [
    ['競標的目標', '每輪中央出現一件珍寶，珍寶有自己的分數與本輪規則。雙方輪流出牌提高出價，最後出價較高者獲得珍寶分數。最高出價相同時不給積分或珍寶；電腦對戰不發絨幣。第10輪後總分較高者勝；同分加賽至15輪，仍同分就平手。', '出價是本輪競標數字，不是珍寶積分。每輪出價歸零，但積分會累積。'],
    ['資源與利息', '開局10點資源、5張手牌。第2輪起，基本收入4點、抽3張牌，另依上輪結束時的剩餘資源計算利息：0～4點＋0；5～9點＋1；10～14點＋2；15～20點＋3。先算利息，再加基本收入和技能、增益收益，總資源上限20點。', '例如剩10點，下輪收入4＋2＝6點，合計16點；剩4點則只補4點，合計8點。利息每輪只結算一次，收手不會立即入帳。畫面上的「息」為目前預估下輪利息。'],
    ['骰點與出牌', '每輪共用一顆十面骰（1～10）。骰點符合牌面條件時加價＋1，不符合仍可使用；無條件牌沒有骰點額外加價。每次出價前最多出1張牌。灰暗牌代表本次已出牌或資源、競標幣不足。點牌看完整效果、消耗及基本出價，按出牌或再次點大牌確認；也可拖到自己的魔獸，需選目標時會開啟選擇。', '出牌與主動技能不會交出行動權；最低投入依珍寶分數與本輪已出價次數增加。每筆5枚以上享有大額加成，敗標仍扣四分之一押金。'],
    ['三隻魔獸怎麼玩？', '史萊姆：用過原始牌後可按「主動複製」，複製牌可量化效果×1.5，基礎出價不變，出牌仍需資源。貓：主動捨牌或技能捨牌可累積下張消耗折扣；回合結束整理手牌不算。狐狸：每輪僅前3張非爆發牌累積基礎幻力，幻力可強化技能；覺醒與天賦可疊加。', '特殊技能與卡牌都會占用一次行動；複製及捨牌不是額外免費回合。'],
    ['理由技能、覺醒及三選一', '開局回答5題得到理由技能，每局可使用一次，不消耗資源、不受骰點限制。每副40張牌只有1張覺醒牌，消耗5資源（可受折扣影響），無骰點限制，強化持續整局。第3、6、9、12輪，隨機抽出三項尚未選過的增益，你選一項；電腦從自己的三項隨機選一項。', '增益可累積，選擇與覺醒演出不計時。點狀態列「增益」可查看已取得的效果。'],
    ['收手、紀錄與摸摸', '每輪有100秒自己的操作時間。按收手後本輪不能再出牌；全員收手即結算。輪末手牌多於8張要整理，輪內最多12張。右側已出牌可查看雙方紀錄及詳細效果。隨時可以撫摸自己的魔獸，摸摸純粹舒壓，不增加出價或資源。', '不用每輪都搶珍寶。遇到不划算的珍寶，可以保留資源和手牌，準備下一輪。']
];
function tutorial(fromStart = false) { tutStep = 0; tutStart = fromStart; clearTimeout(aiTimer); tutorialPage(); }
function tutorialPage() { let [title, body, tip] = tutorialPages[tutStep]; openModal('tutorial', `<small class="tiny">新手教學 ${tutStep + 1} / ${tutorialPages.length}</small><div class="tutorial-progress">${tutorialPages.map((_, i) => `<i class="${i <= tutStep ? 'on' : ''}"></i>`).join('')}</div><h2>${title}</h2><p>${body}</p><div class="tutorial-tip">${tip}</div><div class="row"><button id="tutPrev" ${tutStep ? '' : 'disabled'}>上一頁</button><button id="tutNext" class="primary" style="flex:1">${tutStep === tutorialPages.length - 1 ? (tutStart ? '開始舒壓測驗' : '完成教學') : '下一頁'}</button></div><button id="tutSkip">${tutStart ? '略過教學' : '返回'}</button>`); $('tutPrev').onclick = () => { if (tutStep > 0) {
    tutStep--;
    tutorialPage();
} }; $('tutNext').onclick = () => { if (tutStep < tutorialPages.length - 1) {
    tutStep++;
    tutorialPage();
}
else
    endTutorial(); }; $('tutSkip').onclick = endTutorial; }
function endTutorial() { tutSeen = true; try {
    localStorage.setItem('fluffy-tutorial-v096', '1');
}
catch { } ; let next = tutStart; tutStart = false; closeModal(); if (next)
    afterBasicTutorial();
else if (g)
    schedule(); }
const ROLE_LESSONS = {
    slime: { pages: [['一張牌變兩張', '先使用一張原始牌，再等輪到自己按「複製上一張」。每輪基本可免費複製兩次；複製牌仍須支付資源，符合骰點可額外加價。', '複製後的數值效果為150%，無條件進位；基本出價不變。複製牌與覺醒牌不能再次複製。'], ['用複製牌賺資源', '先用黏液治癒，複製它再使用：原牌返還1資源，複製牌返還2資源。元素吞噬則可以消耗手上的複製牌，直接取得3資源。', '骰點1～5適合黏液治癒；骰點6～10可讓水滴爆發獲得骰點加價。複製牌通常在輪末消失，柔眠膠體可以保留最多2張。'], ['覺醒、增益與收手', '核心覺醒使複製效果變200%，每輪首張複製牌消耗減1，可與專屬減耗天賦疊成減2（最低1資源），並立即複製一張原始手牌。增益三選一可優先考慮複製減耗、保留複製牌或資源回流。', '先留5、10或15資源賺利息，再看珍寶值不值得投入。不要只為複製而一直出牌。']], practice: [3], actions: ['先出黏液治癒', '按「複製上一張」', '使用複製的黏液治癒'], hints: ['骰點4符合黏液治癒，先支付2資源再返還1。', '現在上一張是原始牌，可用免費被動將它複製進手牌。', '同樣花2資源，但返還2資源；基本出價不變。'] },
    cat: { pages: [['把用不到的牌變成折扣', '輪到你時可按「主動捨牌」，每輪一次。技能要求捨牌時也能觸發被動。每次有效捨牌讓下一張牌消耗減1，通常每輪最多觸發2次，折扣最多累積3點，消耗最低1點。', '輪末超過8張的整理不算主動捨牌；覺醒牌與複製牌不能用來主動捨棄。'], ['捨牌要換到收益', '月眠安撫捨1張牌，下輪多3資源；幻貓戲心捨1張再抽3張；月華沐浴依本輪捨牌數，每張額外出價3（最多12）。', '例如骰點為偶數，先捨掉奇數限制牌，再用月華沐浴享受折扣及額外出價。親和結緣可以讓下一張牌不受骰點限制。'], ['覺醒、增益與收手', '月影覺醒讓有效被動捨牌額外返還1資源，每輪首次再抽1張，最多3點折扣可跨輪保留。三選一時可考慮首次捨牌抽牌或返還資源。', '別把所有牌都捨光；保留能在下輪使用的牌。資源充足時用幻貓戲心補牌，再用月華沐浴提高出價。']], practice: [4, 1, 0, 3], actions: ['主動捨棄影縛禁錮', '使用月華沐浴', '使用月眠安撫並捨棄織夢捕獵'], hints: ['骰點6無法讓奇數牌獲得骰點加價，把影縛禁錮換成1點折扣。', '原價2，折扣後1；這輪捨過1張，額外出價3。', '花1資源並捨一張牌，換下輪額外3資源；這次捨牌又得到折扣。'] },
    fox: { pages: [['先疊幻力，不急著爆發', '每輪前3張牌各獲得1層幻力（怒焰除外）；九尾幻舞再加2層，前三張內一張可累積3層。平常上限9，未出牌的輪末減1層。', '靈狐之憩使本輪不衰減；幻力是跨輪資源，不是珍寶積分。'], ['看準時機消耗幻力', '九尾怒焰消耗4資源，骰點6～10可加價。不再增加幻力，消耗全部既有幻力，每層轉為1.5出價（向下取整）。月影之夢則可把幻力用於計算下輪收入，不消耗幻力。', '例如已有6層，怒焰直接轉成9額外出價。狐之眷戀強化下一張牌出價，最多疊3層。'], ['覺醒、增益與收手', '靈狐覺醒使每輪前3張牌各獲得2層幻力（怒焰除外），不再自然衰減。上限12；加上專屬上限天賦可達14。免衰減天賦也有開輪＋1幻力，覺醒後仍有效。', '低分珍寶用便宜牌疊幻力，或直接存資源；高分珍寶再考慮怒焰。不要為了疊滿幻力把利息資源花光。']], practice: [0, 0, 5], actions: ['使用第一張九尾幻舞', '使用第二張九尾幻舞', '使用九尾怒焰'], hints: ['出牌先加1層，技能再加2層，共3層。', '再增加3層，幻力變6層。', '骰點8符合怒焰加價。消耗已有6層，額外出價9。'] }
};
let roleSeen = {}, roleStep = 0, roleStart = false, roleId = 'slime', demo = null, demoStep = 0;
try {
    roleSeen = JSON.parse(localStorage.getItem('fluffy-role-tutorial-v097') || '{}') || {};
}
catch { }
;
function afterBasicTutorial() { if (roleSeen[choice])
    openQuiz();
else
    roleTutorial(choice, true); }
function roleTutorial(r, fromStart = false) { if (!ROLE_LESSONS[r])
    return; clearTimeout(aiTimer); roleId = r; roleStart = fromStart; roleStep = 0; demo = null; demoStep = 0; rolePage(); }
function makeDemo() { let r = roleId, L = ROLE_LESSONS[r]; demo = E.start(r, r === 'fox' ? 'cat' : 'fox', 971, 'rest', 'rest'); let p = demo.players[0]; p.deck.push(...p.hand); p.hand = []; for (let i of L.practice) {
    let k = p.deck.findIndex(c => c.i === i);
    p.hand.push(p.deck.splice(k, 1)[0]);
} demo.turn = 0; demo.stop = [false, true]; demo.dice = { slime: 4, cat: 6, fox: 8 }[r]; demo.t = E.T.find(t => t[3] === 'plain'); demoStep = 0; }
function demoAction() { if (!demo || demoStep >= 3)
    return; let p = demo.players[0], a = E.legal(demo, 0), pick; if (roleId === 'slime') {
    pick = demoStep === 1 ? a.find(x => x.special === 'copy') : a.find(x => p.hand.some(c => c.id === x.card && c.i === 3 && c.copy === (demoStep === 2)));
}
else if (roleId === 'cat') {
    if (demoStep === 0)
        pick = a.find(x => x.special === 'drop' && p.hand.some(c => c.id === x.target && c.i === 4));
    else if (demoStep === 1)
        pick = a.find(x => p.hand.some(c => c.id === x.card && c.i === 1));
    else
        pick = a.find(x => p.hand.some(c => c.id === x.card && c.i === 0) && x.drop?.some(id => p.hand.some(c => c.id === id && c.i === 3)));
}
else {
    pick = a.find(x => p.hand.some(c => c.id === x.card && c.i === (demoStep === 2 ? 5 : 0)));
} if (pick && E.play(demo, 0, pick)) {
    demo.players[0].cardSinceBid = false;
    demoStep++;
    rolePage();
}
else
    $('demoHint').textContent = '這一步無法執行，請按重新練習。'; }
function demoHtml() { if (!demo)
    makeDemo(); let p = demo.players[0], L = ROLE_LESSONS[roleId], last = demo.lastAction, detail = roleId === 'slime' ? `複製牌 ${p.hand.filter(c => c.copy).length} 張` : roleId === 'cat' ? `折扣 ${p.discount}｜已捨 ${p.discardCount} 張` : `幻力 ${p.stack}/${E.cap(demo, p)}`; return `<p>固定骰點 ${demo.dice}，對手已收手。依提示操作三次，這是獨立練習，不會消耗正式對局資源。</p><div class="role-stats"><b>資源 ${p.fund}</b><b>出價 ${p.bid}</b><b>${detail}</b><b>預估利息 ＋${E.interest(p.fund)}</b>${roleId === 'cat' ? `<b>下輪額外收入 ＋${p.future}</b>` : ''}</div><div class="role-cards">${p.hand.map(c => `<div><img src="${cardArt(c)}" alt="${esc(E.def(c).n)}"><small>${c.copy ? '複製｜' : ''}${esc(E.def(c).n)}<br>消耗 ${E.price(demo, p, c)}｜出價 ${E.def(c).b}</small></div>`).join('')}</div>${last ? `<div class="tutorial-tip">已完成：${esc(last.label)}｜出價＋${last.delta}｜資源變化 ${last.fund >= 0 ? '+' : ''}${last.fund}</div>` : ''}<p id="demoHint">${demoStep < 3 ? L.hints[demoStep] : '練習完成！' + ({ slime: '複製後的數值效果更高，基本出價不變。', cat: '已安排下輪3點額外收入，並取得新的折扣。', fox: '幻力轉為出價，現在回到0層。' }[roleId])}</p><button id="demoAct" class="primary" ${demoStep >= 3 ? 'disabled' : ''}>${demoStep < 3 ? L.actions[demoStep] : '已完成三步練習'}</button><button id="demoReset">重新練習</button>`; }
function rolePage() { let L = ROLE_LESSONS[roleId], m = M[roleId], total = 5, content = ''; if (roleStep < 3) {
    let [title, body, tip] = L.pages[roleStep];
    content = `<h2>${title}</h2><p>${body}</p><div class="tutorial-tip">${tip}</div>`;
}
else if (roleStep === 3) {
    content = '<h2>動手練習</h2>' + demoHtml();
}
else {
    content = `<h2>10種技能速查</h2><div class="role-reference">${m.cards.map((d, i) => `<div class="role-ref"><img src="${cardArt({ r: roleId, i })}" alt=""><div><strong>${esc(d.n)}</strong><small>消耗 ${d.c}｜出價 ${d.b}｜骰點 ${E.DICE[d.d]}</small><p>${esc(d.desc)}</p></div></div>`).join('')}</div>`;
} openModal('roleTutorial', `<div class="role-head"><img src="${petArt(roleId)}" alt=""><div><small class="tiny">專屬新手教學 ${roleStep + 1} / ${total}</small><strong>${m.name}・${m.style}</strong></div></div><div class="tutorial-progress">${Array.from({ length: total }, (_, i) => `<i class="${i <= roleStep ? 'on' : ''}"></i>`).join('')}</div>${content}<div class="row"><button id="rolePrev" ${roleStep === 0 ? 'disabled' : ''}>上一頁</button><button id="roleNext" class="primary" style="flex:1">${roleStep === 4 ? (roleStart ? '完成，開始測驗' : '完成教學') : '下一頁'}</button></div><button id="roleSkip">${roleStart ? '略過角色教學' : '返回'}</button>`); $('rolePrev').onclick = () => { if (roleStep > 0) {
    roleStep--;
    rolePage();
} }; $('roleNext').onclick = () => { if (roleStep < 4) {
    roleStep++;
    rolePage();
}
else
    endRoleTutorial(true); }; $('roleSkip').onclick = () => endRoleTutorial(false); if (roleStep === 3) {
    $('demoAct').onclick = demoAction;
    $('demoReset').onclick = () => { makeDemo(); rolePage(); };
} $('dialog').scrollTop = 0; }
function endRoleTutorial(completed) { if (completed || roleStart) {
    roleSeen[roleId] = true;
    try {
        localStorage.setItem('fluffy-role-tutorial-v097', JSON.stringify(roleSeen));
    }
    catch { }
} let next = roleStart; roleStart = false; demo = null; closeModal(); if (next)
    openQuiz();
else if (g)
    schedule(); }
$('collection').onclick = collectionLegacy;
$('start').onclick = () => openQuiz();
function start(seed, reason) { if (!activeAccount || profile.starterPending)
    return; choice = window.FCTraining?.r || profile.equipped; if (!window.FCTraining && !profile.ownedDecks?.includes(choice)) {
    toast('尚未解鎖此魔獸牌組');
    equipMenu(true);
    return;
} if (!E.TALENTS[reason]) {
    openQuiz();
    return;
} epoch++; clearTimeout(aiTimer); clearTimeout(awTimer); clearTimeout(toastTimer); closeModal(); $('awakening').classList.add('hidden'); $('toast').classList.add('hidden'); let opp = $('opponent').value; if (opp === 'random') {
    const pool = [...ids, 'rabbit', 'deer'].filter(x => x !== choice);
    opp = pool[Math.floor(Math.random() * pool.length)];
} matchDifficulty = $('difficulty').value; let ta = reason, tb = E.talentIds[Math.floor(Math.random() * E.talentIds.length)]; let count = window.FCTraining ? 2 : 3; if (window.FCTraining)
    opp = choice === 'slime' ? 'fox' : 'slime'; let foes = Array.from({ length: count - 1 }, (_, j) => j === 0 ? opp : $('opponent').value === 'random' ? [...ids, 'rabbit', 'deer'][Math.floor(Math.random() * 4)] : opp); g = E.start(choice, foes, seed ?? (Date.now() >>> 0), ta, foes.map(() => E.talentIds[Math.floor(Math.random() * E.talentIds.length)]), 9); g.players[0].adultForm = profileAdult(choice); g.players[0].talentTree = [...treeState().nodes]; g.players[0].deckUpgrades = [...(profile.upgrades[choice] || [])]; g.players[0].upgradeUsed = []; window.FCPrepare?.(g); g.matchId = globalThis.crypto?.randomUUID?.() || Date.now() + '-' + Math.random(); recorded = false; collectionSaved = false; paused = false; aiBusy = false; lastRound = 0; myTime = 100000; sound = false; $('sound').textContent = '摸摸聲：關'; mountBattle(); schedule(); startPetTalk(); }
function mountBattle() { $('home').classList.add('hidden'); $('battle').classList.remove('hidden'); let f = $('minePet').querySelector('iframe'); if (window.PET_HTML?.[choice]) {
    f.removeAttribute('src');
    f.srcdoc = window.PET_HTML[choice];
}
else if (choice === 'deer' || choice === 'rabbit') {
    f.removeAttribute('src');
    f.srcdoc = `<style>html,body{margin:0;width:100%;height:100%;background:transparent;display:grid;place-items:center;overflow:hidden}img{width:100%;height:100%;object-fit:contain;transition:transform .15s;touch-action:none}img:active{transform:scale(.94)}</style><img src='${petArt(choice)}' alt='月兔'>`;
}
else {
    f.removeAttribute('srcdoc');
    f.src = 'pets/' + choice + '.html';
} let root = $('minePet'); $('minePetName').textContent = profile.name || '你'; root.classList.toggle('rabbit-trial', choice === 'rabbit' || choice === 'deer'); root.querySelector('.rabbit-direct')?.remove(); if (choice === 'rabbit' || choice === 'deer') {
    f.removeAttribute('srcdoc');
    f.src = 'about:blank';
    let img = document.createElement('img');
    img.className = 'rabbit-direct';
    img.src = choice === 'deer' && profileAdult('deer') ? asset('deer-adult.webp') : petArt(choice);
    img.alt = M[choice].nick;
    if (choice === 'deer') {
        const idle = img.src, pat = asset(profileAdult('deer') ? 'deer-adult-pat.webp' : 'deer-pat.webp');
        img.addEventListener('pointerdown', () => { img.src = pat; window.FluffyAudio?.effect('pet'); });
        const back = () => { img.src = idle; };
        img.addEventListener('pointerup', back);
        img.addEventListener('pointerleave', back);
        img.addEventListener('pointercancel', back);
    }
    root.appendChild(img);
} $('enemyPet').querySelector('img').src = petArt(g.players[1].r); render(); }
function home() { if (!activeAccount) {
    g = null;
    showLogin();
    return;
} stopPetTalk(); epoch++; clearTimeout(aiTimer); clearTimeout(awTimer); clearTimeout(toastTimer); g = null; paused = false; aiBusy = false; closeModal(); $('awakening').classList.add('hidden'); $('battle').classList.add('hidden'); $('home').classList.remove('hidden'); let f = $('minePet').querySelector('iframe'); f.removeAttribute('srcdoc'); f.src = 'about:blank'; showHub(); }
$('menu').onclick = () => { if (!g || paused)
    return; openModal('menu', `<h2>對局選單</h2><button id="resume">繼續對局</button><button id="ruleHelp">競珍規則</button><button id="leave">離開本局</button>`); $('resume').onclick = closeModal; $('ruleHelp').onclick = rules; $('leave').onclick = home; };
$('logbtn').onclick = () => { if (g && !paused && g.phase === 'play')
    playedLog(); };
$('sound').onclick = () => { sound = !sound; $('sound').textContent = '摸摸聲：' + (sound ? '開' : '關'); $('minePet').querySelector('iframe').contentWindow?.postMessage('toggle-pet-sound', '*'); };
function toast(text, ms = 1700) { clearTimeout(toastTimer); $('toast').textContent = text; $('toast').classList.remove('hidden'); toastTimer = setTimeout(() => $('toast').classList.add('hidden'), ms); }
const MINI = { keep: '額外保留2張複製牌至下輪', amp: '下張複製效果＋50%', copyHand: '複製1張原始手牌', heal: '資源＋1；抽1牌', guard: '抵銷1次敵方減益', burst: '累計複製牌出價＋3（取出上限9）', copyEnemy: '複製對手上張原牌', eat: '消耗1張複製牌；資源＋3', copyDiscard: '複製棄牌堆1張原牌', sleepInvest: '捨1牌；下輪資源＋3', discardBid: '每捨1牌出價＋3（上限12）', discardDraw: '捨1牌；抽2牌', recover: '捨1牌；取回另1張棄牌', tax: '捨1牌；敵下張消耗＋2', peek: '看牌庫頂3張，取1張', bypass: '捨1牌；下張必定骰點加價＋2', discardFund: '捨1～2牌；每張資源＋2', discardGuard: '捨1牌；抵銷2次減益', stack: '額外幻力＋2層', stackInvest: '每3層幻力下輪資源＋2（上限4）', stackDraw: '抽1牌；每3層再抽1（上限3）', preserve: '額外幻力＋1層', stackWeak: '每3層幻力敵下張出價−2（上限4）', stackBurst: '耗既有幻力；每層＋1.5（向下取整）', stackBoost: '下張牌出價＋1（跨輪）', stackDiscount: '幻力≥5，下張消耗−2', stackGuard: '每3層幻力抵銷1次減益（最多2）' };
function shortEffect(c, p = g?.players[0]) { let d = E.viewDef(c, p); if (p?.rulesVersion >= 9)
    return d.desc; if (c.r === 'deer' || c.r === 'rabbit' || p && !(p.rulesVersion >= 6))
    return d.desc; return d.op === 'awake' ? ({ slime: '複製效果200%；首張減耗可疊加；立即複製', cat: '捨牌回資源；首捨抽牌；折扣保留', fox: '前3張牌幻力＋2（怒焰除外）；不衰減；上限12＋天賦' }[c.r]) : d.desc; }
function cardFace(c, full = false, p = g?.players[0]) { let d = E.viewDef(c, p), txt = full ? d.desc : shortEffect(c, p), adult = adultCard(c, p); if (c.r === "deer")
    return `<img src="${cardArt(c, p)}" alt="${esc(d.n)}"><div class="effecttext" style="--fs:${txt.length > 45 ? 9 : txt.length > 30 ? 10 : 12};top:71%;height:21.5%">${esc(txt)}</div>`; if (adult)
    return `<img src="${cardArt(c, p)}" alt="${esc(d.n)}・成年體"><div class="effecttext fc-adult-effect" style="--fs:${txt.length > 45 ? 9 : txt.length > 30 ? 10 : txt.length > 20 ? 11 : 13};top:72.5%;height:17.5%">${esc(txt)}</div>`; return `<img src="${cardArt(c, p)}" alt="${esc(d.n)}"><div class="effecttext" style="--fs:${txt.length > 45 ? 9 : txt.length > 30 ? 10 : txt.length > 20 ? 11 : 13};top:${({ rabbit: [72.2, 72.2], slime: [72.8, 67.9], cat: [73.4, 69.2], fox: [74.3, 69.6] }[c.r] || [73, 73])[c.i < 5 ? 0 : 1]}%;height:${({ rabbit: [18.2, 18.2], slime: [15.7, 16.6], cat: [14.9, 15.1], fox: [14.4, 14.4] }[c.r] || [16, 16])[c.i < 5 ? 0 : 1]}%">${esc(txt)}</div>`; }
function playedLog(filter = 'all') { if (!g)
    return; let items = g.playedCards.filter(a => filter === 'all' || a.i === +filter).slice().reverse(); openModal('log', `<h2>已出牌紀錄（${g.playedCards.length}張）</h2><div class="row logtabs">${[['all', '全部'], ...g.players.map((_, i) => [String(i), seat(i)])].map(([k, n]) => `<button data-filter="${k}" class="${filter === k ? 'primary' : ''}">${n}</button>`).join('')}<button id="eventsLog">行動文字</button></div><div class="played-grid">${items.length ? items.map((a, j) => `<button class="played-item" data-played="${j}"><div class="played-face">${cardFace(a.c, false, g?.players[a.i])}</div><small>第${a.round}輪｜${seat(a.i)}<br>出價${a.delta >= 0 ? '+' : ''}${a.delta}${a.blocked ? '｜減益抵銷' : ''}</small></button>`).join('') : '<p>尚未出牌。</p>'}</div>${closeBtn}`); bindClose(); document.querySelectorAll('[data-filter]').forEach(b => b.onclick = () => playedLog(b.dataset.filter)); document.querySelectorAll('[data-played]').forEach(b => b.onclick = () => showPlayed(items[+b.dataset.played], () => playedLog(filter))); $('eventsLog').onclick = () => { openModal('log', `<h2>行動紀錄</h2><div class="log">${g.events.slice().reverse().map(x => `<p>${x.i < 0 ? '' : seat(x.i) + '｜'}${esc(x.s)}</p>`).join('')}</div><button id="cardsBack">返回已出牌</button>${closeBtn}`); bindClose(); $('cardsBack').onclick = () => playedLog(filter); }; }
function showPlayed(a, back) { let c = a.c, d = E.viewDef(c, g?.players[a.i]); openModal('recent', `<h2>第${a.round}輪・${seat(a.i)}｜${esc(d.n)}</h2><div class="detail-layout">${fullCard(c, g?.players[a.i])}<div class="detail-meta"><p class="effect-detail">${esc(d.desc)}</p>${a.blocked ? '<p class="block-warning">施加的減益遭抵銷；出價、其他收益與原本消耗照常結算。</p>' : ''}<p>實際出價變化：＋${a.delta}</p><p>資源變化：${a.fund}</p>${c.copy ? '<p>此牌為複製牌</p>' : ''}</div></div>${back ? '<button id="playedBack">返回已出牌</button>' : ''}${closeBtn}`); bindClose(); if (back)
    $('playedBack').onclick = back; }
function buffUI() { if (!g || g.phase !== 'buff')
    return; clearTimeout(aiTimer); const p = g.players[0]; for (let j = 1; j < g.players.length; j++)
    if (g.players[j].buffChoices[g.round] === undefined)
        E.chooseBuff(g, j, E.aiBuff(g, j)); openModal('buff', `<h2>第${g.round}輪・${M[p.r].name}增益</h2><p>系統從未取得的增益中隨機抽出三項（有可用專屬增益時至少一項為專屬）。你選一項，對手從自己的三項隨機取得一項。效果持續至本局結束，選擇期間不計時。</p><div class="buffgrid">${E.buffOptions(p, g.round).map((b, j) => `<button class="buffchoice" data-buff="${j}"><span>選項 ${j + 1}</span><strong>${b.name}</strong><p>${esc(b.desc)}</p></button>`).join('')}</div>`); document.querySelectorAll('[data-buff]').forEach(b => b.onclick = () => { if (E.chooseBuff(g, 0, +b.dataset.buff)) {
    closeModal();
    render();
    schedule();
} }); showTurn(); }
function info(i) { let p = g.players[i], m = M[p.r]; const activeBuffs = E.MILESTONES.map(n => ({ n, k: p.buffChoices[n], s: p.buffChoices[n] === undefined ? '尚未選擇' : E.buffOptions(p, n).find(b => b.id === p.buffChoices[n])?.desc || '已選擇' })); const awaken = E.viewDef({ r: p.r, i: 7 }, p); openModal('info', `<h2>${m.name}｜${m.style}</h2><p>${g.rulesVersion < 6 && p.r === 'fox' ? '每次出牌獲得1層幻力，上限9層；未出牌時減1層。' : g.rulesVersion < 7 && p.r === 'cat' ? m.trait.replace('另獲2競標幣', '另獲1競標幣') : m.trait}</p>${g.rulesVersion < 6 ? '<p class="tiny">此未完成對局沿用 V0.13.3 舊規則；新開對局套用最新平衡。</p>' : ''}<p>目前資源 ${p.fund}｜有效出價 ${E.offer(g, p)}｜${cashAmount('bid', E.availableCoins(p))} 可用／已押 ${p.paid}｜珍寶 ${p.score}分</p><p class="income-detail">預估下輪：基本＋${E.BASE_INCOME}｜利息＋${E.interest(p.fund)}｜額外＋${E.income(p).extra}<br>上限20點，預計實際入帳＋${E.income(p).actual}（若餘額不變）。${p.lastIncome ? `<br>本輪實際入帳＋${p.lastIncome.actual}（利息＋${p.lastIncome.interest}，含上限限制）` : ''}</p><p>${p.r === 'deer' ? fcVowText(p) : p.r === 'rabbit' ? `模式 ${p.mode === 'over' ? '超頻' : '節能'}｜電能 ${p.energy}/${E.energyCap(p)}｜切換 ${p.switchUsed}/${E.switchLimit(p)}` : p.r === 'fox' ? `幻力 ${p.stack}/${E.cap(g, p)}${g.rulesVersion >= 6 ? '｜被動剩 ' + Math.max(0, 3 - p.played) + ' 張' : ''}` : p.r === 'cat' ? `本輪已捨棄 ${p.discardCount}張｜折扣 ${p.discount}點` : g.rulesVersion >= 2 ? `水滴爆發累計 +${(p.copyBank || 0) * 3}出價（最大9）` : `本輪已使用 ${p.copyPlayed}張複製牌`}</p><p>剩餘防護 ${p.guard}｜本輪已抵銷 ${p.guardUsed}/2</p><p class="tiny">僅抵銷對手對自身施加的消耗增加或出價降低，每輪最多2次；不阻止抽牌、資源、幻力、出價增益或場域效果。對方原有消耗照扣。輪末清空、不返還。</p><p>下張消耗增加 ${p.tax}｜下張出價減少 ${p.weak}</p><h3>理由技能・${E.TALENTS[p.talent].name}</h3><p>${E.TALENTS[p.talent].skill}｜${E.TALENTS[p.talent].desc}${p.talentLevel > 1 ? `｜心契額外出價＋${p.talentLevel - 1}` : ''}</p><p>${p.reasonUsed ? '本局已使用' : '本局尚可使用一次'}${p.reasonOutcome ? '｜實際效果：' + esc(p.reasonOutcome.summary) : ''}</p><h3>魔獸專屬回合增益</h3>${activeBuffs.map(b => `<p style="opacity:${b.k !== undefined ? 1 : .55}">${b.k !== undefined ? '已選擇' : '未解鎖'}｜第${b.n}輪：${b.s}</p>`).join('')}<h3 class="awakehint">${awaken.n} ${p.awake ? '・已覺醒' : '・未覺醒'}</h3><p>${awaken.desc}</p>${closeBtn}`); bindClose(); }
function stat(i) { let p = g.players[i], m = M[p.r], trait = p.r === 'deer' ? fcVowText(p) : p.r === 'rabbit' ? `${p.mode === 'over' ? '超頻' : '節能'}｜電能 ${p.energy}/${E.energyCap(p)}` : p.r === 'fox' ? `幻力 ${p.stack}/${E.cap(g, p)}${g.rulesVersion >= 6 ? '｜被動剩 ' + Math.max(0, 3 - p.played) + ' 張' : ''}` : p.r === 'cat' ? `捨牌 ${p.discardCount}｜折扣 ${p.discount}` : g.rulesVersion >= 2 ? `水滴蓄力 +${(p.copyBank || 0) * 3}` : `複製已用 ${p.copyPlayed}張`; return `<div class="status-name">${m.nick}${p.awake ? ' <span class="awakehint">覺醒</span>' : ''}</div><div class="statsline"><span class="stat">有效價 <b>${E.offer(g, p)}</b></span><span class="stat">資源 <b>${p.fund}</b><small class="interest">息+${E.interest(p.fund)}</small></span><span class="stat">積分 <b>${p.score}</b></span></div><div class="tag">${cashAmount('bid', E.availableCoins(p))} 可用｜已押 ${p.paid}</div><div class="tag">${g.rulesVersion >= 2 ? '本次出牌 ' + (g.rulesVersion >= 3 ? (p.cardSinceBid ? 1 : 0) : Math.min(1, p.played)) + '/1｜' : ''}${trait}${p.tax ? `｜消耗＋${p.tax}` : ''}${p.weak ? `｜出價−${p.weak}` : ''}</div><div class="block-status">防護 ${p.guard}｜已用 ${p.guardUsed}/2</div><button data-info="${i}">增益｜${E.TALENTS[p.talent].name}${p.reasonUsed ? "（已用）" : ""}</button>`; }
function isTurn() { return g && g.phase === 'play' && g.turn === 0 && !g.stop[0] && !paused; }
function legalFor(c) { return E.legal(g, 0).filter(a => a.card === c.id); }
function showTurn() { if (!g)
    return; let p = g.players[0]; let t = $('turn'); t.classList.toggle('yours', isTurn()); t.textContent = g.phase === 'choice' ? '完成卡牌效果選擇' : paused ? '覺醒演出中' : g.phase === 'done' ? '對局結束' : g.phase === 'buff' ? '選擇回合增益' : g.phase === 'trim' ? '本輪結算' : g.stop[0] ? '已放棄・等待結算' : isTurn() ? `輪到你｜${E.mustOpen(g, 0) ? '先手須出價・' : g.rulesVersion >= 3 && p.cardSinceBid ? '請出價・' : ''}${Math.max(0, Math.ceil(myTime / 1000))}秒` : E.leader(g) === 0 ? '領標中・等待追價' : seat(g.turn) + '行動中'; $('pass').disabled = !isTurn() || E.mustOpen(g, 0); $('pass').textContent = isTurn() && E.mustOpen(g, 0) ? '先手必須出價' : '放棄'; $('reason').textContent = p.reasonUsed ? '理由技能已用' : '理由・' + E.TALENTS[p.talent].skill; $('reason').disabled = !isTurn() || p.reasonUsed; let sp = $('special'); sp.textContent = p.r === 'deer' ? (p.vowLocked ? '誓約：' + E.VOWS[p.vow] : '選擇森林誓約') : p.r === 'rabbit' ? '模式切換' : p.r === 'slime' ? '主動複製' : p.r === 'cat' ? '主動捨牌' : '查看幻力'; sp.disabled = p.r === 'deer' ? false : p.r === 'fox' ? false : !isTurn() || !E.legal(g, 0).some(a => a.special === (p.r === 'rabbit' ? 'switch' : p.r === 'slime' ? 'copy' : 'drop')); let bs = bidState(); $('bidButton').disabled = !isTurn() || bs.cash < bs.min; $('bidButton').innerHTML = bs.mode + (g.rulesVersion >= 7 ? ' ≥' + bs.min : '') + ' ' + cashAmount('bid', bs.cash); $('bidButton').dataset.mode = bs.mode; $('bidAdd').classList.toggle('hidden', !(p.paid > 0 && bs.mode === '追價')); $('bidAdd').disabled = !isTurn() || bs.cash < bs.min; $('minePet').classList.toggle('active', isTurn()); $('enemyPet').classList.toggle('active', g.phase === 'play' && g.turn === 1 && !paused); }
function render() { if (!g)
    return; let [p, e] = g.players; let roundChanged = lastRound !== g.round; if (roundChanged) {
    lastRound = g.round;
    myTime = 100000;
    $('dice').classList.remove('roll');
    void $('dice').offsetWidth;
    $('dice').classList.add('roll');
} $('round').textContent = `第 ${g.round} / ${g.round > 10 ? 15 : 10} 輪`; renderSeats(); $('dice').textContent = g.dice; $('treasure').dataset.score = g.t[1]; let high = Math.max(0, ...g.players.filter((q, i) => E.qualified(g, i)).map(q => E.offer(g, q))), lead = E.leader(g); $('treasure').innerHTML = `<div class="center-high" aria-label="目前最高有效出價 ${high}"><span>目前最高價</span><b>${high}</b><em>${lead >= 0 ? seat(lead) + '領標' : high ? '同價競標' : '尚無有效標'}</em></div><img src="${treasureArt(g.t)}" alt="${g.t[0]}"><strong>${g.t[0]}・${g.t[1]}分</strong><small>${g.t[2]}</small>`; $('mineStatus').innerHTML = stat(0); $('enemyStatus').innerHTML = stat(1); document.querySelectorAll('[data-info]').forEach(b => b.onclick = () => info(+b.dataset.info)); $('minePet').classList.toggle('awake', p.awake); $('enemyPet').classList.toggle('awake', e.awake); $('backpile').innerHTML = `<img src="${asset('back.webp')}" style="transform:rotate(-9deg) translateX(-2px)"><img src="${asset('back.webp')}"><span>對手手牌 ${e.hand.length}</span>`; renderRecent(); renderHand(); showTurn(); if (modalType === 'card' && selected !== null && !paused && g.phase === 'play')
    inspect(selected); }
function renderRecent() { let a = g.playedCards.slice().reverse().find(x => x.i > 0); let el = $('recent'); el.innerHTML = a ? `<div class="recent-label">${seat(a.i)}最近出牌</div><button id="recentcard" class="recent-face" aria-label="查看對手使用的牌">${cardFace(a.c, false, g?.players[a.i])}</button><div class="recent-result">出價${a.delta >= 0 ? '+' : ''}${a.delta}｜資源${a.fund >= 0 ? '+' : ''}${a.fund}${a.blocked ? '<br><strong class="block-warning">減益遭抵銷</strong>' : ''}</div><button id="playedBtn">已出牌 ${g.playedCards.length}</button>` : `<div class="recent-label">對手尚未出牌</div><button id="playedBtn">已出牌 ${g.playedCards.length}</button>`; if (a)
    $('recentcard').onclick = () => showPlayed(a); $('playedBtn').onclick = () => playedLog(); }
function renderHand() { let hand = g.players[0].hand, h = $('hand'), n = hand.length; h.innerHTML = ''; if (!n) {
    h.style.setProperty('--rows', 1);
    h.style.setProperty('--cw', '68px');
    h.style.gridTemplateColumns = '1fr';
    h.innerHTML = '<div class="handempty">沒有手牌，可以收手。</div>';
    return;
} let w = h.clientWidth || innerWidth - 12, land = matchMedia('(orientation:landscape), (min-width:880px)').matches, cols = land ? n : Math.min(n, n > 10 ? 6 : 5), rows = Math.ceil(n / cols), cw = Math.max(33, Math.min(land ? Math.max(44, (innerHeight - 140) * .48) : 95, (w - (cols - 1) * 3 - 8) / cols, land ? 82 : innerHeight * .17 / 1.58)); if (matchMedia('(min-width:880px)').matches) {
    cw = Math.max(68, Math.min(118, innerHeight * .145, (w - (cols - 1) * 8 - 16) / cols));
} h.style.setProperty('--cw', cw + 'px'); h.style.setProperty('--rows', rows); h.style.gridTemplateColumns = `repeat(${cols}, ${cw}px)`; for (let c of hand) {
    let d = E.viewDef(c, g.players[0]), b = document.createElement('button'), ok = g.rulesVersion >= 2 ? E.canPlayCard(g, g.players[0]) : E.diceOK(g, c) || g.players[0].bypass, available = ok && E.price(g, g.players[0], c) <= g.players[0].fund;
    b.className = 'handcard' + (!available ? ' blocked' : '') + (c.copy ? ' copy' : '') + (c.r === 'rabbit' ? ' rabbit-' + g.players[0].mode : '');
    b.setAttribute('aria-label', d.n + '，消耗' + E.price(g, g.players[0], c) + '，骰點加價' + E.diceBonus(g, g.players[0], c) + '，' + d.desc);
    b.innerHTML = cardFace(c) + `<div class="cardtag">${c.copy ? '複製｜' : ''}${E.price(g, g.players[0], c)}費｜${d.b}價｜${g.rulesVersion >= 2 ? (E.diceBonus(g, g.players[0], c) ? '骰+' + E.diceBonus(g, g.players[0], c) : '骰0') : (d.d === 'any' ? '不限' : E.DICE[d.d])}</div>`;
    b.onclick = () => { if (drag?.moved)
        return; inspect(c.id); };
    b.addEventListener('pointerdown', ev => dragStart(ev, c, b));
    h.appendChild(b);
} }
function fullCard(c, p = g?.players[0]) { return `<div class="cardfull" id="bigcard">${cardFace(c, true, p)}</div>`; }
function inspect(id) {
    if (!g || paused || g.phase === 'choice')
        return;
    let p = g.players[0], c = p.hand.find(x => x.id === id);
    if (!c)
        return;
    let d = E.viewDef(c, p), actions = legalFor(c), why = !isTurn() ? '尚未輪到你' : !E.canPlayCard(g, p) ? '本次已出牌或沒有競標幣，請先出價／加價' : !(g.rulesVersion >= 2) && !E.diceOK(g, c) && !p.bypass ? '骰點不符' : E.price(g, p, c) > p.fund ? '資源不足' : !actions.length ? '缺少可選的效果目標' : '可以使用';
    selected = id;
    let explain = d.desc + (c.copy ? '（複製牌：可量化效果增幅；基本出價不變）' : '');
    openModal('card', `<h2>${d.n}${c.copy ? '・複製牌' : ''}</h2><div class="detail-layout">${fullCard(c)}<div class="detail-meta"><p class="effect-detail">${esc(explain)}</p>${g.players.slice(1).some(q => q.guard) && ['tax', 'stackWeak'].includes(d.op) ? '<p class="block-warning">對手有防護：若本牌施加減益，將被抵銷，消耗照扣。</p>' : ''}<div class="tag">消耗 ${E.price(g, p, c)}　基本出價 ${d.b}</div><div class="tag">骰點 ${E.DICE[d.d]}｜本輪 ${g.dice}${g.rulesVersion >= 2 ? '｜加價＋' + E.diceBonus(g, p, c) : ''}</div>${c.copy ? `<p>目前複製倍率：${(p.r === 'slime' && p.awake ? 2 : 1.5) + p.amp + (p.r === 'slime' && E.hasBuff(p, 12) && !p.copyBonus ? .5 : 0)}倍</p>` : ''}<div id="targets"></div><p id="why" class="tiny">${why}</p><button id="play" class="primary" ${actions.length ? '' : 'disabled'}>出牌</button>${closeBtn}</div></div>`);
    bindClose();
    if (actions.some(a => a.drop || a.target !== undefined || a.foe !== undefined) || ['peek', 'copyHand', 'copyDiscard', 'copyEnemy', 'keep', 'eat', 'recover'].includes(d.op) || d.op === 'awake' && p.r === 'slime')
        $('targets').innerHTML = '<p class="choice-hint">出牌後才顯示可選目標；確認出牌後必須完成選擇。</p>';
    const doPlay = () => { if (actions.length && isTurn()) {
        closeModal();
        act(0, { card: c.id });
    } };
    $('play').onclick = doPlay;
    $('bigcard').onclick = doPlay;
}
function dragStart(ev, c, b) { if (!isTurn() || ev.button !== 0 && ev.pointerType === 'mouse')
    return; drag = { id: c.id, x: ev.clientX, y: ev.clientY, moved: false, b, pid: ev.pointerId }; b.setPointerCapture(ev.pointerId); const move = e => { if (!drag || e.pointerId !== drag.pid)
    return; let dist = Math.hypot(e.clientX - drag.x, e.clientY - drag.y); if (dist > 10 && !drag.moved) {
    drag.moved = true;
    b.classList.add('dragging');
    let im = document.createElement('img');
    im.src = cardArt(c);
    im.className = 'ghost';
    document.body.appendChild(im);
    drag.ghost = im;
} if (drag.ghost) {
    drag.ghost.style.left = e.clientX + 'px';
    drag.ghost.style.top = e.clientY + 'px';
} }; const end = e => { if (!drag || e.pointerId !== drag.pid)
    return; let was = drag; drag = null; b.classList.remove('dragging'); was.ghost?.remove(); b.removeEventListener('pointermove', move); b.removeEventListener('pointerup', end); b.removeEventListener('pointercancel', end); if (was.moved && e.type === 'pointerup') {
    let r = $('minePet').getBoundingClientRect(), inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    b.onclick = null;
    if (inside) {
        let a = legalFor(c);
        if (a.length)
            act(0, { card: c.id });
        else
            inspect(c.id);
    }
    setTimeout(() => { if (b.isConnected)
        b.onclick = () => inspect(c.id); }, 250);
} }; b.addEventListener('pointermove', move); b.addEventListener('pointerup', end); b.addEventListener('pointercancel', end); }
$('reason').onclick = () => { if (!isTurn() || g.players[0].reasonUsed)
    return; let t = E.TALENTS[g.players[0].talent]; openModal('reason', `<h2>${t.skill}</h2><p>${t.desc}</p><p>本局只能發動一次；不消耗出牌資源。</p><p class="tiny">資源最多20點、手牌最多12張、防護每輪最多2次。增加出價後仍須投入競標幣，才能取得珍寶。</p><button id="useReason" class="primary">發動理由技能</button>${closeBtn}`); bindClose(); $('useReason').onclick = () => { closeModal(); if (!act(0, { special: 'reason' }))
    toast('理由技能未發動，請確認目前輪到你且本局尚未使用。', 3000); }; };
$('pass').onclick = () => { if (isTurn())
    act(0, { special: 'stop' }); };
$('special').onclick = () => { if (!g || paused || g.phase === 'choice')
    return; let p = g.players[0]; if (p.r === 'deer')
    return fcVowMenu(); if (p.r === 'fox')
    return info(0); if (!isTurn())
    return; act(0, { special: p.r === 'rabbit' ? 'switch' : p.r === 'slime' ? 'copy' : 'drop' }); };
function flashBlock(i) { let el = i ? document.querySelector('[data-seat="' + i + '"]') : $('minePet'); if (!el)
    return; let fx = document.createElement('div'); fx.className = 'block-fx'; fx.innerHTML = '<i></i><i></i><i></i><i></i><span>減益抵銷</span>'; el.appendChild(fx); setTimeout(() => fx.remove(), 850); }
let committedAwake = false;
function choiceCard(c, caption = '') { let d = E.viewDef(c, g?.players[0]); return `<div class="choice-face">${cardFace(c, true)}</div><strong>${esc(d.n)}${c.copy ? '・複製' : ''}</strong><small class="choice-card-stats">${g ? E.price(g, g.players[0], c) : d.c}費｜${d.b}價｜${E.DICE[d.d]}</small><small class="choice-card-desc">${esc(d.desc)}</small>${caption ? `<small class="choice-source">${esc(caption)}</small>` : ''}`; }
function effectChoiceUI() {
    if (!g || g.phase !== 'choice')
        return;
    let q = g.pendingChoice;
    const titles = { drop: '選擇要捨棄的手牌', copy: '選擇要複製的牌', copyDiscard: '從棄牌堆選擇一張複製', eat: '選擇要消耗的複製牌', recover: '選擇要取回的棄牌', peek: '牌庫頂端・選擇一張加入手牌', copyEnemy: '選擇對手上一張牌複製', foe: '選擇要施加減益的對手' };
    let options = q.kind === 'foe' ? q.foes.map(i => `<button class="effect-foe" data-effect-id="${i}"><img src="${petArt(g.players[i].r)}" alt=""><strong>${seat(i)}・${M[g.players[i].r].nick}</strong><small>出價 ${g.players[i].bid}｜防護 ${g.players[i].guard}</small></button>`) : q.cards.map((c, j) => `<button class="effect-choice" data-effect-id="${q.foes ? q.foes[j] : c.id}">${choiceCard(c, q.kind === 'peek' ? '牌庫第' + (j + 1) + '張' : q.kind === 'copyEnemy' ? seat(q.foes[j]) : q.lastId === c.id ? '上一張原始牌' : '')}</button>`);
    openModal('effectChoice', `<div class="choice-head"><small>必須完成效果・對局計時暫停</small><h2>${titles[q.kind]}</h2>${q.played ? `<div class="committed-card"><div class="choice-face">${cardFace(q.played, true)}</div><div><strong>${esc(E.def(q.played).n)} 已出牌</strong><small>資源已扣除，不能返回或取消。</small></div></div>` : '<p>已發動專屬主動技能，請完成選擇。</p>'}<p>${q.optional ? '已選擇1張，可再捨棄1張，或直接完成。' : q.kind === 'peek' ? '點選一張加入手牌，其餘牌保持原順序，然後依技能再抽牌。' : '直接點選下方的牌或對手，即可執行效果。'}</p></div><div class="effect-choice-grid ${q.kind === 'peek' ? 'peek-three' : ''}">${options.join('')}</div>${q.optional ? '<button class="primary" id="finishDrop">完成・只捨棄1張</button>' : ''}`);
    document.querySelectorAll('[data-effect-id]').forEach(b => b.onclick = () => resolveEffect(+b.dataset.effectId));
    if ($('finishDrop'))
        $('finishDrop').onclick = () => resolveEffect(null);
}
function resolveEffect(id) { if (!g || g.phase !== 'choice' || !E.resolveChoice(g, 0, id))
    return; if (g.phase === 'choice') {
    render();
    effectChoiceUI();
    return;
} closeModal(); afterAction(0, committedAwake); }
function afterAction(i, prior) { if (i === 0)
    closeModal(); render(); const ro = g.lastAction?.reasonOutcome; if (ro && i === 0) {
    let rolled = g.players[i].talent === 'free' ? '（' + E.TALENTS[ro.rolled].skill + '）' : '';
    toast(ro.name + rolled + ' 發動成功｜' + ro.summary + (ro.bid && !g.players[i].paid && g.phase === 'play' ? '｜尚需投入競標幣' : ''), 4200);
}
else if (ro && i !== 0) {
    toast(seat(i) + ' 發動 ' + ro.name + '｜' + ro.summary, 1600);
} if (g.lastAction?.blocked) {
    flashBlock(g.lastAction.blocker);
    toast(seat(i) + '的 ' + (g.lastAction.c ? E.def(g.lastAction.c).n : '減益技能') + ' 遭防護抵銷｜消耗照扣', 1500);
} if (!prior && g.players[i].awake) {
    animateAwake(i);
    return true;
} if (g.phase !== 'play') {
    settleUI();
    return true;
} schedule(); return true; }
function act(i, a) { if (!g || paused || g.phase !== 'play' || g.turn !== i)
    return false; let prior = g.players[i].awake; if (!(i === 0 ? E.commit(g, i, a) : E.play(g, i, a))) {
    toast('目前不能使用這張牌');
    return false;
} if (g.phase === 'choice') {
    committedAwake = prior;
    clearTimeout(aiTimer);
    render();
    effectChoiceUI();
    return true;
} return afterAction(i, prior); }
function animateAwake(i) {
    paused = true;
    clearTimeout(aiTimer);
    showTurn();
    let p = g.players[i], m = M[p.r], aw = $('awakening'), r = p.r;
    let adultStart = formAdult(p), adult = adultStart ? ((i === 0 && (r==='snow'?window.FCChristmasArt('snow-adult.webp'):profile.adultArt?.[r])) || FC_LOGIN_ADULTS[r] || FC_ADULT_CARDS[r][7]) : null, portrait = adultStart ? adult : petArt(r);
    aw.className = 'awakening fc-awake ' + r + (adultStart ? ' fc-adult-start' : ' fc-beast-awake');
    let fx = r === 'slime' ? '<div class="fc-aw-bubble-ring"></div>' + Array.from({ length: 12 }, (_, j) => `<i class="fc-aw-bubble" style="--x:${(j * 37) % 95}%;--s:${18 + (j % 4) * 16}px;--d:${j * .075}s"></i>`).join('') + Array.from({ length: 4 }, (_, j) => `<img class="fc-aw-clone" src="${adultStart ? adult : petArt(r)}" style="--x:${Math.cos(j * Math.PI / 2) * 110}px;--y:${Math.sin(j * Math.PI / 2) * 110}px;--d:${j * .08}s">`).join('') :
        r === 'cat' ? '<div class="fc-aw-moon"></div>' + Array.from({ length: 8 }, (_, j) => `<i class="fc-aw-butterfly" style="--x:${Math.cos(j * Math.PI / 4) * 145}px;--y:${Math.sin(j * Math.PI / 4) * 115}px;--d:${j * .12}s"></i>`).join('') :
            r === 'deer' ? '<div class="fc-deer-aw-glow"></div>' : r === 'fox' ? '<div class="fc-aw-sun"></div>' + Array.from({ length: 9 }, (_, j) => `<i class="fc-aw-tail" style="--a:${(j - 4) * 25}deg;--d:${j * .09}s"></i>`).join('') :
                '<div class="fc-aw-grid"></div><div class="fc-aw-scan"></div>' + Array.from({ length: 10 }, (_, j) => `<i class="fc-aw-circuit" style="--x:${10 + (j * 17) % 80}%;--d:${j * .08}s"></i>`).join('');
    aw.innerHTML = `<div class="fc-aw-stage">${fx}<img class="${adultStart ? 'fc-aw-adult' : 'fc-aw-beast'} ${adultStart && r === 'rabbit' ? 'fc-aw-card' : ''}" src="${portrait}" alt="${m.name}覺醒"></div><div class="fc-aw-caption"><strong>${m.cards[7].n}</strong><small>${i ? seat(i) : '我方'}・本局覺醒</small><p>${esc(m.cards[7].desc)}</p></div>`;
    let session = epoch;
    awTimer = setTimeout(() => { if (epoch !== session || !g)
        return; aw.classList.add('hidden'); aw.innerHTML = ''; paused = false; render(); if (g.phase === 'play')
        schedule();
    else
        settleUI(); }, 3500);
}
function schedule() { clearTimeout(aiTimer); if (!g || document.hidden || paused || g.phase !== 'play')
    return; showTurn(); if (g.turn > 0 && !g.stop[g.turn]) {
    let session = epoch;
    aiTimer = setTimeout(() => { if (!g || epoch !== session || paused || g.turn === 0)
        return; let noise = matchDifficulty === 'hard' ? .6 : matchDifficulty === 'easy' ? 6 : 2; let j = g.turn, a = E.ai(g, j, noise); act(j, a); }, 850 + Math.random() * 350);
} }
function settleUI() { if (!g || paused)
    return; clearTimeout(aiTimer); let h = g.history.at(-1); if (!h)
    return; toast(h.win === -1 ? '本輪無人得珍寶或積分' : seat(h.win) + '取得 ' + h.t, 1500); if (g.phase === 'done') {
    let session = epoch;
    aiTimer = setTimeout(() => { if (g && session === epoch)
        finish(); }, 950);
    return;
} for (let j = 1; j < g.players.length; j++)
    E.autoTrim(g, j); let session = epoch; aiTimer = setTimeout(() => { if (!g || epoch !== session || g.phase !== 'trim')
    return; roundEnd(); }, 950); }
function roundEnd() { let p = g.players[0], n = Math.max(0, p.hand.length - 8), h = g.history.at(-1); if (n) {
    trimIds.clear();
    openModal('trim', `<h2>回合結束｜選擇捨棄 ${n} 張</h2><p>本輪出價：${h.bids.join(" : ")}。手牌最多保留8張，這次棄牌不觸發被動。</p><div class="trimgrid">${p.hand.map(c => `<button class="effect-choice" data-trim="${c.id}">${choiceCard(c)}</button>`).join('')}</div><button id="trimok" class="primary" disabled>確認捨棄（0/${n}）</button><button id="autotrim">自動整理</button>`);
    document.querySelectorAll('[data-trim]').forEach(b => b.onclick = () => { let id = +b.dataset.trim; if (trimIds.has(id))
        trimIds.delete(id);
    else if (trimIds.size < n)
        trimIds.add(id); b.classList.toggle('selected', trimIds.has(id)); $('trimok').disabled = trimIds.size !== n; $('trimok').textContent = `確認捨棄（${trimIds.size}/${n}）`; });
    $('trimok').onclick = () => { if (E.trim(g, 0, [...trimIds]))
        advance(); };
    $('autotrim').onclick = () => { E.autoTrim(g, 0); advance(); };
}
else {
    openModal('roundend', `<h2>${h.win === -1 ? '本輪平手' : h.win === 0 ? '你取得了珍寶' : seat(h.win) + '取得珍寶'}</h2><div class="center"><img style="width:100px;height:100px;object-fit:contain" src="${treasureArt(g.t)}"><h3>${h.t}・${h.value}分</h3></div><p>本輪出價 ${h.bids.join(" : ")}<br>總積分 ${h.scores.join(" : ")}${h.win === -1 ? `<br>無人取得珍寶或積分；電腦對戰不發絨幣。` : ''}</p>${g.round === 10 ? '<p>總分相同，追加5輪！</p>' : ''}<button id="next" class="primary">進入下一輪</button>`);
    $('next').onclick = advance;
} }
function advance() { if (!g || !E.next(g))
    return; closeModal(); render(); if (g.phase === 'buff')
    buffUI();
else
    schedule(); }
function finish() { if (!g)
    return; stopPetTalk(); rewardMatch(); openModal('result', `<h2 class="center">${g.result === -1 ? (g.winners.includes(0) ? '並列第一' : '其他玩家並列第一') : g.result === 0 ? '競珍成功！' : seat(g.result) + '獲勝'}</h2><div class="resultpoints">${g.players.map((q, i) => `<div>${seat(i)}・${M[q.r].nick}<br><b>${q.score}</b></div>`).join('')}</div><p>完成 ${g.round} 輪。${cashAmount('coins', '＋0')}（電腦練習不發放）｜人機段位點數＋${g.reward?.points || 0}｜熟練度＋${g.reward?.xp || 0}。${g.players[0].r === 'rabbit' ? '兔姬試玩不發放任何局外獎勵。' : collectionSaved ? '取得的完整珍寶已存入背包與圖鑑。' : '本機儲存失敗，本次獎勵只保留在目前頁面。'}</p><table class="history"><thead><tr><th>輪</th><th>珍寶</th><th>出價</th><th>歸屬</th></tr></thead><tbody>${g.history.map(h => `<tr><td>${h.round}</td><td>${h.t}</td><td>${h.bids.join(":")}</td><td>${h.win < 0 ? '無人取得' : seat(h.win)}</td></tr>`).join('')}</tbody></table><div class="row"><button id="again" class="primary" style="flex:1">再玩一場</button><button id="backhome" style="flex:1">主選單</button></div>`); $('again').onclick = () => { home(); showMatch(); }; $('backhome').onclick = home; }
setInterval(() => { let now = performance.now(), dt = Math.min(1000, now - (lastTick || now)); lastTick = now; if (!g || document.hidden || window.FCTraining || window.FCTrial || window.FCOnlineActive || !isTurn() || ['tutorial', 'roleTutorial'].includes(modalType))
    return; myTime -= dt; if (myTime <= 0) {
    if (modalType)
        closeModal();
    let p = g.players[0];
    if (E.mustOpen(g, 0)) {
        let n = E.defaultBid(g, p, g.t[1] * 2);
        act(0, { special: 'bid', amount: n });
    }
    else
        act(0, { special: 'stop' });
}
else
    showTurn(); }, 250);
window.addEventListener('resize', () => { if (g)
    renderHand(); });
window.addEventListener('keydown', e => { if (e.key === 'Escape') {
    if (g?.phase === 'choice')
        return;
    if (modalType === 'tutorial') {
        endTutorial();
    }
    else if (modalType === 'roleTutorial') {
        endRoleTutorial(false);
    }
    else if (modalType === 'quiz') {
        qa = [];
        home();
    }
    else if (!['trim', 'roundend', 'result', 'buff'].includes(modalType))
        closeModal();
} });
const PROFILE_KEY = 'fluffy-profile-v010';
function defaultProfile() { return { name: '森林旅人', avatar: '', avatarPet: '', talent: null, levels: {}, trees: {}, upgrades: { slime: [], cat: [], fox: [], deer: [] }, coins: 0, potions: 0, frames: ['classic'], frame: 'classic', rank: 0, games: 0, wins: 0, treasures: {}, obtained: {}, day: '', dailyGames: 0, dailyClaim: '', gift: false, mastery: { slime: 0, cat: 0, fox: 0, deer: 0 }, forms: {}, adultArt: {}, title: '', cosmetic: {} }; }
const ACC_KEY = 'fluffy-accounts-v011', ACTIVE_KEY = 'fluffy-active-v011', IMPORT_KEY = 'fluffy-imported-v011';
let saveOK = true, profile = defaultProfile(), accounts = [], activeAccount = null, remembered = '', legacyProfile = null, imported = false;
try {
    accounts = JSON.parse(localStorage.getItem(ACC_KEY) || '[]');
    if (!Array.isArray(accounts))
        accounts = [];
    remembered = localStorage.getItem(ACTIVE_KEY) || '';
    imported = localStorage.getItem(IMPORT_KEY) === '1';
    legacyProfile = JSON.parse(localStorage.getItem(PROFILE_KEY) || 'null');
    if (!legacyProfile) {
        let legacy = JSON.parse(localStorage.getItem('fluffy-collection-v09') || '{}');
        if (Object.keys(legacy).length) {
            legacyProfile = defaultProfile();
            for (let t of E.T) {
                let n = Number(legacy[t[0]]) || 0;
                if (n > 0) {
                    legacyProfile.treasures[t[0]] = n;
                    legacyProfile.obtained[t[0]] = n;
                }
            }
        }
    }
}
catch {
    saveOK = false;
    accounts = [];
}
function normalizeProfile(old) { let p = { ...defaultProfile(), ...(old || {}) }; if (!p.fcExploreRankResetV175) {
    p.rank = 0;
    p.games = 0;
    p.wins = 0;
    p.fcExploreRankResetV175 = true;
} p.equipped = [...ids, 'rabbit', 'deer', 'snow'].includes(p.equipped) ? p.equipped : 'slime'; p.trees = p.trees || {}; p.upgrades = { slime: [], cat: [], fox: [], deer: [], ...(p.upgrades || {}) }; if (!p.treeMigrated) {
    for (const k of E.talentIds) {
        let n = Math.max(0, Math.min(2, (p.levels[k] || 1) - 1));
        if (n && !p.trees[k])
            p.trees[k] = { points: n, nodes: ['bid1', 'bid2'].slice(0, n) };
    }
    for (const t of E.T) {
        let old = Number(p.treasures[t[0]]) || 0, whole = Math.floor(old);
        p.coins += (old - whole) * 10 * t[1];
        p.treasures[t[0]] = whole;
        p.obtained[t[0]] = Math.floor(Number(p.obtained[t[0]]) || 0);
    }
    p.coins = Math.round(p.coins);
    p.treeMigrated = true;
} if (!p.sharedTree) {
    let old = p.trees[p.talent] || {};
    let points = Math.min(4, Object.values(p.trees).reduce((n, t) => n + Math.max(0, Math.floor(Number(t?.points) || 0)), 0));
    p.sharedTree = { points, nodes: [...new Set(Array.isArray(old.nodes) ? old.nodes : [])].filter(x => ['bid1', 'bid2', 'fund1', 'fund2', 'draw1', 'draw2'].includes(x)).slice(0, points) };
}
else {
    p.sharedTree.points = Math.max(0, Math.min(4, Math.floor(Number(p.sharedTree.points) || 0)));
    p.sharedTree.nodes = [...new Set(Array.isArray(p.sharedTree.nodes) ? p.sharedTree.nodes : [])].filter(id => TREE_GROUPS[p.talent]?.some(g => g.nodes.some(n => n.id === id))).slice(0, p.sharedTree.points);
} return p; }
function accountKey(id) { return PROFILE_KEY + ':' + id; }
function accountNameKey(x) { return x.trim().normalize('NFKC').toLocaleLowerCase(); }
async function passHash(pass, salt) { if (!globalThis.crypto?.subtle)
    throw new Error('此瀏覽器不支援本機密碼，請使用 HTTPS 或不設定密碼。'); let key = await crypto.subtle.importKey('raw', new TextEncoder().encode(pass), 'PBKDF2', false, ['deriveBits']); let bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: new TextEncoder().encode(salt), iterations: 100000, hash: 'SHA-256' }, key, 256); return Array.from(new Uint8Array(bits), x => x.toString(16).padStart(2, '0')).join(''); }
function loginError(msg = '') { $('loginError').textContent = msg; }
function renderLogin() { let a = accounts.find(x => x.id === remembered); $('continueAccount').classList.toggle('hidden', !a); if (a)
    $('continueAccount').textContent = '繼續登入'; $('accountList').innerHTML = accounts.length ? '<small>本機帳號</small><div class="account-chips">' + accounts.map(a => `<button type="button" data-account="${esc(a.id)}">${esc(a.name)}</button>`).join('') + '</div>' : ''; document.querySelectorAll('[data-account]').forEach(b => b.onclick = () => { $('accountName').value = accounts.find(a => a.id === b.dataset.account).name; $('accountPass').value = ''; $('accountPass').focus(); }); $('importRow').classList.toggle('hidden', !legacyProfile || imported); $('importOld').checked = !!legacyProfile && !imported; }
function showLogin() { if (g)
    return; document.body.dataset.fcAuth = 'false'; stopPetTalk(); welcomePending = false; closeModal(); activeAccount = null; profile = defaultProfile(); $('playerName').textContent = ''; $('playerRank').textContent = ''; $('playerAvatar').removeAttribute('src'); $('wallet').textContent = ''; $('lobbyFunds').textContent = ''; $('home').classList.add('hidden'); $('battle').classList.add('hidden'); $('loginScreen').classList.remove('hidden'); $('accountPass').value = ''; loginError(); renderLogin(); }
async function activateAccount(a) { let old = null; try {
    old = JSON.parse(localStorage.getItem(accountKey(a.id)) || 'null');
    if (!old)
        throw Error('找不到帳號存檔');
    localStorage.setItem(ACTIVE_KEY, a.id);
}
catch (e) {
    loginError('無法讀取本機帳號存檔：' + e.message);
    return;
} activeAccount = a.id; remembered = a.id; profile = normalizeProfile(old); choice = profile.equipped; choose(choice); document.body.dataset.fcAuth = 'true'; $('loginScreen').classList.add('hidden'); $('home').classList.remove('hidden'); saveProfile(); welcomePending = true; showHub(); window.FCFullscreenAfterLogin?.(); if (window.FCResumeIntro && ['name', 'basic', 'skill'].includes(profile.forestIntro))
    window.FCResumeIntro();
else if (!profile.talent)
    firstQuiz();
else if (profile.starterPending)
    starterSelect(); }
let authBusy = false;
async function doAccount(create = false) { if (authBusy)
    return; let name = $('accountName').value.trim(), key = accountNameKey(name), pass = $('accountPass').value; if (!key) {
    loginError('請輸入帳號名稱。');
    return;
} authBusy = true; $('accountLogin').disabled = $('accountCreate').disabled = true; loginError(); try {
    let a = accounts.find(x => x.key === key);
    if (create) {
        if (a)
            throw Error('已有此帳號，請直接登入。');
        if (pass && pass.length < 4)
            throw Error('本機密碼至少4個字元。');
        let id = globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2);
        let salt = id + Math.random().toString(36).slice(2);
        let hash = pass ? await passHash(pass, salt) : '';
        a = { id, key, name, salt, hash };
        let useOld = !!legacyProfile && !imported && $('importOld').checked;
        let p = normalizeProfile(useOld ? legacyProfile : null);
        if (!useOld) {
            p.name = name.slice(0, 16);
            p.ownedDecks = [];
            p.starterPending = true;
            p.forestIntro = 'name';
        }
        localStorage.setItem(accountKey(id), JSON.stringify(p));
        let updated = [...accounts, a];
        localStorage.setItem(ACC_KEY, JSON.stringify(updated));
        accounts = updated;
        if (useOld) {
            localStorage.setItem(IMPORT_KEY, '1');
            imported = true;
        }
        await activateAccount(a);
    }
    else {
        if (!a)
            throw Error('找不到此帳號，請先建立。');
        if (a.hash && await passHash(pass, a.salt) !== a.hash)
            throw Error('本機密碼不正確。');
        await activateAccount(a);
    }
}
catch (e) {
    loginError(e.message || '登入失敗');
}
finally {
    authBusy = false;
    $('accountLogin').disabled = $('accountCreate').disabled = false;
} }
const TREE_CAP = 4, POINT_PRICE = 60, DECK_PRICE = 80;
const TREE_MATS = { rest: [12, 29, 13, 22], quiet: [4, 15, 26, 8], warm: [5, 23, 28, 20], restart: [7, 14, 3, 19], release: [21, 22, 2, 11], free: [6, 25, 16, 24] };
const DECK_MATS = { slime: [29, 17, 2, 13, 15, 21, 26, null, 12, 8], cat: [23, 22, 20, 10, 4, 3, 5, null, 28, 24], fox: [16, 0, 18, 1, 26, 21, 6, null, 14, 11], deer: [5, 4, 7, 9, 12, 14, 15, null, 21, 28] };
function treasureById(id) { return E.T.find(t => t[4] === id); }
function ownedMat(id) { let tr = treasureById(id); return tr ? Math.max(0, Math.floor(Number(profile.treasures[tr[0]]) || 0)) : 0; }
function nextPointMat(k) { return TREE_MATS[k]?.[treeState(k).points]; }
function canUpgrade(r, i) { return profile.ownedDecks.includes(r) && Number.isInteger(i) && DECK_MATS[r]?.[i] != null && Array.isArray(profile.upgrades[r]) && !profile.upgrades[r].includes(i) && profile.upgrades[r].length < 3 && profile.coins >= DECK_PRICE && ownedMat(DECK_MATS[r][i]) >= 1; }
function buyUpgrade(r, i) { if (!canUpgrade(r, i))
    return false; let tr = treasureById(DECK_MATS[r][i]); profile.coins -= DECK_PRICE; profile.treasures[tr[0]]--; profile.upgrades[r].push(i); saveProfile(); return true; }
function fixedMaterialLine(id, label = '') { let tr = treasureById(id); if (!tr)
    return ''; let n = ownedMat(id); return `<div class="fixed-mat"><img src="${treasureArt(tr)}" alt=""><div><strong>${label}${tr[0]} ×1</strong><small class="${n ? 'mat-have' : 'mat-missing'}">持有 ${n}/1${n ? ' · 已備妥' : ' · 尚未取得'}</small></div></div>`; }
const TREE_GROUPS = { "rest": [{ "title": "競標與出價", "nodes": [{ "id": "bid1", "title": "競珍", "desc": "出價＋1" }, { "id": "bid2", "title": "逆勢", "desc": "出價＋1；落後最高價時再＋1" }, { "id": "bid3", "title": "搶先", "desc": "尚無人出價時，出價＋2" }, { "id": "bid4", "title": "追逐", "desc": "本輪已投入至少3枚競標幣時，出價＋2" }] }, { "title": "資源與競標幣", "nodes": [{ "id": "fund1", "title": "積蓄", "desc": "獲得1資源" }, { "id": "fund2", "title": "回息", "desc": "獲得1資源；原資源不超過5時再＋1" }, { "id": "coin1", "title": "拾金", "desc": "獲得1競標幣" }, { "id": "future1", "title": "遠見", "desc": "下一輪額外獲得2資源" }] }, { "title": "抽牌與手牌", "nodes": [{ "id": "draw1", "title": "靈感", "desc": "抽1張牌" }, { "id": "draw2", "title": "補給", "desc": "抽1張牌；原手牌不超過3張時再抽1張" }, { "id": "discount1", "title": "巧手", "desc": "下張牌資源消耗減1" }, { "id": "thin1", "title": "空手", "desc": "原手牌不超過2張時，抽2張牌" }] }, { "title": "特殊策略", "nodes": [{ "id": "guard1", "title": "守護", "desc": "獲得1次減益防護（受原防護上限限制）" }, { "id": "boost1", "title": "蓄勢", "desc": "下張牌出價＋1" }, { "id": "tax1", "title": "淨化", "desc": "清除當前卡牌額外消耗" }, { "id": "weak1", "title": "振作", "desc": "清除當前出價減益" }] }, { "title": "專屬心契", "nodes": [{ "id": "rest1", "title": "安息", "desc": "若原資源不超過4，額外獲得2資源" }, { "id": "rest2", "title": "晨光", "desc": "若原資源至少10，抽1張牌" }, { "id": "rest3", "title": "養息", "desc": "若尚有至少8枚競標幣，下張牌消耗減1" }, { "id": "rest4", "title": "甦醒", "desc": "若原手牌不超過3張，出價＋2" }] }], "quiet": [{ "title": "競標與出價", "nodes": [{ "id": "bid1", "title": "競珍", "desc": "出價＋1" }, { "id": "bid2", "title": "逆勢", "desc": "出價＋1；落後最高價時再＋1" }, { "id": "bid3", "title": "搶先", "desc": "尚無人出價時，出價＋2" }, { "id": "bid4", "title": "追逐", "desc": "本輪已投入至少3枚競標幣時，出價＋2" }] }, { "title": "資源與競標幣", "nodes": [{ "id": "fund1", "title": "積蓄", "desc": "獲得1資源" }, { "id": "fund2", "title": "回息", "desc": "獲得1資源；原資源不超過5時再＋1" }, { "id": "coin1", "title": "拾金", "desc": "獲得1競標幣" }, { "id": "future1", "title": "遠見", "desc": "下一輪額外獲得2資源" }] }, { "title": "抽牌與手牌", "nodes": [{ "id": "draw1", "title": "靈感", "desc": "抽1張牌" }, { "id": "draw2", "title": "補給", "desc": "抽1張牌；原手牌不超過3張時再抽1張" }, { "id": "discount1", "title": "巧手", "desc": "下張牌資源消耗減1" }, { "id": "thin1", "title": "空手", "desc": "原手牌不超過2張時，抽2張牌" }] }, { "title": "特殊策略", "nodes": [{ "id": "guard1", "title": "守護", "desc": "獲得1次減益防護（受原防護上限限制）" }, { "id": "boost1", "title": "蓄勢", "desc": "下張牌出價＋1" }, { "id": "tax1", "title": "淨化", "desc": "清除當前卡牌額外消耗" }, { "id": "weak1", "title": "振作", "desc": "清除當前出價減益" }] }, { "title": "專屬心契", "nodes": [{ "id": "quiet1", "title": "靜界", "desc": "若原本沒有減益防護，出價＋1" }, { "id": "quiet2", "title": "微光", "desc": "若原本有減益防護，抽1張牌" }, { "id": "quiet3", "title": "沉靜", "desc": "若原資源不超過5，獲得2資源" }, { "id": "quiet4", "title": "無聲", "desc": "若本輪已抵銷過減益，獲得2競標幣" }] }], "warm": [{ "title": "競標與出價", "nodes": [{ "id": "bid1", "title": "競珍", "desc": "出價＋1" }, { "id": "bid2", "title": "逆勢", "desc": "出價＋1；落後最高價時再＋1" }, { "id": "bid3", "title": "搶先", "desc": "尚無人出價時，出價＋2" }, { "id": "bid4", "title": "追逐", "desc": "本輪已投入至少3枚競標幣時，出價＋2" }] }, { "title": "資源與競標幣", "nodes": [{ "id": "fund1", "title": "積蓄", "desc": "獲得1資源" }, { "id": "fund2", "title": "回息", "desc": "獲得1資源；原資源不超過5時再＋1" }, { "id": "coin1", "title": "拾金", "desc": "獲得1競標幣" }, { "id": "future1", "title": "遠見", "desc": "下一輪額外獲得2資源" }] }, { "title": "抽牌與手牌", "nodes": [{ "id": "draw1", "title": "靈感", "desc": "抽1張牌" }, { "id": "draw2", "title": "補給", "desc": "抽1張牌；原手牌不超過3張時再抽1張" }, { "id": "discount1", "title": "巧手", "desc": "下張牌資源消耗減1" }, { "id": "thin1", "title": "空手", "desc": "原手牌不超過2張時，抽2張牌" }] }, { "title": "特殊策略", "nodes": [{ "id": "guard1", "title": "守護", "desc": "獲得1次減益防護（受原防護上限限制）" }, { "id": "boost1", "title": "蓄勢", "desc": "下張牌出價＋1" }, { "id": "tax1", "title": "淨化", "desc": "清除當前卡牌額外消耗" }, { "id": "weak1", "title": "振作", "desc": "清除當前出價減益" }] }, { "title": "專屬心契", "nodes": [{ "id": "warm1", "title": "相依", "desc": "若原手牌不超過4，獲得1資源" }, { "id": "warm2", "title": "餘溫", "desc": "若原資源不超過6，抽1張牌" }, { "id": "warm3", "title": "牽手", "desc": "若落後最高價，出價＋2" }, { "id": "warm4", "title": "約定", "desc": "立即獲得1競標幣，下一輪額外獲得1資源" }] }], "restart": [{ "title": "競標與出價", "nodes": [{ "id": "bid1", "title": "競珍", "desc": "出價＋1" }, { "id": "bid2", "title": "逆勢", "desc": "出價＋1；落後最高價時再＋1" }, { "id": "bid3", "title": "搶先", "desc": "尚無人出價時，出價＋2" }, { "id": "bid4", "title": "追逐", "desc": "本輪已投入至少3枚競標幣時，出價＋2" }] }, { "title": "資源與競標幣", "nodes": [{ "id": "fund1", "title": "積蓄", "desc": "獲得1資源" }, { "id": "fund2", "title": "回息", "desc": "獲得1資源；原資源不超過5時再＋1" }, { "id": "coin1", "title": "拾金", "desc": "獲得1競標幣" }, { "id": "future1", "title": "遠見", "desc": "下一輪額外獲得2資源" }] }, { "title": "抽牌與手牌", "nodes": [{ "id": "draw1", "title": "靈感", "desc": "抽1張牌" }, { "id": "draw2", "title": "補給", "desc": "抽1張牌；原手牌不超過3張時再抽1張" }, { "id": "discount1", "title": "巧手", "desc": "下張牌資源消耗減1" }, { "id": "thin1", "title": "空手", "desc": "原手牌不超過2張時，抽2張牌" }] }, { "title": "特殊策略", "nodes": [{ "id": "guard1", "title": "守護", "desc": "獲得1次減益防護（受原防護上限限制）" }, { "id": "boost1", "title": "蓄勢", "desc": "下張牌出價＋1" }, { "id": "tax1", "title": "淨化", "desc": "清除當前卡牌額外消耗" }, { "id": "weak1", "title": "振作", "desc": "清除當前出價減益" }] }, { "title": "專屬心契", "nodes": [{ "id": "restart1", "title": "新程", "desc": "若原手牌不超過3，額外抽1張牌" }, { "id": "restart2", "title": "尋路", "desc": "若原資源不超過5，下張牌消耗減2" }, { "id": "restart3", "title": "拾憶", "desc": "若本輪曾出牌，出價＋2" }, { "id": "restart4", "title": "啟星", "desc": "若第6輪或之後，獲得2資源" }] }], "release": [{ "title": "競標與出價", "nodes": [{ "id": "bid1", "title": "競珍", "desc": "出價＋1" }, { "id": "bid2", "title": "逆勢", "desc": "出價＋1；落後最高價時再＋1" }, { "id": "bid3", "title": "搶先", "desc": "尚無人出價時，出價＋2" }, { "id": "bid4", "title": "追逐", "desc": "本輪已投入至少3枚競標幣時，出價＋2" }] }, { "title": "資源與競標幣", "nodes": [{ "id": "fund1", "title": "積蓄", "desc": "獲得1資源" }, { "id": "fund2", "title": "回息", "desc": "獲得1資源；原資源不超過5時再＋1" }, { "id": "coin1", "title": "拾金", "desc": "獲得1競標幣" }, { "id": "future1", "title": "遠見", "desc": "下一輪額外獲得2資源" }] }, { "title": "抽牌與手牌", "nodes": [{ "id": "draw1", "title": "靈感", "desc": "抽1張牌" }, { "id": "draw2", "title": "補給", "desc": "抽1張牌；原手牌不超過3張時再抽1張" }, { "id": "discount1", "title": "巧手", "desc": "下張牌資源消耗減1" }, { "id": "thin1", "title": "空手", "desc": "原手牌不超過2張時，抽2張牌" }] }, { "title": "特殊策略", "nodes": [{ "id": "guard1", "title": "守護", "desc": "獲得1次減益防護（受原防護上限限制）" }, { "id": "boost1", "title": "蓄勢", "desc": "下張牌出價＋1" }, { "id": "tax1", "title": "淨化", "desc": "清除當前卡牌額外消耗" }, { "id": "weak1", "title": "振作", "desc": "清除當前出價減益" }] }, { "title": "專屬心契", "nodes": [{ "id": "release1", "title": "焰起", "desc": "若落後最高價，出價＋2" }, { "id": "release2", "title": "餘燼", "desc": "若原資源不超過4，獲得2資源" }, { "id": "release3", "title": "烈心", "desc": "若原手牌不超過3，抽1張牌" }, { "id": "release4", "title": "燃光", "desc": "若本輪已投入至少5競標幣，獲得2競標幣" }] }], "free": [{ "title": "競標與出價", "nodes": [{ "id": "bid1", "title": "競珍", "desc": "出價＋1" }, { "id": "bid2", "title": "逆勢", "desc": "出價＋1；落後最高價時再＋1" }, { "id": "bid3", "title": "搶先", "desc": "尚無人出價時，出價＋2" }, { "id": "bid4", "title": "追逐", "desc": "本輪已投入至少3枚競標幣時，出價＋2" }] }, { "title": "資源與競標幣", "nodes": [{ "id": "fund1", "title": "積蓄", "desc": "獲得1資源" }, { "id": "fund2", "title": "回息", "desc": "獲得1資源；原資源不超過5時再＋1" }, { "id": "coin1", "title": "拾金", "desc": "獲得1競標幣" }, { "id": "future1", "title": "遠見", "desc": "下一輪額外獲得2資源" }] }, { "title": "抽牌與手牌", "nodes": [{ "id": "draw1", "title": "靈感", "desc": "抽1張牌" }, { "id": "draw2", "title": "補給", "desc": "抽1張牌；原手牌不超過3張時再抽1張" }, { "id": "discount1", "title": "巧手", "desc": "下張牌資源消耗減1" }, { "id": "thin1", "title": "空手", "desc": "原手牌不超過2張時，抽2張牌" }] }, { "title": "特殊策略", "nodes": [{ "id": "guard1", "title": "守護", "desc": "獲得1次減益防護（受原防護上限限制）" }, { "id": "boost1", "title": "蓄勢", "desc": "下張牌出價＋1" }, { "id": "tax1", "title": "淨化", "desc": "清除當前卡牌額外消耗" }, { "id": "weak1", "title": "振作", "desc": "清除當前出價減益" }] }, { "title": "專屬心契", "nodes": [{ "id": "free1", "title": "夢息", "desc": "隨機到此刻歇息時，額外獲得2資源" }, { "id": "free2", "title": "夢行", "desc": "隨機到重新啟程時，額外抽1張牌" }, { "id": "free3", "title": "夢焰", "desc": "隨機到情緒解放時，額外出價＋2" }, { "id": "free4", "title": "夢靜", "desc": "隨機到無聲領域時，獲得2競標幣" }] }] };
function treeState(k = profile.talent) { return profile.sharedTree || (profile.sharedTree = { points: 0, nodes: [] }); }
function canLight(k, id) { let t = treeState(k); return k === profile.talent && TREE_GROUPS[k]?.some(g => g.nodes.some(n => n.id === id)) && !t.nodes.includes(id) && t.nodes.length < t.points && t.nodes.length < TREE_CAP; }
function lightNode(k, id) { if (k !== profile.talent || !canLight(k, id))
    return false; treeState(k).nodes.push(id); saveProfile(); return true; }
function buyPoint(k, mat) { if (k !== profile.talent || !TREE_MATS[k])
    return false; let t = treeState(k), id = nextPointMat(k); if (t.points >= TREE_CAP || mat !== id || profile.coins < POINT_PRICE || ownedMat(id) < 1)
    return false; let tr = treasureById(id); profile.coins -= POINT_PRICE; profile.treasures[tr[0]]--; t.points++; saveProfile(); return true; }
function saveProfile() { if (!activeAccount)
    return false; try {
    localStorage.setItem(accountKey(activeAccount), JSON.stringify(profile));
    saveOK = true;
}
catch {
    saveOK = false;
} refreshHub(); return saveOK; }
const frames = { classic: { name: '原木邊框', price: 0, color: '#d0a16b' }, moon: { name: '月影邊框', price: 80, color: '#d4a6ef' }, gold: { name: '星光邊框', price: 120, color: '#ffdf83' } };
const level = () => 1 + treeState().nodes.length;
function rankReward(p = profile.rank) { return p >= 1200 ? { name: '星輝宗師', rate: 25 } : p >= 800 ? { name: '月耀鑽石', rate: 20 } : p >= 500 ? { name: '紫晶', rate: 18 } : p >= 300 ? { name: '金葉', rate: 16 } : p >= 150 ? { name: '銀枝', rate: 14 } : p >= 50 ? { name: '青銅', rate: 12 } : { name: '初芽', rate: 10 }; }
function rankName() { return rankReward().name; }
function today() { let d = new Date; return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; }
function syncDay() { if (profile.day !== today()) {
    profile.day = today();
    profile.dailyGames = 0;
} }
function avatarPetChoice(p = profile) { let owned = Array.isArray(p.ownedDecks) ? p.ownedDecks : []; return owned.includes(p.avatarPet) ? p.avatarPet : owned[0] || ''; }
function avatarSource(p = profile) { return p.avatar || petArt(avatarPetChoice(p) || 'cat'); }
function refreshHub() { let a = $('playerAvatar'); if (!a)
    return; a.src = avatarSource(); a.style.borderColor = (frames[profile.frame] || frames.classic).color; $('playerName').textContent = profile.name; $('playerRank').textContent = `${rankName()} · ${profile.rank}點（人機）`; $('wallet').innerHTML = cashAmount('coins', profile.coins); $('hubTalent').textContent = profile.talent ? `${E.TALENTS[profile.talent].name} · 心契 ${treeState().nodes.length}/${TREE_CAP} · ${E.TALENTS[profile.talent].skill}` : '尚未完成首次天賦測驗'; let r = profile.equipped || 'slime', pets = $('hubPets'); let src = profileAdult(r) ? ((r==='snow'?window.FCChristmasArt('snow-adult.webp'):profile.adultArt?.[r]) || FC_LOGIN_ADULTS[r] || petArt(r)) : petArt(r); if (pets.dataset.equipped !== r + src.slice(-30)) {
    pets.dataset.equipped = r + src.slice(-30);
    pets.innerHTML = `<img src="${src}" alt="${M[r].nick}">`;
} $('equippedName').textContent = M[r].name + '・' + MASTER[tier(r)][0]; if (profile.title)
    $('playerRank').textContent += '｜' + profile.title; if (profile.cosmetic?.frame)
    a.style.borderColor = ({ slime: '#b79aed', cat: '#ea94c4', fox: '#ecb26a', deer: '#90c784' })[profile.cosmetic.frame] || a.style.borderColor; $('hubNotice').textContent = saveOK ? `本機練習 · 不發絨幣 · 珍寶可作為強化素材` : '注意：此瀏覽器不允許儲存，進度可能在關閉後消失。'; }
function hubModal(title, body) { openModal('hub', `<h2>${title}</h2>${body}${closeBtn}`); bindClose(); }
function editProfile() { hubModal('旅人資料', `<div class="profile-edit"><img id="avatarPreview" src="${avatarSource()}" alt="頭像"><label>上傳自己的照片<input id="avatarUpload" type="file" accept="image/*"></label></div><div class="fc-avatar-picker" aria-label="已取得魔獸頭像">${(profile.ownedDecks || []).map(r => `<button type="button" data-profile-avatar="${r}" class="${!profile.avatar && avatarPetChoice() === r ? 'selected' : ''}"><img src="${petArt(r)}" alt=""><small>${M[r].nick}</small></button>`).join('')}</div><label>玩家名稱<input id="nameEdit" maxlength="16" value="${esc(profile.name)}"></label><p class="tiny">照片只儲存在本機，會縮小至192×192。人機段位與排位段位分開。電腦對戰不發絨幣；真人排位依名次增減段位點數。</p><div class="hub-feature"><strong>排位絨幣倍率</strong><p>初芽 ×10｜青銅 ×12｜銀枝 ×14｜金葉 ×16｜紫晶 ×18｜月耀鑽石 ×20｜星輝宗師 ×25</p><p>入場費等於當前段位倍率；局末積分 × 倍率，加上第一名2倍、第二名1倍、第三名0倍名次獎勵。排位點數依序＋20、＋5、−15。段位相差三階以上不可配對。</p></div><button id="avatarReset">恢復預設頭像</button><button id="profileSave" class="primary">儲存資料</button>`); let pending = profile.avatar, pendingPet = avatarPetChoice(); let loading = false; const previewAvatar = () => { $('avatarPreview').src = pending || petArt(pendingPet || 'cat'); document.querySelectorAll('[data-profile-avatar]').forEach(b => b.classList.toggle('selected', !pending && b.dataset.profileAvatar === pendingPet)); }; document.querySelectorAll('[data-profile-avatar]').forEach(b => b.onclick = () => { if (loading || !profile.ownedDecks.includes(b.dataset.profileAvatar))
    return; pending = ''; pendingPet = b.dataset.profileAvatar; previewAvatar(); }); $('avatarReset').onclick = () => { if (loading)
    return; pending = ''; pendingPet = profile.ownedDecks?.includes(profile.equipped) ? profile.equipped : avatarPetChoice(); previewAvatar(); }; $('avatarUpload').onchange = async (e) => { let f = e.target.files[0]; if (!f)
    return; loading = true; $('profileSave').disabled = true; try {
    let img = await createImageBitmap(f), c = document.createElement('canvas');
    c.width = c.height = 192;
    let s = Math.min(img.width, img.height);
    c.getContext('2d').drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, 192, 192);
    pending = c.toDataURL('image/jpeg', .84);
    previewAvatar();
    img.close();
}
catch {
    await window.FCDialog.alert('無法讀取這張照片，請選擇一般圖片檔。');
}
finally {
    loading = false;
    if ($('profileSave'))
        $('profileSave').disabled = false;
} }; $('profileSave').onclick = () => { if (loading)
    return; profile.name = $('nameEdit').value.trim().slice(0, 16) || '森林旅人'; profile.avatar = pending; profile.avatarPet = pendingPet; saveProfile(); closeModal(); if (!profile.talent)
    openQuiz(); }; }
function firstQuiz() { if (profile.talent)
    return; openQuiz(); }
function showHub() { if (!activeAccount) {
    showLogin();
    return;
} $('home').scrollTop = 0; clearPetLine(); $('matchSetup').classList.add('hidden'); $('hubMain').classList.remove('hidden'); refreshHub(); if (welcomePending && profile.talent) {
    welcomePending = false;
    speakPet('hubPets', 'welcome', profile.equipped);
} }
function showMatch() { if (!activeAccount)
    return; if (!profile.talent) {
    firstQuiz();
    return;
} if (profile.starterPending) {
    starterSelect();
    return;
} choose(profile.equipped); $('hubMain').classList.add('hidden'); $('matchSetup').classList.remove('hidden'); speakPet('choices', 'ai', profile.equipped); }
function gameMenu() { if (['name', 'basic', 'skill'].includes(profile.forestIntro) && window.FCResumeIntro)
    return window.FCResumeIntro(); hubModal('選擇遊戲模式', `<button class="hub-mode" id="aiMode"><strong>電腦對戰</strong><small>離線練習 · 可獲得珍寶與熟練度，不發絨幣</small></button><button class="hub-mode" id="pvpMode"><strong>玩家對戰</strong><small>尚未開放 · 需要多人伺服器</small></button>`); $('aiMode').onclick = () => { closeModal(); showMatch(); }; $('pvpMode').onclick = () => hubModal('玩家對戰', '<p>本版為單機測試，尚未連接多人伺服器；不會將電腦偽裝成真人。日後可接入配對、好友房間及獨立競技段位。</p>'); }
function amount(n) { return Number(n || 0).toLocaleString('zh-TW', { maximumFractionDigits: 1 }); }
function treasureCount() { return Object.values(profile.treasures).reduce((a, b) => a + (Number(b) || 0), 0); }
function talentHub() { if (!profile.talent) {
    firstQuiz();
    return;
} let k = profile.talent, t = E.TALENTS[k], st = treeState(k), avail = st.points - st.nodes.length; let node = b => { let id = b.id, lit = st.nodes.includes(id), ready = canLight(k, id); return `<button class="tree-node ${lit ? 'lit' : ready ? 'ready' : 'locked'}" data-node="${id}" ${ready ? '' : 'disabled'}><strong>${b.title}</strong><small>${b.desc}</small><em>${lit ? '已點亮' : ready ? '1點' : '未分配'}</em></button>`; }; hubModal('心契・天賦樹', `<div class="hub-feature"><h3>${t.name}｜${t.skill}</h3><p>${t.desc}</p><div class="tree-count"><strong>可分配 ${avail} 點</strong><small>共用點數 ${st.points}/${TREE_CAP} · 已點亮 ${st.nodes.length}/20</small></div></div><div class="fc-tree-groups">${TREE_GROUPS[k].map(group => `<section><h3>${group.title}</h3><div class="fc-tree-grid">${group.nodes.map(node).join('')}</div></section>`).join('')}</div><p class="tiny">20個節點可自由選擇，每節點1點，最多分配4點。加成僅在理由技能發動時結算，延後效果依說明生效。心契點數由所有天賦共用。</p><h3>取得心契點數・固定配方</h3><p>每一點均指定不同珍寶，不可替換。每點另需 ${cashAmount('coins', POINT_PRICE)}，持有 ${cashAmount('coins', profile.coins)}。</p><div class="material-list">${TREE_MATS[k].map((id, i) => `<div class="recipe-stage ${i < st.points ? 'recipe-done' : i === st.points ? 'recipe-current' : ''}"><small>第 ${i + 1} 點 · ${i < st.points ? '已取得' : i === st.points ? '目前配方' : '後續配方'}</small>${fixedMaterialLine(id)}${i === st.points ? `<button data-point="${id}" ${ownedMat(id) < 1 || profile.coins < POINT_PRICE ? 'disabled' : ''}>${cashAmount('coins', POINT_PRICE)}＋指定珍寶 · 兌換</button>` : ''}</div>`).join('')}</div><button id="resetTree" ${st.nodes.length ? '' : 'disabled'}>重置分配（返還點數，不返還材料）</button><button id="changeTalent">使用換心藥水（持有 ${profile.potions}）</button>`); document.querySelectorAll('[data-node]').forEach(b => b.onclick = () => { if (lightNode(k, b.dataset.node))
    talentHub(); }); document.querySelectorAll('[data-point]').forEach(b => b.onclick = () => { let id = +b.dataset.point, tr = E.T.find(x => x[4] === id); hubModal('確認取得點數', `<p>消耗 ${cashAmount('coins', POINT_PRICE)}及 ${tr[0]} 1件，取得1點心契點數？</p><button id="confirmPoint" class="primary">確認兌換</button><button id="cancelPoint">取消</button>`); $('confirmPoint').onclick = () => { buyPoint(k, id); talentHub(); }; $('cancelPoint').onclick = talentHub; }); $('resetTree').onclick = () => { st.nodes = []; saveProfile(); talentHub(); }; $('changeTalent').onclick = potionHub; }
function potionHub() { hubModal('換心藥水', `<p>持有 ${cashAmount('potions', profile.potions)} 瓶。選擇新的天賦會消耗1瓶，已分配的心契點數全部返還，新天賦可立即重新分配，不需重新取得點數。</p>${E.talentIds.map(k => `<button class="hub-mode" data-talent="${k}" ${!profile.potions || k === profile.talent ? 'disabled' : ''}><strong>${E.TALENTS[k].name}${k === profile.talent ? '（目前）' : ''}</strong><small>${E.TALENTS[k].skill}：${E.TALENTS[k].desc}</small></button>`).join('')}<button id="toShop">前往商店</button>`); $('toShop').onclick = shopHub; document.querySelectorAll('[data-talent]').forEach(b => b.onclick = () => { let k = b.dataset.talent; hubModal('確認更換天賦', `<p>消耗 ${cashAmount('potions', 1)}，改為 ${E.TALENTS[k].name}？已分配的 ${treeState().nodes.length} 點將全數返還。</p><button id="potionConfirm" class="primary">確認更換</button><button id="potionCancel">取消</button>`); $('potionCancel').onclick = potionHub; $('potionConfirm').onclick = () => { if (profile.potions > 0 && k !== profile.talent) {
    profile.potions--;
    treeState().nodes = [];
    profile.talent = k;
    saveProfile();
} talentHub(); }; }); }
function equipMenu(fromSetup = false) { hubModal('裝備魔獸牌組', `<div class="equip-grid">${ids.map(r => `<button class="equip-option ${r === profile.equipped ? 'selected' : ''}" data-equip="${r}"><img src="${petArt(r)}" alt="${M[r].nick}"><strong>${M[r].name}</strong><small>${r === profile.equipped ? '裝備中' : '點擊裝備'} · ${M[r].style}</small></button>`).join('')}</div>`); document.querySelectorAll('[data-equip]').forEach(b => b.onclick = () => { profile.equipped = b.dataset.equip; choose(profile.equipped); saveProfile(); closeModal(); if (fromSetup)
    showMatch(); }); }
function deckMenu() { hubModal('織絨・牌組', `<button id="deckMastery" class="hub-mode"><strong>魔獸熟練度</strong><small>五階稱號・形態與收藏</small></button><button id="equipFromDeck" class="hub-mode"><strong>裝備牌組</strong><small>切換主頁展示與對戰魔獸</small></button><button id="deckView" class="hub-mode"><strong>查看牌組</strong><small>五隻魔獸各40張牌 · 查看數量及完整效果</small></button><button id="deckUpgrade" class="hub-mode"><strong>牌組強化</strong><small>使用絨幣與珍寶強化技能，每隻最多3種</small></button>`); $('deckMastery').onclick = () => masteryHub(); $('equipFromDeck').onclick = () => equipMenu(); $('deckView').onclick = () => deckHub('view'); $('deckUpgrade').onclick = () => deckHub('upgrade'); }
function deckHub(mode, r = choice) { let upgrades = profile.upgrades[r] || [], counts = { slime: [0, 2, 4], cat: [0, 2, 5], fox: [0, 2, 3], rabbit: [0, 1, 3], deer: [0, 1, 4] }; hubModal(mode === 'upgrade' ? '牌組強化' : '查看牌組', `<div class="hub-tabs">${[...ids, 'rabbit', 'deer', 'snow'].map(k => `<button data-deck="${k}" class="${k === r ? 'primary' : ''}">${M[k].nick}</button>`).join('')}</div><p>${M[r].name} · 40張牌｜已強化 ${upgrades.length}/3 種</p><p class="tiny">${E.EASY_TRAITS[r]}${mode === 'upgrade' ? ' 每種消耗80絨幣及該技能指定的珍寶；強化牌每局首次使用原始牌額外出價＋1（複製牌與覺醒牌不適用）。' : ''}</p><div class="decklist">${M[r].cards.map((_, i) => E.easyDef({ r, i })).map((d, i) => `<div class="deckline"><img src="${cardArt({ r, i }, null)}" alt="${esc(d.n)}"><div><strong>${d.n} ×${i === 7 ? 1 : counts[r].includes(i) ? 5 : 4}${upgrades.includes(i) ? ' · 已強化' : ''}</strong><small>消耗 ${d.c}｜出價 ${d.b}</small><p>${esc(d.desc)}</p>${mode === 'upgrade' ? r === 'rabbit' ? '<small>試玩牌組不可強化</small>' : !profile.ownedDecks.includes(r) ? '<small>尚未解鎖</small>' : i === 7 ? '<small>覺醒牌不可強化</small>' : upgrades.includes(i) ? '<small class="mat-have">已強化</small>' : `${fixedMaterialLine(DECK_MATS[r]?.[i])}<button data-up="${i}" ${canUpgrade(r, i) ? '' : 'disabled'}>${cashAmount('coins', DECK_PRICE)}＋指定珍寶 · 強化</button>` : ''}</div></div>`).join('')}</div><button id="deckBack">返回牌組選單</button>`); $('deckBack').onclick = deckMenu; document.querySelectorAll('[data-deck]').forEach(b => b.onclick = () => deckHub(mode, b.dataset.deck)); document.querySelectorAll('[data-up]').forEach(b => b.onclick = () => { let i = +b.dataset.up; if (!canUpgrade(r, i))
    return; hubModal('強化・' + M[r].cards[i].n, `<p>固定配方：消耗 ${cashAmount('coins', DECK_PRICE)}及以下指定珍寶，不可使用其他珍寶代替。</p>${fixedMaterialLine(DECK_MATS[r][i])}<p>持有 ${cashAmount('coins', profile.coins)}。強化後每局首次使用原始牌額外出價＋1。</p><button id="materialConfirm" class="primary">確認強化</button><button id="materialBack">取消</button>`); $('materialConfirm').onclick = () => { buyUpgrade(r, i); deckHub(mode, r); }; $('materialBack').onclick = () => deckHub(mode, r); }); }
function inventory() { hubModal('森之藏匣・背包', `<div class="hub-feature"><strong>${cashAmount('coins', profile.coins)}</strong><p>換心藥水 ×${profile.potions}</p><button id="usePotion" ${profile.potions && profile.talent ? '' : 'disabled'}>使用藥水</button></div><h3>珍寶材料 · ${amount(treasureCount())}件</h3><div class="collection">${E.T.map(t => `<div style="opacity:${profile.treasures[t[0]] > 0 ? 1 : .42}"><img src="${treasureArt(t)}" alt=""><br>${t[0]}<br>×${amount(profile.treasures[t[0]])}</div>`).join('')}</div><button id="dex">珍寶圖鑑（累計取得）</button>`); $('usePotion').onclick = potionHub; $('dex').onclick = collection; }
function collectionHub() { hubModal('珍寶圖鑑', `<p>累計收錄 ${E.T.filter(t => profile.obtained[t[0]] > 0).length}/30 種。消耗材料不會移除圖鑑紀錄。</p><div class="collection">${E.T.map(t => `<div style="opacity:${profile.obtained[t[0]] > 0 ? 1 : .4}"><img src="${treasureArt(t)}" alt=""><br>${t[0]}<br>累計 ${amount(profile.obtained[t[0]])}</div>`).join('')}</div>`); }
function shopHub() { hubModal('森林商店', `<p>持有${cashAmount('coins', profile.coins)}。所有商品使用遊戲內貨幣，不需真實付款。</p><div class="shopline"><div><strong>換心藥水</strong><small>自由更換天賦一次 · 持有 ${profile.potions}</small></div><button id="buyPotion" ${profile.coins < 120 ? 'disabled' : ''}>${cashAmount('coins', 120)}</button></div>${Object.entries(frames).map(([k, f]) => `<div class="shopline"><div><strong style="color:${f.color}">${f.name}</strong><small>純外觀，不影響戰鬥</small></div><button data-frame="${k}" ${profile.frame === k || !profile.frames.includes(k) && profile.coins < f.price ? 'disabled' : ''}>${profile.frame === k ? '裝備中' : profile.frames.includes(k) ? '裝備' : cashAmount('coins', f.price)}</button></div>`).join('')}`); $('buyPotion').onclick = () => { if (profile.coins < 120)
    return; profile.coins -= 120; profile.potions++; saveProfile(); shopHub(); }; document.querySelectorAll('[data-frame]').forEach(b => b.onclick = () => { let k = b.dataset.frame, f = frames[k]; if (!profile.frames.includes(k)) {
    if (profile.coins < f.price)
        return;
    profile.coins -= f.price;
    profile.frames.push(k);
} profile.frame = k; saveProfile(); shopHub(); }); }
function eventsHub() { syncDay(); hubModal('森林活動', `<div class="hub-feature"><strong>旅人初見禮</strong><p>首次登入可領取 ${cashAmount('coins', 100)}。</p><button id="welcomeGift" ${profile.gift ? 'disabled' : ''}>${profile.gift ? '已領取' : '領取 ' + cashAmount('coins', 100)}</button></div><div class="hub-feature"><strong>每日競珍</strong><p>每日絨幣任務待正式連線對戰開放；電腦練習不計入。</p><button id="dailyGift" disabled>尚未開放</button></div>`); $('welcomeGift').onclick = () => { if (!profile.gift) {
    profile.gift = true;
    profile.coins += 100;
    saveProfile();
} eventsHub(); }; $('dailyGift').onclick = null; }
function rewardMatch() { if (!g || g.phase !== 'done' || recorded)
    return; recorded = true; if (g.players[0].r === 'rabbit' && !profile.ownedDecks?.includes('rabbit')) {
    g.reward = { reward: 0, points: 0, xp: 0 };
    return;
} syncDay(); let rewardRank = rankReward(), scoreCoins = 0, reward = 0, points = g.result === 0 ? 20 : g.result === -1 && g.winners.includes(0) ? 10 : 5; let tie = 0; profile.rank += points; profile.games++; if (g.result === 0)
    profile.wins++; for (let t of g.players[0].won) {
    let n = 1;
    profile.treasures[t.name] = (profile.treasures[t.name] || 0) + n;
    profile.obtained[t.name] = (profile.obtained[t.name] || 0) + n;
} let r = g.players[0].r, xp = (g.result === 0 ? 40 : g.result === -1 && g.winners.includes(0) ? 30 : 20) + (g.players[0].awake ? 5 : 0); profile.mastery[r] = (profile.mastery[r] || 0) + xp; g.reward = { reward, scoreCoins, points, tie, xp, rate: 0, rankName: rewardRank.name }; profile.lastMatchReceipt = { id: g.matchId, reward: g.reward }; collectionSaved = saveProfile(); }
$('profileBtn').onclick = editProfile;
$('hubGame').onclick = showMatch;
$('hubOnline').onclick = () => { clearPetLine(); hubModal('連線對戰', `<div class="online-speech"><img src="${petArt(profile.equipped)}" alt=""><div class="pet-speech">${esc(pickPetLine('online', profile.equipped))}</div></div><p>連線對戰尚未接上伺服器。此版可以使用本機帳號及電腦對戰，不能與其他裝置配對。</p>`); };
$('equipChange').onclick = () => equipMenu();
$('switchAccount').onclick = showLogin;
$('hubTalentBtn').onclick = talentHub;
$('hubDeck').onclick = deckMenu;
$('hubBag').onclick = inventory;
$('hubShop').onclick = shopHub;
$('hubEvents').onclick = eventsHub;
$('hubDex').onclick = collectionHub;
$('setupBack').onclick = showHub;
$('start').onclick = () => profile.talent ? start(undefined, profile.talent) : firstQuiz();
$('collection').onclick = collectionHub;
$('accountForm').onsubmit = e => { e.preventDefault(); doAccount(false); };
$('accountCreate').onclick = () => doAccount(true);
$('continueAccount').onclick = () => { let a = accounts.find(x => x.id === remembered); if (!a)
    return; $('accountName').value = a.name; if (a.hash) {
    $('accountPass').focus();
    loginError('請輸入密碼後登入。');
}
else
    doAccount(false); };
showLogin();
function collection() { collectionHub(); }
const FC_LOGIN_ADULTS = {snow:window.FCChristmasArt('snow-adult.webp'), "deer": "assets/deer-adult.webp", "slime": "assets/f9bfe1fc24e97bb93a4c.webp", "cat": "assets/27f9360ce158ecee64fa.webp", "fox": "assets/c0e2efbabc87e1e009b8.webp" };
$('loginPets').innerHTML = ids.map(r => `<img src="${FC_LOGIN_ADULTS[r]}" alt="${M[r].name} 成年體">`).join('');
const MASTER = [['初遇之絨', 0, '基本牌組與撫摸'], ['暖心之伴', 300, '專屬頭像與稱號'], ['共夢之友', 900, '專屬卡背與故事'], ['靈魂之契', 1800, '專屬邊框與羈絆篇'], ['永恆之絆', 3000, '成年形態及自由切換']];
function seat(i) { return i === 0 ? '我方' : '電腦' + i; }
function backFilter(r) { return ({ slime: 'hue-rotate(55deg) saturate(1.3)', cat: 'hue-rotate(105deg) saturate(1.2)', fox: 'hue-rotate(-45deg) saturate(1.2)', deer: 'hue-rotate(45deg) saturate(1.15)' })[r] || 'none'; }
function tier(r) { return MASTER.filter(x => (profile.mastery?.[r] || 0) >= x[1]).length - 1; }
function selectActions(title, acts, label, desc) { hubModal(title, `<p>${esc(desc)}</p>${acts.map((x, j) => `<button class="hub-mode" data-choice-action="${j}">${esc(label(x))}</button>`).join('') || '<p>目前沒有可用目標。</p>'}`); document.querySelectorAll('[data-choice-action]').forEach(b => b.onclick = () => { closeModal(); act(0, acts[+b.dataset.choiceAction]); }); }
function renderSeats() { let lead = E.leader(g); let high = Math.max(0, ...g.players.filter((p, i) => E.qualified(g, i)).map(p => E.offer(g, p))); $('priority').textContent = '♛ 先手：' + seat(g.priority) + ' ｜ 最低價 ' + (g.rulesVersion >= 9 ? 1 : g.t[1] * 2); let list = $('opponentSeats'); list.className = 'opponent-seats n' + (g.players.length - 1); list.innerHTML = g.players.slice(1).map((q, k) => { let i = k + 1; return `<button class="seatcard ${g.turn === i && g.phase === 'play' ? 'active-seat' : ''} ${g.stop[i] ? 'stopped' : ''}" data-seat="${i}"><div class="fc-seat-pet"><strong class="fc-seat-name">${g.priority === i ? '♛ ' : ''}${seat(i)}</strong><img src="${petArt(q.r)}" alt="${M[q.r].nick}"></div><div class="fc-seat-stats"><strong class="fc-seat-species">${M[q.r].nick}${q.awake ? '・覺醒' : ''}</strong><small>有效價 <b>${E.offer(g, q)}</b>　資源 ${q.fund}</small><small>積分 ${q.score}　${cashAmount('bid', E.availableCoins(q))}／押 ${q.paid}　${g.stop[i] ? '已放棄' : E.leader(g) === i ? '領標' : g.turn === i ? '行動中' : '等待'}</small></div></button>`; }).join(''); list.querySelectorAll('[data-seat]').forEach(b => b.onclick = () => info(+b.dataset.seat)); $('drawPile').innerHTML = `<img src="${asset('back.webp')}" style="filter:${backFilter(profile.cosmetic?.back)}" alt="牌背"><span>牌庫 ${g.players[0].deck.length}</span>`; }
function animateAdultForm(r) {
    if (g || !profileAdult(r))
        return;
    let aw = $('awakening'), img = (r==='snow'?window.FCChristmasArt('snow-adult.webp'):profile.adultArt?.[r]) || FC_LOGIN_ADULTS[r] || FC_ADULT_CARDS[r][7], session = epoch;
    clearTimeout(awTimer);
    aw.className = 'awakening fc-adult-unlock';
    aw.innerHTML = `<div class="fc-form-glow"></div><img class="fc-form-portrait" src="${img}" alt="成年體"><div class="fc-form-label"><strong>成年形態</strong><small>${M[r].name}・專屬卡面已切換</small></div>`;
    let end = () => { if (epoch !== session || !aw.classList.contains('fc-adult-unlock'))
        return; aw.classList.add('hidden'); aw.innerHTML = ''; aw.onclick = null; clearTimeout(awTimer); };
    aw.onclick = end;
    awTimer = setTimeout(end, 2800);
}
function masteryHub(r = profile.equipped) { let xp = profile.mastery[r] || 0, t = tier(r), adult = t >= 4 || profile.adultUnlocked?.[r]; hubModal('魔獸熟練度', `<div class="hub-tabs">${profile.ownedDecks.map(k => `<button data-master="${k}" class="${r === k ? 'primary' : ''}">${M[k].nick}</button>`).join('')}</div><div class="master-head"><img src="${petArt(r)}"><div><h3>${M[r].name}・${MASTER[t][0]}</h3><p>${t === 4 ? xp + ' 熟練度・已達最高稱號' : xp + ' / ' + MASTER[t + 1][1] + ' 熟練度'}</p><progress max="3000" value="${Math.min(3000, xp)}"></progress></div></div>${MASTER.map((x, i) => `<div class="master-step ${i <= t ? 'unlocked' : ''}"><strong>${i <= t ? '◆' : '◇'} ${x[0]} · ${x[1]}</strong><small>${x[2]}</small>${i <= t ? `<button data-title="${i}">裝備稱號</button>` : ''}</div>`).join('')}${t >= 1 ? '<button id="masterAvatar">使用魔獸頭像</button>' : ''}${t >= 2 ? '<div class="back-preview"><img src="' + asset('back.webp') + '" style="filter:' + backFilter(r) + '"><button id="masterBack">切換專屬卡背配色</button></div><button id="masterStory">閱讀魔獸故事</button>' : ''}${t >= 3 ? '<button id="masterFrame">裝備專屬邊框</button><button id="masterBond">閱讀羈絆篇</button>' : ''}${adult ? `<h3>成年形態・${profileAdult(r) ? '目前為成年體' : '目前為毛茸茸'}</h3><p>熟練度首次達3000即可永久解鎖成年體。切換成年體後才使用成年專屬卡面；局內覺醒不會解鎖成年體或改變卡面。對戰保留毛茸茸可撫摸形態。</p><label>匯入你的成年體立繪<input type="file" id="adultUpload" accept="image/*"></label><button id="formSwitch" ${(profile.adultArt[r] || FC_LOGIN_ADULTS[r]) ? '' : 'disabled'}>${profile.forms[r] === 'adult' ? '切換毛茸茸' : '切換成年體'}</button>` : ''}`); document.querySelectorAll('[data-master]').forEach(b => b.onclick = () => masteryHub(b.dataset.master)); document.querySelectorAll('[data-title]').forEach(b => b.onclick = () => { profile.title = MASTER[+b.dataset.title][0]; saveProfile(); masteryHub(r); }); if ($('masterAvatar'))
    $('masterAvatar').onclick = () => { if (!profile.ownedDecks.includes(r))
        return; profile.avatar = ''; profile.avatarPet = r; saveProfile(); masteryHub(r); }; if ($('masterBack'))
    $('masterBack').onclick = () => { profile.cosmetic.back = profile.cosmetic.back === r ? '' : r; saveProfile(); toast('卡背配色已切換'); masteryHub(r); }; if ($('masterFrame'))
    $('masterFrame').onclick = () => { profile.cosmetic.frame = r; saveProfile(); masteryHub(r); }; if ($('masterStory'))
    $('masterStory').onclick = () => hubModal(M[r].name + '・初遇', `<p>${({ slime: '露姆曾在晨光下收集細碎的夢，直到有一天，牠發現有人願意陪牠一起等待。', cat: '貓貓總在月光落下時追逐森林的影子，後來牠把最柔軟的一處留給了旅人。', fox: '幻璃曾把九條尾巴藏進霧裡，卻為了某個熟悉的腳步，第一次主動走出森林。', deer: '森林女神在翡翠林冠下喚醒了一隻聖鹿。牠守護每一個真誠的誓約，直到旅人與牠攜手踏上競珍旅途。' })[r]}</p>`); if ($('masterBond'))
    $('masterBond').onclick = () => hubModal(M[r].name + '・心契', '<p>珍寶會失去，對局會結束，但森林記得每一次相伴。牠在旅人身旁安靜坐下，等著下一次相遇。</p>'); if ($('adultUpload'))
    $('adultUpload').onchange = async (ev) => { let file = ev.target.files[0], owner = activeAccount; if (!file)
        return; try {
        let im = await createImageBitmap(file), c = document.createElement('canvas'), scale = Math.min(1, 720 / Math.max(im.width, im.height));
        c.width = Math.max(1, Math.round(im.width * scale));
        c.height = Math.max(1, Math.round(im.height * scale));
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
        if (owner !== activeAccount)
            return;
        profile.adultArt[r] = c.toDataURL('image/webp', .83);
        saveProfile();
        masteryHub(r);
    }
    catch {
        toast('無法讀取圖片');
    } }; if ($('formSwitch'))
    $('formSwitch').onclick = () => { if (tier(r) < 4)
        return; profile.forms[r] = profile.forms[r] === 'adult' ? 'beast' : 'adult'; saveProfile(); masteryHub(r); if (profile.forms[r] === 'adult')
        animateAdultForm(r); }; }
$('hubMastery').onclick = () => masteryHub();
function fcVowText(p) { return '誓約 ' + (p.vow ? E.VOWS[p.vow] : '未選・預設豐饒') + (p.vowDone ? ' ✓已完成' : p.vowLocked ? '・已鎖定' : ''); }
function fcVowBonus(p, n) { if (p.rulesVersion >= 9)
    return p.r === 'deer' && p.vow === 'glory' && !p.vowDone && n >= 8 ? 2 : 0; return p.r === 'deer' && p.vow === 'glory' && !p.vowDone && n >= 8 ? 3 + (p.awake ? 2 : 0) + Number(E.hasBuff(p, 3)) : 0; }
function fcVowMenu() { if (!g || g.players[0].r !== 'deer')
    return; let p = g.players[0]; if (!isTurn() || p.vowLocked || p.vow)
    return info(0); let bonus = Number(E.hasBuff(p, 3)); openModal('vow', `<h2>森林誓約</h2><p>本輪只能選一次；若直接行動，預設豐饒。</p><button class="quizoption" data-vow="harvest"><strong>豐饒</strong><small>得標，下輪增加${2 + Number(p.awake) + bonus}資源</small></button><button class="quizoption" data-vow="mercy"><strong>慈悲</strong><small>累計押至少5枚但未得標，下輪多抽${1 + Number(p.awake) + bonus}張</small></button><button class="quizoption" data-vow="glory"><strong>榮耀</strong><small>單筆押至少8枚，立即出價＋${3 + (p.awake ? 2 : 0) + bonus}</small></button>${closeBtn}`); bindClose(); document.querySelectorAll('[data-vow]').forEach(b => b.onclick = () => { const vow = b.dataset.vow; closeModal(); act(0, { special: 'vow', vow }); }); }
function bidState() { let p = g.players[0], cash = E.availableCoins(p), min = E.minBid(g, p), rivals = g.players.filter((q, i) => i !== 0 && E.qualified(g, i)), highest = rivals.length ? Math.max(...rivals.map(q => E.offer(g, q))) : 0, need = E.bidNeed(g, p, Math.max(g.t[1] * 2, highest + 1)); let chase = rivals.length && (!p.paid || highest >= E.offer(g, p)) && cash >= need; return { cash, min, highest, need, mode: chase ? '追價' : p.paid ? '加價' : '出價' }; }
function bidDialog(force) { if (!isTurn())
    return; let p = g.players[0], b = bidState(), mode = force || b.mode, cash = b.cash, modern = g.rulesVersion >= 7, min = mode === '追價' ? b.need : b.min; if (min > cash)
    return; let initial = mode === '加價' ? min : mode === '追價' ? b.need : E.defaultBid(g, p, g.t[1] * 2); let quick = [min, 5, 8, 11, cash].filter((n, i, a) => n >= min && n <= cash && a.indexOf(n) === i); openModal('bid', `<h2>${mode}</h2><p>可用 ${cashAmount('bid', cash)}｜已押 ${cashAmount('bid', p.paid)}｜有效價 ${E.offer(g, p)}</p><p>${modern ? '本次至少投入 ' + b.min + ' 枚；下次最低價升高（上限5）。' : '本次至少投入1枚。'}${mode === '追價' ? ' 追過對手至少 ' + b.need + ' 枚。' : ''}</p><label>${mode}金額 <input type="range" id="bidAmount" min="${min}" max="${cash}" value="${Math.max(min, initial)}"></label>${modern ? '<div class="fc-bid-quick">' + quick.map(n => '<button data-fc-quick="' + n + '">' + n + ' 枚</button>').join('') + '</div>' : ''}<p id="bidEstimate"></p><button id="bidConfirm" class="primary">確認${mode}</button>${closeBtn}`); let update = () => { let n = Number($('bidAmount').value), premium = E.bidBonus(g, n), vow = fcVowBonus(p, n); $('bidEstimate').innerHTML = '投入 ' + cashAmount('bid', n) + (premium ? '・大額加成＋' + premium : '') + (vow ? '・榮耀誓約＋' + vow : '') + ' → 有效價 ' + (E.offer(g, p) + n + premium + vow) + '｜得標付 ' + cashAmount('bid', p.paid + n) + (modern ? '｜未得標付 ' + cashAmount('bid', E.bidLoss(g, p.paid + n)) : ''); }; $('bidAmount').oninput = update; document.querySelectorAll('[data-fc-quick]').forEach(x => x.onclick = () => { $('bidAmount').value = x.dataset.fcQuick; update(); }); update(); bindClose(); $('bidConfirm').onclick = () => { let amount = Number($('bidAmount').value); closeModal(); act(0, { special: 'bid', amount }); }; }
$('bidButton').onclick = () => bidDialog();
$('bidAdd').onclick = () => bidDialog('加價');
