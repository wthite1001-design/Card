(function () {
    const src = { "click": "assets/d3f6a3e0e7290048d8fd.mp3", "draw": "assets/70aa93362306d2ddf848.mp3", "pet": "assets/5c8ca7f4d8335b2ba45b.mp3", "play": "assets/18ac785b2a82d6103a83.mp3", "win": "assets/58edc90be1d615b9deb2.mp3", "blue": "assets/da936f6353a006ea1334.mp3", "chest": "assets/7a7fe75547589b440375.mp3", "gold": "assets/733ef5f1d1b14f00cb2a.mp3", "purple": "assets/10441e5ac8c767a6494c.mp3", "slime": "assets/758be3ebbfdd907a7b9c.mp3", "lobby": "assets/edb8a48d4fa24241e6e8.mp3", "battle": "assets/18ae04ba319080a4cc9a.mp3", "gacha": "assets/630ed7a186ae2894cbb9.mp3" }, key = 'fluffy_audio_settings_v1', byId = id => document.getElementById(id);
    let config = { music: 0.35, sfx: 0.65, pet: true };
    try {
        let o = JSON.parse(localStorage.getItem(key) || '{}');
        for (let k of ['music', 'sfx'])
            if (Number.isFinite(o[k]))
                config[k] = Math.max(0, Math.min(1, o[k]));
        if (typeof o.pet === 'boolean')
            config.pet = o.pet;
    }
    catch { }
    src.christmas = src.lobby;
    let christmasScene = false, unlocked = false, exploreScene = null, scene = '', music = null, musicEpoch = 0, fx = {}, last = {}, revealTimer = null;
    const levels = { click: .45, draw: .65, play: .7, win: .65, pet: .5, slime: .6, chest: .75, blue: .65, purple: .75, gold: .85 };
    const store = () => { try {
        localStorage.setItem(key, JSON.stringify(config));
    }
    catch { } };
    function fxStop(k) { let a = fx[k]; if (a) {
        a.pause();
        a.currentTime = 0;
    } }
    function effect(k, wait = 0) { if (!unlocked || document.hidden || config.sfx === 0 || !src[k])
        return false; let now = performance.now(); if (now - (last[k] ?? -Infinity) < wait)
        return false; last[k] = now; let a = fx[k] || (fx[k] = new Audio(src[k])); a.volume = config.sfx * (levels[k] || .7); a.currentTime = 0; a.play().catch(() => { }); return true; }
    function pet(r) { if (config.pet) {
        let k = r === 'slime' ? 'slime' : 'pet';
        effect(k, k === 'slime' ? 900 : 1050);
    } }
    function fade(a, to, done) { if (!a) {
        done?.();
        return;
    } let from = a.volume, n = 0; let timer = setInterval(() => { if (a === music && to === 0 && config.music > 0 && desired() === scene && !document.hidden) {
        clearInterval(timer);
        return;
    } a.volume = Math.max(0, Math.min(1, from + (to - from) * ++n / 8)); if (n >= 8) {
        clearInterval(timer);
        done?.();
    } }, 45); }
    function desired() { return christmasScene ? 'christmas' : exploreScene ? exploreScene === 'battle' ? 'battle' : 'lobby' : !byId('gachaOverlay').classList.contains('hidden') ? 'gacha' : !byId('battle').classList.contains('hidden') ? 'battle' : 'lobby'; }
    function sync() { let next = desired(); if (!unlocked || document.hidden || !config.music) {
        if (music) {
            music.pause();
            music.volume = 0;
        }
        return;
    } if (next === scene && music) {
        music.volume = config.music;
        if (music.paused)
            music.play().catch(() => { });
        return;
    } if (scene === 'gacha' && next !== 'gacha') {
        clearTimeout(revealTimer);
        for (let k of ['chest', 'blue', 'purple', 'gold'])
            fxStop(k);
    } let old = music; scene = next; let a = new Audio(src[next]); a.loop = true; a.volume = 0; music = a; let ep = ++musicEpoch; a.play().then(() => { if (ep === musicEpoch && !document.hidden && config.music > 0)
        fade(a, config.music);
    else
        a.pause(); }).catch(() => { }); if (old)
        fade(old, 0, () => old.pause()); }
    function unlock() { if (!unlocked) {
        unlocked = true;
        sync();
    } }
    function reveal(items) { clearTimeout(revealTimer); for (let k of ['chest', 'blue', 'purple', 'gold'])
        fxStop(k); effect('chest'); let k = items.some(x => ['up', 'standard'].includes(x.kind)) ? 'gold' : items.some(x => ['frame', 'table', 'potion'].includes(x.kind)) ? 'purple' : items.some(x => ['t3', 't4'].includes(x.kind)) ? 'blue' : null; if (k)
        revealTimer = setTimeout(() => { if (desired() === 'gacha')
            effect(k); }, 650); }
    function update() { store(); if (!config.pet) {
        fxStop('pet');
        fxStop('slime');
    } for (let [k, a] of Object.entries(fx)) {
        a.volume = config.sfx * (levels[k] || .7);
        if (!config.sfx)
            a.pause();
    } if (byId('sound'))
        byId('sound').textContent = '摸摸聲：' + (config.pet ? '開' : '關'); sync(); }
    function settings() { hubModal('音量設定', `<div class="audio-settings"><label>背景音樂 <b id="musicRead">${Math.round(config.music * 100)}%</b><input id="musicRange" type="range" min="0" max="100" value="${Math.round(config.music * 100)}"></label><label>遊戲音效 <b id="sfxRead">${Math.round(config.sfx * 100)}%</b><input id="sfxRange" type="range" min="0" max="100" value="${Math.round(config.sfx * 100)}"></label><label class="pet-toggle"><input id="petToggle" type="checkbox" ${config.pet ? 'checked' : ''}> 摸摸音效</label><button id="audioPreview">試聽音效</button><button id="audioMute">全部靜音</button><button type="button" data-fc-install>下載／安裝遊戲</button><button type="button" data-fc-fullscreen>進入全螢幕</button><button id="audioProfile">旅人資料</button><button id="fcAdminPermission" type="button">管理者入口／檢查權限</button><details><summary>音樂及音效來源</summary><p>DOVA-SYNDROME：精霊が棲まう森（蒲鉾さちこ）、かわいい探検隊（のる）、キラキラループ#01（Karasasa）、卡牌音效。<br>効果音ラボ：按鈕、成功、開寶箱。<br>Pixabay：u_9h36r6afbs、benkirb、universfield、floraphonic。</p></details></div>`); byId('musicRange').oninput = e => { config.music = +e.target.value / 100; byId('musicRead').textContent = e.target.value + '%'; update(); }; byId('sfxRange').oninput = e => { config.sfx = +e.target.value / 100; byId('sfxRead').textContent = e.target.value + '%'; update(); }; byId('petToggle').onchange = e => { config.pet = e.target.checked; update(); }; byId('audioPreview').onclick = () => effect('win'); byId('audioMute').onclick = () => { config.music = 0; config.sfx = 0; update(); settings(); }; byId('audioProfile').onclick = () => editProfile(); const ab = byId('fcAdminPermission'); ab.hidden = !window.FCOnlineDB?.(); ab.onclick = () => window.FCOpenAdminAccess?.(); }
    function touchSurface(el, r, animate = false) { if (!el || el.dataset.audioTouch)
        return; el.dataset.audioTouch = '1'; let active = null, x = 0, y = 0; el.style.touchAction = 'none'; if (animate)
        el.style.transition = 'transform 180ms ease-out'; el.addEventListener('pointerdown', e => { if (e.button !== 0 && e.pointerType === 'mouse')
        return; active = e.pointerId; x = e.clientX; y = e.clientY; try {
        el.setPointerCapture(active);
    }
    catch { } unlock(); pet(r); if (animate)
        el.style.transform = 'scale(1.055,.91)'; }); el.addEventListener('pointermove', e => { if (active !== e.pointerId)
        return; let dx = Math.max(-13, Math.min(13, e.clientX - x)), dy = Math.max(-8, Math.min(8, e.clientY - y)); if (Math.hypot(e.movementX || 0, e.movementY || 0) > 1)
        pet(r); if (animate)
        el.style.transform = `translate(${dx}px,${dy}px) rotate(${dx * .35}deg) scale(1.045,.95)`; }); for (let type of ['pointerup', 'pointercancel', 'lostpointercapture'])
        el.addEventListener(type, e => { if (e.pointerId !== active)
            return; active = null; if (animate) {
            el.style.transform = 'scale(.98,1.025)';
            setTimeout(() => { if (active === null)
                el.style.transform = ''; }, 110);
        } }); el.addEventListener('dragstart', e => e.preventDefault()); }
    let bridge = `<script>let touchActive=new Set();document.addEventListener('pointerdown',e=>{if(e.target.closest('button,input'))return;touchActive.add(e.pointerId);parent.postMessage({fluffyPetAudio:true},'*')},true);document.addEventListener('pointermove',e=>{if(touchActive.has(e.pointerId))parent.postMessage({fluffyPetAudio:true},'*')},true);for(let t of ['pointerup','pointercancel','lostpointercapture'])document.addEventListener(t,e=>touchActive.delete(e.pointerId),true);<\/script>`;
    bridge = bridge.replace('<\\/script>', '</' + 'script>');
    for (let r of ['slime', 'cat', 'fox'])
        if (window.PET_HTML[r])
            window.PET_HTML[r] += bridge;
    window.addEventListener('message', e => { let frame = byId('minePet').querySelector('iframe'); if (e.source === frame.contentWindow && e.data?.fluffyPetAudio === true && g && !byId('battle').classList.contains('hidden')) {
        unlock();
        pet(g.players[0].r);
    } });
    const frame = byId('minePet').querySelector('iframe');
    frame.addEventListener('load', () => { if (g?.players[0]?.r === 'rabbit') {
        try {
            touchSurface(frame.contentDocument.querySelector('img'), 'rabbit', true);
        }
        catch { }
    } });
    const prevRefresh = refreshHub;
    refreshHub = function () { prevRefresh(); let r = profile.equipped || 'slime'; touchSurface(byId('hubPets').querySelector('img'), r, true); };
    const prevStart = start;
    start = function (...a) { let v = prevStart(...a); if (g) {
        effect('draw');
        update();
    } return v; };
    const prevAct = act;
    act = function (i, a) { let v = prevAct(i, a); if (v && a.card !== undefined)
        effect('play', 120); return v; };
    const prevAdvance = advance;
    advance = function (...a) { let r = g?.round, v = prevAdvance(...a); if (g && g.round !== r)
        effect('draw'); return v; };
    const prevSettle = settleUI;
    let seen = null;
    settleUI = function (...a) { let h = g?.history.at(-1); if (h && h !== seen) {
        seen = h;
        if (h.win === 0)
            effect('win');
    } return prevSettle(...a); };
    byId('sound').onclick = () => { config.pet = !config.pet; update(); };
    byId('profileShortcut').onclick = settings;
    let b = document.createElement('button');
    b.id = 'drawerAudio';
    b.className = 'drawer-link';
    b.textContent = '音量設定';
    byId('drawerProfile').after(b);
    b.onclick = settings;
    let mb = byId('menu');
    mb.addEventListener('click', () => { if (modalType === 'menu') {
        let b = document.createElement('button');
        b.textContent = '音量設定';
        b.onclick = settings;
        byId('dialog').insertBefore(b, byId('leave'));
    } });
    document.addEventListener('pointerdown', unlock, true);
    document.addEventListener('keydown', unlock, true);
    document.addEventListener('click', e => { unlock(); let b = e.target.closest('button'); if (b && !b.disabled && !b.closest('#hubPets') && !['gtOne', 'gtTen', 'gtTicket', 'audioPreview'].includes(b.id) && !b.closest('#hand'))
        effect('click', 70); }, true);
    for (let id of ['battle', 'gachaOverlay'])
        new MutationObserver(sync).observe(byId(id), { attributes: true, attributeFilter: ['class'] });
    document.addEventListener('visibilitychange', () => { if (document.hidden) {
        if (music)
            music.pause();
        clearTimeout(revealTimer);
        Object.values(fx).forEach(a => a.pause());
    }
    else
        sync(); });
    window.FluffyAudio = { reveal, settings, config, scene: () => scene, pet, effect, setChristmasScene(on) { christmasScene = !!on; unlock(); sync(); }, setExploreScene(s) { exploreScene = ['explore', 'battle'].includes(s) ? s : null; unlock(); sync(); }, setConfig(k, v) { if (k === 'pet')
            config.pet = !!v;
        else if (['music', 'sfx'].includes(k) && Number.isFinite(v))
            config[k] = Math.max(0, Math.min(1, v)); update(); } };
    if (activeAccount)
        refreshHub();
    update();
})();
