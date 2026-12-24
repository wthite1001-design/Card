(function () {
    const root = document.documentElement;
    let turned = false;
    function measure() {
        const vv = window.visualViewport;
        const layoutW = Math.round(window.innerWidth), layoutH = Math.round(window.innerHeight);
        const w = Math.floor(Math.min(layoutW, vv?.width || layoutW)), h = Math.floor(Math.min(layoutH, vv?.height || layoutH));
        if (!w || !h)
            return;
        turned = layoutH > layoutW;
        const width = turned ? h : w, height = turned ? w : h;
        root.classList.toggle('fc-sideways', turned);
        root.classList.toggle('fc-compact', height <= 520 || width < 850);
        root.classList.toggle('fc-tiny', height <= 335 || width < 650);
        root.style.setProperty('--fc-w', width + 'px');
        root.style.setProperty('--fc-h', height + 'px');
        root.style.setProperty('--fc-physical-w', w + 'px');
        root.style.setProperty('--fc-viewport-left', (vv?.offsetLeft || 0) + 'px');
        root.style.setProperty('--fc-viewport-top', (vv?.offsetTop || 0) + 'px');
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
    window.visualViewport?.addEventListener('scroll', measure);
    document.addEventListener('fullscreenchange', measure);
    document.addEventListener('webkitfullscreenchange', measure);
})();
