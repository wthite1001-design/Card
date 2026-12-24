(function () {
    const drawer = $('lobbyDrawer'), scrim = $('lobbyScrim'), menu = $('lobbyMenu');
    function closeDrawer(restore = false) { drawer.classList.add('hidden'); scrim.classList.add('hidden'); menu.setAttribute('aria-expanded', 'false'); if (restore && !$('home').classList.contains('hidden'))
        menu.focus(); }
    function openDrawer() { if (!activeAccount)
        return; drawer.classList.remove('hidden'); scrim.classList.remove('hidden'); menu.setAttribute('aria-expanded', 'true'); $('drawerClose').focus(); }
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-controls', 'lobbyDrawer');
    menu.onclick = openDrawer;
    $('drawerClose').onclick = () => closeDrawer(true);
    scrim.onclick = () => closeDrawer(true);
    drawer.addEventListener('click', e => { if (e.target.closest('button:not(#drawerClose)'))
        closeDrawer(); }, true);
    $('drawerHome').onclick = () => showHub();
    $('drawerProfile').onclick = () => editProfile();
    $('bagShortcut').onclick = () => inventory();
    $('profileShortcut').onclick = () => editProfile();
    document.addEventListener('keydown', e => { if (drawer.classList.contains('hidden'))
        return; if (e.key === 'Escape') {
        e.preventDefault();
        e.stopImmediatePropagation();
        closeDrawer(true);
    }
    else if (e.key === 'Tab') {
        let a = [...drawer.querySelectorAll('button:not([disabled])')], first = a[0], last = a[a.length - 1];
        if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
        }
        else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
        }
    } }, true);
    const prevRefresh = refreshHub;
    refreshHub = function () { prevRefresh(); $('lobbyFunds').innerHTML = ['coins', 'shards', 'tickets'].map(k => cashAmount(k, profile[k] || 0)).join(''); };
    const prevShowHub = showHub;
    showHub = function () { closeDrawer(); prevShowHub(); };
    const prevShowLogin = showLogin;
    showLogin = function () { closeDrawer(); prevShowLogin(); };
    $('switchAccount').onclick = showLogin;
    $('setupBack').onclick = showHub;
    if (activeAccount)
        refreshHub();
})();
