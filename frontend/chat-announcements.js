(function () {
    "use strict";
    const by = id => document.getElementById(id);
    const owner = () => typeof activeAccount !== 'undefined' ? activeAccount : null;
    const client = () => window.FCOnlineDB?.() || null;
    const visible = el => !!el && !el.hidden && !el.classList.contains('hidden');
    const inHome = () => !!owner() && visible(by('home')) && visible(by('hubMain')) && !visible(by('exGame')) && !visible(by('exLobby')) && !visible(by('exGrow'));
    const quietHome = () => inHome() && !visible(by('modal')) && !visible(by('gachaOverlay')) && !document.hidden;
    const ver = document.querySelector('meta[name="fc-version"]')?.content || '0.17.5';
    const fallback = { version: ver, message: '絨語祕境・暖雪之約', notes: ['心契技能樹：五分支、怪物戰利品升級與換心。', '祭壇守護獸、聖印與終點大門。', '登入公告、世界頻道、好友及對局聊天。', '50種特殊事件，每場重新洗牌。'] };
    const day = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Taipei', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
    const clock = t => { let d = new Date(t); return isNaN(+d) ? '' : d.toLocaleTimeString('zh-TW', { timeZone: 'Asia/Taipei', hour: '2-digit', minute: '2-digit', hour12: false }); };
    const make = (tag, cls, txt) => { let n = document.createElement(tag); if (cls)
        n.className = cls; if (txt != null)
        n.textContent = txt; return n; };
    const getStored = k => { try {
        return localStorage.getItem(k);
    }
    catch {
        return null;
    } };
    const setStored = (k, v) => { try {
        localStorage.setItem(k, v);
    }
    catch { } };
    let account = null, scope = null, request = 0, sending = false, polling = false, lastRows = null, lastPreview = 0, previewBusy = false, newsBusy = false, lastNews = 0, newsData = fallback, inbox = [], shown = new Set(), pending = false, announcementKey = null, noticedOwner = null;
    async function rpc(name, args) {
        const c = client(), who = owner();
        if (!c || !who)
            throw Error('請使用 Google 帳號登入');
        const { data, error } = await c.rpc(name, args);
        if (who !== owner() || c !== client())
            throw Error('帳號已切換');
        if (error) {
            if (error.code === 'PGRST202' || error.code === '42883')
                throw Error('聊天服務尚未啟用，請先更新伺服器 SQL');
            throw Error(error.message || '連線失敗');
        }
        return data;
    }
    const chat = make('section', 'fc-chat-panel');
    chat.id = 'fcChatPanel';
    chat.hidden = true;
    chat.setAttribute('aria-label', '聊天');
    chat.innerHTML = '<header class="fc-chat-head"><strong id="fcChatTitle">聊天</strong><button type="button" id="fcChatClose" aria-label="關閉聊天">×</button></header><div id="fcChatMessages" class="fc-chat-messages" role="log" aria-live="polite"></div><div class="fc-chat-status" id="fcChatStatus" role="status"></div><form id="fcChatForm"><input id="fcChatInput" maxlength="120" autocomplete="off" placeholder="輸入訊息（最多120字）" aria-label="輸入聊天訊息"><button id="fcChatSend" type="submit">送出</button></form>';
    document.body.append(chat);
    const world = make('div', 'fc-world-bar');
    world.id = 'fcWorldBar';
    world.innerHTML = '<button type="button" id="fcWorldOpen" class="fc-world-open"><span aria-hidden="true">💬</span> 世界頻道</button><button type="button" id="fcWorldPreview" aria-label="開啟世界頻道">歡迎來到暖雪森林</button><button type="button" id="fcNewsOpen" class="fc-news-mini">🏆 S1 前三名獎勵</button>';
    const notice = by('hubNotice');
    if (notice)
        notice.after(world);
    else
        by('hubMain')?.append(world);
    const status = msg => { by('fcChatStatus').textContent = msg || ''; };
    function closeChat() { scope = null; request++; sending = false; polling = false; chat.hidden = true; by('fcChatInput').value = ''; by('fcChatMessages').replaceChildren(); lastRows = null; by('fcChatSend').disabled = false; status(''); }
    function argsFor(s, message = null, limit = 50) { return { p_scope: s.kind, p_peer: s.peer || null, p_room: s.room || null, p_message: message, p_limit: limit }; }
    const unread191=new Map();let unreadBusy191=false;
    const unreadKey191=(kind,room)=>[String(owner()),kind,room||''].join(':');
    function updateUnread191(s,rows,read=false){
     if(!owner()||!['world','room'].includes(s.kind))return;
     const key=unreadKey191(s.kind,s.room),storeKey='fc-chat-read191:'+key;
     const high=rows.at(-1)?.id;let seen=getStored(storeKey)||'0';
     if(read&&high){setStored(storeKey,String(high));seen=String(high);}
     let unread=false;try{unread=rows.some(r=>!r.own&&BigInt(r.id)>BigInt(seen));}catch{}
     unread191.set(key,unread);
     if(s.kind==='world')for(const n of [by('fcWorldOpen'),by('fcWorldPreview')])n?.classList.toggle('fcUnread191',unread);
    }
    async function pollUnread191(){
     if(unreadBusy191||!owner()||!client()||document.hidden)return;
     unreadBusy191=true;const who=owner();
     try{const room=window.FCExploreBridge?.chatRoom?.(),scopes=[...(inHome()?[{kind:'world'}]:[]),...(room?[{kind:'room',room}]:[])];
      await Promise.all(scopes.map(async s=>{if(scope?.kind===s.kind&&scope?.room===s.room&&!chat.hidden)return;
       try{const data=await rpc('fc_chat',argsFor(s,null,20));if(who===owner())updateUnread191(s,data?.messages||[],scope?.kind===s.kind&&(scope?.room||null)===(s.room||null)&&!chat.hidden);}catch{}}));
     }finally{unreadBusy191=false;}
    }
    function drawMessages(rows) {
        if(scope)updateUnread191(scope,rows,true);
        const box = by('fcChatMessages'), prev = box.scrollTop, atEnd = box.scrollHeight - box.clientHeight - prev < 42;
        const signature = rows.map(x => x.id).join(',');
        if (lastRows && signature === lastRows.map(x => x.id).join(','))
            return;
        lastRows = rows;
        box.replaceChildren();
        if (!rows.length) {
            box.append(make('p', 'fc-chat-empty', '還沒有訊息，打個招呼吧！'));
        }
        for (const row of rows) {
            const el = make('div', 'fc-chat-message' + (row.own ? ' own' : ''));
            const header = make('div', 'fc-chat-meta');
            header.append(make('span', '', row.own ? '你' : String(row.name || '旅人')), make('time', '', clock(row.at)));
            const body = make('div', 'fc-chat-bubble', String(row.message || ''));
            el.append(header, body);
            box.append(el);
        }
        if (atEnd || !prev)
            box.scrollTop = box.scrollHeight;
        else
            box.scrollTop = prev;
    }
    async function refreshChat() {
        if (!scope || chat.hidden || document.hidden || sending || polling)
            return;
        const current = scope, epoch = ++request;
        polling = true;
        try {
            const data = await rpc('fc_chat', argsFor(current));
            if (scope === current && request === epoch) {
                drawMessages(Array.isArray(data?.messages) ? data.messages : []);
                status('');
            }
        }
        catch (e) {
            if (scope === current && request === epoch)
                status(e.message);
        }
        finally {
            if (scope === current)
                polling = false;
        }
    }
    function openChat(kind, peer = null, room = null, name = '好友') {
        if (!client() || !owner()) {
            if (typeof toast === 'function')
                toast('請先使用 Google 帳號登入後聊天');
            return;
        }
        if (kind === 'friend' && !/^\d{6}$/.test(String(peer)))
            return;
        if (kind === 'room' && !room)
            return;
        closeChat();
        scope = { kind, peer, room };
        chat.hidden = false;
        by('fcChatTitle').textContent = kind === 'world' ? '世界頻道' : kind === 'room' ? '對局聊天' : '與 ' + String(name).slice(0, 32) + ' 聊天';
        by('fcChatMessages').append(make('p', 'fc-chat-empty', '讀取中…'));
        status('');
        void refreshChat();
    }
    async function send(e) {
        e.preventDefault();
        if (!scope || sending)
            return;
        const current = scope, field = by('fcChatInput'), msg = field.value.trim();
        if (!msg || Array.from(msg).length > 120) {
            status('請輸入1至120字');
            return;
        }
        sending = true;
        request++;
        by('fcChatSend').disabled = true;
        status('傳送中…');
        try {
            const data = await rpc('fc_chat', argsFor(current, msg));
            if (scope === current) {
                field.value = '';
                drawMessages(Array.isArray(data?.messages) ? data.messages : []);
                by('fcChatMessages').scrollTop = by('fcChatMessages').scrollHeight;
                status('');
            }
        }
        catch (e) {
            if (scope === current)
                status(e.message);
        }
        finally {
            if (scope === current) {
                sending = false;
                polling = false;
                by('fcChatSend').disabled = false;
            }
        }
    }
    by('fcChatClose').onclick = closeChat;
    by('fcChatForm').onsubmit = send;
    by('fcWorldOpen').onclick = by('fcWorldPreview').onclick = () => openChat('world');
    async function preview() {
        if (inHome() && typeof saveOK !== 'undefined' && !saveOK) {
            by('fcWorldPreview').textContent = '⚠ 本機存檔未成功，請檢查瀏覽器';
            return;
        }
        if (!inHome() || document.hidden || previewBusy || Date.now() - lastPreview < 15000)
            return;
        lastPreview = Date.now();
        if (!client()) {
            by('fcWorldPreview').textContent = '登入 Google 後可和旅人聊天';
            return;
        }
        previewBusy = true;
        const who = owner();
        try {
            const data = await rpc('fc_chat', argsFor({ kind: 'world' }, null, 1));
            if (who !== owner())
                return;
            const m = data?.messages?.at(-1);
            by('fcWorldPreview').textContent = m ? String(m.name) + '：' + String(m.message) : '歡迎打個招呼！';
        }
        catch (e) {
            if (who === owner())
                by('fcWorldPreview').textContent = '世界頻道 · 點開聊天';
        }
        finally {
            previewBusy = false;
        }
    }
    const news = make('div', 'fc-news-overlay');
    news.id = 'fcLoginNews';
    news.hidden = true;
    news.setAttribute('role', 'dialog');
    news.setAttribute('aria-modal', 'true');
    news.setAttribute('aria-label', '森林公告');
    news.innerHTML = '<article class="fc-news-card"><header class="fc-news-header"><img src="assets/app-icon-48.png?v=0.17.5" alt=""><div><small>絨語祕境</small><h2>森林公告</h2></div><button type="button" id="fcNewsClose" aria-label="關閉公告">×</button></header><div class="fc-news-scroll"><section class="fc-commission-callout"><span class="fc-commission-medal" aria-hidden="true">🏆</span><div><small>S1 賽季限定 · 暖雪之約</small><h3>最終排行前三名<br>專屬魔獸委託</h3><p>得獎旅人可指定自己想要的魔獸型態，由遊戲作者親自製作。技能和特殊機制由作者決定。</p><p class="fc-commission-foot">以賽季結束時的最終排行為準。</p></div></section><section class="fc-update-news"><h3 id="fcNewsVersion">更新內容</h3><ul id="fcNewsNotes"></ul></section><section id="fcNewsInbox" hidden><h3>管理者公告</h3><div id="fcNewsMailRows"></div></section></div><footer><label><input id="fcNewsMute" type="checkbox"> 今天不再顯示</label><button type="button" id="fcNewsDone">知道了</button></footer></article>';
    document.body.append(news);
    const newsFingerprint = () => String(newsData.version || ver) + '|' + inbox.map(m => String(m.id || m.sent_at || m.title)).join('|');
    const keyFor = () => ['fc-news', String(owner() || 'guest'), day(), newsFingerprint()].join(':');
    function drawNews() {
        by('fcNewsVersion').textContent = 'V' + String(newsData.version || ver) + ' 更新內容';
        const list = by('fcNewsNotes');
        list.replaceChildren();
        const notes = Array.isArray(newsData.notes) && newsData.notes.length ? newsData.notes : [newsData.message || fallback.message];
        notes.slice(0, 15).forEach(s => list.append(make('li', '', String(s))));
        const box = by('fcNewsMailRows');
        box.replaceChildren();
        by('fcNewsInbox').hidden = !inbox.length;
        for (const m of inbox) {
            const item = make('article', 'fc-news-mail');
            item.append(make('strong', '', String(m.title || '公告')), make('p', '', String(m.body || '')));
            box.append(item);
        }
    }
    function showNews(manual = false) {
        if (!owner() && !manual)
            return;
        const key = keyFor();
        if (!manual && (!quietHome() || scope || !news.hidden || shown.has(key) || getStored(key) === '1'))
            return;
        announcementKey = key;
        drawNews();
        by('fcNewsMute').checked = getStored(key) === '1';
        news.hidden = false;
        shown.add(key);
        pending = false;
    }
    function closeNews() { if (news.hidden)
        return; if (by('fcNewsMute').checked && announcementKey)
        setStored(announcementKey, '1'); news.hidden = true; announcementKey = null; }
    by('fcNewsClose').onclick = by('fcNewsDone').onclick = closeNews;
    by('fcNewsOpen').onclick = () => showNews(true);
    async function updateNews() {
        if (newsBusy || document.hidden)
            return;
        const who = owner();
        if (!who)
            return;
        newsBusy = true;
        lastNews = Date.now();
        let fresh = newsData, mail = inbox;
        try {
            const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 6000);
            let r;
            try {
                r = await fetch('version.json?news=' + Date.now(), { cache: 'no-store', signal: controller.signal });
            }
            finally {
                clearTimeout(timer);
            }
            if (r.ok) {
                let v = await r.json();
                if (/^\d+\.\d+\.\d+$/.test(String(v.version)))
                    fresh = v;
            }
        }
        catch { }
        if (client())
            try {
                const data = await Promise.race([rpc('fluffy_mailbox', { p_offset: 0 }), new Promise((_, reject) => setTimeout(() => reject(Error('公告讀取逾時')), 7000))]);
                mail = (Array.isArray(data?.mail) ? data.mail : []).filter(m => !Object.keys(m.rewards || {}).length).slice(0, 3);
            }
            catch { }
        if (who === owner()) {
            newsData = fresh;
            inbox = mail;
            pending = true;
        }
        newsBusy = false;
    }
    function tick() {
        const who = owner();
        if (who !== account) {
            account = who;unread191.clear();for(const n of [by('fcWorldOpen'),by('fcWorldPreview')])n?.classList.remove('fcUnread191');
            closeChat();
            closeNews();
            lastPreview = 0;
            lastNews = 0;
            newsData = fallback;
            inbox = [];
            shown = new Set();
            pending = !!who;
        }
        if (!who || document.hidden)
            return;
        if (inHome() && Date.now() - lastNews > 120000 && !newsBusy)
            void updateNews();
        if (pending && !newsBusy && quietHome() && news.hidden && !scope) {
            const key = keyFor();
            if (shown.has(key) || getStored(key) === '1')
                pending = false;
            else
                showNews();
        }
        void preview();
    }
    window.FCChat = { open: openChat, close: closeChat, announcement: showNews,unread:(kind,room)=>!!unread191.get(unreadKey191(kind,room)) };
    setInterval(pollUnread191,5000);
    setInterval(tick, 1000);
    setInterval(refreshChat, 3500);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) {
        lastPreview = 0;
        tick();
        void refreshChat();
    } });
    window.addEventListener('focus', () => { lastPreview = 0; tick(); });
    tick();
})();
