(function () {
    const root = document.documentElement;
    let turned = false;
    function measure() {
        const vv = window.visualViewport;
        const w = Math.round(window.innerWidth), h = Math.round(window.innerHeight);
        if (!w || !h)
            return;
        turned = h > w;
        const width = turned ? h : w, height = turned ? w : Math.min(h, Math.round(vv?.height || h));
        root.classList.toggle('fc-sideways', turned);
        root.classList.toggle('fc-compact', height <= 520 || width < 850);
        root.classList.toggle('fc-tiny', height <= 335 || width < 650);
        root.style.setProperty('--fc-w', width + 'px');
        root.style.setProperty('--fc-h', height + 'px');
        root.style.setProperty('--fc-physical-w', w + 'px');
    }
    window.FCLandscape = {
        measure,
        get rotated() { return turned; },
        point(x, y, el) {
            const r = el.getBoundingClientRect();
            if (!turned)
                return { x: x - r.left, y: y - r.top };
            return { x: y - r.top, y: r.right - x };
        }
    };
    let attempting = false;
    window.FCEnterLandscape = async function () {
        if (window.parent!==window || attempting || !matchMedia('(pointer:coarse)').matches)
            return;
        attempting = true;
        try {
            if (!matchMedia('(display-mode: standalone)').matches&&!document.fullscreenElement && !document.webkitFullscreenElement) {
                const enter = root.requestFullscreen || root.webkitRequestFullscreen;
                if (enter)
                    await enter.call(root);
            }
            if (screen.orientation?.lock)
                await screen.orientation.lock('landscape');
        }
        catch { }
        finally {
            attempting = false;
            measure();
        }
    };
    measure();
    window.addEventListener('resize', measure);
    window.visualViewport?.addEventListener('resize', measure);
    document.addEventListener('fullscreenchange', measure);
    document.addEventListener('webkitfullscreenchange', measure);
})();
