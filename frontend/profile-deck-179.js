(function () {
    "use strict";
    const keys = ['slime','cat','fox','rabbit','deer','snow'];
    const owned = r => Array.isArray(profile.ownedDecks) && profile.ownedDecks.includes(r);
    const selected = () => keys.includes(profile.equipped) ? profile.equipped : keys.find(owned) || 'slime';
    const title = r => FC178Deck[r]?.species || M[r].name;
    const tray = r => FC178Deck[r]?.trait || M[r].trait;
    function equip(r, fromSetup = false) {
        if (!activeAccount || !keys.includes(r) || !owned(r)) return false;
        if (profile.equipped !== r) {
            profile.equipped = r;
            choose(r);
            saveProfile();
        }
        closeModal();
        if (fromSetup) showMatch();
        else toast('已裝備 ' + title(r) + ' 牌組');
        return true;
    }
    function picker(fromSetup = false) {
        if (!activeAccount) return;
        if (profile.starterPending) { starterSelect(); return; }
        hubModal('更換魔獸牌組', '<p>選擇本次使用的魔獸及其40張專屬卡牌。只可裝備已解鎖的牌組。</p><div class="fc179-deck-choice">' +
            keys.map(r => {
                const have = owned(r), current = r === selected() && have;
                return '<article class="' + (current ? 'selected' : '') + '"><img src="' + esc(petArt(r)) + '" alt="">' +
                    '<strong>' + esc(title(r)) + '</strong><small>' + esc(tray(r)) + '</small><small>' +
                    (current ? '目前裝備・40張' : have ? '已解鎖・40張' : '尚未解鎖') + '</small><div class="fc179-actions">' +
                    '<button type="button" data-fc179-preview="' + r + '">查看</button><button type="button" class="' + (current ? '' : 'primary') +
                    '" data-fc179-equip="' + r + '"' + (!have || current ? ' disabled' : '') + '>' + (current ? '裝備中' : have ? '裝備' : '未解鎖') + '</button></div></article>';
            }).join('') + '</div>');
        document.querySelectorAll('[data-fc179-preview]').forEach(b => b.onclick = () => preview(b.dataset.fc179Preview, fromSetup));
        document.querySelectorAll('[data-fc179-equip]').forEach(b => b.onclick = () => equip(b.dataset.fc179Equip, fromSetup));
    }
    function preview(r, fromSetup = false) {
        if (!keys.includes(r)) r = selected();
        const have = owned(r), current = have && r === selected();
        hubModal('探索牌組・' + esc(title(r)), '<div class="fc179-deck-head"><button id="fc179DeckReturn">‹ 更換牌組</button><button id="fc179DeckEquip" class="primary"' +
            (!have || current ? ' disabled' : '') + '>' + (current ? '目前裝備' : have ? '裝備這副牌組' : '尚未解鎖') + '</button></div><div id="fc179DeckPreview"></div>');
        $('fc179DeckReturn').onclick = () => picker(fromSetup);
        $('fc179DeckEquip').onclick = () => equip(r, fromSetup);
        window.FC178DeckMount($('fc179DeckPreview'), r, true);
    }
    equipMenu = picker;
    deckHub = function (mode, r = selected()) { preview(r); };
    deckMenu = function () {
        hubModal('魔獸牌組', '<button class="hub-mode" id="fc179Equip"><strong>更換牌組</strong><small>選擇已解鎖的魔獸與專屬卡牌</small></button><button class="hub-mode" id="fc179View"><strong>查看目前牌組</strong><small>探索與戰鬥技能・MP消耗・合成升階</small></button><button class="hub-mode" id="fc179Master"><strong>魔獸熟練度</strong><small>熟練度、成長形態與收藏</small></button>');
        $('fc179Equip').onclick = () => picker(false);
        $('fc179View').onclick = () => preview(selected());
        $('fc179Master').onclick = () => masteryHub();
    };
    $('equipChange').textContent = '更換牌組';
    $('equipChange').onclick = () => picker(false);
    $('hubDeck').onclick = () => deckMenu();
})();
