function FC176Pull(s, rng = Math.random) {
    s.total = (Number(s.total) || 0) + 1;
    s.beast = (Number(s.beast) || 0) + 1;
    s.special = (Number(s.special) || 0) + 1;
    const r = rng();
    let kind = r < .01 ? 'up' : r < .02 ? 'standard' : r < .06 ? 'frame' : r < .10 ? 'table' : r < .15 ? 'potion' : 'treasure';
    if (s.beast >= 80)
        kind = rng() < .5 ? 'up' : 'standard';
    if (s.locked && s.beast >= 80)
        kind = 'up';
    if (s.special >= 10 && kind === 'treasure')
        kind = rng() < .5 ? 'frame' : 'table';
    if (kind === 'up' || kind === 'standard') {
        if (s.locked)
            kind = 'up';
        s.beast = 0;
        s.locked = kind === 'standard';
        s[kind] = (Number(s[kind]) || 0) + 1;
    }
    if (kind !== 'treasure')
        s.special = 0;
    return kind;
}
