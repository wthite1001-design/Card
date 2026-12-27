(function () {
    const db = () => window.FCOnlineDB?.(), validId = id => /^\d{6}$/.test(String(id || '')), num = n => Math.max(0, Math.trunc(Number(n) || 0)), pretty = n => num(n).toLocaleString('zh-TW');
    const rank = p => ['初芽', '青銅', '銀枝', '金葉', '紫晶', '月耀鑽石', '星輝宗師'][p >= 1200 ? 6 : p >= 800 ? 5 : p >= 500 ? 4 : p >= 300 ? 3 : p >= 150 ? 2 : p >= 50 ? 1 : 0];
    const safeDeck = k => Object.prototype.hasOwnProperty.call(M, k) ? k : 'slime';
    const date = t => { const d = new Date(t); return Number.isFinite(+d) ? d.toLocaleString('zh-TW', { timeZone: 'Asia/Taipei', hour12: false }) : ''; };
    const itemNames = { coins: '絨幣', shards: '心願碎片', tickets: '星彩抽獎券', potions: '換心藥水' };
    for (const t of E.T)
        itemNames['treasure:' + t[4]] = t[0];
    for (const r of Object.keys(M))
        itemNames['deck:' + r] = M[r].name + '牌組';
    for (const d of wishItemList)
        itemNames['decor:' + d.id] = d.name;
    for (const [k, f] of Object.entries(frames))
        if (k !== 'classic')
            itemNames['basic:' + k] = f.name;
    const known = k => Object.prototype.hasOwnProperty.call(itemNames, k);
    const permanent = k => /^(deck|decor|basic):/.test(k);
    let travelerId = '', socialOwner = null, badgesAt = 0, badgeBusy = false, friendBusy = null, friendData = null, friendLookup = null, inviteMode = false, mailOffset = 0, mailData = null, mailBusy = null;
    async function rpc(name, args = {}) {
        const c = db(), owner = activeAccount;
        if (!c || !owner)
            throw Error('請先使用 Google 帳號登入');
        const { data, error, status } = await c.rpc(name, args);
        if (error) {
            const e = Error(error.message || '雲端服務暫時無法使用');
            e.rpcCode = error.code || '';
            e.rpcStatus = status || 0;
            throw e;
        }
        if (owner !== activeAccount || c !== db())
            throw Error('帳號已切換');
        return data;
    }
    function err(e) { toast(e?.message || '連線失敗，請稍後重試', 3000); }
    function badge(id, n) { const el = $(id); if (!el)
        return; el.classList.toggle('hidden', !num(n)); el.textContent = num(n) > 99 ? '99+' : String(num(n)); }
    function setId(id) {
        travelerId = validId(id) ? String(id) : '';
        const el = $('fcTravelerID');
        if (el)
            el.textContent = travelerId ? '旅人 ID：' + travelerId : db() ? '旅人 ID：讀取中' : '訪客 · 無旅人 ID';
        const edit = $('fcIDValue');
        if (edit)
            edit.textContent = travelerId || '尚未取得';
    }
    async function copyID() { if (!travelerId)
        return toast('尚未取得旅人 ID'); try {
        await navigator.clipboard.writeText(travelerId);
        toast('已複製旅人 ID');
    }
    catch {
        await window.FCDialog.prompt('複製旅人 ID', travelerId,{readonly:true});
    } }
    function applyTotals(totals) {
        if (!totals || typeof totals !== 'object' || Array.isArray(totals) || !db())
            return;
        const marks = profile._fcMailTotals && typeof profile._fcMailTotals === 'object' && !Array.isArray(profile._fcMailTotals) ? profile._fcMailTotals : {};
        let changed = false;
        for (const [key, value] of Object.entries(totals)) {
            if (!known(key) || key === 'coins' || !Number.isSafeInteger(Number(value)))
                continue;
            const total = num(value), before = num(marks[key]), delta = total - before;
            if (delta <= 0) {
                if (total > 0 && ['deck:deer', 'decor:goddessAvatar', 'decor:goddessTable'].includes(key)) {
                    let [type, id] = key.split(':'), a = type === 'deck' ? profile.ownedDecks : profile.ownedDecor;
                    if (!a.includes(id)) {
                        a.push(id);
                        changed = true;
                    }
                }
                continue;
            }
            if (['potions', 'shards', 'tickets'].includes(key))
                profile[key] = num(profile[key]) + delta;
            else if (key.startsWith('treasure:')) {
                const t = E.T.find(t => t[4] === Number(key.slice(9)));
                if (!t)
                    continue;
                profile.treasures = profile.treasures || {};
                profile.obtained = profile.obtained || {};
                profile.treasures[t[0]] = num(profile.treasures[t[0]]) + delta;
                profile.obtained[t[0]] = num(profile.obtained[t[0]]) + delta;
            }
            else {
                const [type, id] = key.split(':'), field = type === 'deck' ? 'ownedDecks' : type === 'decor' ? 'ownedDecor' : 'frames';
                if (!Array.isArray(profile[field]))
                    profile[field] = [];
                if (!profile[field].includes(id))
                    profile[field].push(id);
            }
            marks[key] = total;
            changed = true;
        }
        if (changed) {
            profile._fcMailTotals = marks;
            saveProfile();
        }
    }
    window.FCApplyMailTotals = applyTotals;
    async function updateBadges(force = false) {
        if (!db() || !activeAccount) {
            socialOwner = null;
            badgesAt = 0;
            setId('');
            badge('fcFriendsBadge', 0);
            badge('fcMailBadge', 0);
            return;
        }
        if (document.hidden)
            return;
        if (socialOwner !== activeAccount) {
            socialOwner = activeAccount;
            badgesAt = 0;
            setId('');
        }
        if (badgeBusy || !force && Date.now() - badgesAt < 45000)
            return;
        badgeBusy = true;
        badgesAt = Date.now();
        try {
            const [data,comp]=await Promise.all([rpc('fluffy_social_badges'),compensation192()]);
            if (!data)
                return;
            setId(data.id);
            badge('fcFriendsBadge', num(data.friends) + num(data.invites));
            badge('fcMailBadge', num(data.mail_attention ?? Math.max(num(data.mail), num(data.unclaimed)))+(comp&&!comp.read_at?1:0));
            applyTotals(data.items);
            if (data.wallet_net != null && Number(data.wallet_net) !== (Number(profile._fcRankWalletNet) || 0))
                void window.FCRefreshRank?.();
        }
        catch (e) { }
        finally {
            badgeBusy = false;
        }
    }
    window.FCRefreshSocial = () => updateBadges(true);
    const prevRefresh = refreshHub;
    refreshHub = function () { prevRefresh(); void updateBadges(); };
    const prevLogin = showLogin;
    showLogin = function () { const r = prevLogin(); socialOwner = null; friendData = null; mailData = null; setId(''); badge('fcFriendsBadge', 0); badge('fcMailBadge', 0); return r; };
    const prevEdit = editProfile;
    editProfile = function () {
        prevEdit();
        const input = $('nameEdit');
        if (input && db()) {
            const el = document.createElement('div');
            el.className = 'fc-social-id';
            el.innerHTML = '<span>旅人身分證 <b id="fcIDValue">' + esc(travelerId || '尚未取得') + '</b></span><button id="fcCopyOwnID">複製 ID</button>';
            input.closest('label')?.after(el);
            $('fcCopyOwnID')?.addEventListener('click', copyID);
            void updateBadges(true);
        }
    };
    $('profileBtn').onclick = editProfile;
    const relationLabel = { self: '你自己', friend: '已是好友', incoming: '接受申請', outgoing: '已送出申請', none: '加好友' };
    function actionButton(p, context = '') {
        const rel = p.relationship || 'none', id = esc(p.id);
        if (rel === 'self')
            return '<small>你自己</small>';
        if (rel === 'friend')
            return context === 'friends' ? '<button data-social-op="invite" data-social-id="' + id + '" class="primary">邀請</button><button data-chat-peer="' + id + '">聊天</button><button data-social-op="remove" data-social-id="' + id + '">移除</button>' : '<small>已是好友</small>';
        if (rel === 'incoming')
            return '<button data-social-op="accept" data-social-id="' + id + '" class="primary">接受</button><button data-social-op="decline" data-social-id="' + id + '">拒絕</button>';
        if (rel === 'outgoing')
            return context === 'friends' ? '<small>已送出</small><button data-social-op="cancel" data-social-id="' + id + '">撤回</button>' : '<small>已送出申請</small>';
        return '<button data-social-op="request" data-social-id="' + id + '" class="primary">加好友</button>';
    }
    function person(p, context = '') {
        if (!p || !validId(p.id))
            return '';
        return '<article class="fc-social-person"><img src="' + esc(petArt(safeDeck(p.deck))) + '" alt=""><div class="fc-social-name"><strong>' + esc(p.name || '森林旅人') + '</strong><small>ID ' + esc(p.id) + ' · ' + rank(num(p.points)) + '</small><small class="' + (p.online ? 'fc-social-live' : '') + '">' + (p.online ? '● 在線' : '○ 離線') + '</small></div><div class="fc-social-person-actions">' + actionButton(p, context) + '</div></article>';
    }
    window.FCSocialSendInvite = async (id, room) => rpc('fluffy_social_action', { p_action: 'invite', p_id: id, p_room: room });
    async function socialAction(op, id) {
        if (!validId(id))
            throw Error('旅人 ID 格式不正確');
        if (op === 'invite')
            return window.FCInviteSocialFriend?.(id);
        if (op === 'remove' && !await window.FCDialog.confirm('確定移除此好友？'))
            return null;
        const data = await rpc('fluffy_social_action', { p_action: op, p_id: id });
        if (op === 'request')
            toast(data?.player?.relationship === 'incoming' ? '對方已發送申請，請接受' : '好友申請已處理');
        return data;
    }
    function bindPeople(root, after, context) {
        root.querySelectorAll('[data-chat-peer]').forEach(btn => btn.onclick = () => window.FCChat?.open('friend', btn.dataset.chatPeer, null, btn.closest('.fc-social-person')?.querySelector('.fc-social-name strong')?.textContent || '好友'));
        root.querySelectorAll('[data-social-op]').forEach(btn => btn.onclick = async () => {
            if (btn.disabled)
                return;
            btn.disabled = true;
            try {
                const data = await socialAction(btn.dataset.socialOp, btn.dataset.socialId);
                if (btn.dataset.socialOp !== 'invite' && data)
                    await after(data, btn.dataset.socialId);
                void updateBadges(true);
            }
            catch (e) {
                err(e);
            }
            finally {
                btn.disabled = false;
            }
        });
    }
    function showFriends() {
        const box = $('fcFriendsBody');
        if (!box || !friendData)
            return;
        const all = Array.isArray(friendData.people) ? friendData.people : [], incoming = all.filter(p => p.relationship === 'incoming'), outgoing = all.filter(p => p.relationship === 'outgoing'), friends = all.filter(p => p.relationship === 'friend').sort((a, b) => Number(b.online) - Number(a.online));
        const invites = Array.isArray(friendData.invites) ? friendData.invites : [];
        const sections = (name, ps, empty) => '<section class="fc-social-section"><h3>' + name + ' <small>' + ps.length + '</small></h3>' + (ps.map(p => person(p, 'friends')).join('') || '<p class="fc-social-empty">' + empty + '</p>') + '</section>';
        box.innerHTML = '<div id="fcFriendSearchResult">' + (friendLookup ? person(friendLookup, 'friends') : '') + '</div>' +
            (inviteMode ? '' : sections('好友申請', incoming, '目前沒有新申請') + (outgoing.length ? sections('等待對方確認', outgoing, '') : '') +
                '<section class="fc-social-section"><h3>房間邀請 <small>' + invites.length + '</small></h3>' + (invites.length ? invites.map((i, k) => '<article class="fc-social-invite"><div><strong>' + esc(i.sender?.name || '好友') + ' 邀請你加入排位房間</strong><small>' + esc(i.code) + ' · ' + esc(date(i.at)) + '</small></div><button data-social-join="' + k + '" class="primary">加入</button><button data-social-dismiss="' + k + '">忽略</button></article>').join('') : '<p class="fc-social-empty">目前沒有房間邀請</p>') + '</section>') +
            sections(inviteMode ? '選擇要邀請的好友' : '我的好友', friends, '尚未加入好友，請輸入旅人 ID 搜尋');
        bindPeople(box, async (data, id) => { if (friendLookup?.id === id)
            friendLookup = data.player; await loadFriends(); }, 'friends');
        box.querySelectorAll('[data-social-join]').forEach(b => b.onclick = async () => {
            const i = invites[+b.dataset.socialJoin];
            if (!i)
                return;
            b.disabled = true;
            try {
                if (await window.FCJoinSocialInvite?.(i)) {
                    await rpc('fluffy_social_action', { p_action: 'dismiss', p_room: i.room });
                    void updateBadges(true);
                }
            }
            catch (e) {
                err(e);
            }
            finally {
                b.disabled = false;
            }
        });
        box.querySelectorAll('[data-social-dismiss]').forEach(b => b.onclick = async () => { try {
            await rpc('fluffy_social_action', { p_action: 'dismiss', p_room: invites[+b.dataset.socialDismiss].room });
            await loadFriends();
            void updateBadges(true);
        }
        catch (e) {
            err(e);
        } });
    }
    async function loadFriends() {
        const box = $('fcFriendsBody');
        if (!box || friendBusy === box)
            return;
        friendBusy = box;
        try {
            const data = await rpc('fluffy_social_state');
            if (box !== $('fcFriendsBody'))
                return;
            friendData = data;
            setId(data.self?.id);
            showFriends();
        }
        catch (e) {
            if (box === $('fcFriendsBody'))
                box.innerHTML = '<p class="fc-social-empty">' + esc(e.message) + '</p>';
        }
        finally {
            if (friendBusy === box)
                friendBusy = null;
        }
    }
    function openFriends(inviting = false) {
        if (!db())
            return hubModal('好友', '<p>請使用 Google 帳號登入後加入好友、接受邀請。</p>');
        inviteMode = inviting;
        friendLookup = null;
        friendData = null;
        hubModal(inviting ? '邀請好友' : '旅人好友', '<div class="fc-social-id"><span>我的旅人 ID <b id="fcIDValue">' + esc(travelerId || '讀取中') + '</b></span><button id="fcFriendCopy">複製</button></div>' +
            (inviting ? '' : '<div class="fc-social-search"><input id="fcFindID" inputmode="numeric" maxlength="6" placeholder="輸入6位旅人ID"><button id="fcFindPlayer" class="primary">搜尋</button></div>') +
            '<button id="fcFriendsRefresh">重新整理</button><div id="fcFriendsBody"><p>正在讀取好友…</p></div>');
        $('fcFriendCopy').onclick = copyID;
        $('fcFriendsRefresh').onclick = loadFriends;
        if (inviting)
            $('closeModal').onclick = () => { if (!window.FCBackToMatchLobby?.())
                closeModal(); };
        if ($('fcFindPlayer'))
            $('fcFindPlayer').onclick = async () => {
                const id = $('fcFindID').value.trim();
                if (!validId(id))
                    return toast('請輸入6位數字旅人ID');
                try {
                    friendLookup = await rpc('fluffy_social_lookup', { p_id: id });
                    if (!friendLookup)
                        toast('找不到旅人');
                    showFriends();
                }
                catch (e) {
                    err(e);
                }
            };
        loadFriends();
    }
    window.FCOpenFriends = openFriends;
    $('fcFriendsBtn').onclick = () => openFriends(false);
    window.FCPostFriends = async (matchId) => {
        const box = $('fcPostFriends');
        if (!box)
            return;
        try {
            const peers = await rpc('fluffy_social_match_players', { p_room: matchId });
            if (box !== $('fcPostFriends'))
                return;
            box.innerHTML = '<h3>本局旅人</h3>' + peers.map(p => person(p, 'result')).join('');
            bindPeople(box, async () => window.FCPostFriends(matchId), 'result');
        }
        catch (e) {
            if (box === $('fcPostFriends'))
                box.innerHTML = '<small>好友資訊暫未同步。</small>';
        }
    };
    function rewardList(rewards) {
        return Object.entries(rewards || {}).filter(([k, v]) => known(k) && num(v) > 0).map(([k, v]) => '<span class="fc-reward-chip">' + esc(itemNames[k]) + (permanent(k) ? '' : ' ×' + pretty(v)) + '</span>').join('');
    }
    async function compensation192(read=false) {
        try { return await rpc('fc_treasure192_notice',{p_read:read}); }
        catch(e) { return null; }
    }
    function compensationRow192(m) {
        if(!m||Number(m.materials)<=0)return '';
        return '<button id="fcTreasureComp192" class="fc-mail-row'+(!m.read_at?' unread':'')+'"><span><strong>'+(!m.read_at?'● ':'')+'珍寶下架補償</strong><small>森林管理員 · '+esc(date(m.sent_at))+'</small></span><small>戰利品 ×'+pretty(m.materials)+' · 已入庫 ›</small></button>';
    }
    async function openCompensation192(m) {
        hubModal('珍寶下架補償','<article class="fc-mail-detail"><small>森林管理員 · '+esc(date(m.sent_at))+'</small><p>舊珍寶已停止發放。依舊獎勵的分數，每件轉為1～4件怪物戰利品。保底與抽獎紀錄不受影響。</p><h3>已自動入庫：怪物戰利品 ×'+pretty(m.materials)+'</h3><p>不需再次領取，可直接用於心契強化。</p><div>'+ (Array.isArray(m.breakdown)?m.breakdown.map(x=>'<div>'+esc(x.name)+' ×'+pretty(x.count)+' → '+pretty(Number(x.count)*Number(x.tier))+'件</div>').join(''):'')+'</div><button id="fcCompBag192">前往背包</button></article>');
        $('closeModal').onclick=()=>openMail(false);
        $('fcCompBag192').onclick=()=>inventory('道具');
        await compensation192(true);
        void updateBadges(true);
    }
    async function loadMail() {
        const box = $('fcMailBody');
        if (!box || mailBusy === box)
            return;
        mailBusy = box;
        try {
            const [data,comp] = await Promise.all([rpc('fluffy_mailbox', { p_offset: mailOffset }),compensation192()]);
            if (box !== $('fcMailBody'))
                return;
            mailData = data;
            applyTotals(data.items);
            box.innerHTML = (mailOffset===0?compensationRow192(comp):'')+(data.mail.map((m, i) => '<button class="fc-mail-row' + (!m.read_at ? ' unread' : '') + '" data-mail-index="' + i + '"><span><strong>' + (!m.read_at ? '● ' : '') + esc(m.title) + '</strong><small>森林管理員 · ' + esc(date(m.sent_at)) + '</small></span><small>' + (Object.keys(m.rewards || {}).length ? (m.claimed_at ? '已領取' : '有獎勵') : '查看') + ' ›</small></button>').join('') || '<p class="fc-social-empty">目前沒有信件。</p>') +
                '<div class="fc-mail-pages"><button id="fcMailPrev" ' + (mailOffset <= 0 ? 'disabled' : '') + '>上一頁</button><small>' + pretty(data.total) + ' 封信</small><button id="fcMailNext" ' + (mailOffset + 30 >= num(data.total) ? 'disabled' : '') + '>下一頁</button></div>';
            if($('fcTreasureComp192'))$('fcTreasureComp192').onclick=()=>openCompensation192(comp);
            box.querySelectorAll('[data-mail-index]').forEach(b => b.onclick = () => openMailDetail(data.mail[+b.dataset.mailIndex]));
            $('fcMailPrev').onclick = () => { mailOffset = Math.max(0, mailOffset - 30); loadMail(); };
            $('fcMailNext').onclick = () => { mailOffset += 30; loadMail(); };
            void updateBadges(true);
        }
        catch (e) {
            if (box === $('fcMailBody'))
                box.innerHTML = '<p class="fc-social-empty">' + esc(e.message) + '</p>';
        }
        finally {
            if (mailBusy === box)
                mailBusy = null;
        }
    }
    function openMail(reset = true) {
        if (!db())
            return hubModal('森林信箱', '<p>Google 登入後即可收到管理者信件及獎勵。</p>');
        if (reset)
            mailOffset = 0;
        hubModal('森林信箱', '<div class="fc-mail-top"><p>公告、活動通知與管理者贈禮</p><button id="fcMailRefresh">重新整理</button></div><div id="fcMailBody"><p>讀取信件…</p></div>');
        $('fcMailRefresh').onclick = loadMail;
        loadMail();
    }
    async function openMailDetail(m) {
        const rewards = rewardList(m.rewards);
        hubModal(esc(m.title), '<article class="fc-mail-detail"><small>森林管理員 · ' + esc(date(m.sent_at)) + '</small><p>' + esc(m.body || '') + '</p>' + (rewards ? '<h3>信件附件</h3><div class="fc-rewards">' + rewards + '</div><button id="fcMailClaim" class="primary" ' + (m.claimed_at ? 'disabled' : '') + '>' + (m.claimed_at ? '已領取' : '領取獎勵') + '</button>' : '') + '</article>');
        $('closeModal').onclick = () => openMail(false);
        if ($('fcMailClaim'))
            $('fcMailClaim').onclick = async () => {
                const btn = $('fcMailClaim');
                btn.disabled = true;
                try {
                    const data = await rpc('fluffy_mail_action', { p_action: 'claim', p_id: m.id });
                    applyTotals(data.items);
                    await window.FCRefreshRank?.();
                    const synced = await window.FCCloudFlush?.();
                    toast(synced === false ? '獎勵已領取，雲端將稍後同步' : '獎勵已領取');
                    m.claimed_at = new Date().toISOString();
                    if (btn === $('fcMailClaim'))
                        btn.textContent = '已領取';
                    void updateBadges(true);
                }
                catch (e) {
                    err(e);
                    if (btn === $('fcMailClaim'))
                        btn.disabled = false;
                }
            };
        if (!m.read_at)
            try {
                await rpc('fluffy_mail_action', { p_action: 'read', p_id: m.id });
                m.read_at = new Date().toISOString();
                void updateBadges(true);
            }
            catch (e) {
                err(e);
            }
    }
    $('fcMailBtn').onclick = () => openMail(true);
    const adminOld = controlPanel;
    const adminPendingByOwner = new Map();
    async function openAdmin() {
        if (!db())
            return toast('請先登入管理者帳號');
        try {
            if (await rpc('fluffy_is_admin') !== true)
                return toast('沒有管理者權限');
        }
        catch (e) {
            return err(e);
        }
        const rewards = {};
        const opt = Object.entries(itemNames).filter(([k])=>!k.startsWith('treasure:')).map(([k, n]) => '<option value="' + esc(k) + '">' + esc(n) + '</option>').join('');
        hubModal('管理者控制台', '<label>收件對象<select id="fcAdminAudience"><option value="single">指定玩家</option><option value="ALL">全服現有玩家</option></select></label><div id="fcAdminTargetBox"><div class="fc-social-search"><input id="fcAdminTarget" maxlength="6" inputmode="numeric" placeholder="6 位旅人 ID"><button type="button" id="fcAdminLookup">查詢玩家</button></div><button type="button" id="fcAdminSelf">寄給自己（測試）</button><div id="fcAdminTargetPreview"></div></div><div class="fc-social-search"><input id="fcAdminQuery" maxlength="16" placeholder="依名稱或 ID 搜尋玩家"><button id="fcAdminSearch">玩家搜尋</button></div><div id="fcAdminPlayers"></div><label>信件標題<input id="fcAdminTitle" maxlength="80" placeholder="例如：開服紀念獎勵"></label><label>訊息內容<textarea id="fcAdminBody" maxlength="1500" rows="5" placeholder="輸入要傳送給玩家的訊息"></textarea></label><h3>附加獎勵（選填）</h3><div class="fc-admin-items"><select id="fcAdminItem">' + opt + '</select><input id="fcAdminAmount" type="number" min="1" max="999999" value="1"><button id="fcAdminAdd">加入</button></div><div id="fcAdminRewards" class="fc-rewards"></div><button type="button" id="fcAdminSend" class="primary">預覽發送信件</button><p id="fcAdminResult" role="status" aria-live="polite"></p><section id="fcAdminSendPreview" hidden><h3>確認發送</h3><p id="fcAdminPreviewText"></p><button id="fcAdminConfirmSend" class="primary" type="button">確認發送</button><button id="fcAdminEditSend" type="button">返回編輯</button></section><button id="fcAdminWelcome" type="button">載入全服新手贈禮</button><button id="fcAdminHistory">發送紀錄</button><button id="fcAdminDev">本機開發測試工具</button>');
        $('fcAdminDev').onclick = () => adminOld();
        const amount = $('fcAdminAmount'), select = $('fcAdminItem');
        select.onchange = () => { amount.disabled = permanent(select.value); if (amount.disabled)
            amount.value = '1'; };
        const renderRewards = () => { const box = $('fcAdminRewards'); if (!box)
            return; box.innerHTML = Object.entries(rewards).map(([k, v]) => '<button class="fc-reward-chip" data-admin-remove="' + esc(k) + '">' + esc(itemNames[k]) + (permanent(k) ? '' : ' ×' + pretty(v)) + '　✕</button>').join('') || '<small>無附件</small>'; box.querySelectorAll('[data-admin-remove]').forEach(b => b.onclick = () => { if (previewDraft || sending)
            return; delete rewards[b.dataset.adminRemove]; renderRewards(); message('已移除獎勵附件。'); }); };
        renderRewards();
        $('fcAdminAdd').onclick = () => { const k = select.value, v = permanent(k) ? 1 : Number(amount.value); if (!known(k) || !Number.isInteger(v) || v < 1 || v > 999999)
            return message('請輸入有效的獎勵數量（1～999999）。', 'error'); if (previewDraft || sending)
            return; rewards[k] = permanent(k) ? 1 : Math.min(999999, num(rewards[k]) + v); renderRewards(); message('已加入：' + itemNames[k] + ' ×' + pretty(rewards[k])); };
        $('fcAdminWelcome').onclick = () => {
            if (previewDraft || sending) return;
            $('fcAdminAudience').value = 'ALL'; $('fcAdminAudience').onchange();
            $('fcAdminTitle').value = '祕境旅人的啟程贈禮';
            $('fcAdminBody').value = '願這份贈禮陪伴你踏上祕境的旅途。';
            for (const k of Object.keys(rewards)) delete rewards[k];
            Object.assign(rewards, {coins:1000,tickets:1,potions:1});
            renderRewards(); message('已載入新手贈禮，請預覽確認。戰利品尚未接入信箱。');
        };
        $('fcAdminAudience').onchange = () => { $('fcAdminTargetBox').classList.toggle('hidden', $('fcAdminAudience').value === 'ALL'); };
        const showTarget = p => { $('fcAdminTargetPreview').textContent = p ? (p.name + ' · ID ' + p.id + ' · ' + rank(num(p.points))) : '找不到玩家'; };
        $('fcAdminLookup').onclick = async () => { const id = $('fcAdminTarget').value.trim(); if (!validId(id))
            return message('請輸入完整六位旅人 ID。', 'error'); try {
            const p = await rpc('fluffy_social_lookup', { p_id: id });
            if (stillHere() && !previewDraft)
                showTarget(p);
        }
        catch (e) {
            message(String(e?.message || '查詢失敗'), 'error');
        } };
        $('fcAdminSearch').onclick = async () => {
            try {
                const data = await rpc('fluffy_admin_players', { p_query: $('fcAdminQuery').value });
                const box = $('fcAdminPlayers');
                if (!box || !stillHere() || previewDraft)
                    return;
                box.innerHTML = '<small>全服 ' + pretty(data.total) + ' 位玩家 · 最多顯示50位</small>' + data.players.map(p => '<button data-admin-select="' + esc(p.id) + '">' + esc(p.name) + ' · ID ' + esc(p.id) + (p.online ? ' · 在線' : '') + '</button>').join('');
                box.querySelectorAll('[data-admin-select]').forEach(b => b.onclick = () => { if (previewDraft || sending)
                    return; $('fcAdminAudience').value = 'single'; $('fcAdminTargetBox').classList.remove('hidden'); $('fcAdminTarget').value = b.dataset.adminSelect; showTarget(data.players.find(p => p.id === b.dataset.adminSelect)); box.innerHTML = ''; });
            }
            catch (e) {
                err(e);
            }
        };
        const sendOwner = activeAccount, sendBtn = $('fcAdminSend'), finalBtn = $('fcAdminConfirmSend'), editBtn = $('fcAdminEditSend'), resultBox = $('fcAdminResult'), previewBox = $('fcAdminSendPreview'), previewText = $('fcAdminPreviewText');
        let sending = false, previewDraft = null, pending = null;
        const pendingKey = 'fluffy-admin-pending-send:' + sendOwner;
        const stillHere = () => activeAccount === sendOwner && $('fcAdminSend') === sendBtn;
        const message = (text, kind = 'info') => { if (!stillHere())
            return; resultBox.textContent = text; resultBox.dataset.kind = kind; if (kind === 'error' || kind === 'warn' || kind === 'success')
            resultBox.scrollIntoView?.({ block: 'nearest', behavior: 'smooth' }); };
        const createUUID = () => {
            if (typeof crypto.randomUUID === 'function')
                return crypto.randomUUID();
            const u = crypto.getRandomValues(new Uint8Array(16));
            u[6] = (u[6] & 15) | 64;
            u[8] = (u[8] & 63) | 128;
            const h = Array.from(u, x => x.toString(16).padStart(2, '0')).join('');
            return h.slice(0, 8) + '-' + h.slice(8, 12) + '-' + h.slice(12, 16) + '-' + h.slice(16, 20) + '-' + h.slice(20);
        };
        const validDraft = d => d && typeof d === 'object' && (d.target === 'ALL' || validId(d.target)) && typeof d.title === 'string' && d.title.trim().length > 0 && d.title.length <= 80 && typeof d.body === 'string' && d.body.length <= 1500 && d.rewards && typeof d.rewards === 'object' && !Array.isArray(d.rewards) && Object.entries(d.rewards).every(([k, n]) => known(k) && Number.isInteger(n) && n > 0 && n <= 999999 && (!permanent(k) || n === 1)) && (d.body.trim() || Object.keys(d.rewards).length);
        function remember(d) {
            pending = d;
            adminPendingByOwner.set(sendOwner, d);
            try {
                localStorage.setItem(pendingKey, JSON.stringify(d));
            }
            catch { }
        }
        function forget() {
            pending = null;
            adminPendingByOwner.delete(sendOwner);
            try {
                localStorage.removeItem(pendingKey);
            }
            catch { }
        }
        function readPending() {
            let d = adminPendingByOwner.get(sendOwner);
            if (!d)
                try {
                    d = JSON.parse(localStorage.getItem(pendingKey) || 'null');
                }
                catch { }
            return validDraft(d) && /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(d.request || '') ? d : null;
        }
        function collect() {
            const target = $('fcAdminAudience').value === 'ALL' ? 'ALL' : $('fcAdminTarget').value.trim();
            let title = $('fcAdminTitle').value.trim();
            const body = $('fcAdminBody').value, gifts = { ...rewards };
            if (target !== 'ALL' && !validId(target)) {
                message('請輸入完整六位數旅人 ID，或選擇全服。', 'error');
                return null;
            }
            if (!body.trim() && !Object.keys(gifts).length) {
                message('請先加入獎勵（選擇道具及數量後按「加入」），或填寫信件內容。', 'error');
                return null;
            }
            if (!title && Object.keys(gifts).length) {
                title = '森林贈禮';
                $('fcAdminTitle').value = title;
            }
            const out = { target, title, body, rewards: gifts };
            if (!validDraft(out)) {
                message('請確認信件標題、訊息長度及獎勵數量。', 'error');
                return null;
            }
            return out;
        }
        function lockEditor(locked) {
            if (!stillHere())
                return;
            for (const id of ['fcAdminAudience', 'fcAdminTarget', 'fcAdminLookup', 'fcAdminQuery', 'fcAdminSearch', 'fcAdminTitle', 'fcAdminBody', 'fcAdminItem', 'fcAdminAmount', 'fcAdminAdd', 'fcAdminSelf', 'fcAdminHistory', 'fcAdminDev', 'fcAdminWelcome']) {
                const el = $(id);
                if (el)
                    el.disabled = locked || (id === 'fcAdminAmount' && permanent(select.value));
            }
            for (const el of $('fcAdminRewards').querySelectorAll('[data-admin-remove]'))
                el.disabled = locked;
            for (const el of $('fcAdminPlayers').querySelectorAll('[data-admin-select]'))
                el.disabled = locked;
        }
        function fillDraft(d) {
            $('fcAdminAudience').value = d.target === 'ALL' ? 'ALL' : 'single';
            $('fcAdminTarget').value = d.target === 'ALL' ? '' : d.target;
            $('fcAdminTargetBox').classList.toggle('hidden', d.target === 'ALL');
            $('fcAdminTitle').value = d.title;
            $('fcAdminBody').value = d.body;
            for (const k of Object.keys(rewards))
                delete rewards[k];
            Object.assign(rewards, d.rewards);
            renderRewards();
        }
        function showPreview(d, isRetry = false) {
            if (!stillHere())
                return;
            previewDraft = { target: d.target, title: d.title, body: d.body, rewards: { ...d.rewards } };
            previewText.textContent = '收件對象：' + (d.target === 'ALL' ? '全服所有已建立旅人資料的玩家' : '旅人 ID ' + d.target) + '\n標題：' + d.title + '\n獎勵：' + (Object.entries(d.rewards).map(([k, n]) => itemNames[k] + ' ×' + pretty(n)).join('、') || '無附件（純文字信件）') + (d.body.trim() ? '\n內容：' + d.body : '');
            previewBox.hidden = false;
            sendBtn.hidden = true;
            finalBtn.textContent = isRetry ? '重新確認送出（不重複發送）' : d.target === 'ALL' ? '確認發送給全服' : '確認發送';
            editBtn.hidden = isRetry;
            editBtn.disabled = false;
            finalBtn.disabled = false;
            lockEditor(true);
            if (isRetry && !sending)
                $('fcAdminHistory').disabled = false;
            previewBox.scrollIntoView?.({ block: 'nearest', behavior: 'smooth' });
        }
        function closePreview() {
            if (!stillHere())
                return;
            previewBox.hidden = true;
            sendBtn.hidden = false;
            sendBtn.disabled = false;
            previewDraft = null;
            lockEditor(false);
        }
        sendBtn.onclick = () => {
            if (sending || !stillHere())
                return;
            if (pending) {
                showPreview(pending, true);
                message('上一次發送狀態尚未確認，請重新確認同一筆發送。', 'warn');
                return;
            }
            const draft = collect();
            if (!draft)
                return;
            message('請確認收件對象與附件，再按下方確認發送。');
            showPreview(draft);
        };
        editBtn.onclick = () => { if (sending || pending)
            return; closePreview(); message('可以繼續編輯信件或獎勵。'); };
        finalBtn.onclick = async () => {
            if (sending || !previewDraft || !stillHere())
                return;
            sending = true;
            finalBtn.disabled = true;
            editBtn.disabled = true;
            sendBtn.disabled = true;
            lockEditor(true);
            try {
                if (!pending)
                    remember({ ...previewDraft, request: createUUID() });
                const d = pending;
                message('正在發送至伺服器，請勿重複操作…', 'info');
                finalBtn.textContent = '發送中…';
                const data = await rpc('fluffy_admin_send', { p_request: d.request, p_target: d.target, p_title: d.title, p_body: d.body, p_rewards: d.rewards });
                if (!data || data.ok !== true || !Number.isSafeInteger(data.recipients) || data.recipients < 0)
                    throw Error('伺服器尚未回傳有效的發送結果');
                const recipients = data.recipients;
                forget();
                if (stillHere()) {
                    $('fcAdminTitle').value = '';
                    $('fcAdminBody').value = '';
                    for (const k of Object.keys(rewards))
                        delete rewards[k];
                    renderRewards();
                    closePreview();
                    message(recipients ? '發送成功：' + pretty(recipients) + ' 位玩家已收到信件，可至信箱領取。' : '伺服器已確認發送，但沒有符合的收件玩家（0 人）。', recipients ? 'success' : 'warn');
                    resultBox.scrollIntoView?.({ block: 'nearest', behavior: 'smooth' });
                }
                void updateBadges(true);
            }
            catch (e) {
                const detail = String(e?.message || e || '連線失敗');
                const code = String(e?.rpcCode || '');
                const rejected = /^(?:[0-9A-Z]{5}|PGRST\d{3})$/.test(code) && !/^08|^57|^PGRST00/.test(code)
                    && (Number(e?.rpcStatus) >= 400 && Number(e?.rpcStatus) < 500 || /^P0001$|^22|^23|^42|^42501$/.test(code));
                if (rejected) {
                    forget();
                    if (stillHere()) {
                        closePreview();
                        message('發送失敗：' + detail + '。請修正後再試。', 'error');
                    }
                }
                else if (pending) {
                    if (stillHere()) {
                        showPreview(pending, true);
                        message('尚未確認是否送達：' + detail + '。請重試同一筆發送，伺服器會避免重複發送。', 'warn');
                    }
                }
                else if (stillHere()) {
                    closePreview();
                    message('發送失敗：' + detail, 'error');
                }
            }
            finally {
                sending = false;
                if (stillHere()) {
                    finalBtn.disabled = false;
                    editBtn.disabled = false;
                    sendBtn.disabled = false;
                    if (pending)
                        $('fcAdminHistory').disabled = false;
                }
            }
        };
        const oldAudience = $('fcAdminAudience').onchange;
        $('fcAdminAudience').onchange = () => { if (previewDraft || sending)
            return; oldAudience(); message(''); };
        $('fcAdminSelf').onclick = async () => {
            if (previewDraft || sending)
                return;
            try {
                if (!validId(travelerId)) {
                    const b = await rpc('fluffy_social_badges');
                    if (!stillHere() || previewDraft)
                        return;
                    setId(b.id);
                }
                if (!stillHere() || !validId(travelerId))
                    throw Error('無法取得你的旅人 ID');
                $('fcAdminAudience').value = 'single';
                $('fcAdminTargetBox').classList.toggle('hidden', false);
                $('fcAdminTarget').value = travelerId;
                $('fcAdminTargetPreview').textContent = '已選擇自己 · ID ' + travelerId;
                message('已選擇自己，可以用來測試獎勵。');
            }
            catch (e) {
                message(String(e?.message || '讀取身分失敗'), 'error');
            }
        };
        const restored = readPending();
        if (restored) {
            pending = restored;
            fillDraft(restored);
            showPreview(restored, true);
            message('有一筆尚未確認的發送，請重新確認。使用同一識別碼，不會重複發送。', 'warn');
        }
        $('fcAdminHistory').onclick = async () => { try {
            const data = await rpc('fluffy_admin_mail_history');
            hubModal('最近發送紀錄', data.map(m => '<article class="fc-mail-detail"><strong>' + esc(m.title) + '</strong><small>' + esc(date(m.sent_at)) + ' · ' + (m.target === 'ALL' ? '全服' : esc(m.target)) + ' · ' + pretty(m.recipients) + ' 人</small><div class="fc-rewards">' + rewardList(m.rewards) + '</div></article>').join('') || '<p>尚未發送信件。</p>');
            $('closeModal').onclick = openAdmin;
        }
        catch (e) {
            err(e);
        } };
    }
    let accessBusy = false;
    async function openAdminAccess() {
        if (accessBusy)
            return;
        if (!db())
            return toast('請先使用 Google 帳號登入');
        const owner = activeAccount;
        accessBusy = true;
        try {
            const authorized = await window.FCRecheckAdmin?.();
            if (owner !== activeAccount || !db())
                return;
            if (authorized === true)
                return await openAdmin();
            hubModal('管理者權限', '<div class="fc-admin-access-info"><strong>目前 Google 帳號尚未取得管理者權限</strong><p>在 Supabase 的 Authentication → Users 找到登入遊戲的帳號，將 User UID 加入 fluffy_admins 資料表。完成後可以直接按下方重新檢查。</p><label>你的 Google UID<input id="fcAdminOwnUID" type="text" readonly value="' + esc(String(owner)) + '"></label><button id="fcAdminCopyUID" type="button">複製 UID</button><button id="fcAdminRetry" type="button" class="primary">重新檢查權限</button></div>');
            $('fcAdminCopyUID').onclick = async () => { const input = $('fcAdminOwnUID'); if (!input)
                return; try {
                await navigator.clipboard.writeText(input.value);
                toast('已複製 UID');
            }
            catch {
                input.focus();
                input.select();
                input.setSelectionRange?.(0, input.value.length);
                toast('請長按選取的 UID 並複製');
            } };
            $('fcAdminRetry').onclick = openAdminAccess;
        }
        catch (e) {
            if (owner !== activeAccount)
                return;
            hubModal('管理者權限', '<div class="fc-admin-access-info"><p>伺服器暫時無法確認權限：' + esc(String(e?.message || '請稍候重試')) + '</p><button id="fcAdminRetry" class="primary" type="button">重新檢查權限</button></div>');
            $('fcAdminRetry').onclick = openAdminAccess;
        }
        finally {
            accessBusy = false;
        }
    }
    window.FCOpenAdminAccess = openAdminAccess;
    const adminAccess = $('fcAdminAccess');
    if (adminAccess)
        adminAccess.onclick = openAdminAccess;
    const adminQuick = $('fcAdminQuick');
    if (adminQuick)
        adminQuick.onclick = openAdminAccess;
    const adminEntry = $('fcCloudAdmin'), control = $('hubControl');
    if (adminEntry) {
        adminEntry.textContent = '管理者控制台';
        adminEntry.onclick = openAdmin;
    }
    if (control) {
        const label = control.querySelector('strong');
        if (label)
            label.textContent = '管理者控制台';
        control.onclick = openAdmin;
    }
    setInterval(() => { if (document.hidden || !db())
        return; void updateBadges(); if ($('fcFriendsBody') && modalType === 'hub' && !friendBusy)
        void loadFriends(); }, 45000);
    window.addEventListener('online', () => void updateBadges(true));
    document.addEventListener('visibilitychange', () => { if (!document.hidden)
        void updateBadges(true); });
    if (activeAccount)
        void updateBadges(true);
})();
